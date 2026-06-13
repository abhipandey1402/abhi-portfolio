import { useRef, useEffect } from "react";

/* ============================================================
   GALAXY-INK HERO — flow-field particle field on canvas
   Smooth ink trails, black/white with orange embers.
   ============================================================ */
export default function InkCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let raf, W, H, DPR, particles = [], meteors = [];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = { x: -9999, y: -9999, active: false };
    let t = 0;

    function resize() {
      DPR = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = W * DPR;
      canvas.height = H * DPR;
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      ctx.fillStyle = "#050506";
      ctx.fillRect(0, 0, W, H);
      build();
    }

    function build() {
      const count = Math.min(820, Math.max(260, Math.floor((W * H) / 2400)));
      particles = [];
      for (let i = 0; i < count; i++) particles.push(spawn(true));
    }

    function spawn(initial) {
      // bias toward centre for a soft galactic core density
      const cx = W * 0.55, cy = H * 0.5;
      const ang = Math.random() * Math.PI * 2;
      const rad = Math.pow(Math.random(), 0.6) * Math.max(W, H) * 0.62;
      return {
        x: initial ? cx + Math.cos(ang) * rad : Math.random() * W,
        y: initial ? cy + Math.sin(ang) * rad * 0.7 : Math.random() * H,
        px: 0, py: 0,
        speed: 0.4 + Math.random() * 1.0,
        life: 0,
        maxLife: 120 + Math.random() * 320,
        ember: Math.random() < 0.13, // orange minority
      };
    }

    // cheap layered-sine flow field + gentle galactic swirl
    function angleAt(x, y) {
      const n =
        Math.sin(x * 0.0015 + Math.cos(y * 0.0011 + t) * 1.7) +
        Math.cos(y * 0.0014 - Math.sin(x * 0.0009 + t * 0.6) * 1.7);
      const cx = W * 0.55, cy = H * 0.5;
      const swirl = Math.atan2(y - cy, x - cx) + Math.PI / 2;
      return n * Math.PI * 0.9 + swirl * 0.35;
    }

    function frame() {
      t += 0.0016;
      // fade previous frame → ink trails
      ctx.fillStyle = "rgba(5,5,6,0.058)";
      ctx.fillRect(0, 0, W, H);

      ctx.lineWidth = 1;
      for (const p of particles) {
        p.px = p.x; p.py = p.y;
        let a = angleAt(p.x, p.y);

        if (mouse.active) {
          const dx = p.x - mouse.x, dy = p.y - mouse.y;
          const d = Math.hypot(dx, dy);
          if (d < 210) {
            const swirl = Math.atan2(dy, dx) + Math.PI / 2;
            const w = (210 - d) / 210;
            a = a * (1 - w) + swirl * w;
            p.x -= (dx / (d || 1)) * w * 0.6;
            p.y -= (dy / (d || 1)) * w * 0.6;
          }
        }

        p.x += Math.cos(a) * p.speed;
        p.y += Math.sin(a) * p.speed;
        p.life++;

        const fade = Math.min(1, p.life / 30) * Math.min(1, (p.maxLife - p.life) / 40);
        if (p.ember) {
          ctx.strokeStyle = `rgba(255,${118 + Math.floor(fade * 40)},45,${0.42 * fade})`;
        } else {
          ctx.strokeStyle = `rgba(232,235,240,${0.16 * fade})`;
        }
        ctx.beginPath();
        ctx.moveTo(p.px, p.py);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        if (p.life > p.maxLife || p.x < -40 || p.x > W + 40 || p.y < -40 || p.y > H + 40) {
          Object.assign(p, spawn(false), { life: 0 });
        }
      }

      // meteors streaking through the hero
      if (!reduce && meteors.length < 3 && Math.random() < 0.007) {
        const sp = 5 + Math.random() * 5;
        meteors.push({
          x: Math.random() * W * 1.2, y: -50 - Math.random() * 120,
          vx: -(1.6 + Math.random() * 2), vy: sp,
          len: 110 + Math.random() * 130, ember: Math.random() < 0.4,
        });
      }
      meteors = meteors.filter((m) => {
        m.x += m.vx; m.y += m.vy;
        const s = Math.hypot(m.vx, m.vy);
        const tx = m.x - (m.vx / s) * m.len, ty = m.y - (m.vy / s) * m.len;
        const col = m.ember ? "255,150,70" : "232,238,248";
        const g = ctx.createLinearGradient(m.x, m.y, tx, ty);
        g.addColorStop(0, `rgba(${col},0.9)`); g.addColorStop(1, `rgba(${col},0)`);
        ctx.strokeStyle = g; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(m.x, m.y); ctx.lineTo(tx, ty); ctx.stroke();
        ctx.fillStyle = `rgba(${col},0.95)`;
        ctx.beginPath(); ctx.arc(m.x, m.y, 1.4, 0, Math.PI * 2); ctx.fill();
        return m.y < H + 100 && m.x > -150;
      });

      raf = requestAnimationFrame(frame);
    }

    function onMove(e) {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; mouse.active = true;
    }
    function onLeave() { mouse.active = false; mouse.x = -9999; mouse.y = -9999; }
    function onTouch(e) {
      if (!e.touches[0]) return;
      const r = canvas.getBoundingClientRect();
      mouse.x = e.touches[0].clientX - r.left; mouse.y = e.touches[0].clientY - r.top; mouse.active = true;
    }

    resize();
    if (reduce) {
      // draw a single static field pass
      for (let i = 0; i < 220; i++) frame();
      cancelAnimationFrame(raf);
    } else {
      frame();
    }
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseout", onLeave);
    window.addEventListener("touchmove", onTouch, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout", onLeave);
      window.removeEventListener("touchmove", onTouch);
    };
  }, []);

  return <canvas ref={canvasRef} className="ink-canvas" />;
}
