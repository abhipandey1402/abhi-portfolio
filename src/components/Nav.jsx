import { useState, useEffect } from "react";
import { PROFILE } from "../data/portfolio.js";

const items = [
  ["about", "About"],
  ["experience", "Experience"],
  ["products", "Systems"],
  ["skills", "Stack"],
  ["contact", "Contact"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("top");

  useEffect(() => {
    const ids = ["top", ...items.map((i) => i[0])];
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      let cur = "top";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) cur = id;
      }
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={"nav " + (scrolled ? "nav-solid" : "")}>
      <a className="nav-brand" href="#top">
        <span className="nav-mark">◈</span>
        <span className="nav-name mono">ABHI.P</span>
        <span className="nav-tag mono">/ AGENTIC·AI</span>
      </a>
      <div className="nav-links">
        {items.map(([id, label]) => (
          <a key={id} href={"#" + id} className={"nav-link mono " + (active === id ? "on" : "")}>
            {label}
          </a>
        ))}
      </div>
      <a className="nav-cta mono" href={PROFILE.links.resume} target="_blank" rel="noopener">
        ↓ RESUME
      </a>
    </nav>
  );
}
