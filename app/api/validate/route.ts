import { NextRequest } from 'next/server';
import { fetchChannelUploads } from '@/lib/youtube';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const { apiKey, channelId } = await req.json();
    if (!apiKey || !channelId) return new Response(JSON.stringify({ ok: false, error: 'Missing apiKey or channelId' }), { status: 400 });
    const uploads = await fetchChannelUploads({ apiKey, channelId });
    return new Response(JSON.stringify({ ok: true, count: uploads.length }), { status: 200 });
  } catch (err: any) {
    return new Response(JSON.stringify({ ok: false, error: err?.message ?? 'Unknown error' }), { status: 500 });
  }
}
