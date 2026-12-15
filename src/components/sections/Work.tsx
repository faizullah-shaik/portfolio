"use client";

import { useState } from "react";
import { PROJECTS, type Project } from "@/lib/data";
import SectionHead from "@/components/ui/SectionHead";
import TechLogo from "@/components/ui/TechLogo";

function MessagingUI() {
  const rows = [
    ["Email", "Statement alert", "Delivered"],
    ["SMS", "One-time passcode", "Delivered"],
    ["Push", "Payment received", "Queued"],
    ["Email", "Card activity", "Delivered"],
  ];
  return (
    <div className="mui">
      <div className="mui-bar">
        <span />
        <span />
        <span />
        <b>notifications · prod</b>
      </div>
      <div className="mui-stats">
        {[
          ["Email", "▲"],
          ["SMS", "▲"],
          ["Push", "▲"],
        ].map(([k]) => (
          <div key={k} className="mui-stat">
            <small>{k}</small>
            <div className="mui-spark">
              {Array.from({ length: 12 }).map((_, i) => (
                <i key={i} style={{ height: `${30 + ((i * 37 + k.length * 11) % 60)}%` }} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <ul className="mui-rows">
        {rows.map(([ch, msg, st], i) => (
          <li key={i} style={{ ["--i" as string]: i }}>
            <span className="mui-ch">{ch}</span>
            <span className="mui-msg">{msg}</span>
            <span className={`mui-st ${st === "Queued" ? "is-q" : ""}`}>{st}</span>
          </li>
        ))}
      </ul>
      <div className="mui-pipe">
        {["Build", "Test", "Helm", "Deploy"].map((s, i) => (
          <span key={s} style={{ ["--i" as string]: i }}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function ReleaseUI() {
  const rows = [
    ["UAT", "auth-hub · helm upgrade", "Deployed"],
    ["PTE", "auth-hub · helm upgrade", "Deployed"],
    ["Prod", "auth-hub · helm upgrade", "Deployed"],
    ["DR", "auth-hub · helm upgrade", "Queued"],
  ];
  return (
    <div className="mui">
      <div className="mui-bar">
        <span />
        <span />
        <span />
        <b>release · auth hub</b>
      </div>
      <div className="mig">
        {["OpenShift", "AKS"].map((c, n) => (
          <div key={c} className="mig-box is-new">
            <small>Cluster</small>
            <b>{c}</b>
            <div className="mig-pods">
              {Array.from({ length: 6 }).map((_, i) => (
                <i key={i} style={{ ["--i" as string]: i + n * 6 }} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <ul className="mui-rows">
        {rows.map(([env, msg, st], i) => (
          <li key={i} style={{ ["--i" as string]: i }}>
            <span className="mui-ch">{env}</span>
            <span className="mui-msg">{msg}</span>
            <span className={`mui-st ${st === "Queued" ? "is-q" : ""}`}>{st}</span>
          </li>
        ))}
      </ul>
      <div className="mui-pipe">
        {["Jenkins", "Artifactory", "Helm", "Splunk"].map((s, i) => (
          <span key={s} style={{ ["--i" as string]: i }}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function MigrationUI() {
  return (
    <div className="mui">
      <div className="mui-bar">
        <span />
        <span />
        <span />
        <b>migration plan</b>
      </div>
      <div className="mig">
        <div className="mig-box">
          <small>On-prem</small>
          <b>OpenShift 3.11</b>
          <div className="mig-pods">
            {Array.from({ length: 6 }).map((_, i) => (
              <i key={i} />
            ))}
          </div>
        </div>
        <div className="mig-arrow" aria-hidden>
          <span />
        </div>
        <div className="mig-box is-new">
          <small>Upgraded</small>
          <b>OpenShift 4.10</b>
          <div className="mig-pods">
            {Array.from({ length: 6 }).map((_, i) => (
              <i key={i} style={{ ["--i" as string]: i }} />
            ))}
          </div>
        </div>
        <div className="mig-arrow" aria-hidden>
          <span />
        </div>
        <div className="mig-box is-new">
          <small>Cloud</small>
          <b>Microsoft Azure</b>
          <div className="mig-pods">
            {Array.from({ length: 6 }).map((_, i) => (
              <i key={i} style={{ ["--i" as string]: i + 6 }} />
            ))}
          </div>
        </div>
      </div>
      <div className="mui-pipe">
        {["helm upgrade", "smoke test", "cut over"].map((s, i) => (
          <span key={s} style={{ ["--i" as string]: i }}>
            {s}
          </span>
        ))}
      </div>
    </div>
  );
}

function Panel({ p, open, onOpen }: { p: Project; open: boolean; onOpen: () => void }) {
  return (
    <article
      className={`wk-panel ${open ? "is-open" : ""}`}
      onMouseEnter={onOpen}
      onFocus={onOpen}
      onClick={onOpen}
      aria-labelledby={`wk-${p.id}`}
    >
      <button className="wk-spine" aria-expanded={open} aria-controls={`wk-body-${p.id}`} tabIndex={open ? -1 : 0}>
        <span className="wk-spine-num">{p.index}</span>
        <span className="wk-spine-title">{p.title}</span>
        <span className="wk-plus" aria-hidden>
          +
        </span>
        <span className="sr-only">Open {p.title}</span>
      </button>

      <div className="wk-body" id={`wk-body-${p.id}`}>
        <div className="wk-info">
          <p className="wk-kicker">
            <span>{p.index}</span> {p.kicker}
          </p>
          <h3 id={`wk-${p.id}`} className="wk-title">
            {p.title}
          </h3>
          {p.metrics.length > 0 && (
            <dl className="wk-metrics">
              {p.metrics.map((m) => (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  <dd>{m.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <p className="wk-step">Challenge</p>
          <p className="wk-desc">{p.description}</p>
          <p className="wk-step">Approach</p>
          <ul className="wk-feats">
            {p.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p className="wk-step">Result</p>
          <p className="wk-outcome">{p.outcome}</p>
          <ul className="wk-tech" aria-label="Tech stack">
            {p.tech.map((t) => (
              <li key={t.name} className="chip">
                <TechLogo name={t.logo} size={14} label="" />
                {t.name}
              </li>
            ))}
          </ul>
          {p.github && (
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary wk-gh">
              View on GitHub ↗
            </a>
          )}
        </div>
        <div className="wk-visual">
          <span className="wk-label">Illustrative UI</span>
          {p.ui === "release" ? <ReleaseUI /> : p.ui === "messaging" ? <MessagingUI /> : <MigrationUI />}
        </div>
      </div>
    </article>
  );
}

export default function Work() {
  const [open, setOpen] = useState(PROJECTS[0].id);
  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="wrap">
        <SectionHead index="03" label="Selected work" title="Things I've" accent="built." id="work-title" />
        <div className="wk-gallery rv">
          {PROJECTS.map((p) => (
            <Panel key={p.id} p={p} open={open === p.id} onOpen={() => setOpen(p.id)} />
          ))}
        </div>
      </div>

      <style>{`
        .wk-gallery{display:flex;gap:12px;margin-top:48px;height:min(84svh,700px)}
        .wk-panel{position:relative;flex:1;min-width:0;background:#fff;border-radius:28px;box-shadow:var(--hairline);overflow:hidden;transition:flex 1s var(--ease),box-shadow .6s var(--ease);cursor:pointer}
        .wk-panel.is-open{flex:8;cursor:default;box-shadow:var(--hairline),var(--shadow-soft)}
        .wk-spine{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:26px 0;transition:opacity .4s var(--ease);width:100%}
        .wk-panel.is-open .wk-spine{opacity:0;pointer-events:none}
        .wk-spine-num{font-family:var(--font-mono);font-size:12px;color:var(--mute)}
        .wk-spine-title{writing-mode:vertical-rl;transform:rotate(180deg);font-weight:700;font-size:20px;letter-spacing:-.03em;white-space:nowrap;max-height:70%;overflow:hidden;text-overflow:ellipsis}
        .wk-plus{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;box-shadow:inset 0 0 0 1px rgba(30,35,22,.2);font-size:20px;transition:transform .6s var(--ease),background .4s,color .4s}
        .wk-spine:hover .wk-plus{transform:rotate(90deg);background:var(--fill);color:var(--on-fill)}
        .wk-body{position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:24px;padding:clamp(22px,3vw,40px);opacity:0;visibility:hidden;transition:opacity .5s var(--ease),visibility 0s .5s}
        .wk-panel.is-open .wk-body{opacity:1;visibility:visible;transition:opacity .7s var(--ease) .25s,visibility 0s}
        .wk-info{display:flex;flex-direction:column;min-width:0;overflow:auto}
        .wk-kicker{font-family:var(--font-mono);font-size:12px;letter-spacing:.06em;color:var(--mute);text-transform:uppercase}
        .wk-kicker span{color:var(--ink)}
        .wk-title{margin-top:10px;font-size:clamp(26px,2.8vw,40px);font-weight:700;letter-spacing:-.045em;line-height:1.02}
        .wk-desc{margin-top:4px;color:var(--ink-2);font-size:15px}
        .wk-step{margin-top:16px;font-family:var(--font-mono);font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--olive)}
        .wk-outcome{margin-top:4px;font-size:15px;font-weight:600;letter-spacing:-.01em;line-height:1.4;padding-left:12px;border-left:2px solid var(--olive)}
        .wk-metrics{display:flex;flex-wrap:wrap;gap:10px;margin:16px 0 0}
        .wk-metrics div{background:var(--paper);border-radius:12px;padding:8px 12px;min-width:0}
        .wk-metrics dt{font-family:var(--font-mono);font-size:10px;color:var(--mute);text-transform:uppercase;letter-spacing:.04em}
        .wk-metrics dd{margin:2px 0 0;font-weight:700;font-size:18px;letter-spacing:-.03em}
        .wk-feats{list-style:none;padding:0;margin:6px 0 0;display:grid;grid-template-columns:1fr 1fr;gap:10px 18px;font-size:13.5px;color:var(--ink-2);line-height:1.4}
        .wk-feats li{padding-left:14px;position:relative}
        .wk-feats li::before{content:"";position:absolute;left:0;top:7px;width:6px;height:6px;border-radius:50%;background:var(--ink)}
        .wk-tech{list-style:none;padding:0;margin:20px 0 0;display:flex;flex-wrap:wrap;gap:6px}
        .wk-tech .chip{font-size:12px;height:28px}
        .wk-gh{margin-top:20px;align-self:flex-start}
        .wk-visual{position:relative;border-radius:20px;background:var(--paper);box-shadow:var(--hairline);display:grid;place-items:center;padding:28px 20px 20px;clip-path:inset(0 100% 0 0 round 20px);transition:clip-path 1.1s var(--ease) .2s;min-width:0}
        .wk-panel.is-open .wk-visual{clip-path:inset(0 0 0 0 round 20px)}
        .wk-label{position:absolute;top:12px;left:14px;font-family:var(--font-mono);font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}

        .mui{width:100%;max-width:400px;background:#fff;border-radius:16px;box-shadow:var(--hairline),0 20px 50px -25px rgba(0,0,0,.3);padding:14px;font-size:12px}
        .mui-bar{display:flex;align-items:center;gap:5px;margin-bottom:12px}
        .mui-bar span{width:8px;height:8px;border-radius:50%;background:var(--soft)}
        .mui-bar b{margin-left:8px;font-family:var(--font-mono);font-weight:400;font-size:10.5px;color:var(--mute)}
        .mui-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
        .mui-stat{background:var(--paper);border-radius:10px;padding:8px}
        .mui-stat small{font-family:var(--font-mono);font-size:10px;color:var(--mute)}
        .mui-spark{display:flex;align-items:flex-end;gap:2px;height:30px;margin-top:4px}
        .mui-spark i{flex:1;background:var(--ink);opacity:.75;border-radius:2px}
        .mui-rows{list-style:none;padding:0;margin:10px 0 0}
        .mui-rows li{display:grid;grid-template-columns:48px 1fr auto;gap:8px;align-items:center;padding:7px 0;border-top:1px solid var(--line);animation:rowIn .8s var(--ease) both;animation-delay:calc(var(--i)*120ms + .6s)}
        @keyframes rowIn{from{opacity:0;transform:translateX(10px)}to{opacity:1;transform:none}}
        .mui-ch{font-family:var(--font-mono);font-size:10px;color:var(--mute)}
        .mui-st{font-size:10.5px;padding:2px 8px;border-radius:999px;background:var(--fill);color:var(--on-fill)}
        .mui-st.is-q{background:var(--soft);color:var(--ink-2)}
        .mui-pipe{display:flex;gap:6px;margin-top:12px}
        .mui-pipe span{flex:1;text-align:center;font-family:var(--font-mono);font-size:10px;padding:6px 0;border-radius:8px;background:var(--paper);position:relative;overflow:hidden}
        .mui-pipe span::after{content:"";position:absolute;left:0;bottom:0;height:2px;width:100%;background:var(--ink);transform:scaleX(0);transform-origin:0;animation:pipe 3.2s var(--ease) infinite;animation-delay:calc(var(--i)*.6s)}
        @keyframes pipe{0%{transform:scaleX(0)}40%,100%{transform:scaleX(1)}}
        .mig{display:flex;align-items:center;gap:6px}
        .mig-box{flex:1;background:var(--paper);border-radius:12px;padding:10px;min-width:0}
        .mig-box small{display:block;font-family:var(--font-mono);font-size:9.5px;color:var(--mute)}
        .mig-box b{display:block;font-size:12px;letter-spacing:-.02em;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
        .mig-pods{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:8px}
        .mig-pods i{aspect-ratio:1;border-radius:4px;background:#d6d3cc}
        .mig-box.is-new .mig-pods i{background:var(--ink);animation:podIn 4s var(--ease) infinite;animation-delay:calc(var(--i)*.15s)}
        @keyframes podIn{0%,10%{opacity:.15}30%,100%{opacity:1}}
        .mig-arrow{width:16px;flex:none;height:2px;background:var(--faint);position:relative}
        .mig-arrow span{position:absolute;right:-1px;top:-3px;border:4px solid transparent;border-left:6px solid var(--faint);border-right:0}

        @media (max-width:860px){
          .wk-gallery{flex-direction:column;height:auto}
          .wk-panel{flex:none;min-height:76px}
          .wk-panel.is-open{flex:none}
          .wk-spine{position:relative;flex-direction:row;padding:20px 22px;gap:14px}
          .wk-spine-title{writing-mode:horizontal-tb;transform:none;font-size:18px;flex:1;text-align:left;max-height:none}
          .wk-panel.is-open .wk-spine{display:none}
          .wk-body{position:relative;inset:auto;grid-template-columns:minmax(0,1fr);display:none}
          .wk-panel.is-open .wk-body{display:grid}
          .wk-feats{grid-template-columns:1fr}
          .wk-visual{min-height:280px}
        }
      `}</style>
    </section>
  );
}
