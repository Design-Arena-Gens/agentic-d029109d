"use client";

export default function Results({ result, onDispatch, loading }: { result: any; onDispatch: ()=>Promise<void>; loading: boolean; }) {
  if (!result) {
    return <div className="small">No research yet. Run research to generate topic ideas, titles, tags, and descriptions. You can then send to n8n via webhook.</div>;
  }

  return (
    <div>
      <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', gap: 8 }}>
        <div>
          <div style={{ fontWeight: 700 }}>Research Output</div>
          <div className="small">Source: YouTube Data API + heuristic/LLM synthesis</div>
        </div>
        <button className="button secondary" onClick={onDispatch} disabled={loading}>Send to n8n</button>
      </div>
      <hr />

      <div style={{ display:'grid', gap: 16 }}>
        {result?.insights && (
          <div>
            <div style={{ fontWeight:700, marginBottom: 6 }}>Key Insights</div>
            <ul>
              {result.insights.map((s: string, i: number) => (
                <li key={i} className="small">? {s}</li>
              ))}
            </ul>
          </div>
        )}

        {Array.isArray(result?.ideas) && result.ideas.length > 0 && (
          <div>
            <div style={{ fontWeight:700, marginBottom: 6 }}>Content Ideas</div>
            <div style={{ display:'grid', gap: 12 }}>
              {result.ideas.map((idea: any, i: number) => (
                <div key={i} className="card" style={{ padding: 12 }}>
                  <div style={{ fontWeight:700 }}>{idea.title}</div>
                  <div className="small">Keyword: <span className="mono">{idea.keyword}</span></div>
                  <div className="small">Estimated Demand: {idea.estimatedDemand}</div>
                  <div className="small">Competition: {idea.competition}</div>
                  <div className="small" style={{ marginTop: 8 }}>Description:</div>
                  <div className="small">{idea.description}</div>
                  {Array.isArray(idea.tags) && idea.tags.length > 0 && (
                    <div className="small" style={{ marginTop: 8 }}>Tags: {idea.tags.map((t:string)=>`#${t}`).join(' ')}</div>
                  )}
                  {Array.isArray(idea.outline) && idea.outline.length > 0 && (
                    <div style={{ marginTop: 8 }}>
                      <div className="small">Outline:</div>
                      <ul>
                        {idea.outline.map((o:string, j:number)=> <li key={j} className="small">? {o}</li>)}
                      </ul>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div>
          <div style={{ fontWeight:700, marginBottom: 6 }}>Raw</div>
          <pre className="small mono">{JSON.stringify(result, null, 2)}</pre>
        </div>
      </div>
    </div>
  );
}
