import { NextRequest } from 'next/server';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const { n8nWebhook, payload } = await req.json();
    if (!n8nWebhook) return new Response(JSON.stringify({ error: 'Missing n8nWebhook' }), { status: 400 });

    const res = await fetch(n8nWebhook, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (!res.ok) {
      const text = await res.text();
      return new Response(JSON.stringify({ error: `n8n responded ${res.status}`, body: text }), { status: 502 });
    }

    const data = await res.text();
    return new Response(JSON.stringify({ status: 'ok', n8n: data.slice(0, 500) }), { status: 200 });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err?.message ?? 'Unknown error' }), { status: 500 });
  }
}
