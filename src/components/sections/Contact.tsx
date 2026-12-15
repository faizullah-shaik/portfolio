"use client";

import BuildStamp from "@/components/ui/BuildStamp";
import { useState } from "react";
import { PROFILE } from "@/lib/data";
import { scrollToTarget } from "@/lib/scroll";

function HopLine({ text }: { text: string }) {
  return (
    <span className="hop-line" aria-hidden>
      {Array.from(text).map((ch, i) =>
        ch === " " ? (
          <span key={i} className="hop-sp">
            {" "}
          </span>
        ) : (
          <span
            key={i}
            className="hop"
            onMouseEnter={(e) => {
              const el = e.currentTarget;
              el.classList.remove("is-hop");
              void el.offsetWidth;
              el.classList.add("is-hop");
            }}
          >
            {ch}
          </span>
        ),
      )}
    </span>
  );
}

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = PROFILE.email;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const year = new Date().getFullYear();
  const badge = "SAY HELLO · SAY HELLO · SAY HELLO · ";

  return (
    <>
      <section id="contact" className="section contact" aria-labelledby="contact-title">
        <div className="wrap">
          <p className="tag rv">08 — Contact</p>
          <h2 id="contact-title" className="ct-h">
            <span className="sr-only">Let&apos;s build something together.</span>
            <HopLine text="Let's build" />
            <span className="ct-h2">
              <HopLine text="something" /> <em>together.</em>
            </span>
          </h2>

          <div className="ct-row">
            <div className="ct-main">
              <div className="ct-mail-row">
                <a href={`mailto:${PROFILE.email}`} className="ct-mail">
                  {PROFILE.email}
                </a>
                <button className="ct-copy" onClick={copy}>
                  {copied ? "Copied ✓" : "Copy"}
                </button>
                <span className="sr-only" aria-live="polite">
                  {copied ? "Email address copied" : ""}
                </span>
              </div>
              <ul className="ct-links">
                {PROFILE.phone && PROFILE.phoneHref && (
                  <li>
                    <a href={PROFILE.phoneHref}>{PROFILE.phone}</a>
                  </li>
                )}
                {PROFILE.github && (
                  <li>
                    <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                      GitHub ↗
                    </a>
                  </li>
                )}
                <li>
                  <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn ↗
                  </a>
                </li>
                {PROFILE.resume && (
                  <li>
                    <a href={PROFILE.resume} download>
                      Résumé ↓
                    </a>
                  </li>
                )}
              </ul>
            </div>

            <a href={`mailto:${PROFILE.email}`} className="ct-badge" aria-label={`Say hello by email to ${PROFILE.email}`}>
              <svg viewBox="0 0 200 200" aria-hidden>
                <defs>
                  <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
                </defs>
                <text>
                  <textPath href="#badge-circle">{badge}</textPath>
                </text>
              </svg>
              <span className="ct-badge-dot" aria-hidden>↗</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="foot">
        <div className="wrap foot-in">
          <span>
            © {year} {PROFILE.fullName}
          </span>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToTarget("top");
            }}
          >
            Back to top ↑
          </a>
          <BuildStamp />
        </div>
      </footer>

      <style>{`
        .contact{padding-bottom:clamp(64px,10vh,120px)}
        .ct-h{margin-top:22px;font-weight:800;font-size:clamp(48px,10.5vw,168px);letter-spacing:-.06em;line-height:.92}
        .hop-line{display:inline}
        .ct-h2{display:block}
        .ct-h em{font-family:var(--font-serif);font-style:italic;font-weight:400;color:var(--olive);letter-spacing:-.03em}
        .hop{display:inline-block;transition:color .3s}
        .hop.is-hop{animation:hop .6s var(--ease)}
        @keyframes hop{0%{transform:none}35%{transform:translateY(-.16em)}70%{transform:translateY(.02em)}100%{transform:none}}
        .ct-row{display:flex;justify-content:space-between;align-items:flex-end;gap:32px;margin-top:clamp(40px,7vh,80px);flex-wrap:wrap}
        .ct-main{min-width:0}
        .ct-mail-row{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
        .ct-mail{font-size:clamp(22px,3.4vw,46px);font-weight:600;letter-spacing:-.035em;text-decoration:underline;text-underline-offset:.18em;text-decoration-thickness:2px;overflow-wrap:anywhere}
        .ct-copy{height:34px;padding:0 14px;border-radius:999px;box-shadow:inset 0 0 0 1px rgba(30,35,22,.2);font-family:var(--font-mono);font-size:12px;transition:background .4s var(--ease),color .4s var(--ease)}
        .ct-copy:hover{background:var(--fill);color:var(--on-fill)}
        .ct-links{list-style:none;padding:0;margin:22px 0 0;display:flex;flex-wrap:wrap;gap:8px 22px;font-size:16px}
        .ct-links a{color:var(--ink-2);border-bottom:1px solid var(--faint);padding-bottom:2px;transition:color .3s,border-color .3s}
        .ct-links a:hover{color:var(--ink);border-color:var(--ink)}
        .ct-badge{position:relative;width:150px;height:150px;flex:none;display:grid;place-items:center}
        .ct-badge svg{position:absolute;inset:0;width:100%;height:100%;animation:spin 18s linear infinite;font-family:var(--font-mono);font-size:15.5px;letter-spacing:.2em;fill:var(--ink)}
        @keyframes spin{to{transform:rotate(360deg)}}
        .ct-badge-dot{width:58px;height:58px;border-radius:50%;background:var(--fill);color:var(--on-fill);display:grid;place-items:center;font-size:22px;transition:transform .6s var(--ease)}
        .ct-badge:hover .ct-badge-dot{transform:rotate(45deg) scale(1.08)}
        .foot{border-top:1px solid var(--line);padding-bottom:72px}
        .foot-in{display:flex;justify-content:space-between;gap:16px;flex-wrap:wrap;padding-block:26px;font-family:var(--font-mono);font-size:12px;color:var(--mute)}
        .foot-in a:hover{color:var(--ink)}
      `}</style>
    </>
  );
}
