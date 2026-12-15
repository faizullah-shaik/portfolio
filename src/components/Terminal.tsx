"use client";

/**
 * Terminal mode: a kubectl-flavoured shell over the résumé.
 * Open with the floating ">_" button, the ` key, or Ctrl/Cmd+K. Every answer is built from src/lib/data.ts.
 */

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  CHAT_URL,
  LAB,
  EDUCATION,
  EXPERIENCE,
  NAV,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/lib/data";
import { lockScroll, scrollToTarget } from "@/lib/scroll";
import { askResume } from "./ChatAssistant";

const HOST = "faiz@career-prod";
const GITHUB = "https://github.com/faizullah-shaik";

type Line = { kind: "in" | "out"; body: ReactNode };

const SECTIONS = ["top", ...NAV.map((n) => n.id), "certifications"];

const COMMANDS: Record<string, string> = {
  help: "list commands",
  whoami: "the short version",
  "kubectl get pods -n career": "every role, as pods",
  "kubectl describe pod faiz": "the long version",
  "helm list": "skills, as installed charts",
  "git log": "career history, newest first",
  "cat achievements.txt": "numbers worth knowing",
  "cat certs.txt": "certifications",
  "ls projects/": "what I've shipped",
  "ls lab/": "AI and side projects",
  ...(CHAT_URL ? { "ask <question>": "ask the AI résumé assistant anything" } : {}),
  "cd <section>": "jump to a section (about, skills, work, experience, achievements, contact)",
  "open <linkedin|github|resume|email>": "open a link",
  "sudo hire faiz": "you know you want to",
  clear: "clear the screen",
  exit: "close the terminal (or Esc)",
};

/** Months between "Mon YYYY" and "Mon YYYY" | "Present", as a kubectl-style age. */
function age(when: string): string {
  const parse = (s: string) => {
    const m = /([A-Z][a-z]{2}) (\d{4})/.exec(s);
    if (!m) return new Date();
    return new Date(Number(m[2]), "JanFebMarAprMayJunJulAugSepOctNovDec".indexOf(m[1]) / 3, 1);
  };
  const [from, to] = when.split("–").map((s) => s.trim());
  const end = !to || /present/i.test(to) ? new Date() : parse(to);
  const months = Math.max(1, (end.getFullYear() - parse(from).getFullYear()) * 12 + end.getMonth() - parse(from).getMonth());
  return months >= 12 ? `${Math.floor(months / 12)}y${months % 12 ? `${months % 12}mo` : ""}` : `${months}mo`;
}

function table(rows: string[][]): ReactNode {
  const widths = rows[0].map((_, c) => Math.max(...rows.map((r) => r[c].length)));
  return (
    <pre className="term-table">
      {rows.map((r, i) => (
        <span key={i} className={i === 0 ? "term-head" : undefined}>
          {r.map((cell, c) => cell.padEnd(widths[c] + 3)).join("")}
          {"\n"}
        </span>
      ))}
    </pre>
  );
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function AskOutput({ q }: { q: string }) {
  const [text, setText] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);
  useEffect(() => {
    askResume([{ role: "user", content: q }]).then(setText, (e: Error) => setErr(e.message));
  }, [q]);
  if (err) return <p className="term-dim">ask: {err}</p>;
  if (text === null) return <p className="term-dim">querying model… ▍</p>;
  return <p>{text}</p>;
}

function run(raw: string, close: () => void): ReactNode | "clear" {
  const cmd = raw.trim().replace(/\s+/g, " ");
  const lc = cmd.toLowerCase();
  if (!cmd) return null;

  if (lc === "help" || lc === "?" || lc === "ls -la" || lc === "man faiz") {
    return (
      <div className="term-help">
        {Object.entries(COMMANDS).map(([c, d]) => (
          <p key={c}>
            <b>{c}</b>
            <span>{d}</span>
          </p>
        ))}
        <p className="term-dim">Tab completes. ↑/↓ walks history.</p>
      </div>
    );
  }
  if (lc === "clear" || lc === "cls") return "clear";
  if (lc === "exit" || lc === "quit" || lc === "q") {
    close();
    return null;
  }
  if (lc === "whoami") {
    return (
      <p>
        <b>{PROFILE.fullName}</b>, {PROFILE.role}. {PROFILE.resumeSummary}
      </p>
    );
  }
  if (/^kubectl get (pods|po|experience|roles)/.test(lc)) {
    const rows = [["NAME", "READY", "STATUS", "RESTARTS", "AGE"]];
    for (const e of [...EXPERIENCE].reverse()) {
      const live = /present/i.test(e.when);
      rows.push([`${slug(e.place.split("·")[0])}-${slug(e.title)}`.slice(0, 48), live ? "1/1" : "0/1", live ? "Running" : "Completed", "0", age(e.when)]);
    }
    for (const e of EDUCATION) rows.push([`edu-${slug(e.title)}`.slice(0, 48), "0/1", "Completed", "0", "-"]);
    return table(rows);
  }
  if (/^kubectl describe (pod|po)( faiz)?$/.test(lc) || lc === "kubectl describe faiz") {
    const now = EXPERIENCE[EXPERIENCE.length - 1];
    const lines: [string, string][] = [
      ["Name:", "faiz"],
      ["Namespace:", "career"],
      ["Node:", "ontario-ca/canadian-citizen"],
      ["Labels:", "role=senior-devops-consultant  track=mlops→ai-engineering"],
      ["Status:", "Running"],
      ["Current:", `${now.title} @ ${now.place}`],
      ["Image:", "devops:7y-it_6y-devops"],
      ["Certs:", CERTIFICATIONS.map((c) => c.title).join(", ")],
      ["Contact:", PROFILE.email],
    ];
    return (
      <pre className="term-table">
        {lines.map(([k, v]) => `${k.padEnd(12)}${v}\n`).join("")}
        {"\nEvents:\n"}
        {[...EXPERIENCE]
          .reverse()
          .slice(0, 3)
          .map((e) => `  Normal  ${e.when.padEnd(22)}${e.detail.split(/[,.]/)[0]}\n`)
          .join("")}
      </pre>
    );
  }
  if (lc === "helm list" || lc === "helm ls" || lc === "skills") {
    const rows = [["NAME", "NAMESPACE", "STATUS", "CHART"]];
    for (const g of SKILL_GROUPS)
      for (const s of g.skills) rows.push([slug(s.name), slug(g.family), "deployed", `${slug(s.name)}-latest`]);
    return table(rows);
  }
  if (lc.startsWith("git log")) {
    return (
      <pre className="term-table">
        {[...EXPERIENCE].reverse().map((e, i) => (
          <span key={i}>
            <span className="term-accent">commit {(0x5e11857 + i * 0x1a2b3).toString(16).slice(0, 7)}</span>
            {i === 0 ? <span className="term-dim"> (HEAD -&gt; main)</span> : null}
            {`\nDate:   ${e.when}\n\n    ${e.title} · ${e.place}\n    ${e.detail}\n\n`}
          </span>
        ))}
      </pre>
    );
  }
  if (lc.startsWith("cat achievements") || lc === "achievements") {
    return (
      <div>
        {ACHIEVEMENTS.map((a) => (
          <p key={a.label}>
            <b>
              {a.prefix ?? ""}
              {a.value.toFixed(a.decimals ?? 0)}
              {a.suffix ?? ""}
            </b>{" "}
            {a.label}, {a.caption.toLowerCase()}. <span className="term-dim">{a.detail}</span>
          </p>
        ))}
      </div>
    );
  }
  if (lc.startsWith("ask")) {
    const q = cmd.slice(3).trim().replace(/^["']|["']$/g, "");
    if (!CHAT_URL) return <p>ask: the AI assistant is not deployed on this build yet.</p>;
    if (!q) return <p>usage: ask &lt;question&gt;, for example: ask has he used AKS?</p>;
    return <AskOutput q={q} />;
  }
  if (lc.startsWith("ls lab") || lc === "lab") {
    return (
      <div>
        {LAB.map((p) => (
          <p key={p.id}>
            <b>{slug(p.title)}/</b> <span className="term-dim">{p.stack.join(" · ")}</span>
            <br />
            {p.description}
          </p>
        ))}
      </div>
    );
  }
  if (lc.startsWith("cat cert") || lc === "certs") {
    return (
      <div>
        {CERTIFICATIONS.map((c) => (
          <p key={c.title}>✓ {c.title}</p>
        ))}
      </div>
    );
  }
  if (lc === "ls" || lc.startsWith("ls projects") || lc === "projects") {
    return (
      <div>
        {PROJECTS.map((p) => (
          <p key={p.id}>
            <b>{slug(p.title)}/</b> <span className="term-dim">{p.kicker}</span>
            <br />
            {p.description}
          </p>
        ))}
      </div>
    );
  }
  const cd = /^cd (?:\/|~\/)?([a-z]+)\/?$/.exec(lc);
  if (cd || lc === "cd" || lc === "cd ~") {
    const id = cd ? cd[1] : "top";
    const target = id === "home" || id === "~" ? "top" : id === "certs" ? "certifications" : id;
    if (!SECTIONS.includes(target)) return <p>cd: no such section: {id}. Try: {NAV.map((n) => n.id).join(", ")}</p>;
    close();
    setTimeout(() => scrollToTarget(target), 120);
    return null;
  }
  const open = /^open (\w+)$/.exec(lc);
  if (open) {
    const where: Record<string, string | null> = {
      linkedin: PROFILE.linkedin,
      github: GITHUB,
      resume: PROFILE.resume,
      cv: PROFILE.resume,
      email: `mailto:${PROFILE.email}`,
      mail: `mailto:${PROFILE.email}`,
      source: PROFILE.github,
    };
    const url = where[open[1]];
    if (!url) return <p>open: unknown target. Try linkedin, github, resume or email.</p>;
    window.open(url, url.startsWith("mailto:") ? "_self" : "_blank", "noopener");
    return <p className="term-dim">Opening {open[1]}…</p>;
  }
  if (lc.startsWith("sudo hire")) {
    return (
      <p>
        <span className="term-accent">[sudo] permission granted.</span> Deploying Faiz to your team… Send the offer to{" "}
        <a href={`mailto:${PROFILE.email}?subject=Let's%20talk`}>{PROFILE.email}</a> and the rollout starts today.
      </p>
    );
  }
  if (lc.startsWith("sudo")) return <p>faiz is not in the sudoers file. This incident will be reported. (Try: sudo hire faiz)</p>;
  if (lc === "rm -rf /" || lc.startsWith("rm -rf")) return <p>Nice try. Production is protected by RBAC and a change freeze.</p>;
  if (lc === "pwd") return <p>/home/faiz/career</p>;
  if (lc === "date") return <p>{new Date().toString()}</p>;
  if (lc === "uptime") return <p>up {age(EXPERIENCE[0].when)} in IT, load average: shipping, learning, automating</p>;
  if (lc.startsWith("echo ")) return <p>{cmd.slice(5)}</p>;
  return (
    <p>
      command not found: {cmd.split(" ")[0]}. Type <b>help</b>.
    </p>
  );
}

const COMPLETIONS = [
  ...Object.keys(COMMANDS).filter((c) => !c.includes("<")),
  ...SECTIONS.map((s) => `cd ${s}`),
  ...["linkedin", "github", "resume", "email"].map((s) => `open ${s}`),
];

export default function Terminal() {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([]);
  const [value, setValue] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "`" && !typing && !open)) {
        e.preventDefault();
        opener.current = document.activeElement as HTMLElement;
        setOpen((o) => !o);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    lockScroll(open);
    if (open) {
      if (lines.length === 0) {
        setLines([
          {
            kind: "out",
            body: (
              <p>
                Welcome to <b>career-prod</b>. Last login: today, from a recruiter near you.
                <br />
                Type <b>help</b> to see what you can run, or try <b>kubectl get pods -n career</b>.
              </p>
            ),
          },
        ]);
      }
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      opener.current?.focus?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight });
  }, [lines]);

  const submit = (raw: string) => {
    const out = run(raw, close);
    setHistory((h) => (raw.trim() ? [...h, raw] : h));
    setCursor(-1);
    setValue("");
    if (out === "clear") return setLines([]);
    setLines((l) => [...l, { kind: "in", body: raw }, ...(out ? [{ kind: "out" as const, body: out }] : [])]);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submit(value);
    } else if (e.key === "ArrowUp" && history.length) {
      e.preventDefault();
      const i = cursor < 0 ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(i);
      setValue(history[i]);
    } else if (e.key === "ArrowDown" && cursor >= 0) {
      e.preventDefault();
      const i = cursor + 1;
      setCursor(i >= history.length ? -1 : i);
      setValue(i >= history.length ? "" : history[i]);
    } else if (e.key === "Tab") {
      e.preventDefault();
      const v = value.toLowerCase();
      const hits = COMPLETIONS.filter((c) => c.startsWith(v));
      if (hits.length === 1) setValue(hits[0]);
      else if (hits.length > 1) {
        let p = hits[0];
        for (const h of hits) while (!h.startsWith(p)) p = p.slice(0, -1);
        if (p.length > v.length) setValue(p);
        else setLines((l) => [...l, { kind: "in", body: value }, { kind: "out", body: <p className="term-dim">{hits.join("   ")}</p> }]);
      }
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setLines([]);
    }
  };

  return (
    <>
      <button
        type="button"
        className="term-fab"
        onClick={(e) => {
          opener.current = e.currentTarget;
          setOpen(true);
        }}
        aria-label="Open terminal mode"
        title="Terminal mode ( ` or Ctrl+K )"
      >
        <span aria-hidden>&gt;_</span>
      </button>

      <div
        className={`term-scrim ${open ? "is-open" : ""}`}
        onClick={close}
        aria-hidden
      />
      <div
        className={`term ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Terminal mode"
        aria-hidden={!open}
        inert={!open}
        onClick={() => inputRef.current?.focus()}
      >
        <div className="term-bar">
          <span className="term-dots" aria-hidden>
            <i />
            <i />
            <i />
          </span>
          <span className="term-title">{HOST}: ~/career</span>
          <button type="button" className="term-x" onClick={close} aria-label="Close terminal">
            esc
          </button>
        </div>
        <div className="term-body" ref={bodyRef} aria-live="polite">
          {lines.map((l, i) =>
            l.kind === "in" ? (
              <p key={i} className="term-in">
                <span className="term-ps1" aria-hidden>
                  {HOST}:~$
                </span>{" "}
                {l.body}
              </p>
            ) : (
              <div key={i} className="term-out">
                {l.body}
              </div>
            ),
          )}
          <form
            className="term-line"
            onSubmit={(e) => {
              e.preventDefault();
              submit(value);
            }}
          >
            <label htmlFor="term-input" className="term-ps1">
              {HOST}:~$
            </label>
            <input
              id="term-input"
              ref={inputRef}
              value={value}
              onChange={(e) => setValue(e.target.value)}
              onKeyDown={onKeyDown}
              autoComplete="off"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              enterKeyHint="send"
              aria-label="Command"
            />
          </form>
        </div>
      </div>

      <style>{`
        .term-fab{position:fixed;left:clamp(14px,2vw,24px);bottom:clamp(14px,2vw,24px);z-index:55;width:48px;height:48px;border-radius:14px;background:#2c3322;color:#c9b98f;font-family:var(--font-mono);font-size:15px;font-weight:600;display:grid;place-items:center;box-shadow:0 10px 30px -10px rgba(30,35,22,.5);transition:transform .4s var(--ease),background .3s}
        .term-fab:hover{transform:translateY(-3px) rotate(-4deg);background:#1e2316}
        .term-fab span{animation:termBlink 1.1s steps(1) infinite}
        @keyframes termBlink{50%{opacity:.55}}
        .term-scrim{position:fixed;inset:0;z-index:80;background:rgba(30,35,22,.35);backdrop-filter:blur(3px);opacity:0;pointer-events:none;transition:opacity .4s var(--ease)}
        .term-scrim.is-open{opacity:1;pointer-events:auto}
        .term{position:fixed;z-index:81;left:50%;top:50%;width:min(860px,calc(100vw - 24px));height:min(560px,calc(100svh - 48px));transform:translate(-50%,-46%) scale(.97);opacity:0;pointer-events:none;transition:opacity .35s var(--ease),transform .5s var(--ease);background:#1b2013;color:#ede6d6;border-radius:16px;box-shadow:0 40px 120px -20px rgba(0,0,0,.55),inset 0 0 0 1px rgba(237,230,214,.08);display:flex;flex-direction:column;overflow:hidden;font-family:var(--font-mono);font-size:13.5px;line-height:1.6}
        .term.is-open{opacity:1;transform:translate(-50%,-50%);pointer-events:auto}
        .term-bar{display:flex;align-items:center;gap:12px;padding:12px 16px;background:#232a19;border-bottom:1px solid rgba(237,230,214,.08)}
        .term-dots{display:flex;gap:6px}.term-dots i{width:11px;height:11px;border-radius:50%;background:#3a4330}
        .term-dots i:first-child{background:#c9b98f}
        .term-title{flex:1;text-align:center;color:#a79e83;font-size:12px}
        .term-x{color:#a79e83;font-size:11px;border:1px solid rgba(237,230,214,.16);border-radius:6px;padding:2px 8px}
        .term-x:hover{color:#ede6d6}
        .term-body{flex:1;overflow:auto;padding:18px 20px 24px;overscroll-behavior:contain}
        .term-body p{margin:0 0 6px}
        .term-body b{color:#e9dcb4;font-weight:600}
        .term-body a{color:#c9b98f;text-decoration:underline}
        .term-in{color:#ede6d6;margin-top:10px!important}
        .term-out{color:#d8d0bc;margin:4px 0 8px}
        .term-ps1{color:#9fb26a;white-space:nowrap}
        .term-dim{color:#8f8a72}
        .term-accent{color:#c9b98f}
        .term-table{font:inherit;white-space:pre;overflow-x:auto;margin:0}
        .term-head{color:#8f8a72}
        .term-help p{display:grid;grid-template-columns:minmax(0,300px) 1fr;gap:16px}
        .term-help span{color:#a79e83}
        .term-line{display:flex;gap:8px;align-items:center;margin-top:10px}
        .term-line input{flex:1;min-width:0;background:transparent;border:0;outline:0;color:#ede6d6;font:inherit;caret-color:#c9b98f}
        @media (max-width:640px){.term{font-size:12px}.term-line input{font-size:16px}.term-help p{grid-template-columns:1fr;gap:0;margin-bottom:8px}}
        @media print{.term-fab,.term,.term-scrim{display:none}}
      `}</style>
    </>
  );
}
