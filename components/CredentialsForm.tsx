"use client";

import { Dispatch, SetStateAction } from 'react';

export default function CredentialsForm({
  apiKey,
  setApiKey,
  channelId,
  setChannelId,
  n8nWebhook,
  setN8nWebhook,
  openaiKey,
  setOpenaiKey,
  onResearch,
  loading,
}: {
  apiKey: string;
  setApiKey: Dispatch<SetStateAction<string>>;
  channelId: string;
  setChannelId: Dispatch<SetStateAction<string>>;
  n8nWebhook: string;
  setN8nWebhook: Dispatch<SetStateAction<string>>;
  openaiKey: string;
  setOpenaiKey: Dispatch<SetStateAction<string>>;
  onResearch: () => Promise<void>;
  loading: boolean;
}) {
  return (
    <div>
      <div className="row">
        <div>
          <label className="label" htmlFor="apiKey">YouTube API Key</label>
          <input id="apiKey" className="input mono" type="password" placeholder="AIza..." value={apiKey} onChange={e=>setApiKey(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="channelId">Channel ID</label>
          <input id="channelId" className="input mono" placeholder="UCxxxxxxxxxxxxxxxx" value={channelId} onChange={e=>setChannelId(e.target.value)} />
        </div>
      </div>
      <div className="row two" style={{ marginTop: 12 }}>
        <div>
          <label className="label" htmlFor="n8nWebhook">n8n Webhook URL</label>
          <input id="n8nWebhook" className="input mono" placeholder="https://n8n.example.com/webhook/xyz" value={n8nWebhook} onChange={e=>setN8nWebhook(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="openaiKey">OpenAI API Key (optional)</label>
          <input id="openaiKey" className="input mono" type="password" placeholder="sk-..." value={openaiKey} onChange={e=>setOpenaiKey(e.target.value)} />
        </div>
      </div>

      <div style={{ display:'flex', gap: 8, marginTop: 16 }}>
        <button className="button" onClick={onResearch} disabled={loading || !apiKey || !channelId}>
          {loading ? 'Researching?' : 'Research Topics'}
        </button>
      </div>
    </div>
  );
}
