-- AMBER COFFEE shared data model.
-- Public clients may read available products, the public settings row, and
-- published content. Guest order writes and invitation writes must go through
-- trusted server-side code; do not grant the service_role key to a browser.

CREATE TABLE public.products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE
    CHECK (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name jsonb NOT NULL
    CHECK (
      jsonb_typeof(name) = 'object'
      AND coalesce(jsonb_typeof(name -> 'en') = 'string', false)
      AND coalesce(jsonb_typeof(name -> 'ru') = 'string', false)
      AND length(btrim(coalesce(name ->> 'en', ''))) > 0
      AND length(btrim(coalesce(name ->> 'ru', ''))) > 0
    ),
  description jsonb NOT NULL DEFAULT '{"en":"","ru":""}'::jsonb
    CHECK (
      jsonb_typeof(description) = 'object'
      AND coalesce(jsonb_typeof(description -> 'en') = 'string', false)
      AND coalesce(jsonb_typeof(description -> 'ru') = 'string', false)
    ),
  category text NOT NULL DEFAULT 'coffee'
    CHECK (category = lower(btrim(category)) AND category <> ''),
  price_cents integer NOT NULL CHECK (price_cents >= 0),
  image_path text
    CHECK (image_path IS NULL OR (image_path <> '' AND position('..' IN image_path) = 0)),
  image_url text
    CHECK (image_url IS NULL OR image_url ~ '^https://'),
  image_alt jsonb NOT NULL DEFAULT '{"en":"","ru":""}'::jsonb
    CHECK (
      jsonb_typeof(image_alt) = 'object'
      AND coalesce(jsonb_typeof(image_alt -> 'en') = 'string', false)
      AND coalesce(jsonb_typeof(image_alt -> 'ru') = 'string', false)
    ),
  badge jsonb
    CHECK (
      badge IS NULL OR (
        jsonb_typeof(badge) = 'object'
        AND coalesce(jsonb_typeof(badge -> 'en') = 'string', false)
        AND coalesce(jsonb_typeof(badge -> 'ru') = 'string', false)
      )
    ),
  available boolean NOT NULL DEFAULT true,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

COMMENT ON COLUMN public.products.price_cents IS
  'USD cents; browser-provided prices are never authoritative.';
COMMENT ON COLUMN public.products.image_path IS
  'Object path inside the amber-public-media Supabase Storage bucket.';
COMMENT ON COLUMN public.products.image_url IS
  'Existing HTTPS image URL retained while current menu images are migrated to Storage.';

CREATE INDEX products_available_sort_order_idx
  ON public.products (sort_order, slug)
  WHERE available = true;

CREATE TABLE public.customers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL CHECK (length(btrim(full_name)) BETWEEN 1 AND 160),
  email text NOT NULL
    CHECK (
      email = lower(btrim(email))
      AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    ),
  phone text CHECK (phone IS NULL OR length(btrim(phone)) <= 40),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX customers_email_lower_idx ON public.customers (lower(email));

CREATE TABLE public.promotions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  code text NOT NULL UNIQUE
    CHECK (
      code = upper(btrim(code))
      AND code ~ '^[A-Z0-9][A-Z0-9_-]{1,39}$'
    ),
  discount_type text NOT NULL
    CHECK (discount_type IN ('percent', 'fixed')),
  discount_value integer NOT NULL
    CHECK (
      (discount_type = 'percent' AND discount_value BETWEEN 1 AND 100)
      OR (discount_type = 'fixed' AND discount_value > 0)
    ),
  starts_at timestamptz NOT NULL DEFAULT now(),
  expires_at timestamptz,
  max_uses integer CHECK (max_uses IS NULL OR max_uses > 0),
  uses_count integer NOT NULL DEFAULT 0 CHECK (uses_count >= 0),
  is_active boolean NOT NULL DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (expires_at IS NULL OR expires_at > starts_at)
);

COMMENT ON COLUMN public.promotions.discount_value IS
  'Whole percent for percent discounts; USD cents for fixed discounts.';
COMMENT ON COLUMN public.promotions.uses_count IS
  'Must be updated atomically with a redemption in trusted checkout code.';

CREATE TABLE public.orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_number text NOT NULL UNIQUE CHECK (length(btrim(order_number)) BETWEEN 1 AND 64),
  customer_id uuid NOT NULL REFERENCES public.customers(id) ON DELETE RESTRICT,
  customer_snapshot jsonb NOT NULL
    CHECK (
      jsonb_typeof(customer_snapshot) = 'object'
      AND coalesce(jsonb_typeof(customer_snapshot -> 'full_name') = 'string', false)
      AND coalesce(jsonb_typeof(customer_snapshot -> 'email') = 'string', false)
    ),
  status text NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled')),
  currency text NOT NULL DEFAULT 'USD' CHECK (currency = 'USD'),
  subtotal_cents bigint NOT NULL CHECK (subtotal_cents >= 0),
  discount_cents bigint NOT NULL DEFAULT 0 CHECK (discount_cents >= 0),
  total_cents bigint NOT NULL CHECK (total_cents >= 0),
  promotion_id uuid REFERENCES public.promotions(id) ON DELETE SET NULL,
  promotion_code_snapshot text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  CHECK (discount_cents <= subtotal_cents),
  CHECK (total_cents = subtotal_cents - discount_cents)
);

COMMENT ON TABLE public.orders IS
  'Guest orders; totals are order values, not proof of payment.';

CREATE INDEX orders_status_created_at_idx
  ON public.orders (status, created_at DESC);
CREATE INDEX orders_customer_created_at_idx
  ON public.orders (customer_id, created_at DESC);
CREATE INDEX orders_created_at_idx ON public.orders (created_at DESC);

CREATE TABLE public.order_items (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES public.products(id) ON DELETE SET NULL,
  product_name_snapshot jsonb NOT NULL
    CHECK (
      jsonb_typeof(product_name_snapshot) = 'object'
      AND coalesce(jsonb_typeof(product_name_snapshot -> 'en') = 'string', false)
      AND coalesce(jsonb_typeof(product_name_snapshot -> 'ru') = 'string', false)
    ),
  unit_price_cents integer NOT NULL CHECK (unit_price_cents >= 0),
  quantity integer NOT NULL CHECK (quantity BETWEEN 1 AND 100),
  line_total_cents bigint GENERATED ALWAYS AS (unit_price_cents::bigint * quantity) STORED,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX order_items_order_id_idx ON public.order_items (order_id);
CREATE INDEX order_items_product_id_idx ON public.order_items (product_id);

CREATE TABLE public.promotion_redemptions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  promotion_id uuid NOT NULL REFERENCES public.promotions(id) ON DELETE RESTRICT,
  order_id uuid NOT NULL UNIQUE REFERENCES public.orders(id) ON DELETE CASCADE,
  customer_id uuid NOT NULL REFERENCES public.customers(id) ON DELETE RESTRICT,
  discount_cents bigint NOT NULL CHECK (discount_cents > 0),
  redeemed_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX promotion_redemptions_promotion_id_idx
  ON public.promotion_redemptions (promotion_id);

CREATE TABLE public.website_settings (
  id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  business_name jsonb NOT NULL DEFAULT '{"en":"AMBER COFFEE","ru":"AMBER COFFEE"}'::jsonb
    CHECK (
      jsonb_typeof(business_name) = 'object'
      AND coalesce(jsonb_typeof(business_name -> 'en') = 'string', false)
      AND coalesce(jsonb_typeof(business_name -> 'ru') = 'string', false)
    ),
  address jsonb
    CHECK (
      address IS NULL OR (
        jsonb_typeof(address) = 'object'
        AND coalesce(jsonb_typeof(address -> 'en') = 'string', false)
        AND coalesce(jsonb_typeof(address -> 'ru') = 'string', false)
      )
    ),
  opening_hours jsonb NOT NULL DEFAULT '{}'::jsonb
    CHECK (jsonb_typeof(opening_hours) = 'object'),
  phone text CHECK (phone IS NULL OR length(btrim(phone)) <= 40),
  email text CHECK (
    email IS NULL OR (
      email = lower(btrim(email))
      AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    )
  ),
  social_links jsonb NOT NULL DEFAULT '{}'::jsonb
    CHECK (jsonb_typeof(social_links) = 'object'),
  currency text NOT NULL DEFAULT 'USD' CHECK (currency = 'USD'),
  updated_at timestamptz NOT NULL DEFAULT now()
);

COMMENT ON TABLE public.website_settings IS
  'Public cafe details only. Do not store credentials or private configuration here.';

CREATE TABLE public.website_content (
  content_key text NOT NULL CHECK (content_key ~ '^[a-z0-9][a-z0-9_.-]{0,99}$'),
  locale text NOT NULL CHECK (locale IN ('en', 'ru')),
  content text NOT NULL DEFAULT '',
  is_published boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (content_key, locale)
);

CREATE INDEX website_content_published_locale_idx
  ON public.website_content (locale, content_key)
  WHERE is_published = true;

CREATE TABLE public.admin_users (
  user_id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email text NOT NULL
    CHECK (
      email = lower(btrim(email))
      AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    ),
  role text NOT NULL CHECK (role IN ('owner', 'admin')),
  is_active boolean NOT NULL DEFAULT true,
  invited_by uuid REFERENCES public.admin_users(user_id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE UNIQUE INDEX admin_users_single_active_owner_idx
  ON public.admin_users (role)
  WHERE role = 'owner' AND is_active = true;

CREATE TABLE public.invitations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text NOT NULL
    CHECK (
      email = lower(btrim(email))
      AND email ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'
    ),
  role text NOT NULL DEFAULT 'admin' CHECK (role = 'admin'),
  status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'accepted', 'revoked', 'expired')),
  token_hash text NOT NULL UNIQUE,
  invited_by uuid NOT NULL REFERENCES public.admin_users(user_id) ON DELETE RESTRICT,
  accepted_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  expires_at timestamptz NOT NULL,
  accepted_at timestamptz,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK ((status = 'accepted') = (accepted_at IS NOT NULL))
);

CREATE UNIQUE INDEX invitations_one_pending_email_idx
  ON public.invitations (email)
  WHERE status = 'pending';

CREATE TABLE public.order_status_history (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id uuid NOT NULL REFERENCES public.orders(id) ON DELETE CASCADE,
  previous_status text
    CHECK (previous_status IS NULL OR previous_status IN ('new', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled')),
  new_status text NOT NULL
    CHECK (new_status IN ('new', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled')),
  changed_by uuid REFERENCES auth.users(id) ON DELETE SET NULL,
  changed_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX order_status_history_order_changed_idx
  ON public.order_status_history (order_id, changed_at DESC);

CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = ''
AS $function$
BEGIN
  NEW.updated_at := now();
  RETURN NEW;
END;
$function$;

CREATE TRIGGER products_set_updated_at
  BEFORE UPDATE ON public.products
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER customers_set_updated_at
  BEFORE UPDATE ON public.customers
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER promotions_set_updated_at
  BEFORE UPDATE ON public.promotions
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER orders_set_updated_at
  BEFORE UPDATE ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER website_settings_set_updated_at
  BEFORE UPDATE ON public.website_settings
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER website_content_set_updated_at
  BEFORE UPDATE ON public.website_content
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();
CREATE TRIGGER admin_users_set_updated_at
  BEFORE UPDATE ON public.admin_users
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

CREATE OR REPLACE FUNCTION public.record_order_status_change()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = ''
AS $function$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO public.order_status_history (order_id, previous_status, new_status, changed_by)
    VALUES (NEW.id, NULL, NEW.status, auth.uid());
  ELSIF NEW.status IS DISTINCT FROM OLD.status THEN
    INSERT INTO public.order_status_history (order_id, previous_status, new_status, changed_by)
    VALUES (NEW.id, OLD.status, NEW.status, auth.uid());
  END IF;
  RETURN NEW;
END;
$function$;

CREATE TRIGGER orders_record_initial_status
  AFTER INSERT ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.record_order_status_change();
CREATE TRIGGER orders_record_status_change
  AFTER UPDATE OF status ON public.orders
  FOR EACH ROW EXECUTE FUNCTION public.record_order_status_change();

CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users AS admin
    WHERE admin.user_id = (SELECT auth.uid())
      AND admin.is_active = true
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_owner()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_users AS admin
    WHERE admin.user_id = (SELECT auth.uid())
      AND admin.is_active = true
      AND admin.role = 'owner'
  );
$function$;

GRANT USAGE ON SCHEMA public TO anon, authenticated;

REVOKE ALL ON FUNCTION public.set_updated_at() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.record_order_status_change() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
REVOKE ALL ON FUNCTION public.is_owner() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.is_owner() TO anon, authenticated;

ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.customers ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promotions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.promotion_redemptions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_settings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.website_content ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invitations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.order_status_history ENABLE ROW LEVEL SECURITY;

CREATE POLICY products_public_available_read
  ON public.products FOR SELECT TO anon, authenticated
  USING (available = true);
CREATE POLICY products_admin_read_all
  ON public.products FOR SELECT TO authenticated
  USING (public.is_admin());
CREATE POLICY products_admin_insert
  ON public.products FOR INSERT TO authenticated
  WITH CHECK (public.is_admin());
CREATE POLICY products_admin_update
  ON public.products FOR UPDATE TO authenticated
  USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY products_admin_delete
  ON public.products FOR DELETE TO authenticated
  USING (public.is_admin());

CREATE POLICY customers_admin_read
  ON public.customers FOR SELECT TO authenticated
  USING (public.is_admin());

CREATE POLICY promotions_admin_read
  ON public.promotions FOR SELECT TO authenticated
  USING (public.is_admin());
CREATE POLICY promotions_admin_insert
  ON public.promotions FOR INSERT TO authenticated
  WITH CHECK (public.is_admin());
CREATE POLICY promotions_admin_update
  ON public.promotions FOR UPDATE TO authenticated
  USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY promotions_admin_delete
  ON public.promotions FOR DELETE TO authenticated
  USING (public.is_admin());

CREATE POLICY orders_admin_read
  ON public.orders FOR SELECT TO authenticated
  USING (public.is_admin());
CREATE POLICY orders_admin_update
  ON public.orders FOR UPDATE TO authenticated
  USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY order_items_admin_read
  ON public.order_items FOR SELECT TO authenticated
  USING (public.is_admin());
CREATE POLICY promotion_redemptions_admin_read
  ON public.promotion_redemptions FOR SELECT TO authenticated
  USING (public.is_admin());
CREATE POLICY order_status_history_admin_read
  ON public.order_status_history FOR SELECT TO authenticated
  USING (public.is_admin());

CREATE POLICY website_settings_public_read
  ON public.website_settings FOR SELECT TO anon, authenticated
  USING (id = 1);
CREATE POLICY website_settings_admin_read
  ON public.website_settings FOR SELECT TO authenticated
  USING (public.is_admin());
CREATE POLICY website_settings_admin_update
  ON public.website_settings FOR UPDATE TO authenticated
  USING (public.is_admin()) WITH CHECK (public.is_admin());

CREATE POLICY website_content_public_read
  ON public.website_content FOR SELECT TO anon, authenticated
  USING (is_published = true);
CREATE POLICY website_content_admin_read
  ON public.website_content FOR SELECT TO authenticated
  USING (public.is_admin());
CREATE POLICY website_content_admin_insert
  ON public.website_content FOR INSERT TO authenticated
  WITH CHECK (public.is_admin());
CREATE POLICY website_content_admin_update
  ON public.website_content FOR UPDATE TO authenticated
  USING (public.is_admin()) WITH CHECK (public.is_admin());
CREATE POLICY website_content_admin_delete
  ON public.website_content FOR DELETE TO authenticated
  USING (public.is_admin());

CREATE POLICY admin_users_owner_read
  ON public.admin_users FOR SELECT TO authenticated
  USING (public.is_owner());
CREATE POLICY invitations_owner_read
  ON public.invitations FOR SELECT TO authenticated
  USING (public.is_owner());

REVOKE ALL ON TABLE
  public.products,
  public.customers,
  public.promotions,
  public.orders,
  public.order_items,
  public.promotion_redemptions,
  public.website_settings,
  public.website_content,
  public.admin_users,
  public.invitations,
  public.order_status_history
FROM anon, authenticated;

GRANT SELECT ON TABLE
  public.products,
  public.website_settings,
  public.website_content
TO anon, authenticated;

GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE
  public.products,
  public.promotions,
  public.website_content
TO authenticated;
GRANT SELECT ON TABLE public.orders TO authenticated;
GRANT UPDATE (status) ON TABLE public.orders TO authenticated;
GRANT SELECT, UPDATE ON TABLE public.website_settings TO authenticated;
GRANT SELECT ON TABLE
  public.customers,
  public.order_items,
  public.promotion_redemptions,
  public.admin_users,
  public.invitations,
  public.order_status_history
TO authenticated;

INSERT INTO public.website_settings (id, business_name, currency)
VALUES (1, '{"en":"AMBER COFFEE","ru":"AMBER COFFEE"}'::jsonb, 'USD')
ON CONFLICT (id) DO NOTHING;

-- Preserve the three products and image URLs already shown by index.html.
-- Localized names retain the existing menu names; descriptions and alt text
-- are stored per locale so the public site can render RU and EN independently.
INSERT INTO public.products
  (slug, name, description, category, price_cents, image_url, image_alt, badge, available, sort_order)
VALUES
  (
    'amber-latte',
    '{"en":"Amber Latte","ru":"Amber Latte"}'::jsonb,
    '{"en":"Espresso, caramel, sea salt","ru":"Эспрессо, карамель, морская соль"}'::jsonb,
    'coffee', 650,
    'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=88',
    '{"en":"Amber latte in a ceramic cup","ru":"Латте Amber в керамической чашке"}'::jsonb,
    '{"en":"House favorite","ru":"Любимый напиток"}'::jsonb,
    true, 0
  ),
  (
    'flat-white',
    '{"en":"Flat White","ru":"Flat White"}'::jsonb,
    '{"en":"Double ristretto, silky milk","ru":"Двойной ристретто, нежная молочная пена"}'::jsonb,
    'coffee', 550,
    'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=900&q=88',
    '{"en":"Flat white with latte art","ru":"Флэт уайт с латте-артом"}'::jsonb,
    NULL,
    true, 1
  ),
  (
    'citrus-cold-brew',
    '{"en":"Citrus Cold Brew","ru":"Citrus Cold Brew"}'::jsonb,
    '{"en":"Cold brew, orange, tonic","ru":"Колд брю, апельсин, тоник"}'::jsonb,
    'cold-brew', 700,
    'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=88',
    '{"en":"Cold brew coffee with ice in a glass","ru":"Колд брю со льдом в стакане"}'::jsonb,
    '{"en":"Seasonal","ru":"Сезонное"}'::jsonb,
    true, 2
  )
ON CONFLICT (slug) DO NOTHING;

-- Owner bootstrap is intentionally manual and must be run by the project owner
-- in the Supabase SQL Editor only after their Google Auth account exists:
--
-- INSERT INTO public.admin_users (user_id, email, role)
-- VALUES ('<AUTH_USER_UUID>'::uuid, '<OWNER_EMAIL>'::text, 'owner');
--
-- Do not add a public bootstrap endpoint or place a service_role key in the site.

-- No customers, orders, promotions, invitations, or administrator accounts
-- are seeded by this migration.

INSERT INTO storage.buckets
  (id, name, public, file_size_limit, allowed_mime_types)
VALUES
  (
    'amber-public-media',
    'amber-public-media',
    true,
    5242880,
    ARRAY['image/jpeg', 'image/png', 'image/webp']::text[]
  )
ON CONFLICT (id) DO UPDATE
SET name = EXCLUDED.name,
    public = EXCLUDED.public,
    file_size_limit = EXCLUDED.file_size_limit,
    allowed_mime_types = EXCLUDED.allowed_mime_types;

CREATE POLICY amber_media_public_read
  ON storage.objects FOR SELECT TO anon, authenticated
  USING (bucket_id = 'amber-public-media');
CREATE POLICY amber_media_admin_insert
  ON storage.objects FOR INSERT TO authenticated
  WITH CHECK (bucket_id = 'amber-public-media' AND public.is_admin());
CREATE POLICY amber_media_admin_update
  ON storage.objects FOR UPDATE TO authenticated
  USING (bucket_id = 'amber-public-media' AND public.is_admin())
  WITH CHECK (bucket_id = 'amber-public-media' AND public.is_admin());
CREATE POLICY amber_media_admin_delete
  ON storage.objects FOR DELETE TO authenticated
  USING (bucket_id = 'amber-public-media' AND public.is_admin());

GRANT SELECT ON TABLE storage.objects TO anon, authenticated;
GRANT INSERT, UPDATE, DELETE ON TABLE storage.objects TO authenticated;
