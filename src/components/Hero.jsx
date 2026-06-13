import { useState, useEffect } from "react";
import InkCanvas from "./effects/InkCanvas.jsx";
import { PROFILE } from "../data/portfolio.js";

export default function Hero() {
  const [clock, setClock] = useState("");
  useEffect(() => {
    const tick = () => setClock(new Date().toUTCString().slice(17, 25));
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <header className="hero" id="top" data-screen-label="Hero">
      <InkCanvas />
      <div className="hero-fade" />

      <div className="hero-status mono">
        <span><span className="dot-live" /> AVAILABLE</span>
        <span>{clock || "--:--:--"} UTC</span>
      </div>

      <div className="hero-inner">
        <div className="hero-eyebrow mono reveal in" data-scramble>
          AGENTIC AI ENGINEER · HEALTHCARE
        </div>
        <h1 className="hero-name reveal in d1">
          Abhi Pandey<span className="hero-dot">.</span>
        </h1>
        <p className="hero-sub reveal in d2">
          I design intelligent systems for the future of care.
        </p>
        <p className="hero-desc reveal in d3">
          From multi-agent architectures to full clinical platforms — turning complexity
          into calm, human-centered software.
        </p>
        <div className="hero-cta reveal in d4">
          <a className="btn btn-primary" href="#products">View Work</a>
          <a className="btn" href="#contact">Get in Touch</a>
          <a className="btn" href={PROFILE.links.resume} target="_blank" rel="noopener">Résumé ↓</a>
        </div>
      </div>

      <a className="hero-scroll mono" href="#about">
        <span>SCROLL</span>
        <span className="hero-scroll-line" />
      </a>
    </header>
  );
}
