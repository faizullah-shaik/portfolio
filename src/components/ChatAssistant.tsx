"use client";

/**
 * "Ask my résumé": a small chat panel backed by the Worker in /chat.
 * Renders nothing unless NEXT_PUBLIC_CHAT_URL was set at build time.
 * Other components open it with openChat(question?).
 */

import { useEffect, useRef, useState } from "react";
import { CHAT_URL, PROFILE } from "@/lib/data";

type Msg = { role: "user" | "assistant"; content: string };

const SUGGESTIONS = [
  "What does Faiz do at CIBC?",
  "Has he worked with AKS and OpenShift?",
  "How did he cut deployment time by 50%?",
  "Is he open to AI engineering roles?",
];

const EVENT = "faiz:open-chat";

export function openChat(question?: string) {
  window.dispatchEvent(new CustomEvent(EVENT, { detail: { question } }));
}

/** Used by the terminal's `ask` command. Resolves to the reply text. */
export async function askResume(messages: Msg[]): Promise<string> {
  if (!CHAT_URL) throw new Error("The assistant is not switched on for this build.");
  const res = await fetch(CHAT_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ messages }),
  });
  const data = (await res.json().catch(() => ({}))) as { reply?: string; error?: string };
  if (!res.ok || !data.reply) throw new Error(data.error ?? `The assistant is unavailable (${res.status}).`);
  return data.reply;
}

export default function ChatAssistant() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const logRef = useRef<HTMLDivElement>(null);

  const send = async (text: string) => {
    const q = text.trim();
    if (!q || busy) return;
    const next = [...msgs, { role: "user" as const, content: q }];
    setMsgs(next);
    setValue("");
    setError(null);
    setBusy(true);
    try {
      const reply = await askResume(next.slice(-8));
      setMsgs((m) => [...m, { role: "assistant", content: reply }]);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    const onOpen = (e: Event) => {
      setOpen(true);
      const q = (e as CustomEvent<{ question?: string }>).detail?.question;
      if (q) void send(q);
      requestAnimationFrame(() => inputRef.current?.focus());
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener(EVENT, onOpen);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener(EVENT, onOpen);
      window.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [msgs, busy]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, busy]);

  if (!CHAT_URL) return null;

  return (
    <>
      <button
        type="button"
        className={`ask-fab ${open ? "is-hidden" : ""}`}
        onClick={() => openChat()}
        aria-label="Ask my résumé: chat with an AI assistant about Faiz"
      >
        <span aria-hidden>✦</span> Ask my résumé
      </button>

      <div className={`ask ${open ? "is-open" : ""}`} role="dialog" aria-label="Ask my résumé" aria-hidden={!open} inert={!open}>
        <header className="ask-head">
          <div>
            <b>Ask my résumé</b>
            <small>AI assistant · answers only from {PROFILE.name}&apos;s résumé</small>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant">
            ✕
          </button>
        </header>

        <div className="ask-log" ref={logRef} aria-live="polite">
          {msgs.length === 0 && (
            <div className="ask-empty">
              <p>
                Hi, I&apos;m an assistant trained on nothing but {PROFILE.name}&apos;s résumé. Ask me about his experience,
                stack or projects.
              </p>
              <ul>
                {SUGGESTIONS.map((s) => (
                  <li key={s}>
                    <button type="button" onClick={() => send(s)}>
                      {s}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {msgs.map((m, i) => (
            <p key={i} className={`ask-msg is-${m.role}`}>
              {m.content}
            </p>
          ))}
          {busy && (
            <p className="ask-msg is-assistant is-typing" aria-label="Thinking">
              <i />
              <i />
              <i />
            </p>
          )}
          {error && <p className="ask-err">{error}</p>}
        </div>

        <form
          className="ask-form"
          onSubmit={(e) => {
            e.preventDefault();
            void send(value);
          }}
        >
          <textarea
            ref={inputRef}
            value={value}
            rows={1}
            maxLength={500}
            placeholder="Ask about experience, skills, projects…"
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                void send(value);
              }
            }}
            aria-label="Your question"
          />
          <button type="submit" disabled={busy || !value.trim()} aria-label="Send">
            ↑
          </button>
        </form>
        <p className="ask-note">AI can make mistakes. For anything important, email {PROFILE.email}.</p>
      </div>

      <style>{`
        .ask-fab{position:fixed;right:clamp(14px,2vw,24px);bottom:clamp(14px,2vw,24px);z-index:55;height:48px;padding:0 18px;border-radius:999px;background:var(--fill);color:var(--on-fill);font-weight:600;font-size:14px;display:flex;align-items:center;gap:8px;box-shadow:0 12px 30px -10px rgba(30,35,22,.55);transition:transform .4s var(--ease),opacity .3s}
        .ask-fab:hover{transform:translateY(-3px)}
        .ask-fab span{display:inline-block;animation:askSpin 6s linear infinite}
        @keyframes askSpin{to{transform:rotate(360deg)}}
        .ask-fab.is-hidden{opacity:0;pointer-events:none;transform:translateY(10px)}
        .ask{position:fixed;right:clamp(10px,2vw,24px);bottom:clamp(10px,2vw,24px);z-index:82;width:min(400px,calc(100vw - 20px));height:min(600px,calc(100svh - 20px));display:flex;flex-direction:column;background:var(--card);border-radius:22px;box-shadow:var(--hairline),0 40px 100px -30px rgba(30,35,22,.55);transform-origin:100% 100%;transform:scale(.92) translateY(12px);opacity:0;pointer-events:none;transition:transform .5s var(--ease),opacity .3s}
        .ask.is-open{transform:none;opacity:1;pointer-events:auto}
        .ask-head{display:flex;justify-content:space-between;align-items:center;padding:16px 18px;border-bottom:1px solid var(--line)}
        .ask-head b{display:block;font-size:16px;letter-spacing:-.02em}
        .ask-head small{font-size:12px;color:var(--mute)}
        .ask-head button{width:32px;height:32px;border-radius:50%;box-shadow:inset 0 0 0 1px var(--line)}
        .ask-log{flex:1;overflow:auto;padding:16px 18px;display:flex;flex-direction:column;gap:10px;overscroll-behavior:contain}
        .ask-empty p{color:var(--ink-2);font-size:14.5px;line-height:1.5}
        .ask-empty ul{list-style:none;padding:0;margin:14px 0 0;display:flex;flex-direction:column;gap:6px}
        .ask-empty button{width:100%;text-align:left;font-size:13.5px;padding:10px 12px;border-radius:12px;background:#fff;box-shadow:var(--hairline);transition:background .3s}
        .ask-empty button:hover{background:var(--paper)}
        .ask-msg{max-width:88%;padding:10px 13px;border-radius:16px;font-size:14.5px;line-height:1.5;white-space:pre-wrap}
        .ask-msg.is-user{align-self:flex-end;background:var(--fill);color:var(--on-fill);border-bottom-right-radius:6px}
        .ask-msg.is-assistant{align-self:flex-start;background:#fff;box-shadow:var(--hairline);border-bottom-left-radius:6px}
        .ask-msg.is-typing{display:flex;gap:4px;padding:14px}
        .ask-msg.is-typing i{width:6px;height:6px;border-radius:50%;background:var(--mute);animation:askDot 1.2s infinite}
        .ask-msg.is-typing i:nth-child(2){animation-delay:.15s}.ask-msg.is-typing i:nth-child(3){animation-delay:.3s}
        @keyframes askDot{0%,60%,100%{opacity:.3;transform:none}30%{opacity:1;transform:translateY(-3px)}}
        .ask-err{font-size:13px;color:#8a2c1c}
        .ask-form{display:flex;gap:8px;padding:12px 14px 6px;border-top:1px solid var(--line)}
        .ask-form textarea{flex:1;resize:none;border:0;outline:0;background:#fff;border-radius:14px;padding:11px 13px;font:inherit;font-size:16px;box-shadow:var(--hairline);max-height:120px}
        .ask-form button{width:44px;border-radius:14px;background:var(--fill);color:var(--on-fill);font-size:18px}
        .ask-form button:disabled{opacity:.4}
        .ask-note{padding:0 16px 12px;font-size:11px;color:var(--mute)}
        @media print{.ask,.ask-fab{display:none}}
      `}</style>
    </>
  );
}
