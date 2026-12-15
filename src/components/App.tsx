"use client";

import { SmoothScroll } from "@/lib/scroll";
import Navigation from "./Navigation";
import Hero from "./hero/Hero";
import About from "./sections/About";
import Skills from "./sections/Skills";
import Work from "./sections/Work";
import Lab from "./sections/Lab";
import Certifications from "./sections/Certifications";
import Experience from "./sections/Experience";
import Achievements from "./sections/Achievements";
import Contact from "./sections/Contact";
import RevealObserver from "./ui/RevealObserver";
import Terminal from "./Terminal";
import ChatAssistant from "./ChatAssistant";

export default function App() {
  return (
    <SmoothScroll>
      <a href="#about" className="skip">
        Skip to content
      </a>
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Work />
        <Lab />
        <Certifications />
        <Experience />
        <Achievements />
        <Contact />
      </main>
      <RevealObserver />
      <Terminal />
      <ChatAssistant />
      <style>{`
        .skip{position:fixed;left:12px;top:-60px;z-index:100;background:var(--fill);color:var(--on-fill);padding:10px 16px;border-radius:999px;transition:top .3s var(--ease)}
        .skip:focus{top:12px}
      `}</style>
    </SmoothScroll>
  );
}
