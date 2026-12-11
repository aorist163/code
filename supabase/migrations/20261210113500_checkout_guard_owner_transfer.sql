-- Limit direct checkout RPC access to the trusted Edge Function.
GRANT USAGE ON SCHEMA public TO service_role;
REVOKE ALL ON FUNCTION public.create_guest_order(text, text, text, jsonb, text)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.create_guest_order(text, text, text, jsonb, text)
  TO service_role;

-- Store only HMAC-derived client keys, never raw IP addresses.
CREATE TABLE public.checkout_rate_limits (
  key_hash text PRIMARY KEY
    CHECK (key_hash ~ '^[0-9a-f]{64}$'),
  window_started_at timestamptz NOT NULL,
  request_count integer NOT NULL CHECK (request_count > 0),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX checkout_rate_limits_updated_at_idx
  ON public.checkout_rate_limits (updated_at);

ALTER TABLE public.checkout_rate_limits ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.checkout_rate_limits FROM PUBLIC, anon, authenticated, service_role;

-- This RPC is private to service_role and is called only by guest-checkout.
CREATE OR REPLACE FUNCTION public.consume_checkout_rate_limit(
  p_key_hash text,
  p_limit integer,
  p_window_seconds integer
)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
  v_now timestamptz := clock_timestamp();
  v_request_count integer;
BEGIN
  IF p_key_hash IS NULL
     OR p_key_hash !~ '^[0-9a-f]{64}$'
     OR p_limit IS NULL
     OR p_limit < 1
     OR p_limit > 100
     OR p_window_seconds IS NULL
     OR p_window_seconds < 1
     OR p_window_seconds > 86400 THEN
    RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'Rate-limit parameters are invalid.';
  END IF;

  WITH expired AS (
    SELECT limits.key_hash
    FROM public.checkout_rate_limits AS limits
    WHERE limits.updated_at < v_now - interval '1 day'
    ORDER BY limits.updated_at
    LIMIT 100
  )
  DELETE FROM public.checkout_rate_limits AS limits
  USING expired
  WHERE limits.key_hash = expired.key_hash;

  INSERT INTO public.checkout_rate_limits AS current_limit (
    key_hash,
    window_started_at,
    request_count,
    updated_at
  )
  VALUES (p_key_hash, v_now, 1, v_now)
  ON CONFLICT (key_hash) DO UPDATE
  SET window_started_at = CASE
        WHEN current_limit.window_started_at + p_window_seconds * interval '1 second' <= v_now
          THEN v_now
        ELSE current_limit.window_started_at
      END,
      request_count = CASE
        WHEN current_limit.window_started_at + p_window_seconds * interval '1 second' <= v_now
          THEN 1
        ELSE current_limit.request_count + 1
      END,
      updated_at = v_now
  RETURNING request_count INTO v_request_count;

  RETURN v_request_count <= p_limit;
END;
$function$;

REVOKE ALL ON FUNCTION public.consume_checkout_rate_limit(text, integer, integer)
  FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION public.consume_checkout_rate_limit(text, integer, integer)
  TO service_role;

-- Transfer ownership in one transaction. The old owner remains an active
-- administrator; only an already-active administrator can receive ownership.
CREATE OR REPLACE FUNCTION public.manage_admin_access(
  p_user_id uuid,
  p_role text,
  p_is_active boolean
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
BEGIN
  IF p_user_id IS NULL
     OR p_role IS NULL
     OR p_role NOT IN ('owner', 'admin')
     OR p_is_active IS NULL THEN
    RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'Administrator access parameters are invalid.';
  END IF;

  IF p_role = 'owner' AND NOT p_is_active THEN
    RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'The active owner role cannot be disabled.';
  END IF;

  PERFORM pg_advisory_xact_lock(1280190530, 1);

  PERFORM 1
  FROM public.admin_users AS admin
  WHERE admin.user_id = auth.uid()
    AND admin.role = 'owner'
    AND admin.is_active = true
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION USING ERRCODE = '42501', MESSAGE = 'Active owner access is required.';
  END IF;

  IF p_role = 'owner' AND p_user_id <> auth.uid() THEN
    IF NOT EXISTS (
      SELECT 1
      FROM public.admin_users AS target
      WHERE target.user_id = p_user_id
        AND target.role = 'admin'
        AND target.is_active = true
    ) THEN
      RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'Ownership can only be transferred to an active administrator.';
    END IF;

    UPDATE public.admin_users
    SET role = 'admin',
        updated_at = now()
    WHERE user_id = auth.uid()
      AND role = 'owner'
      AND is_active = true;

    UPDATE public.admin_users
    SET role = 'owner',
        is_active = true,
        updated_at = now()
    WHERE user_id = p_user_id
      AND role = 'admin'
      AND is_active = true;

    IF NOT FOUND THEN
      RAISE EXCEPTION USING ERRCODE = 'P0002', MESSAGE = 'Active administrator account not found.';
    END IF;
  ELSE
    UPDATE public.admin_users
    SET role = p_role,
        is_active = p_is_active,
        updated_at = now()
    WHERE user_id = p_user_id;

    IF NOT FOUND THEN
      RAISE EXCEPTION USING ERRCODE = 'P0002', MESSAGE = 'Administrator account not found.';
    END IF;
  END IF;

  IF NOT EXISTS (
    SELECT 1
    FROM public.admin_users AS admin
    WHERE admin.role = 'owner'
      AND admin.is_active = true
  ) THEN
    RAISE EXCEPTION USING ERRCODE = '23514', MESSAGE = 'At least one active owner must remain.';
  END IF;
END;
$function$;

REVOKE ALL ON FUNCTION public.manage_admin_access(uuid, text, boolean)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.manage_admin_access(uuid, text, boolean)
  TO authenticated;
