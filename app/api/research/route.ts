import { NextRequest } from 'next/server';
import { extractKeywordsFromTitles, fetchChannelUploads, searchRelated } from '@/lib/youtube';
import { heuristicSynthesis, synthesizeWithLLM, type ResearchOutput } from '@/lib/ai';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const { apiKey, channelId, openaiKey } = await req.json();
    if (!apiKey || !channelId) {
      return new Response(JSON.stringify({ error: 'Missing apiKey or channelId' }), { status: 400 });
    }

    const uploads = await fetchChannelUploads({ apiKey, channelId });
    const sampledTitles = uploads.slice(0, 10).map(v => v.title).filter(Boolean);
    const channelKeywords = extractKeywordsFromTitles(sampledTitles, 15);

    const relatedQueriesCandidates = await Promise.all(channelKeywords.slice(0, 6).map(async (kw) => {
      const results = await searchRelated({ apiKey, q: kw, max: 5 });
      return results.map(r => r.title).slice(0, 3);
    }));
    const relatedQueries = Array.from(new Set(relatedQueriesCandidates.flat()))
      .map((t) => t.replace(/[^a-zA-Z0-9\s]/g, '').toLowerCase())
      .filter(Boolean)
      .slice(0, 15);

    const prompt = JSON.stringify({
      schema: {
        insights: ["string"],
        ideas: [{
          keyword: "string",
          title: "string",
          description: "string",
          tags: ["string"],
          outline: ["string"],
          estimatedDemand: "low|medium|high",
          competition: "low|medium|high",
        }],
        basedOn: { channelKeywords: ["string"], sampledTitles: ["string"], relatedQueries: ["string"] }
      },
      inputs: { channelKeywords, sampledTitles, relatedQueries },
      instructions: "Generate 6-8 high-quality YouTube video ideas with titles, descriptions, tags and outlines. Be pragmatic and specific."
    });

    let output: ResearchOutput;
    if (openaiKey && typeof openaiKey === 'string' && openaiKey.startsWith('sk-')) {
      try {
        output = await synthesizeWithLLM({ openaiKey, prompt });
      } catch {
        output = heuristicSynthesis({ channelKeywords, sampledTitles, relatedQueries });
      }
    } else {
      output = heuristicSynthesis({ channelKeywords, sampledTitles, relatedQueries });
    }

    return new Response(JSON.stringify(output), { status: 200, headers: { 'Content-Type': 'application/json' } });
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err?.message ?? 'Unknown error' }), { status: 500 });
  }
}
