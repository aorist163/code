const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT = 5;
const RATE_WINDOW_SECONDS = 600;
const TRUSTED_IP_HEADERS = new Set(["cf-connecting-ip", "x-real-ip", "x-forwarded-for"]);

const encoder = new TextEncoder();
const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";
const rateLimitSecret = Deno.env.get("CHECKOUT_RATE_LIMIT_SECRET") ?? "";
const clientIpHeader = (Deno.env.get("CHECKOUT_CLIENT_IP_HEADER") ?? "").toLowerCase();
const allowedOrigins = new Set(
  (Deno.env.get("CHECKOUT_ALLOWED_ORIGINS") ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
);

type JsonRecord = Record<string, unknown>;
type CheckoutItem = { product_slug: string; quantity: number };

const PRODUCT_SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const PRODUCT_ID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isConfigured(): boolean {
  let validUrl = false;
  try {
    const parsed = new URL(supabaseUrl);
    validUrl = parsed.protocol === "https:" ||
      (parsed.protocol === "http:" && ["localhost", "127.0.0.1"].includes(parsed.hostname));
  } catch {
    validUrl = false;
  }

  return validUrl
    && serviceRoleKey.length > 0
    && encoder.encode(rateLimitSecret).byteLength >= 32
    && TRUSTED_IP_HEADERS.has(clientIpHeader)
    && allowedOrigins.size > 0;
}

function response(
  body: JsonRecord,
  status: number,
  origin: string | null,
): Response {
  const headers = new Headers({
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    "Vary": "Origin",
    "X-Content-Type-Options": "nosniff",
  });

  if (origin && allowedOrigins.has(origin)) {
    headers.set("Access-Control-Allow-Origin", origin);
    headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
    headers.set("Access-Control-Allow-Headers", "authorization, apikey, content-type, x-client-info");
    headers.set("Access-Control-Max-Age", "600");
  }

  return new Response(status === 204 ? null : JSON.stringify(body), { status, headers });
}

function getClientIp(request: Request): string | null {
  const value = request.headers.get(clientIpHeader)?.trim();
  if (!value || value.length > 128 || value.includes(",") || /[\r\n]/.test(value)) {
    return null;
  }
  return value;
}

async function hashClientIp(ip: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(rateLimitSecret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    encoder.encode(`amber-checkout:v1:${ip}`),
  );
  return Array.from(new Uint8Array(signature), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function readLimitedBody(request: Request): Promise<string | null> {
  const reader = request.body?.getReader();
  if (!reader) return null;

  const chunks: Uint8Array[] = [];
  let total = 0;

  while (true) {
    const result = await reader.read();
    if (result.done) break;
    total += result.value.byteLength;
    if (total > MAX_BODY_BYTES) {
      await reader.cancel();
      throw new RangeError("Request body exceeds the allowed size.");
    }
    chunks.push(result.value);
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
}

async function callRpc(name: string, args: JsonRecord): Promise<Response> {
  return await fetch(new URL(`/rest/v1/rpc/${name}`, supabaseUrl), {
    method: "POST",
    headers: {
      "apikey": serviceRoleKey,
      "Authorization": `Bearer ${serviceRoleKey}`,
      "Content-Type": "application/json",
      "Accept": "application/json",
    },
    body: JSON.stringify(args),
    signal: AbortSignal.timeout(8000),
  });
}

async function resolveProductIdsBySlug(slugs: string[]): Promise<Map<string, string> | null> {
  if (slugs.length === 0) return new Map();

  const url = new URL("/rest/v1/products", supabaseUrl);
  url.searchParams.set("select", "id,slug");
  url.searchParams.set("slug", `in.(${slugs.join(",")})`);

  const lookupResponse = await fetch(url, {
    headers: {
      "apikey": serviceRoleKey,
      "Authorization": `Bearer ${serviceRoleKey}`,
      "Accept": "application/json",
    },
    signal: AbortSignal.timeout(8000),
  });

  if (!lookupResponse.ok) {
    console.error("Guest checkout product lookup failed:", lookupResponse.status);
    return null;
  }

  const rows: unknown = await lookupResponse.json();
  if (!Array.isArray(rows)) {
    console.error("Guest checkout product lookup returned an unexpected response.");
    return null;
  }

  const products = new Map<string, string>();
  for (const row of rows) {
    if (
      !isRecord(row)
      || typeof row.slug !== "string"
      || typeof row.id !== "string"
      || !PRODUCT_ID_PATTERN.test(row.id)
    ) {
      console.error("Guest checkout product lookup returned an invalid product.");
      return null;
    }
    products.set(row.slug, row.id);
  }
  return products;
}

Deno.serve(async (request: Request): Promise<Response> => {
  const origin = request.headers.get("origin");

  if (origin && !allowedOrigins.has(origin)) {
    return response({ error: "Origin is not allowed." }, 403, null);
  }

  if (request.method === "OPTIONS") {
    return response({}, 204, origin);
  }

  if (request.method !== "POST") {
    return response({ error: "Method not allowed." }, 405, origin);
  }

  if (!isConfigured()) {
    return response({ error: "Checkout is not configured." }, 503, origin);
  }

  const clientIp = getClientIp(request);
  if (!clientIp) {
    return response({ error: "Trusted client IP is unavailable." }, 503, origin);
  }

  try {
    const keyHash = await hashClientIp(clientIp);
    const rateResponse = await callRpc("consume_checkout_rate_limit", {
      p_key_hash: keyHash,
      p_limit: RATE_LIMIT,
      p_window_seconds: RATE_WINDOW_SECONDS,
    });

    if (!rateResponse.ok) {
      console.error("Checkout rate-limit RPC failed:", rateResponse.status);
      return response({ error: "Checkout is temporarily unavailable." }, 503, origin);
    }

    const withinLimit: unknown = await rateResponse.json();
    if (withinLimit !== true) {
      return response({ error: "Too many checkout attempts. Try again later." }, 429, origin);
    }

    if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
      return response({ error: "Content-Type must be application/json." }, 415, origin);
    }

    const contentLength = Number(request.headers.get("content-length") ?? "0");
    if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
      return response({ error: "Request body is too large." }, 413, origin);
    }

    let payload: unknown;
    try {
      const body = await readLimitedBody(request);
      if (body === null) return response({ error: "Request body is required." }, 400, origin);
      payload = JSON.parse(body);
    } catch (error) {
      if (error instanceof RangeError) {
        return response({ error: "Request body is too large." }, 413, origin);
      }
      return response({ error: "Request body must be valid JSON." }, 400, origin);
    }

    if (
      !isRecord(payload)
      || typeof payload.full_name !== "string"
      || typeof payload.email !== "string"
      || !Array.isArray(payload.items)
      || payload.items.length < 1
      || payload.items.length > 50
    ) {
      return response({ error: "Required order details are invalid." }, 400, origin);
    }

    const phone = payload.phone;
    if (phone !== undefined && phone !== null && typeof phone !== "string") {
      return response({ error: "Phone must be a string or null." }, 400, origin);
    }

    const promotionCode = payload.promotion_code;
    if (
      promotionCode !== undefined
      && promotionCode !== null
      && typeof promotionCode !== "string"
    ) {
      return response({ error: "Promotion code must be a string or null." }, 400, origin);
    }

    const checkoutItems: CheckoutItem[] = [];
    for (const value of payload.items) {
      if (
        !isRecord(value)
        || typeof value.quantity !== "number"
        || !Number.isInteger(value.quantity)
        || value.quantity < 1
        || value.quantity > 100
      ) {
        return response({ error: "An order item is invalid." }, 400, origin);
      }

      if (
        Object.keys(value).length !== 2
        || !("product_slug" in value)
        || !("quantity" in value)
      ) {
        return response({ error: "An order item is invalid." }, 400, origin);
      }

      if (
        typeof value.product_slug !== "string"
        || !PRODUCT_SLUG_PATTERN.test(value.product_slug)
      ) {
        return response({ error: "An order item is invalid." }, 400, origin);
      }
      checkoutItems.push({ product_slug: value.product_slug, quantity: value.quantity });
    }

    const productSlugs = [...new Set(checkoutItems.map((item) => item.product_slug))];
    const productIds = await resolveProductIdsBySlug(productSlugs);
    if (!productIds) {
      return response({ error: "Checkout is temporarily unavailable." }, 503, origin);
    }

    const rpcItems: JsonRecord[] = [];
    for (const item of checkoutItems) {
      const productId = productIds.get(item.product_slug);
      if (!productId) {
        return response({ error: "Order details or promotion are invalid." }, 422, origin);
      }
      rpcItems.push({ product_id: productId, quantity: item.quantity });
    }

    const orderResponse = await callRpc("create_guest_order", {
      p_full_name: payload.full_name,
      p_email: payload.email,
      p_phone: phone ?? null,
      p_items: rpcItems,
      p_promotion_code: promotionCode ?? null,
    });

    if (!orderResponse.ok) {
      if (orderResponse.status >= 500) {
        console.error("Guest order RPC failed:", orderResponse.status);
        return response({ error: "The order could not be completed." }, 502, origin);
      }
      return response({ error: "Order details or promotion are invalid." }, 422, origin);
    }

    const order: unknown = await orderResponse.json();
    if (!isRecord(order)) {
      console.error("Guest order RPC returned an unexpected response.");
      return response({ error: "The order could not be completed." }, 502, origin);
    }

    return response({ order }, 201, origin);
  } catch (error) {
    if (error instanceof DOMException && error.name === "TimeoutError") {
      return response({ error: "Checkout is temporarily unavailable." }, 503, origin);
    }
    console.error("Guest checkout request failed.");
    return response({ error: "Checkout is temporarily unavailable." }, 503, origin);
  }
});
