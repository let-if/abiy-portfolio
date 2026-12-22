// import { assetUrl } from '../../lib/api.js';
// import { Button } from '../ui.jsx';

// export default function Hero({ data }) {
//   const { profile: p, stats, socialLinks, settings } = data;
//   const name = p?.fullName || 'Your Name';
//   const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('');
//   return (
//     <section id="hero" className="relative scroll-mt-20 overflow-hidden">
//       <div className="absolute inset-0 -z-10 bg-linear-to-b from-accent/10 to-transparent" />
//       <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-24 md:grid-cols-[1fr_auto]">
//         <div>
//           {p?.availability && (
//             <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
//               <span className="h-2 w-2 rounded-full bg-accent" /> {p.availability}
//             </span>
//           )}
//           <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">{name}</h1>
//           {p?.headline && <p className="mt-3 text-xl font-medium text-accent">{p.headline}</p>}
//           {(p?.bio || settings?.site?.tagline) && (
//             <p className="mt-5 max-w-2xl text-lg text-slate-600 dark:text-slate-400">
//               {p?.bio || settings.site.tagline}
//             </p>
//           )}
//           <div className="mt-8 flex flex-wrap gap-3">
//             <a href="/#projects"><Button>View projects</Button></a>
//             <a href="/#contact"><Button variant="ghost">Contact me</Button></a>
//             {p?.resumeUrl && (
//               <a href={assetUrl(p.resumeUrl)} target="_blank" rel="noreferrer">
//                 <Button variant="ghost">Resume</Button>
//               </a>
//             )}
//           </div>
//           {socialLinks?.length > 0 && (
//             <div className="mt-6 flex flex-wrap gap-2">
//               {socialLinks.map((s) => (
//                 <a key={s.id} href={s.url} target="_blank" rel="noreferrer"
//                   className="rounded-full border border-slate-300 px-3 py-1 text-sm hover:border-accent hover:text-accent dark:border-slate-700">
//                   {s.platform}
//                 </a>
//               ))}
//             </div>
//           )}
//         </div>
//         <div className="mx-auto">
//           {p?.avatarUrl ? (
//             <img src={assetUrl(p.avatarUrl)} alt={name}
//               className="h-56 w-56 rounded-full object-cover ring-4 ring-accent/30 sm:h-72 sm:w-72" />
//           ) : (
//             <div className="flex h-56 w-56 items-center justify-center rounded-full bg-accent/10 text-6xl font-bold text-accent ring-4 ring-accent/30 sm:h-72 sm:w-72">
//               {initials}
//             </div>
//           )}
//         </div>
//       </div>
//       {stats?.length > 0 && (
//         <div className="mx-auto grid max-w-6xl grid-cols-2 gap-4 px-6 pb-12 sm:grid-cols-4">
//           {stats.map((s) => (
//             <div key={s.id} className="rounded-2xl border border-slate-200 p-4 text-center dark:border-slate-800">
//               <div className="text-3xl font-bold text-accent">{s.value}</div>
//               <div className="text-sm text-slate-500 dark:text-slate-400">{s.label}</div>
//             </div>
//           ))}
//         </div>
//       )}
//     </section>
//   );
// }
import { useEffect, useRef, useState } from 'react';
import { assetUrl } from '../../lib/api.js';
import CircuitBackground from '../fx/CircuitBackground.jsx';
import OrbitSymbols from '../fx/OrbitSymbols.jsx';
import Tilt from '../fx/Tilt.jsx';
import { Arrow, Download } from '../fx/Icons.jsx';

function useTyper(words, speed = 70, pause = 1600) {
  const [text, setText] = useState('');
  const key = words.join('|');
  useEffect(() => {
    let i = 0, j = 0, del = false, timer;
    const tick = () => {
      const w = words[i % words.length];
      if (!del) {
        j++; setText(w.slice(0, j));
        if (j === w.length) { del = true; timer = setTimeout(tick, pause); return; }
      } else {
        j--; setText(w.slice(0, j));
        if (j === 0) { del = false; i++; }
      }
      timer = setTimeout(tick, del ? 35 : speed);
    };
    timer = setTimeout(tick, 500);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return text;
}

function CountUp({ value }) {
  const m = String(value).match(/^(\d+(?:\.\d+)?)(.*)$/);
  const [n, setN] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    if (!m || !ref.current) return;
    const target = parseFloat(m[1]);
    let raf, started = false;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started) return;
      started = true;
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / 1400);
        setN(target * (1 - Math.pow(1 - p, 3)));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  if (!m) return <span>{value}</span>;
  const dec = (m[1].split('.')[1] || '').length;
  return <span ref={ref}>{n.toFixed(dec)}{m[2]}</span>;
}

function Readout() {
  const [v, setV] = useState({ f: 50, u: 230 });
  useEffect(() => {
    const id = setInterval(
      () => setV({ f: 50 + (Math.random() - 0.5) * 0.04, u: 230 + (Math.random() - 0.5) * 0.6 }), 900);
    return () => clearInterval(id);
  }, []);
  return (
    <div className="glass float absolute -bottom-2 right-0 z-30 hidden rounded-2xl px-4 py-3 font-mono text-xs sm:block">
      <div className="mb-1 flex items-center gap-2 uppercase tracking-widest text-slate-500">
        <span className="led h-2 w-2 rounded-full bg-emerald-400" /> live grid
      </div>
      <div className="text-accent">f = {v.f.toFixed(2)} Hz</div>
      <div className="text-spark">V = {v.u.toFixed(1)} V</div>
    </div>
  );
}

function HeroVisual({ name, avatarUrl, initials }) {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[460px]">
      <div className="absolute inset-[10%] rounded-full bg-accent/30 blur-3xl" />
      <div className="absolute inset-0" style={{ perspective: '900px' }}>
        <span className="ring" style={{ '--rx': '72deg', '--t': '22s' }} />
        <span className="ring ring-rev" style={{ '--rx': '72deg', '--t': '30s', inset: '7%' }} />
        <span className="ring" style={{ '--rx': '60deg', '--t': '40s', inset: '-5%', opacity: 0.5 }} />
      </div>
      <Tilt max={14} scale={1.05} className="absolute inset-[22%] rounded-full" style={{ zIndex: 10 }}>
        <div className="h-full w-full rounded-full bg-linear-to-br from-accent via-cyan-400 to-spark p-1.5 shadow-[0_0_70px_-10px_var(--accent-color)]">
          <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-slate-900">
            {avatarUrl ? (
              <img src={assetUrl(avatarUrl)} alt={name} className="h-full w-full object-cover" />
            ) : (
              <span className="text-5xl font-extrabold text-gradient sm:text-6xl">{initials}</span>
            )}
          </div>
        </div>
      </Tilt>
      <OrbitSymbols />
      <Readout />
    </div>
  );
}

export default function Hero({ data }) {
  const { profile: p, stats, socialLinks, skills, settings } = data;
  const name = p?.fullName || 'Your Name';
  const initials = name.split(' ').map((w) => w[0]).slice(0, 2).join('');
  const words = [...new Set([...(p?.majors || []), ...skills.map((s) => s.category)])].slice(0, 6);
  const typed = useTyper(words.length ? words : ['Power Systems', 'Control Systems', 'Applied Physics']);
  const status = p?.availability || p?.title || 'Electrical Power & Control Engineering';

  return (
    <section id="hero" className="relative isolate overflow-hidden bg-slate-50 pb-16 pt-28 dark:bg-[#050816] lg:min-h-screen">
      <div className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0" />
        <CircuitBackground />
        <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-accent/20 blur-[110px]" />
        <div className="absolute -right-20 bottom-10 h-80 w-80 rounded-full bg-spark/15 blur-[110px]" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-slate-50 to-transparent dark:from-[#050816]" />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <span className="rise glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-accent">
            <span className="led h-2 w-2 rounded-full bg-emerald-400" /> {status}
          </span>
          <h1 className="rise mt-6 text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl" style={{ '--d': '100ms' }}>
            <span className="text-gradient">{name}</span>
          </h1>
          {p?.headline && (
            <p className="rise mt-4 text-xl font-medium sm:text-2xl" style={{ '--d': '200ms' }}>{p.headline}</p>
          )}
          <p className="rise mt-3 font-mono text-sm text-slate-500 dark:text-slate-400" style={{ '--d': '300ms' }}>
            {'>'} focused on <span className="text-accent">{typed}</span><span className="blink text-accent">▍</span>
          </p>
          {(p?.bio || settings?.site?.tagline) && (
            <p className="rise mt-5 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-400" style={{ '--d': '400ms' }}>
              {p?.bio || settings.site.tagline}
            </p>
          )}
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ '--d': '500ms' }}>
            <a href="/#projects" className="btn-glow">View projects <Arrow className="h-4 w-4" /></a>
            <a href="/#contact" className="btn-outline">Contact me</a>
            {p?.resumeUrl && (
              <a href={assetUrl(p.resumeUrl)} target="_blank" rel="noreferrer" className="btn-outline">
                <Download className="h-4 w-4" /> Resume
              </a>
            )}
          </div>
          {socialLinks?.length > 0 && (
            <div className="rise mt-7 flex flex-wrap gap-2" style={{ '--d': '600ms' }}>
              {socialLinks.map((s) => (
                <a key={s.id} href={s.url} target="_blank" rel="noreferrer"
                  className="glass rounded-full px-4 py-1.5 text-sm font-medium transition hover:-translate-y-0.5 hover:text-accent">
                  {s.platform}
                </a>
              ))}
            </div>
          )}
        </div>

        <div className="rise" style={{ '--d': '300ms' }}>
          <HeroVisual name={name} avatarUrl={p?.avatarUrl} initials={initials} />
        </div>
      </div>

      {stats?.length > 0 && (
        <div className="mx-auto mt-16 grid max-w-7xl grid-cols-2 gap-4 px-6 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.id} className="glass rounded-2xl p-5 text-center">
              <div className="text-gradient text-4xl font-extrabold"><CountUp value={s.value} /></div>
              <div className="mt-1 font-mono text-xs uppercase tracking-widest text-slate-500 dark:text-slate-400">{s.label}</div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
