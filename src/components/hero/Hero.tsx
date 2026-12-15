"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { PROFILE } from "@/lib/data";
import { scrollToTarget } from "@/lib/scroll";
import HERO from "@/lib/hero-timing.json";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [soundOn, setSoundOn] = useState(false);
  const [blocked, setBlocked] = useState(false);
  const wantsSound = useRef(true); // the visitor hasn't turned sound off
  const visible = useRef(true);

  const play = useCallback(async (withSound: boolean) => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !withSound;
    try {
      await v.play();
      setSoundOn(withSound);
      setBlocked(false);
    } catch {
      // Blocked (sound not allowed yet, or iOS Low Power Mode): stay muted and
      // retry on the visitor's first tap or key press.
      v.muted = true;
      setSoundOn(false);
      setBlocked(true);
      if (withSound) {
        try {
          await v.play();
        } catch {
          /* poster stays until the first gesture */
        }
      }
    }
  }, []);

  // Phones (iOS especially) only autoplay muted: start muted there, sound unlocks on tap.
  // Desktop tries with sound first and falls back to muted.
  useEffect(() => {
    const v = videoRef.current;
    if (v) {
      v.defaultMuted = true;
      v.muted = true;
    }
    const touch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    if (touch) {
      play(false).then(() => setBlocked(true));
    } else {
      play(true);
    }
  }, [play]);

  // Unlock sound on the first real interaction.
  useEffect(() => {
    if (!blocked) return;
    const unlock = () => {
      if (wantsSound.current && visible.current) play(true);
      else setBlocked(false);
      cleanup();
    };
    const evts = ["touchend", "click", "keydown"] as const;
    const cleanup = () => evts.forEach((e) => window.removeEventListener(e, unlock));
    evts.forEach((e) => window.addEventListener(e, unlock, { once: true, passive: true }));
    return cleanup;
  }, [blocked, play]);

  // Pause when less than 35% of the hero is visible; resume on return.
  useEffect(() => {
    const el = sectionRef.current;
    const v = videoRef.current;
    if (!el || !v) return;
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.intersectionRatio >= 0.35;
        if (visible.current) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: [0, 0.35, 0.6, 1] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The walk-in plays once; after that only the talking part loops.
  // The clip's last 0.4 s cross-fades into the frame at loopStart, so the jump is invisible.
  const onEnded = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = HERO.loopStart;
    if (visible.current) v.play().catch(() => {});
  };

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    if (soundOn) {
      wantsSound.current = false;
      v.muted = true;
      setSoundOn(false);
      setBlocked(false);
    } else {
      wantsSound.current = true;
      play(true);
    }
  };

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToTarget(id);
  };

  return (
    <section id="top" ref={sectionRef} className="hero" aria-labelledby="hero-title">
      <div className="hero-ghost" aria-hidden>
        {PROFILE.name.toUpperCase()}
      </div>

      <div className="hero-stage">
        <video
          ref={videoRef}
          className="hero-video"
          muted
          autoPlay
          playsInline
          onEnded={onEnded}
          preload="auto"
          poster="hero/hero-poster.jpg"
          aria-label={`Animated 3D character of ${PROFILE.name} walking in, waving and saying: Hi, I'm Faiz. I'm a senior DevOps consultant building CI/CD pipelines and cloud deployments on Kubernetes and Azure.`}
        >
          <source src="hero/hero.mp4" type="video/mp4" />
          <source src="hero/hero.webm" type="video/webm" />
        </video>

      </div>

      <button
          className={`hero-sound ${blocked ? "is-blocked" : ""}`}
          onClick={toggleSound}
          aria-label={soundOn ? "Mute the intro" : "Play the intro with sound"}
          aria-pressed={soundOn}
        >
          {soundOn ? (
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
              <rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" />
              <rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden>
              <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" fill="currentColor" />
            </svg>
          )}
        </button>

      <div className="hero-copy wrap">
        <div className="hero-left">
          <p className="tag">{PROFILE.location}</p>
          <h1 id="hero-title" className="hero-title">
            <span className="hero-hi">Hi, I&apos;m {PROFILE.name}.</span>{" "}
            Senior DevOps <em>Consultant.</em>
          </h1>
        </div>
        <div className="hero-right">
          <p className="hero-sub">
            6+ years of CI/CD pipelines, containerized Java services and Kubernetes workloads on OpenShift and
            Azure (AKS).
          </p>
          <div className="hero-ctas">
            <a href="#work" onClick={go("work")} className="btn btn-primary">
              Explore work
            </a>
            <a href="#contact" onClick={go("contact")} className="btn btn-ghost">
              Let&apos;s talk
            </a>
            {PROFILE.resume && (
              <a href={PROFILE.resume} download className="btn btn-ghost">
              Résumé ↓
            </a>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .hero{position:relative;min-height:100svh;padding-top:84px;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end}
        .hero-ghost{position:absolute;left:50%;top:44%;transform:translate(-50%,-50%);font-weight:800;font-size:clamp(120px,30vw,460px);letter-spacing:-.06em;line-height:.8;color:transparent;-webkit-text-stroke:1.5px rgba(30,35,22,.13);white-space:nowrap;user-select:none;pointer-events:none;animation:ghostIn 1.6s var(--ease) both}
        @keyframes ghostIn{from{opacity:0;letter-spacing:.02em}to{opacity:1}}
        .hero-stage{position:absolute;left:50%;bottom:0;transform:translateX(-50%);height:min(92svh,980px);aspect-ratio:1238/840;max-width:100vw;mix-blend-mode:darken;animation:stageIn 1.4s var(--ease) .1s both}
        @keyframes stageIn{from{opacity:0;transform:translate(-50%,40px)}to{opacity:1;transform:translateX(-50%)}}
        .hero-video{width:100%;height:100%;object-fit:contain;object-position:bottom;background:transparent}
        .hero-sound{position:absolute;z-index:3;left:calc(50% + min(92svh,980px) * .17);bottom:52%;width:46px;height:46px;border-radius:50%;background:var(--fill);color:var(--on-fill);display:grid;place-items:center;transition:transform .5s var(--ease)}
        .hero-sound:hover{transform:scale(1.08)}
        .hero-sound.is-blocked::after{content:"";position:absolute;inset:0;border-radius:50%;border:1.5px solid var(--fill);animation:ping 1.8s var(--ease) infinite}
        @keyframes ping{0%{transform:scale(1);opacity:.7}100%{transform:scale(1.9);opacity:0}}
        .hero-copy{position:relative;z-index:2;display:flex;justify-content:space-between;align-items:flex-end;gap:32px;padding-bottom:clamp(28px,6vh,64px);pointer-events:none}
        .hero-copy a,.hero-copy button{pointer-events:auto}
        .hero-left,.hero-right{max-width:min(420px,34vw);animation:copyIn 1.2s var(--ease) .35s both}
        .hero-right{animation-delay:.5s}
        @keyframes copyIn{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
        .hero-title{font-size:clamp(40px,5.2vw,80px);font-weight:700;letter-spacing:-.05em;line-height:.95;margin-top:14px}
        .hero-title em{display:block;font-family:var(--font-serif);font-style:italic;font-weight:400;color:var(--olive);letter-spacing:-.02em}
        .hero-hi{display:block;font-size:.32em;letter-spacing:-.02em;font-weight:500;color:var(--ink-2);margin-bottom:.5em;line-height:1.2}
        .hero-sub{color:var(--ink-2);font-size:16px;line-height:1.55}
        .hero-ctas{display:flex;flex-wrap:wrap;gap:10px;margin-top:20px}
        @media (max-width:900px){
          .hero{justify-content:flex-start;padding-top:76px}
          .hero-stage{position:relative;left:auto;transform:none;height:62svh;width:100%;aspect-ratio:auto;margin:0 auto;animation:none}
          .hero-video{object-fit:cover;object-position:50% 100%}
          .hero-ghost{top:30%}
          .hero-sound{left:min(calc(50% + 18svh),calc(100% - 60px));bottom:auto;top:calc(76px + 62svh - 90px)}
          .hero-copy{flex-direction:column;align-items:flex-start;gap:18px;padding-top:8px}
          .hero-left,.hero-right{max-width:none}
          .hero-title{font-size:clamp(38px,11vw,56px)}
        }
      `}</style>
    </section>
  );
}
