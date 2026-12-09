"use client";

import { useEffect, useRef, useState } from "react";
import { EDUCATION, EXPERIENCE } from "@/lib/data";
import { useScrollProgress } from "@/lib/hooks";
import SectionHead from "@/components/ui/SectionHead";

const STOPS = [...EDUCATION, ...EXPERIENCE];

export default function Experience() {
  const [trackRef, progress] = useScrollProgress<HTMLOListElement>("through");
  const stopRefs = useRef<(HTMLLIElement | null)[]>([]);
  const [lit, setLit] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const h = track.offsetHeight;
    const tip = progress * h;
    let n = 0;
    stopRefs.current.forEach((el) => {
      if (el && el.offsetTop + 14 <= tip) n += 1;
    });
    setLit(n);
  }, [progress, trackRef]);

  return (
    <section id="experience" className="section exp" aria-labelledby="exp-title">
      <div className="wrap">
        <SectionHead index="05" label="Experience" title="Education and work," accent="one path." id="exp-title" />

        <ol ref={trackRef} className="tl">
          <span className="tl-spine" aria-hidden>
            <span style={{ transform: `scaleY(${progress})` }} />
          </span>
          {STOPS.map((s, i) => (
            <li
              key={s.title}
              ref={(el) => {
                stopRefs.current[i] = el;
              }}
              className={`tl-stop ${i < lit ? "is-lit" : ""}`}
            >
              <span className="tl-dot" aria-hidden />
              <p className="tl-when">
                {s.when}
                <span className="tl-kind">{s.kind === "education" ? "Education" : "Work"}</span>
              </p>
              <h3 className="tl-title">{s.title}</h3>
              <p className="tl-place">{s.place}</p>
              {s.detail && <p className="tl-detail">{s.detail}</p>}
            </li>
          ))}
          <li
            ref={(el) => {
              stopRefs.current[STOPS.length] = el;
            }}
            className={`tl-stop tl-next ${lit > STOPS.length ? "is-lit" : ""}`}
          >
            <span className="tl-dot" aria-hidden />
            <div className="tl-next-card">
              <p className="tl-when">Next</p>
              <h3 className="tl-title">
                Your team<em className="serif-em">?</em>
              </h3>
            </div>
          </li>
        </ol>
      </div>

      <style>{`
        .tl{position:relative;list-style:none;margin:64px 0 0;padding:0 0 0 clamp(36px,6vw,90px);max-width:900px}
        .tl-spine{position:absolute;left:clamp(10px,2vw,30px);top:6px;bottom:30px;width:2px;background:var(--soft);border-radius:2px;overflow:hidden}
        .tl-spine span{position:absolute;inset:0;background:var(--olive);transform-origin:50% 0;transition:transform .15s linear}
        .tl-stop{position:relative;padding-bottom:clamp(44px,7vh,72px);opacity:.32;transition:opacity .8s var(--ease),transform .8s var(--ease);transform:translateX(12px)}
        .tl-stop.is-lit{opacity:1;transform:none}
        .tl-dot{position:absolute;left:calc(clamp(36px,6vw,90px) * -1 + clamp(10px,2vw,30px) - 6px);top:6px;width:14px;height:14px;border-radius:50%;background:var(--paper);box-shadow:inset 0 0 0 2px var(--faint);transition:background .5s var(--ease),box-shadow .5s var(--ease),transform .5s var(--ease)}
        .tl-stop.is-lit .tl-dot{background:var(--ink);box-shadow:inset 0 0 0 2px var(--ink),0 0 0 6px rgba(30,35,22,.08);transform:scale(1.1)}
        .tl-when{font-family:var(--font-mono);font-size:12.5px;letter-spacing:.04em;color:var(--mute);display:flex;gap:12px;align-items:center}
        .tl-kind{font-size:10px;text-transform:uppercase;letter-spacing:.08em;padding:3px 8px;border-radius:999px;box-shadow:var(--hairline)}
        .tl-title{margin-top:8px;font-size:clamp(24px,2.8vw,38px);font-weight:700;letter-spacing:-.04em;line-height:1.08}
        .tl-place{margin-top:6px;color:var(--ink-2);font-size:15.5px}
        .tl-detail{margin-top:12px;color:var(--mute);font-size:15px;max-width:640px}
        .tl-next{padding-bottom:0}
        .tl-next-card{border:1.5px dashed rgba(30,35,22,.28);border-radius:22px;padding:24px 26px;max-width:420px}
      `}</style>
    </section>
  );
}
