# Checkout security review

## Finding

- **Severity:** Medium
- **Confidence:** 9/10
- **Location:** `supabase/functions/guest-checkout/index.ts:277-295,308-318`
- **Issue:** The Edge Function accepts client-supplied `product_id` values and forwards them to `create_guest_order`. This lets a client bypass the server-side slug-to-product resolution path.
- **Recommendation:** Accept only `product_slug` from clients, resolve every slug to a product ID server-side, and pass only those resolved IDs to the order RPC.

The review was read-only. No Supabase requests were made and no orders were created.
