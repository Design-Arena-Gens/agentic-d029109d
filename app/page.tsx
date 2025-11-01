"use client";

import { useCallback, useMemo, useState } from 'react';
import CredentialsForm from '@/components/CredentialsForm';
import Results from '@/components/Results';

export default function HomePage() {
  const [apiKey, setApiKey] = useState('');
  const [channelId, setChannelId] = useState('');
  const [n8nWebhook, setN8nWebhook] = useState('');
  const [openaiKey, setOpenaiKey] = useState('');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const creds = useMemo(() => ({ apiKey, channelId, n8nWebhook, openaiKey }), [apiKey, channelId, n8nWebhook, openaiKey]);

  const onResearch = useCallback(async () => {
    setLoading(true); setError(null); setResult(null);
    try {
      const res = await fetch('/api/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(creds),
      });
      if (!res.ok) throw new Error(`Research failed (${res.status})`);
      const data = await res.json();
      setResult(data);
    } catch (err: any) {
      setError(err?.message ?? 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [creds]);

  const onDispatch = useCallback(async () => {
    if (!result) return;
    setLoading(true); setError(null);
    try {
      const res = await fetch('/api/dispatch', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ n8nWebhook, payload: result }),
      });
      if (!res.ok) throw new Error(`Dispatch failed (${res.status})`);
      const data = await res.json();
      alert(`Sent to n8n: ${data?.status ?? 'ok'}`);
    } catch (err: any) {
      setError(err?.message ?? 'Unknown error');
    } finally {
      setLoading(false);
    }
  }, [n8nWebhook, result]);

  return (
    <div className="container">
      <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom: 16 }}>
        <div style={{ fontSize: 18, fontWeight: 800 }}>n8n YouTube Research Agent</div>
        <span className="badge">Serverless</span>
        <span className="badge">Next.js</span>
        <span className="badge">YouTube Data API</span>
      </div>

      <div className="card" style={{ marginBottom: 16 }}>
        <CredentialsForm
          apiKey={apiKey}
          setApiKey={setApiKey}
          channelId={channelId}
          setChannelId={setChannelId}
          n8nWebhook={n8nWebhook}
          setN8nWebhook={setN8nWebhook}
          openaiKey={openaiKey}
          setOpenaiKey={setOpenaiKey}
          onResearch={onResearch}
          loading={loading}
        />
      </div>

      {error && (
        <div className="card" style={{ borderColor:'#ef4444', marginBottom: 16 }}>
          <div style={{ color:'#ef4444', fontWeight:700 }}>Error</div>
          <div className="small mono">{error}</div>
        </div>
      )}

      <div className="card">
        <Results result={result} onDispatch={onDispatch} loading={loading} />
      </div>

      <div className="small" style={{ marginTop: 16 }}>
        Provide a YouTube Data API key and Channel ID. Optionally add an OpenAI key for richer analysis. Nothing is stored server-side; keys are sent only per-request.
      </div>
    </div>
  );
}
