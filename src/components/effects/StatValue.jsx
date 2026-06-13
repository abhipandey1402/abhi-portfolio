import { useRef, useMemo, useLayoutEffect, useEffect } from "react";

/* count-up stat value — animates from 0 to target when scrolled into view */
export default function StatValue({ raw }) {
  const ref = useRef(null);
  const parsed = useMemo(() => {
    const m = String(raw).match(/([0-9]*\.?[0-9]+)/);
    if (!m) return null;
    return {
      target: parseFloat(m[1]),
      prefix: String(raw).slice(0, m.index),
      suffix: String(raw).slice(m.index + m[1].length),
      decimals: (m[1].split(".")[1] || "").length,
    };
  }, [raw]);

  useLayoutEffect(() => {
    if (!ref.current) return;
    if (!parsed) { ref.current.textContent = raw; return; }
    ref.current.textContent = parsed.prefix + (0).toFixed(parsed.decimals) + parsed.suffix;
  }, [parsed, raw]);

  useEffect(() => {
    if (!parsed || !ref.current) return;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const dur = 1200, t0 = performance.now();
        const tick = (t) => {
          const p = Math.min(1, (t - t0) / dur);
          const ease = 1 - Math.pow(1 - p, 3);
          const v = (parsed.target * ease).toFixed(parsed.decimals);
          if (ref.current) ref.current.textContent = parsed.prefix + v + parsed.suffix;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
        io.unobserve(e.target);
      });
    }, { threshold: 0.5 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [parsed]);

  return <span ref={ref} />;
}
