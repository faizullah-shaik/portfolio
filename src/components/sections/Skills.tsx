"use client";

import { useMemo, useState } from "react";
import { FAMILIES, PROJECTS, SKILL_GROUPS, type Family, type Skill } from "@/lib/data";
import { useInView } from "@/lib/hooks";
import SectionHead from "@/components/ui/SectionHead";
import TechLogo, { brandTint, isBrand } from "@/components/ui/TechLogo";

const ALL = SKILL_GROUPS.flatMap((g) => g.skills);

export default function Skills() {
  const [filter, setFilter] = useState<Family | "All">("All");
  const [current, setCurrent] = useState<Skill>(ALL[0]);
  const [pop, setPop] = useState(0);
  const [gridRef, inView] = useInView<HTMLDivElement>({ threshold: 0.15 });

  const usedIn = useMemo(
    () => PROJECTS.filter((p) => p.tech.some((t) => t.logo === current.logo)).map((p) => p.title),
    [current],
  );

  const show = (s: Skill) => {
    if (s.name === current.name) return;
    setCurrent(s);
    setPop((n) => n + 1);
  };

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="wrap">
        <SectionHead index="02" label="Skills" title="The periodic table of" accent="my stack." id="skills-title" />

        <div className="sk-chips rv" role="group" aria-label="Filter skills by family">
          {(["All", ...FAMILIES] as const).map((f) => (
            <button
              key={f}
              className={`sk-chip ${filter === f ? "is-on" : ""}`}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="sk-layout">
          <div ref={gridRef} className={`sk-grid ${inView ? "is-in" : ""}`}>
            {ALL.map((s, i) => {
              const col = i % 8;
              const row = Math.floor(i / 8);
              const dim = filter !== "All" && s.family !== filter;
              return (
                <button
                  key={s.name}
                  className={`sk-tile ${dim ? "is-dim" : ""} ${current.name === s.name ? "is-cur" : ""}`}
                  style={{ ["--d" as string]: `${(row + col) * 40}ms` }}
                  onMouseEnter={() => show(s)}
                  onFocus={() => show(s)}
                  onClick={() => show(s)}
                  aria-label={`${s.name}, ${s.family}`}
                >
                  <span className="sk-num">{String(i + 1).padStart(2, "0")}</span>
                  <span className="sk-sym">{s.symbol}</span>
                  <span className="sk-name">{s.name}</span>
                  <span className="sk-fam">{s.family}</span>
                </button>
              );
            })}
          </div>

          <aside className="sk-insp" aria-live="polite">
            <div className="sk-insp-card card">
              <div
                key={pop}
                className="sk-logo"
                style={{ ["--tint" as string]: isBrand(current.logo) ? brandTint(current.logo) : "#0d0d0d" }}
              >
                <TechLogo name={current.logo} size={150} label={current.name} />
              </div>
              <p className="sk-insp-fam">{current.family}</p>
              <h3 className="sk-insp-name">{current.name}</h3>
              <p className="sk-insp-label">Used in</p>
              {usedIn.length ? (
                <ul className="sk-insp-list">
                  {usedIn.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              ) : (
                <p className="sk-insp-none">Listed on my résumé as a core skill.</p>
              )}
            </div>
          </aside>
        </div>
      </div>

      <style>{`
        .sk-chips{display:flex;flex-wrap:wrap;gap:8px;margin-top:40px}
        .sk-chip{height:36px;padding:0 16px;border-radius:999px;font-size:14px;box-shadow:inset 0 0 0 1px rgba(30,35,22,.16);transition:background .4s var(--ease),color .4s var(--ease)}
        .sk-chip:hover{background:#fff}
        .sk-chip.is-on{background:var(--fill);color:var(--on-fill)}
        .sk-layout{display:grid;grid-template-columns:minmax(0,1fr) 320px;gap:clamp(20px,3vw,40px);margin-top:28px;align-items:start}
        .sk-grid{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:8px}
        .sk-tile{position:relative;aspect-ratio:1/1.08;background:#fff;border-radius:14px;box-shadow:var(--hairline);text-align:left;padding:9px 10px;display:flex;flex-direction:column;opacity:0;transform:translateY(18px) scale(.96);transition:opacity .7s var(--ease) var(--d),transform .7s var(--ease) var(--d),background .35s var(--ease),color .35s var(--ease),filter .4s}
        .sk-grid.is-in .sk-tile{opacity:1;transform:none}
        .sk-grid.is-in .sk-tile.is-dim{opacity:.22;filter:grayscale(1)}
        .sk-tile:hover,.sk-tile.is-cur{background:var(--fill);color:var(--on-fill)}
        .sk-tile:hover .sk-num,.sk-tile.is-cur .sk-num,.sk-tile:hover .sk-fam,.sk-tile.is-cur .sk-fam{color:rgba(255,255,255,.6)}
        .sk-num{font-family:var(--font-mono);font-size:10px;color:var(--mute)}
        .sk-sym{font-size:clamp(20px,2.2vw,32px);font-weight:700;letter-spacing:-.04em;line-height:1;margin-top:auto}
        .sk-name{font-size:11.5px;font-weight:500;margin-top:6px;line-height:1.15;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
        .sk-fam{font-family:var(--font-mono);font-size:9px;color:var(--faint);text-transform:uppercase;letter-spacing:.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .sk-insp{position:sticky;top:96px}
        .sk-insp-card{padding:26px;min-height:420px;display:flex;flex-direction:column}
        .sk-logo{position:relative;width:150px;height:150px;margin:6px auto 22px;display:grid;place-items:center;animation:pop .7s var(--ease) both;color:var(--ink)}
        .sk-logo::before{content:"";position:absolute;inset:-18px;border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--tint) 22%,transparent),transparent 68%);z-index:0}
        .sk-logo>*{position:relative;z-index:1}
        @keyframes pop{0%{transform:scale(.6) rotate(-8deg);opacity:0}60%{transform:scale(1.06)}100%{transform:none;opacity:1}}
        .sk-insp-fam{font-family:var(--font-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}
        .sk-insp-name{font-size:30px;font-weight:700;letter-spacing:-.04em;line-height:1.05;margin-top:6px}
        .sk-insp-label{margin-top:18px;font-family:var(--font-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--faint)}
        .sk-insp-list{list-style:none;padding:0;margin:8px 0 0;display:flex;flex-direction:column;gap:6px;font-size:14.5px}
        .sk-insp-list li::before{content:"→ ";color:var(--mute)}
        .sk-insp-none{margin-top:8px;font-size:14.5px;color:var(--ink-2)}
        @media (max-width:980px){
          .sk-layout{grid-template-columns:minmax(0,1fr)}
          .sk-insp{position:static}
          .sk-insp-card{min-height:0}
        }
        @media (max-width:640px){
          .sk-grid{grid-template-columns:repeat(4,minmax(0,1fr))}
        }
      `}</style>
    </section>
  );
}
