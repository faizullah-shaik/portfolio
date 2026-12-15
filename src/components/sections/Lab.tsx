"use client";

import { CHAT_URL, LAB, LEARNING } from "@/lib/data";
import SectionHead from "@/components/ui/SectionHead";
import { openChat } from "@/components/ChatAssistant";

export default function Lab() {
  // The assistant card only claims "Live" once the chat Worker is configured for this build.
  const projects = LAB.map((p) => (p.demo === "chat" && !CHAT_URL ? { ...p, status: "Building" as const, demo: null } : p));

  return (
    <section id="lab" className="section lab" aria-labelledby="lab-title">
      <div className="wrap">
        <SectionHead index="04" label="Lab" title="Building toward" accent="AI." id="lab-title" />
        <p className="lab-lead rv">
          Outside the day job I build with Python, machine learning and LLMs: the same pipelines-and-platforms mindset,
          pointed at models.
        </p>

        <ol className="lab-grid">
          {projects.map((p, i) => (
            <li key={p.id} className="lab-card rv" style={{ ["--i" as string]: i }}>
              <div className="lab-top">
                <span className="lab-idx">{String(i + 1).padStart(2, "0")}</span>
                <span className={`lab-status is-${p.status === "Live" ? "live" : p.status === "Building" ? "wip" : "own"}`}>
                  {p.status === "Live" && <i aria-hidden />}
                  {p.status}
                </span>
              </div>
              <h3 className="lab-title">{p.title}</h3>
              <p className="lab-desc">{p.description}</p>
              <ul className="lab-stack" aria-label="Stack">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <div className="lab-actions">
                {p.demo === "chat" && (
                  <button type="button" className="btn btn-primary" onClick={() => openChat()}>
                    Try it ✦
                  </button>
                )}
                {p.repo && (
                  <a className="btn btn-ghost" href={p.repo} target="_blank" rel="noopener noreferrer">
                    Code ↗
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="lab-learning rv">
          <span className="lab-learning-label">Learning now</span>
          <ul>
            {LEARNING.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
        </div>
      </div>

      <style>{`
        .lab-lead{max-width:640px;margin-top:20px;color:var(--ink-2);font-size:17px;line-height:1.55}
        .lab-grid{list-style:none;padding:0;margin:44px 0 0;display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px}
        .lab-card{position:relative;display:flex;flex-direction:column;background:#fff;border-radius:24px;padding:24px;box-shadow:var(--hairline);transition:transform .6s var(--ease),box-shadow .6s var(--ease);overflow:hidden}
        .lab-card::after{content:"";position:absolute;inset:auto -40% -60% auto;width:220px;height:220px;border-radius:50%;background:radial-gradient(circle,rgba(85,107,47,.14),transparent 70%);transition:transform .8s var(--ease);pointer-events:none}
        .lab-card:hover{transform:translateY(-4px);box-shadow:var(--hairline),var(--shadow-soft)}
        .lab-card:hover::after{transform:translate(-40px,-40px) scale(1.3)}
        .lab-top{display:flex;justify-content:space-between;align-items:center}
        .lab-idx{font-family:var(--font-mono);font-size:12px;color:var(--mute)}
        .lab-status{display:inline-flex;align-items:center;gap:6px;font-family:var(--font-mono);font-size:10.5px;letter-spacing:.06em;text-transform:uppercase;padding:4px 10px;border-radius:999px;background:var(--paper);color:var(--ink-2)}
        .lab-status.is-live{background:var(--fill);color:var(--on-fill)}
        .lab-status.is-live i{width:6px;height:6px;border-radius:50%;background:#9fd16a;box-shadow:0 0 0 0 rgba(159,209,106,.7);animation:labPulse 2s infinite}
        @keyframes labPulse{70%{box-shadow:0 0 0 7px rgba(159,209,106,0)}100%{box-shadow:0 0 0 0 rgba(159,209,106,0)}}
        .lab-title{margin-top:18px;font-size:clamp(22px,2.1vw,28px);font-weight:700;letter-spacing:-.04em;line-height:1.1}
        .lab-desc{margin-top:10px;color:var(--ink-2);font-size:15px;line-height:1.5;flex:1}
        .lab-stack{list-style:none;padding:0;margin:16px 0 0;display:flex;flex-wrap:wrap;gap:6px}
        .lab-stack li{font-family:var(--font-mono);font-size:11px;padding:4px 9px;border-radius:8px;background:var(--paper);color:var(--ink-2)}
        .lab-actions{display:flex;gap:8px;margin-top:18px;min-height:0}
        .lab-actions:empty{display:none}
        .lab-learning{display:flex;flex-wrap:wrap;align-items:center;gap:12px;margin-top:28px}
        .lab-learning-label{font-family:var(--font-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}
        .lab-learning ul{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:6px}
        .lab-learning li{font-size:13px;padding:6px 12px;border-radius:999px;box-shadow:inset 0 0 0 1px var(--line);background:var(--card)}
      `}</style>
    </section>
  );
}
