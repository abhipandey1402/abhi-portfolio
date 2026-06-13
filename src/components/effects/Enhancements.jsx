import { useEffect } from "react";

/* global effects: card spotlight + scramble-on-view */
export default function Enhancements() {
  useEffect(() => {
    // spotlight
    const cards = document.querySelectorAll(".product, .skill-card, .cert, .tl-card, .stat, .stat-edu, .contact-panel");
    cards.forEach((c) => c.classList.add("spotlight"));
    const onMove = (e) => {
      const c = e.target.closest(".spotlight");
      if (!c) return;
      const r = c.getBoundingClientRect();
      c.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
      c.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
    };
    document.addEventListener("mousemove", onMove);

    // scramble decode on view
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const chars = "ABCDEFGHIJKLMNPQRSTUVWXYZ0123456789/<>#*+";
    const keep = (ch) => ch === " " || ch === "·" || ch === "/" || ch === "—" || ch === ".";
    const timers = [];
    function scramble(el) {
      const final = el.dataset.final || el.textContent;
      el.dataset.final = final;
      if (reduce) { el.textContent = final; return; }
      let frame = 0;
      const total = 22;
      const id = setInterval(() => {
        frame++;
        const reveal = (frame / total) * final.length;
        el.textContent = final
          .split("")
          .map((ch, i) => (keep(ch) || i < reveal ? final[i] : chars[(Math.random() * chars.length) | 0]))
          .join("");
        if (frame >= total) { clearInterval(id); el.textContent = final; }
      }, 30);
      timers.push(id);
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { scramble(e.target); io.unobserve(e.target); }
      });
    }, { threshold: 0.6 });
    document.querySelectorAll("[data-scramble]").forEach((el) => io.observe(el));

    return () => {
      document.removeEventListener("mousemove", onMove);
      io.disconnect();
      timers.forEach((id) => clearInterval(id));
    };
  }, []);
  return null;
}
