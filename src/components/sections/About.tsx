"use client";

import { useEffect, useRef, useState } from "react";
import { CERTIFICATIONS, EDUCATION, PROFILE } from "@/lib/data";
import { prefersReducedMotion } from "@/lib/hooks";

function IdCard() {
  const rigRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);

  // Damped pendulum: pointer velocity → angular kick, spring back to 0, idle sway.
  useEffect(() => {
    const rig = rigRef.current;
    if (!rig || prefersReducedMotion()) return;
    let angle = 0;
    let vel = 0;
    let lastX: number | null = null;
    let lastT = 0;
    let idle = 0;
    let raf = 0;
    let running = true;

    const onMove = (e: PointerEvent) => {
      const now = performance.now();
      if (lastX !== null) {
        const dt = Math.max(16, now - lastT);
        const vx = (e.clientX - lastX) / dt; // px per ms
        const r = rig.getBoundingClientRect();
        const near = Math.abs(e.clientY - (r.top + r.height / 2)) < r.height && Math.abs(e.clientX - (r.left + r.width / 2)) < r.width * 1.6;
        if (near) vel += vx * 0.9;
      }
      lastX = e.clientX;
      lastT = now;
      idle = 0;
    };

    const tick = (t: number) => {
      if (!running) return;
      idle += 1;
      const sway = idle > 90 ? Math.sin(t / 1400) * 1.6 : 0;
      const force = -0.045 * (angle - sway);
      vel = (vel + force) * 0.93;
      angle = Math.max(-24, Math.min(24, angle + vel));
      rig.style.transform = `rotate(${angle.toFixed(3)}deg)`;
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting;
      if (running) raf = requestAnimationFrame(tick);
      else cancelAnimationFrame(raf);
    });
    io.observe(rig);
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  const strap = `${PROFILE.name.toUpperCase()} · ${PROFILE.role.toUpperCase()} · `;
  const master = EDUCATION.find((e) => e.title.startsWith("Master"));

  return (
    <div className="lan">
      <div ref={rigRef} className="lan-rig">
        <div className="lan-strap" aria-hidden>
          <div className="lan-strap-text">
            <span>{strap.repeat(4)}</span>
            <span>{strap.repeat(4)}</span>
          </div>
        </div>
        <div className="lan-clip" aria-hidden>
          <span />
        </div>
        <div
          className={`idc ${flipped ? "is-flipped" : ""}`}
          role="button"
          tabIndex={0}
          aria-pressed={flipped}
          aria-label={`Developer ID card for ${PROFILE.name}. Press to flip.`}
          onClick={() => setFlipped((f) => !f)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setFlipped((f) => !f);
            }
          }}
        >
          <div className="idc-inner">
            <div className="idc-face idc-front">
              <div className="idc-band">
                <span>DEVELOPER ID</span>
                <span className="idc-dot" />
              </div>
              <div className="idc-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="portrait-bust.jpg" alt={`Portrait of ${PROFILE.name}`} width={128} height={156} />
              </div>
              <p className="idc-name">{PROFILE.name}</p>
              <p className="idc-role">{PROFILE.role}</p>
              <dl className="idc-rows">
                <div>
                  <dt>Dept.</dt>
                  <dd>DevOps</dd>
                </div>
                <div>
                  <dt>Base</dt>
                  <dd>{PROFILE.location}</dd>
                </div>
                <div>
                  <dt>Cert.</dt>
                  <dd>AZ-204</dd>
                </div>
              </dl>
              <div className="idc-foot">
                <div className="idc-barcode" aria-hidden />
                <div className="idc-holo" aria-hidden />
              </div>
            </div>
            <div className="idc-face idc-back">
              <div className="idc-band">
                <span>WHAT I AM</span>
              </div>
              <ul className="idc-list">
                <li>{PROFILE.role}, 6+ years in DevOps</li>
                <li>{master?.title}, University of Windsor</li>
                <li>Kubernetes &amp; OpenShift at scale with Helm</li>
                <li>{CERTIFICATIONS[0].title}</li>
                <li>50% faster deployments with CI/CD</li>
              </ul>
              <div className="idc-sign">
                <span className="idc-sig">{PROFILE.name}</span>
                <span className="idc-sig-line" />
              </div>
              <p className="idc-found">If found, say hello · {PROFILE.email}</p>
            </div>
          </div>
        </div>
      </div>
      <p className="lan-hint" aria-hidden>
        Hover or tap to flip
      </p>
    </div>
  );
}

export default function About() {
  const master = EDUCATION.find((e) => e.title.startsWith("Master"));
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="wrap about-grid">
        <div className="about-left">
          <p className="tag rv">01 — About</p>
          <h2 id="about-title" className="h-sec about-h">
            <span className="rv-mask">
              <span>
                Hi, I&apos;m <em>{PROFILE.name}.</em>
              </span>
            </span>
          </h2>
          <p className="about-p rv" style={{ ["--i" as string]: 1 }}>
            {PROFILE.resumeSummary}
          </p>
          <p className="about-p about-p2 rv" style={{ ["--i" as string]: 2 }}>
            {PROFILE.extraLine}
          </p>
          <div className="about-btns rv" style={{ ["--i" as string]: 3 }}>
            {PROFILE.resume && (
              <a href={PROFILE.resume} download className="btn btn-primary">
              Résumé ↓
            </a>
            )}
            {PROFILE.github && (
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                GitHub ↗
              </a>
            )}
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              LinkedIn ↗
            </a>
          </div>
        </div>

        <IdCard />

        <aside className="about-right" aria-label="Quick facts">
          <p className="tag rv">Quick facts</p>
          <dl className="facts">
            {[
              ["Location", PROFILE.location],
              ["Education", `${master?.title}, ${master?.place.split(",")[0]}`],
              ["Current role", "Senior Consultant, DevOps, CIBC"],
              ["Status", PROFILE.workEligibility],
              ["Email", PROFILE.email],
            ].map(([k, v], i) => (
              <div key={k} className="fact rv" style={{ ["--i" as string]: i }}>
                <dt>{k}</dt>
                <dd>{k === "Email" ? <a href={`mailto:${v}`}>{v}</a> : v}</dd>
              </div>
            ))}
          </dl>
          <blockquote className="about-quote rv">
            “Scalable, containerized solutions, from on-premises OpenShift to Microsoft Azure.”
          </blockquote>
        </aside>
      </div>

      <style>{`
        .about-grid{display:grid;grid-template-columns:minmax(0,1fr) 320px minmax(0,1fr);gap:clamp(24px,3.5vw,56px);align-items:stretch}
        .about-h{font-size:clamp(40px,5vw,72px)}
        .about-p{margin-top:24px;color:var(--ink-2);font-size:16.5px;line-height:1.65}
        .about-p2{margin-top:14px;color:var(--mute);font-size:15px}
        .about-btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
        .about-right{display:flex;flex-direction:column;padding-top:6px}
        .facts{margin:18px 0 0}
        .fact{display:grid;grid-template-columns:110px minmax(0,1fr);gap:12px;padding:14px 0;border-bottom:1px solid var(--line);font-size:15px}
        .fact dt{font-family:var(--font-mono);font-size:11.5px;letter-spacing:.06em;text-transform:uppercase;color:var(--mute);padding-top:3px}
        .fact dd{margin:0;overflow-wrap:anywhere}
        .fact dd a{text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--faint)}
        .about-quote{margin:auto 0 0;padding-top:28px;font-family:var(--font-serif);font-style:italic;font-size:clamp(22px,2vw,28px);line-height:1.25;color:var(--ink-2)}

        .lan{position:relative;display:flex;flex-direction:column;align-items:center;margin-top:calc(var(--section-pad) * -1)}
        .lan-rig{display:flex;flex-direction:column;align-items:center;transform-origin:50% 0;will-change:transform}
        .lan-strap{width:30px;height:calc(var(--section-pad) + 56px);background:#1b1b1b;border-radius:0 0 4px 4px;overflow:hidden;position:relative;box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}
        .lan-strap-text{position:absolute;left:50%;top:0;writing-mode:vertical-rl;transform:translateX(-50%);font-family:var(--font-mono);font-size:9px;letter-spacing:.2em;color:rgba(255,255,255,.7);white-space:nowrap;animation:strap 14s linear infinite;display:flex;flex-direction:column}
        @keyframes strap{to{transform:translate(-50%,-50%)}}
        .lan-clip{width:22px;height:26px;margin-top:-2px;border-radius:4px 4px 8px 8px;background:linear-gradient(90deg,#9a9a9a,#e6e6e6 45%,#8c8c8c);box-shadow:0 2px 4px rgba(0,0,0,.25);display:grid;place-items:end center;padding-bottom:4px}
        .lan-clip span{width:8px;height:8px;border-radius:50%;background:#555;box-shadow:inset 0 1px 1px rgba(0,0,0,.5)}
        .lan-hint{margin-top:18px;font-family:var(--font-mono);font-size:11px;letter-spacing:.06em;color:var(--faint);text-transform:uppercase}

        .idc{width:300px;height:404px;margin-top:-6px;perspective:1200px;cursor:pointer;border-radius:22px}
        .idc-inner{position:relative;width:100%;height:100%;transform-style:preserve-3d;transition:transform 1s var(--ease)}
        @media (hover:hover){.idc:hover .idc-inner{transform:rotateY(180deg)}}
        .idc.is-flipped .idc-inner{transform:rotateY(180deg)}
        @media (hover:hover){.idc.is-flipped:hover .idc-inner{transform:rotateY(0)}}
        .idc-face{position:absolute;inset:0;border-radius:22px;background:#fff;box-shadow:var(--hairline),var(--shadow-soft);backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden;display:flex;flex-direction:column;align-items:center}
        .idc-back{transform:rotateY(180deg);align-items:stretch}
        .idc-band{width:100%;height:44px;background:var(--fill);color:var(--on-fill);display:flex;align-items:center;justify-content:space-between;padding:0 18px;font-family:var(--font-mono);font-size:11px;letter-spacing:.18em}
        .idc-dot{width:7px;height:7px;border-radius:50%;background:#fff;opacity:.8}
        .idc-photo{margin-top:20px;width:128px;height:156px;border-radius:16px;padding:3px;background:linear-gradient(160deg,#d9d9d9,#6f6f6f 60%,#cfcfcf);box-shadow:0 0 0 6px rgba(30,35,22,.04),0 18px 40px -16px rgba(30,35,22,.45)}
        .idc-photo img{width:100%;height:100%;object-fit:cover;border-radius:13px;transition:transform .8s var(--ease)}
        .idc:hover .idc-photo img{transform:scale(1.06)}
        .idc-photo{overflow:hidden}
        .idc-name{margin-top:14px;font-weight:700;font-size:21px;letter-spacing:-.03em;line-height:1.1}
        .idc-role{font-size:13px;color:var(--mute)}
        .idc-rows{width:100%;padding:0 22px;margin:12px 0 0;font-size:12px}
        .idc-rows div{display:flex;justify-content:space-between;padding:4px 0;border-top:1px dashed var(--line)}
        .idc-rows dt{font-family:var(--font-mono);color:var(--mute);font-size:10.5px;letter-spacing:.06em;text-transform:uppercase}
        .idc-rows dd{margin:0;font-weight:500}
        .idc-foot{margin-top:auto;width:100%;display:flex;justify-content:space-between;align-items:center;padding:0 22px 16px}
        .idc-barcode{width:130px;height:26px;background:repeating-linear-gradient(90deg,#111 0 2px,transparent 2px 4px,#111 4px 5px,transparent 5px 8px,#111 8px 11px,transparent 11px 12px)}
        .idc-holo{width:34px;height:34px;border-radius:50%;background:conic-gradient(from 0deg,#e9e9e9,#9d9d9d,#f7f7f7,#7d7d7d,#dcdcdc,#a8a8a8,#e9e9e9);box-shadow:inset 0 0 0 1px rgba(0,0,0,.08);animation:holo 6s linear infinite}
        @keyframes holo{to{transform:rotate(360deg)}}
        .idc-list{list-style:none;margin:0;padding:22px 22px 0;display:flex;flex-direction:column;gap:12px;font-size:13.5px;line-height:1.35}
        .idc-list li{display:flex;gap:10px}
        .idc-list li::before{content:"";flex:none;width:6px;height:6px;margin-top:6px;border-radius:50%;background:var(--ink)}
        .idc-sign{margin-top:auto;padding:0 22px}
        .idc-sig{font-family:var(--font-serif);font-style:italic;font-size:30px;line-height:1}
        .idc-sig-line{display:block;height:1px;background:var(--ink);opacity:.4;margin-top:2px}
        .idc-found{padding:10px 22px 18px;font-family:var(--font-mono);font-size:9.5px;color:var(--mute);letter-spacing:.03em;overflow-wrap:anywhere}

        @media (max-width:1100px){
          .about-grid{grid-template-columns:minmax(0,1fr) 320px}
          .about-right{grid-column:1 / -1}
          .about-quote{margin-top:8px}
        }
        @media (max-width:760px){
          .about-grid{grid-template-columns:minmax(0,1fr)}
          .lan{margin-top:0;order:-1}
          .lan-strap{height:72px}
        }
      `}</style>
    </section>
  );
}
