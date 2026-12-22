import { useEffect, useRef } from 'react';

function hexToRgb(hex) {
  const h = (hex || '').trim().replace('#', '');
  const f = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  if (!/^[0-9a-f]{6}$/i.test(f)) return [2, 132, 199];
  return [parseInt(f.slice(0, 2), 16), parseInt(f.slice(2, 4), 16), parseInt(f.slice(4, 6), 16)];
}

// Animated PCB traces with travelling current pulses + three-phase AC waves.
export default function CircuitBackground({ waves = true, density = 1, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const CELL = 44;
    let w = 0, h = 0, traces = [], raf = 0, visible = true, last = performance.now();
    let accent = [2, 132, 199], accentCheck = -10;
    const SPARK = [245, 158, 11], CYAN = [34, 211, 238];

    function build() {
      const r = canvas.getBoundingClientRect();
      w = r.width; h = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(w * dpr));
      canvas.height = Math.max(1, Math.floor(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cols = Math.floor(w / CELL), rows = Math.floor(h / CELL);
      const n = Math.floor(((cols * rows) / 12) * density);
      traces = [];
      for (let i = 0; i < n; i++) {
        let x = Math.floor(Math.random() * cols), y = Math.floor(Math.random() * rows);
        const pts = [[x * CELL, y * CELL]];
        let horiz = Math.random() > 0.5;
        const segs = 2 + Math.floor(Math.random() * 3);
        for (let s = 0; s < segs; s++) {
          const len = (2 + Math.floor(Math.random() * 5)) * (Math.random() > 0.5 ? 1 : -1);
          if (horiz) x = Math.max(0, Math.min(cols, x + len));
          else y = Math.max(0, Math.min(rows, y + len));
          pts.push([x * CELL, y * CELL]);
          horiz = !horiz;
        }
        const lens = [];
        let total = 0;
        for (let k = 1; k < pts.length; k++) {
          const d = Math.hypot(pts[k][0] - pts[k - 1][0], pts[k][1] - pts[k - 1][1]);
          lens.push(d); total += d;
        }
        if (total < CELL * 2) continue;
        traces.push({
          pts, lens, total,
          pos: Math.random(),
          speed: (50 + Math.random() * 90) / total,
          spark: Math.random() > 0.82,
        });
      }
    }

    function pointAt(tr, f) {
      let d = ((f % 1) + 1) % 1 * tr.total;
      for (let k = 0; k < tr.lens.length; k++) {
        if (d <= tr.lens[k]) {
          const a = tr.pts[k], b = tr.pts[k + 1], t = d / tr.lens[k];
          return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
        }
        d -= tr.lens[k];
      }
      return tr.pts[tr.pts.length - 1];
    }

    function draw(now) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const time = now / 1000;
      if (time - accentCheck > 1) {
        accentCheck = time;
        accent = hexToRgb(getComputedStyle(document.documentElement).getPropertyValue('--accent-color'));
      }
      const dark = document.documentElement.classList.contains('dark');
      const [ar, ag, ab] = accent;
      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 1;
      ctx.lineJoin = 'round';

      for (const tr of traces) {
        ctx.strokeStyle = `rgba(${ar},${ag},${ab},${dark ? 0.2 : 0.17})`;
        ctx.beginPath();
        tr.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.stroke();
        ctx.fillStyle = `rgba(${ar},${ag},${ab},${dark ? 0.5 : 0.4})`;
        for (const p of [tr.pts[0], tr.pts[tr.pts.length - 1]]) {
          ctx.beginPath(); ctx.arc(p[0], p[1], 2.4, 0, Math.PI * 2); ctx.fill();
        }
      }

      if (!reduce) {
        for (const tr of traces) {
          tr.pos = (tr.pos + tr.speed * dt) % 1;
          const c = tr.spark ? SPARK : tr.pos > 0.5 ? CYAN : accent;
          for (let k = 0; k < 9; k++) {
            const [x, y] = pointAt(tr, tr.pos - k * 0.014);
            ctx.fillStyle = `rgba(${c[0]},${c[1]},${c[2]},${(1 - k / 9) * 0.95})`;
            if (k === 0) { ctx.shadowColor = `rgb(${c[0]},${c[1]},${c[2]})`; ctx.shadowBlur = 12; }
            ctx.beginPath(); ctx.arc(x, y, 3 * (1 - k / 11) + 0.4, 0, Math.PI * 2); ctx.fill();
            if (k === 0) ctx.shadowBlur = 0;
          }
        }
      }

      if (waves) {
        const base = h * 0.88;
        const amp = Math.min(34, h * 0.06);
        const cols3 = [accent, CYAN, SPARK];
        ctx.lineWidth = 1.6;
        for (let p = 0; p < 3; p++) {
          const c = cols3[p];
          ctx.beginPath();
          for (let x = 0; x <= w; x += 6) {
            const y = base + Math.sin(x / 110 - time * 1.6 + p * 2.0944) * amp;
            x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
          }
          ctx.strokeStyle = `rgba(${c[0]},${c[1]},${c[2]},${dark ? 0.5 : 0.42})`;
          ctx.stroke();
        }
      }
    }

    function loop(now) {
      if (visible) draw(now);
      raf = requestAnimationFrame(loop);
    }

    build();
    draw(performance.now());
    let t2;
    if (reduce) t2 = setTimeout(() => draw(performance.now()), 600);
    else raf = requestAnimationFrame(loop);

    const ro = new ResizeObserver(() => { build(); draw(performance.now()); });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(canvas);

    return () => { cancelAnimationFrame(raf); clearTimeout(t2); ro.disconnect(); io.disconnect(); };
  }, [waves, density]);

  return <canvas ref={ref} className={`absolute inset-0 h-full w-full ${className}`} aria-hidden="true" />;
}
