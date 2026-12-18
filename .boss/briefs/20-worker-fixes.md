Rewrite the Cloudflare Worker below. Write ONE file at path `workers/text-to-image-worker/index.js` (plain ES module, no dependencies, no TypeScript).

Keep ALL existing behavior and structure exactly (same routes, same rate limit logic with KV, same AI call, same response headers and bodies, same error JSON shapes). Make ONLY these three fixes:

1. CORS: remove the wildcard `Access-Control-Allow-Origin: *`. Define `const ALLOWED_ORIGINS = ["https://toolboximage.com", "https://www.toolboximage.com", "http://localhost:4321", "http://127.0.0.1:4321"];`.
   - Build CORS headers per request from the request `Origin` header. If the origin is in ALLOWED_ORIGINS, set `Access-Control-Allow-Origin` to that exact origin, plus `Vary: Origin`, `Access-Control-Allow-Methods: POST, OPTIONS`, `Access-Control-Allow-Headers: Content-Type`, `Access-Control-Max-Age: 86400`. If the origin is missing or not allowed, set NO Access-Control-* headers (only `Vary: Origin`).
   - OPTIONS preflight: respond 204 with those headers (so a foreign origin gets no allow-origin).
   - On POST /api/generate: if an `Origin` header is present and not in ALLOWED_ORIGINS, return status 403 with JSON `{ "error": "Origin not allowed" }` BEFORE reading the body and before any KV or AI call. Requests with no Origin header continue as before.
2. Body handling: replace `await request.json()` with safe parsing.
   - If the `Content-Length` header is present and greater than 4096, return 413 JSON `{ "error": "Request too large" }`.
   - Read `await request.text()`; if its length is greater than 4096, return 413 with the same JSON.
   - Parse with JSON.parse inside try/catch; on failure return 400 JSON `{ "error": "Invalid JSON" }`.
   - If the parsed value is not a plain object (null, array, number, string), return 400 JSON `{ "error": "Invalid request body" }`.
3. Prompt length: after the existing prompt validation, if `prompt.trim().length > 500`, return 400 JSON `{ "error": "Prompt too long (max 500 characters)" }`. This check must run before the rate-limit KV read and before the AI call.

All JSON responses keep `Content-Type: application/json` plus the per-request CORS headers. Do not add comments longer than one line, do not log, do not add exports other than the default export.

Current file:

```js
export default {
  async fetch(request, env) {
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.method !== 'POST') {
      return new Response('Method not allowed', { status: 405, headers: corsHeaders });
    }

    const url = new URL(request.url);
    if (url.pathname !== '/api/generate') {
      return new Response('Not found', { status: 404, headers: corsHeaders });
    }

    const body = await request.json();
    const { prompt, width = 1024, height = 1024 } = body;

    if (!prompt || typeof prompt !== 'string' || !prompt.trim()) {
      return new Response(JSON.stringify({ error: 'Prompt is required' }), {
        status: 400,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // Rate limiting by IP
    const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
    const today = new Date().toISOString().slice(0, 10);
    const kvKey = `rate:${ip}:${today}`;

    const now = new Date();
    const midnight = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate() + 1));
    const ttl = Math.floor((midnight - now) / 1000);

    const currentStr = await env.RATE_LIMIT_KV.get(kvKey);
    const current = currentStr ? parseInt(currentStr, 10) : 0;

    if (current >= 10) {
      return new Response(JSON.stringify({ error: 'Daily limit exceeded' }), {
        status: 429,
        headers: {
          ...corsHeaders,
          'Content-Type': 'application/json',
          'X-RateLimit-Remaining': '0',
          'X-RateLimit-Reset': String(ttl),
        },
      });
    }

    await env.RATE_LIMIT_KV.put(kvKey, String(current + 1), { expirationTtl: ttl });

    let imageData;
    try {
      const result = await env.AI.run('@cf/black-forest-labs/flux-1-schnell', {
        prompt: prompt.trim(),
        num_steps: 4,
      });

      if (result instanceof ArrayBuffer) {
        imageData = new Uint8Array(result);
      } else if (result instanceof Uint8Array) {
        imageData = result;
      } else if (result && typeof result === 'object' && 'image' in result) {
        imageData = result.image;
      } else {
        throw new Error('Unexpected response format from AI run');
      }
    } catch (err) {
      await env.RATE_LIMIT_KV.put(kvKey, String(current), { expirationTtl: ttl });
      return new Response(JSON.stringify({ error: 'AI generation failed' }), {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    const remaining = 10 - current - 1;

    return new Response(imageData, {
      headers: {
        ...corsHeaders,
        'Content-Type': 'image/png',
        'X-RateLimit-Remaining': String(remaining),
        'X-RateLimit-Reset': String(ttl),
      },
    });
  },
};
```

Output only the file block.
