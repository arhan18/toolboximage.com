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
