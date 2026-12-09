import { CERTIFICATIONS } from "@/lib/data";

export default function Certifications() {
  const n = CERTIFICATIONS.length;
  return (
    <section id="certifications" className="section certs" aria-labelledby="certs-title">
      <div className="wrap certs-grid">
        <div className="certs-head">
          <p className="tag rv">04 — Certifications</p>
          <h2 id="certs-title" className="h-sec">
            <span className="rv-mask">
              <span>
                Always <em>learning.</em>
              </span>
            </span>
          </h2>
          <p className="certs-count rv">
            {n} certification{n === 1 ? "" : "s"} on record
          </p>
        </div>
        <ol className="certs-list">
          {CERTIFICATIONS.map((c, i) => (
            <li key={c.title} className="rv" style={{ ["--i" as string]: i }}>
              <div className="cert-row" tabIndex={0}>
                <span className="cert-num">{String(i + 1).padStart(2, "0")}</span>
                <span className="cert-title">{c.title}</span>
                <span className="cert-issuer">{c.issuer}</span>
                <span className="cert-arrow" aria-hidden>
                  ↗
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <style>{`
        .certs{background:#fff;border-block:1px solid var(--line)}
        .certs-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:clamp(24px,5vw,80px);align-items:start}
        .certs-head{position:sticky;top:110px}
        .certs-count{margin-top:18px;font-family:var(--font-mono);font-size:13px;color:var(--mute)}
        .certs-list{list-style:none;margin:0;padding:0;border-top:1px solid var(--line)}
        .cert-row{position:relative;display:grid;grid-template-columns:48px minmax(0,1fr) auto 24px;gap:16px;align-items:center;padding:28px 18px;border-bottom:1px solid var(--line);overflow:hidden;outline:none;border-radius:0}
        .cert-row::before{content:"";position:absolute;inset:0;background:var(--fill);transform:scaleX(0);transform-origin:0 50%;transition:transform .7s var(--ease);z-index:0}
        .cert-row:hover::before,.cert-row:focus-visible::before{transform:scaleX(1)}
        .cert-row>*{position:relative;z-index:1;transition:color .5s var(--ease)}
        .cert-row:hover>*,.cert-row:focus-visible>*{color:var(--on-fill)}
        .cert-num{font-family:var(--font-mono);font-size:12px;color:var(--mute)}
        .cert-title{font-size:clamp(20px,2.2vw,30px);font-weight:600;letter-spacing:-.03em;line-height:1.15}
        .cert-issuer{font-family:var(--font-mono);font-size:12px;color:var(--mute);text-transform:uppercase;letter-spacing:.06em}
        .cert-arrow{opacity:0;transform:translateX(-10px);transition:opacity .5s var(--ease),transform .5s var(--ease),color .5s}
        .cert-row:hover .cert-arrow,.cert-row:focus-visible .cert-arrow{opacity:1;transform:none}
        @media (max-width:820px){
          .certs-grid{grid-template-columns:minmax(0,1fr)}
          .certs-head{position:static}
          .cert-row{grid-template-columns:36px minmax(0,1fr) 20px}
          .cert-issuer{grid-column:2;grid-row:2;margin-top:-8px}
        }
      `}</style>
    </section>
  );
}
