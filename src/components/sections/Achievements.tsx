"use client";

import { useEffect, useRef, useState } from "react";
import { ACHIEVEMENTS, type Achievement } from "@/lib/data";
import { prefersReducedMotion, useInView, useScrollProgress } from "@/lib/hooks";
import TechLogo from "@/components/ui/TechLogo";

function CountUp({ a, start }: { a: Achievement; start: boolean }) {
  const decimals = a.decimals ?? 0;
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (prefersReducedMotion()) return setV(a.value);
    let raf = 0;
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400);
      const eased = 1 - Math.pow(1 - k, 4); // easeOutQuart
      setV(a.value * eased);
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, a.value]);
  return (
    <span className="ac-num" aria-hidden>
      {a.prefix}
      {v.toFixed(decimals)}
      {a.suffix}
    </span>
  );
}

function Card({ a, i, n, near }: { a: Achievement; i: number; n: number; near: boolean }) {
  const [ref, seen] = useInView<HTMLLIElement>({ threshold: 0.4 });
  return (
    <li ref={ref} className={`ac-card ${near ? "is-near" : ""}`} style={{ ["--tint" as string]: a.tint }}>
      <div className="ac-top">
        <span className="ac-logo">
          <TechLogo name={a.logo} size={38} label="" />
        </span>
        <span className="ac-idx">
          {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
      </div>
      <div className="ac-bottom">
        <div className="ac-text">
          <p className="ac-label">{a.label}</p>
          <p className="ac-caption">{a.caption}</p>
          <p className="ac-detail">{a.detail}</p>
        </div>
        <CountUp a={a} start={seen} />
        <span className="sr-only">
          {a.prefix}
          {a.value.toFixed(a.decimals ?? 0)}
          {a.suffix}: {a.label}, {a.detail}
        </span>
      </div>
    </li>
  );
}

export default function Achievements() {
  const [pinRef, progress] = useScrollProgress<HTMLElement>("pinned");
  const trackRef = useRef<HTMLOListElement>(null);
  const [travel, setTravel] = useState(0);
  const [nearIdx, setNearIdx] = useState(0);

  // Section height = viewport + horizontal travel distance.
  useEffect(() => {
    const measure = () => {
      const t = trackRef.current;
      if (!t) return;
      setTravel(Math.max(0, t.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  // Which card is nearest the viewport centre?
  useEffect(() => {
    const t = trackRef.current;
    if (!t) return;
    const cx = window.innerWidth / 2;
    let best = 0;
    let bestD = Infinity;
    Array.from(t.children).forEach((c, i) => {
      if (!(c as HTMLElement).classList.contains("ac-card")) return;
      const r = c.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - cx);
      if (d < bestD) {
        bestD = d;
        best = i;
      }
    });
    setNearIdx(best);
  }, [progress, travel]);

  return (
    <section
      id="achievements"
      ref={pinRef}
      className="ac"
      style={{ height: `calc(100svh + ${travel}px)` }}
      aria-labelledby="ac-title"
    >
      <div className="ac-pin">
        <div className="wrap ac-head">
          <div>
            <p className="tag rv">06 — Achievements</p>
            <h2 id="ac-title" className="h-sec">
              <span className="rv-mask">
                <span>
                  By the <em>numbers.</em>
                </span>
              </span>
            </h2>
          </div>
          <div className="ac-bar" aria-hidden>
            <span style={{ transform: `scaleX(${progress})` }} />
          </div>
        </div>
        <ol ref={trackRef} className="ac-track" style={{ transform: `translate3d(${-progress * travel}px,0,0)` }}>
          {ACHIEVEMENTS.map((a, i) => (
            <Card key={a.label} a={a} i={i} n={ACHIEVEMENTS.length} near={nearIdx === i} />
          ))}
          <li className="ac-end" aria-hidden>
            and counting →
          </li>
        </ol>
      </div>

      <style>{`
        .ac{position:relative}
        .ac-pin{position:sticky;top:0;height:100svh;overflow:hidden;display:flex;flex-direction:column;justify-content:center;gap:clamp(28px,5vh,56px)}
        .ac-head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px}
        .ac-bar{width:min(240px,30vw);height:2px;background:var(--soft);border-radius:2px;overflow:hidden;margin-bottom:14px;flex:none}
        .ac-bar span{display:block;height:100%;background:var(--olive);transform-origin:0 50%}
        .ac-track{list-style:none;margin:0;padding:24px var(--gutter);display:flex;gap:20px;width:max-content;will-change:transform}
        .ac-card{width:clamp(300px,40vw,540px);height:clamp(260px,36vh,310px);background:#fff;border-radius:28px;box-shadow:var(--hairline),0 10px 30px -22px rgba(0,0,0,.2);padding:24px;display:flex;flex-direction:column;justify-content:space-between;isolation:isolate;transition:transform .8s var(--ease),box-shadow .8s var(--ease)}
        .ac-card.is-near{transform:translateY(-12px);box-shadow:var(--hairline),var(--shadow-soft)}
        .ac-top{display:flex;justify-content:space-between;align-items:flex-start}
        .ac-logo{position:relative;width:72px;height:72px;border-radius:20px;background:var(--paper);display:grid;place-items:center;box-shadow:var(--hairline)}
        .ac-logo::before{content:"";position:absolute;inset:-14px;border-radius:30px;background:radial-gradient(circle,color-mix(in srgb,var(--tint) 18%,transparent),transparent 70%);opacity:.6;transition:opacity .8s var(--ease);z-index:-1}
        .ac-card.is-near .ac-logo::before{opacity:1}
        .ac-idx{font-family:var(--font-mono);font-size:12px;color:var(--mute)}
        .ac-bottom{display:flex;justify-content:space-between;align-items:flex-end;gap:16px}
        .ac-text{min-width:0}
        .ac-label{font-weight:700;font-size:19px;letter-spacing:-.03em}
        .ac-caption{font-size:14px;color:var(--ink-2)}
        .ac-detail{font-family:var(--font-mono);font-size:11px;color:var(--mute);margin-top:6px}
        .ac-num{font-weight:800;font-size:clamp(48px,5.6vw,88px);letter-spacing:-.06em;line-height:.85;font-variant-numeric:tabular-nums;white-space:nowrap}
        .ac-end{align-self:center;padding:0 60px 0 30px;font-family:var(--font-serif);font-style:italic;font-size:clamp(32px,4vw,56px);color:var(--olive);white-space:nowrap}
        @media (max-width:640px){
          .ac-card{width:82vw;padding:20px}
          .ac-num{font-size:56px}
          .ac-bottom{flex-direction:column;align-items:flex-start}
        }
      `}</style>
    </section>
  );
}
