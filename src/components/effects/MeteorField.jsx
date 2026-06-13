import { useRef, useEffect } from "react";

/* full-page meteor layer (fixed, behind all content) */
export default function MeteorField() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, ctx = c.getContext("2d");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf, W, H, DPR, meteors = [];
    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      c.width = W * DPR; c.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    function spawn() {
      const speed = 5 + Math.random() * 5;
      return {
        x: Math.random() * W * 1.2,
        y: -60 - Math.random() * 160,
        vx: -(1.6 + Math.random() * 2.2),
        vy: speed,
        len: 110 + Math.random() * 150,
        ember: Math.random() < 0.45,
      };
    }
    function frame() {
      ctx.clearRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";
      if (meteors.length < 4 && Math.random() < 0.008) meteors.push(spawn());
      meteors = meteors.filter((p) => {
        p.x += p.vx; p.y += p.vy;
        const sp = Math.hypot(p.vx, p.vy);
        const tx = p.x - (p.vx / sp) * p.len, ty = p.y - (p.vy / sp) * p.len;
        const col = p.ember ? "255,150,70" : "228,234,244";
        const g = ctx.createLinearGradient(p.x, p.y, tx, ty);
        g.addColorStop(0, `rgba(${col},0.85)`);
        g.addColorStop(1, `rgba(${col},0)`);
        ctx.strokeStyle = g; ctx.lineWidth = 1.3;
        ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(tx, ty); ctx.stroke();
        ctx.fillStyle = `rgba(${col},0.95)`;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.3, 0, Math.PI * 2); ctx.fill();
        return p.y < H + 120 && p.x > -160;
      });
      ctx.globalCompositeOperation = "source-over";
      raf = requestAnimationFrame(frame);
    }
    resize(); frame();
    window.addEventListener("resize", resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} className="meteor-field" />;
}
