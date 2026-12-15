"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { NAV, PROFILE } from "@/lib/data";
import { lockScroll, scrollToTarget } from "@/lib/scroll";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, visible: false });

  // Scrolled state + progress bar
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled(y > 40);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? y / max : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Active section
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const ids = ["top", "about", "skills", "work", "lab", "certifications", "experience", "achievements", "contact"];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Sliding indicator under the active link
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const place = () => {
      const link = list.querySelector<HTMLElement>(`[data-id="${active}"]`);
      if (!link) return setIndicator((s) => ({ ...s, visible: false }));
      setIndicator({ left: link.offsetLeft, width: link.offsetWidth, visible: true });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  // Mobile overlay: Esc + scroll lock
  useEffect(() => {
    lockScroll(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    requestAnimationFrame(() => scrollToTarget(id));
  };

  return (
    <>
      <div className="nav-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden />
      <header className={`nav ${scrolled ? "is-scrolled" : ""}`}>
        <div className="nav-inner">
          <a href="#top" onClick={go("top")} className="nav-brand" aria-label={`${PROFILE.name}, back to top`}>
            <span className="nav-mark" aria-hidden>{PROFILE.initials}</span>
            <span className="nav-name">{PROFILE.name}</span>
          </a>

          <nav aria-label="Primary" className="nav-pill">
            <ul ref={listRef}>
              <span
                className="nav-ind"
                aria-hidden
                style={{
                  transform: `translateX(${indicator.left}px)`,
                  width: indicator.width,
                  opacity: indicator.visible ? 1 : 0,
                }}
              />
              {NAV.map((n) => (
                <li key={n.id}>
                  <a
                    href={`#${n.id}`}
                    data-id={n.id}
                    onClick={go(n.id)}
                    className={active === n.id ? "is-active" : ""}
                    aria-current={active === n.id ? "true" : undefined}
                  >
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <button
            className="nav-menu"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            Menu
          </button>
        </div>
      </header>

      <div
        id="mobile-menu"
        className={`mnav ${open ? "is-open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        aria-hidden={!open}
        inert={!open}
      >
        <div className="mnav-top">
          <span className="nav-mark is-solid">{PROFILE.initials}</span>
          <button className="nav-menu is-visible" onClick={() => setOpen(false)}>
            Close
          </button>
        </div>
        <ol>
          {NAV.map((n, i) => (
            <li key={n.id} style={{ ["--i" as string]: i }}>
              <a href={`#${n.id}`} onClick={go(n.id)}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                {n.label}
              </a>
            </li>
          ))}
        </ol>
        <p className="mnav-foot">{PROFILE.email}</p>
      </div>

      <style>{`
        .nav-progress{position:fixed;top:0;left:0;right:0;height:2px;background:var(--olive);transform-origin:0 50%;z-index:60;pointer-events:none}
        .nav{position:fixed;top:0;left:0;right:0;z-index:50;padding:16px var(--gutter);pointer-events:none}
        .nav-inner{max-width:1320px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:16px}
        .nav-inner>*{pointer-events:auto}
        .nav-brand{display:flex;align-items:center;gap:12px;font-weight:600;letter-spacing:-.02em}
        .nav-mark{width:42px;height:42px;border-radius:50%;display:grid;place-items:center;font-family:var(--font-mono);font-size:13px;font-weight:600;box-shadow:inset 0 0 0 1.5px var(--ink);transition:background .5s var(--ease),color .5s var(--ease),transform .8s var(--ease);background:transparent}
        .nav-brand:hover .nav-mark{transform:rotate(360deg)}
        .nav.is-scrolled .nav-mark,.nav-mark.is-solid{background:var(--fill);color:var(--on-fill)}
        .nav-name{transition:opacity .4s var(--ease),transform .4s var(--ease)}
        .nav.is-scrolled .nav-name{opacity:0;transform:translateX(-6px)}
        .nav-pill{border-radius:999px;padding:5px;transition:background .5s var(--ease),box-shadow .5s var(--ease)}
        .nav.is-scrolled .nav-pill{background:rgba(255,255,255,.72);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:var(--hairline),0 10px 30px -18px rgba(0,0,0,.25)}
        .nav-pill ul{position:relative;display:flex;list-style:none;margin:0;padding:0}
        .nav-pill a{position:relative;z-index:1;display:block;padding:9px 16px;border-radius:999px;font-size:14px;font-weight:500;color:var(--ink-2);transition:color .4s var(--ease)}
        .nav-pill a:hover{color:var(--ink)}
        .nav-pill a.is-active{color:var(--on-fill)}
        .nav-ind{position:absolute;top:0;bottom:0;left:0;border-radius:999px;background:var(--fill);transition:transform .6s var(--ease),width .6s var(--ease),opacity .3s}
        .nav-menu{display:none;height:42px;padding:0 18px;border-radius:999px;background:var(--fill);color:var(--on-fill);font-size:14px;font-weight:600}
        .mnav{position:fixed;inset:0;z-index:70;background:var(--paper);padding:16px var(--gutter) 32px;display:flex;flex-direction:column;clip-path:circle(0% at calc(100% - 50px) 36px);transition:clip-path .8s var(--ease);visibility:hidden}
        .mnav.is-open{clip-path:circle(150% at calc(100% - 50px) 36px);visibility:visible}
        .mnav-top{display:flex;justify-content:space-between;align-items:center}
        .mnav .nav-menu.is-visible{display:inline-flex;align-items:center}
        .mnav ol{list-style:none;margin:auto 0;padding:0}
        .mnav li{opacity:0;transform:translateY(30px);transition:opacity .6s var(--ease),transform .6s var(--ease);transition-delay:calc(.15s + var(--i)*60ms)}
        .mnav.is-open li{opacity:1;transform:none}
        .mnav li a{display:flex;align-items:baseline;gap:14px;font-size:clamp(40px,11vw,64px);font-weight:700;letter-spacing:-.045em;line-height:1.08}
        .mnav li a span{font-family:var(--font-mono);font-size:12px;font-weight:400;letter-spacing:.06em;color:var(--mute)}
        .mnav-foot{font-family:var(--font-mono);font-size:12px;color:var(--mute)}
        @media (max-width:900px){.nav-pill{display:none}.nav-menu{display:inline-flex;align-items:center}}
      `}</style>
    </>
  );
}
