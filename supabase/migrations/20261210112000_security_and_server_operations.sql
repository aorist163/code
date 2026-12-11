-- Security hardening and server-side operations for AMBER COFFEE.
-- Apply only after reviewing the deployment-specific Supabase configuration.

-- These helper functions are used by authenticated-admin RLS policies only.
REVOKE EXECUTE ON FUNCTION public.is_admin() FROM anon;
REVOKE EXECUTE ON FUNCTION public.is_owner() FROM anon;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;
GRANT EXECUTE ON FUNCTION public.is_owner() TO authenticated;

-- Expose only the cafe details needed by the public website.
-- The view has a fixed row predicate and does not include updated_at or future
-- columns added to website_settings.
REVOKE SELECT ON TABLE public.website_settings FROM PUBLIC, anon, authenticated;
REVOKE SELECT (id, business_name, address, opening_hours, phone, email, social_links, currency, updated_at)
  ON TABLE public.website_settings
  FROM PUBLIC, anon, authenticated;

GRANT SELECT (id, business_name, address, opening_hours, phone, email, social_links, currency)
  ON TABLE public.website_settings
  TO anon, authenticated;

CREATE OR REPLACE VIEW public.public_website_settings
WITH (security_barrier = true)
AS
SELECT
  id,
  business_name,
  address,
  opening_hours,
  phone,
  email,
  social_links,
  currency
FROM public.website_settings
WHERE id = 1;

GRANT SELECT ON public.public_website_settings TO anon, authenticated;

COMMENT ON VIEW public.public_website_settings IS
  'Public cafe details only. Do not add credentials or private configuration.';

-- Storage is managed by Supabase. Leave storage.objects, its grants, and its
-- policies unchanged here. Bucket-specific policies are defined separately
-- by the initial schema migration and must be managed through Supabase's
-- supported Storage policy controls by an authorized owner.

-- Public guest checkout. Prices and availability are read from products;
-- promotion validation, usage accounting, order and item creation are atomic.
CREATE OR REPLACE FUNCTION public.create_guest_order(
  p_full_name text,
  p_email text,
  p_phone text,
  p_items jsonb,
  p_promotion_code text DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
  v_full_name text;
  v_email text;
  v_phone text;
  v_item jsonb;
  v_item_count integer;
  v_found_count integer;
  v_lines jsonb;
  v_subtotal bigint;
  v_discount bigint := 0;
  v_total bigint;
  v_promotion_id uuid;
  v_promotion_code text;
  v_discount_type text;
  v_discount_value integer;
  v_customer_id uuid;
  v_order_id uuid;
  v_order_number text;
BEGIN
  v_full_name := btrim(coalesce(p_full_name, ''));
  v_email := lower(btrim(coalesce(p_email, '')));
  v_phone := nullif(btrim(coalesce(p_phone, '')), '');

  IF length(v_full_name) NOT BETWEEN 1 AND 160 THEN
    RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'A valid customer name is required.';
  END IF;

  IF length(v_email) > 254
     OR v_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' THEN
    RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'A valid customer email is required.';
  END IF;

  IF v_phone IS NOT NULL AND length(v_phone) > 40 THEN
    RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'The phone number is too long.';
  END IF;

  IF p_items IS NULL OR jsonb_typeof(p_items) IS DISTINCT FROM 'array' THEN
    RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'Order items must be a JSON array.';
  END IF;

  v_item_count := jsonb_array_length(p_items);
  IF v_item_count < 1 OR v_item_count > 50 THEN
    RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'The order must contain between 1 and 50 distinct products.';
  END IF;

  FOR v_item IN
    SELECT item.value
    FROM jsonb_array_elements(p_items) AS item(value)
  LOOP
    IF jsonb_typeof(v_item) IS DISTINCT FROM 'object'
       OR jsonb_typeof(v_item -> 'product_id') IS DISTINCT FROM 'string'
       OR (v_item ->> 'product_id') !~* '^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$'
       OR jsonb_typeof(v_item -> 'quantity') IS DISTINCT FROM 'number'
       OR (v_item ->> 'quantity') !~ '^[1-9][0-9]{0,2}$' THEN
      RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'An order item is invalid.';
    END IF;

    IF (v_item ->> 'quantity')::integer > 100 THEN
      RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'An order item quantity exceeds the allowed limit.';
    END IF;
  END LOOP;

  IF EXISTS (
    SELECT (item.value ->> 'product_id')::uuid
    FROM jsonb_array_elements(p_items) AS item(value)
    GROUP BY (item.value ->> 'product_id')::uuid
    HAVING count(*) > 1
  ) THEN
    RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'Each product may appear only once in the order.';
  END IF;

  SELECT
    coalesce(
      jsonb_agg(
        jsonb_build_object(
          'product_id', line.product_id,
          'product_name', line.name,
          'unit_price_cents', line.price_cents,
          'quantity', line.quantity
        )
        ORDER BY line.product_id
      ),
      '[]'::jsonb
    ),
    count(*)::integer,
    coalesce(sum(line.price_cents::bigint * line.quantity), 0)::bigint
  INTO v_lines, v_found_count, v_subtotal
  FROM (
    SELECT
      p.id AS product_id,
      p.name,
      p.price_cents,
      (item.value ->> 'quantity')::integer AS quantity
    FROM jsonb_array_elements(p_items) AS item(value)
    JOIN public.products AS p
      ON p.id = (item.value ->> 'product_id')::uuid
    WHERE p.available = true
    ORDER BY p.id
    FOR SHARE OF p
  ) AS line;

  IF v_found_count <> v_item_count THEN
    RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'One or more products are unavailable.';
  END IF;

  IF nullif(btrim(coalesce(p_promotion_code, '')), '') IS NOT NULL THEN
    v_promotion_code := upper(btrim(p_promotion_code));

    SELECT p.id, p.discount_type, p.discount_value
    INTO v_promotion_id, v_discount_type, v_discount_value
    FROM public.promotions AS p
    WHERE p.code = v_promotion_code
      AND p.is_active = true
      AND p.starts_at <= now()
      AND (p.expires_at IS NULL OR p.expires_at > now())
      AND (p.max_uses IS NULL OR p.uses_count < p.max_uses)
    FOR UPDATE;

    IF NOT FOUND THEN
      RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'The promotion code is invalid or unavailable.';
    END IF;

    IF v_discount_type = 'percent' THEN
      v_discount := floor(v_subtotal::numeric * v_discount_value / 100)::bigint;
    ELSE
      v_discount := least(v_subtotal, v_discount_value::bigint);
    END IF;

    IF v_discount <= 0 THEN
      RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'The promotion does not apply to this order total.';
    END IF;
  END IF;

  v_total := v_subtotal - v_discount;

  INSERT INTO public.customers AS existing (full_name, email, phone)
  VALUES (v_full_name, v_email, v_phone)
  ON CONFLICT (lower(email)) DO UPDATE
    SET full_name = EXCLUDED.full_name,
        phone = coalesce(EXCLUDED.phone, existing.phone),
        updated_at = now()
  RETURNING id INTO v_customer_id;

  v_order_number := 'AC-'
    || to_char(timezone('UTC', now()), 'YYYYMMDD')
    || '-'
    || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 16));

  INSERT INTO public.orders (
    order_number,
    customer_id,
    customer_snapshot,
    status,
    currency,
    subtotal_cents,
    discount_cents,
    total_cents,
    promotion_id,
    promotion_code_snapshot
  )
  VALUES (
    v_order_number,
    v_customer_id,
    jsonb_build_object('full_name', v_full_name, 'email', v_email),
    'new',
    'USD',
    v_subtotal,
    v_discount,
    v_total,
    v_promotion_id,
    v_promotion_code
  )
  RETURNING id INTO v_order_id;

  INSERT INTO public.order_items (
    order_id,
    product_id,
    product_name_snapshot,
    unit_price_cents,
    quantity
  )
  SELECT
    v_order_id,
    (line.value ->> 'product_id')::uuid,
    line.value -> 'product_name',
    (line.value ->> 'unit_price_cents')::integer,
    (line.value ->> 'quantity')::integer
  FROM jsonb_array_elements(v_lines) AS line(value);

  IF v_promotion_id IS NOT NULL THEN
    UPDATE public.promotions
    SET uses_count = uses_count + 1
    WHERE id = v_promotion_id;

    INSERT INTO public.promotion_redemptions (
      promotion_id,
      order_id,
      customer_id,
      discount_cents
    )
    VALUES (v_promotion_id, v_order_id, v_customer_id, v_discount);
  END IF;

  RETURN jsonb_build_object(
    'order_number', v_order_number,
    'currency', 'USD',
    'subtotal_cents', v_subtotal,
    'discount_cents', v_discount,
    'total_cents', v_total
  );
END;
$function$;

REVOKE ALL ON FUNCTION public.create_guest_order(text, text, text, jsonb, text)
  FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.create_guest_order(text, text, text, jsonb, text)
  TO service_role;

-- Create a one-time invitation token for owner-controlled delivery.
-- No email provider is configured by this migration.
CREATE OR REPLACE FUNCTION public.create_admin_invitation(
  p_email text,
  p_expires_at timestamptz
)
RETURNS TABLE(invitation_id uuid, invite_token text, invite_email text, expires_at timestamptz)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
  v_email text;
  v_token text;
  v_token_hash text;
  v_invitation_id uuid;
BEGIN
  PERFORM 1
  FROM public.admin_users AS admin
  WHERE admin.user_id = auth.uid()
    AND admin.role = 'owner'
    AND admin.is_active = true
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION USING ERRCODE = '42501', MESSAGE = 'Active owner access is required.';
  END IF;

  v_email := lower(btrim(coalesce(p_email, '')));
  IF length(v_email) > 254
     OR v_email !~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$' THEN
    RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'A valid invitation email is required.';
  END IF;

  IF p_expires_at IS NULL OR NOT isfinite(p_expires_at) OR p_expires_at <= now() THEN
    RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'The invitation expiry must be in the future.';
  END IF;

  UPDATE public.invitations AS invitation
  SET status = 'expired'
  WHERE invitation.email = v_email
    AND invitation.status = 'pending'
    AND invitation.expires_at <= now();

  IF EXISTS (
    SELECT 1
    FROM public.invitations AS invitation
    WHERE invitation.email = v_email
      AND invitation.status = 'pending'
  ) THEN
    RAISE EXCEPTION USING ERRCODE = '23505', MESSAGE = 'A pending invitation already exists for this email.';
  END IF;

  v_token := replace(gen_random_uuid()::text, '-', '')
    || replace(gen_random_uuid()::text, '-', '');
  v_token_hash := encode(sha256(convert_to(v_token, 'UTF8')), 'hex');

  INSERT INTO public.invitations (
    email,
    role,
    status,
    token_hash,
    invited_by,
    expires_at
  )
  VALUES (
    v_email,
    'admin',
    'pending',
    v_token_hash,
    auth.uid(),
    p_expires_at
  )
  RETURNING id INTO v_invitation_id;

  RETURN QUERY
  SELECT v_invitation_id, v_token, v_email, p_expires_at;
END;
$function$;

REVOKE ALL ON FUNCTION public.create_admin_invitation(text, timestamptz) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.create_admin_invitation(text, timestamptz) TO authenticated;

CREATE OR REPLACE FUNCTION public.revoke_admin_invitation(p_invitation_id uuid)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
BEGIN
  IF p_invitation_id IS NULL THEN
    RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'An invitation id is required.';
  END IF;

  PERFORM 1
  FROM public.admin_users AS admin
  WHERE admin.user_id = auth.uid()
    AND admin.role = 'owner'
    AND admin.is_active = true
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION USING ERRCODE = '42501', MESSAGE = 'Active owner access is required.';
  END IF;

  UPDATE public.invitations
  SET status = 'revoked'
  WHERE id = p_invitation_id
    AND status = 'pending';

  IF NOT FOUND THEN
    RAISE EXCEPTION USING ERRCODE = 'P0002', MESSAGE = 'Pending invitation not found.';
  END IF;
END;
$function$;

REVOKE ALL ON FUNCTION public.revoke_admin_invitation(uuid) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.revoke_admin_invitation(uuid) TO authenticated;

-- Accept only a pending, unexpired invitation for the verified Google identity.
CREATE OR REPLACE FUNCTION public.accept_admin_invitation(p_token text)
RETURNS uuid
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
DECLARE
  v_user_id uuid;
  v_email text;
  v_token_hash text;
  v_invitation public.invitations%ROWTYPE;
BEGIN
  v_user_id := auth.uid();
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION USING ERRCODE = '42501', MESSAGE = 'Authentication is required.';
  END IF;

  IF p_token IS NULL OR p_token !~ '^[0-9a-f]{64}$' THEN
    RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'The invitation is invalid or expired.';
  END IF;

  SELECT lower(btrim(auth_user.email))
  INTO v_email
  FROM auth.users AS auth_user
  WHERE auth_user.id = v_user_id
    AND auth_user.email_confirmed_at IS NOT NULL
    AND EXISTS (
      SELECT 1
      FROM auth.identities AS identity
      WHERE identity.user_id = auth_user.id
        AND identity.provider = 'google'
    );

  IF NOT FOUND OR v_email IS NULL THEN
    RAISE EXCEPTION USING ERRCODE = '42501', MESSAGE = 'A verified Google account is required.';
  END IF;

  v_token_hash := encode(sha256(convert_to(p_token, 'UTF8')), 'hex');

  SELECT invitation.*
  INTO v_invitation
  FROM public.invitations AS invitation
  WHERE invitation.token_hash = v_token_hash
    AND invitation.status = 'pending'
    AND invitation.expires_at > now()
    AND invitation.email = v_email
  FOR UPDATE;

  IF NOT FOUND THEN
    RAISE EXCEPTION USING ERRCODE = '22023', MESSAGE = 'The invitation is invalid or expired.';
  END IF;

  IF EXISTS (
    SELECT 1
    FROM public.admin_users AS admin
    WHERE admin.user_id = v_user_id
  ) THEN
    RAISE EXCEPTION USING ERRCODE = '23505', MESSAGE = 'This account already has an administrator record.';
  END IF;

  INSERT INTO public.admin_users (user_id, email, role, is_active, invited_by)
  VALUES (v_user_id, v_email, 'admin', true, v_invitation.invited_by);

  UPDATE public.invitations
  SET status = 'accepted',
      accepted_by = v_user_id,
      accepted_at = now()
  WHERE id = v_invitation.id;

  RETURN v_user_id;
END;
$function$;

REVOKE ALL ON FUNCTION public.accept_admin_invitation(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.accept_admin_invitation(text) TO authenticated;

-- Only an active owner may change roles or revoke access. The advisory lock
-- serializes owner changes so concurrent calls cannot remove the last owner.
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

  UPDATE public.admin_users
  SET role = p_role,
      is_active = p_is_active,
      updated_at = now()
  WHERE user_id = p_user_id;

  IF NOT FOUND THEN
    RAISE EXCEPTION USING ERRCODE = 'P0002', MESSAGE = 'Administrator account not found.';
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

REVOKE ALL ON FUNCTION public.manage_admin_access(uuid, text, boolean) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.manage_admin_access(uuid, text, boolean) TO authenticated;
