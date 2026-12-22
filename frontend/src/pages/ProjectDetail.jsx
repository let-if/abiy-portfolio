// import { useEffect, useState } from 'react';
// import { Link, useParams } from 'react-router-dom';
// import { api, assetUrl, errMsg } from '../lib/api.js';
// import { Tag, Button } from '../components/ui.jsx';
// import ThemeToggle from '../components/ThemeToggle.jsx';
// import { dateRange, label } from '../lib/format.js';

// export default function ProjectDetail() {
//   const { slug } = useParams();
//   const [p, setP] = useState(null);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     api.get(`/public/projects/${slug}`).then(setP).catch((e) => setError(errMsg(e)));
//     api.get('/public/portfolio').then((d) => {
//       const a = d.settings?.site?.accent;
//       if (a) document.documentElement.style.setProperty('--accent-color', a);
//     }).catch(() => {});
//   }, [slug]);

//   useEffect(() => { if (p) document.title = p.title; }, [p]);

//   if (error) return <p className="p-10 text-center text-red-600">{error}</p>;
//   if (!p) return <p className="p-10 text-center text-slate-500">Loading…</p>;

//   return (
//     <div className="mx-auto max-w-4xl px-6 py-10">
//       <div className="mb-8 flex items-center justify-between">
//         <Link to="/#projects" className="text-sm text-accent">← Back to projects</Link>
//         <ThemeToggle />
//       </div>
//       <h1 className="text-4xl font-bold tracking-tight">{p.title}</h1>
//       <div className="mt-2 text-sm text-slate-500">
//         {[p.category, label(p.status), dateRange(p.startDate, p.endDate, false)].filter(Boolean).join(' · ')}
//       </div>
//       <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">{p.summary}</p>
//       {p.coverImage && <img src={assetUrl(p.coverImage)} alt={p.title} className="mt-8 w-full rounded-2xl" />}
//       <div className="mt-6 flex flex-wrap gap-2">{p.techStack.map((t) => <Tag key={t}>{t}</Tag>)}</div>
//       <div className="mt-6 flex gap-3">
//         {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer"><Button variant="ghost">Source code</Button></a>}
//         {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer"><Button>Live demo</Button></a>}
//       </div>
//       {p.description && <p className="mt-10 whitespace-pre-line leading-relaxed">{p.description}</p>}
//       {p.images.length > 0 && (
//         <div className="mt-10 grid gap-4 sm:grid-cols-2">
//           {p.images.map((src) => <img key={src} src={assetUrl(src)} alt="" className="rounded-xl" />)}
//         </div>
//       )}
//     </div>
//   );
// }
import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, assetUrl, errMsg } from '../lib/api.js';
import ThemeToggle from '../components/ThemeToggle.jsx';
import CircuitBackground from '../components/fx/CircuitBackground.jsx';
import CircuitArt from '../components/fx/CircuitArt.jsx';
import Tilt from '../components/fx/Tilt.jsx';
import Reveal from '../components/fx/Reveal.jsx';
import { Arrow, ArrowUpRight, Code } from '../components/fx/Icons.jsx';
import { dateRange, label } from '../lib/format.js';

const LED = { COMPLETED: 'bg-emerald-400', IN_PROGRESS: 'bg-amber-400 led', PLANNED: 'bg-sky-400' };

export default function ProjectDetail() {
  const { slug } = useParams();
  const [p, setP] = useState(null);
  const [error, setError] = useState('');
  const [zoom, setZoom] = useState('');

  useEffect(() => {
    try { if (!localStorage.getItem('theme')) document.documentElement.classList.add('dark'); } catch {}
    window.scrollTo(0, 0);
    api.get(`/public/projects/${slug}`).then(setP).catch((e) => setError(errMsg(e)));
    api.get('/public/portfolio').then((d) => {
      const a = d.settings?.site?.accent;
      if (a) document.documentElement.style.setProperty('--accent-color', a);
    }).catch(() => {});
  }, [slug]);

  useEffect(() => { if (p) document.title = p.title; }, [p]);

  const shell = 'min-h-screen bg-slate-50 text-slate-800 dark:bg-[#050816] dark:text-slate-200';
  if (error) return <div className={`${shell} flex items-center justify-center p-10`}><p className="text-red-500">{error}</p></div>;
  if (!p) return <div className={`${shell} flex items-center justify-center p-10`}><p className="font-mono text-slate-500">loading…</p></div>;

  const dates = dateRange(p.startDate, p.endDate, false);
  const paragraphs = (p.description || '').split(/\n{2,}/).filter(Boolean);

  return (
    <div className={shell}>
      <header className="glass fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
          <Link to="/#projects" className="flex items-center gap-2 text-sm font-semibold text-accent">
            <Arrow className="h-4 w-4 rotate-180" /> All projects
          </Link>
          <ThemeToggle />
        </div>
      </header>

      <section className="relative isolate overflow-hidden pb-10 pt-32">
        <div className="absolute inset-0 -z-10">
          <div className="grid-bg absolute inset-0" />
          <CircuitBackground waves={false} density={0.6} />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-slate-50 to-transparent dark:from-[#050816]" />
        </div>
        <div className="mx-auto max-w-6xl px-6">
          <div className="rise flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-widest">
            {p.category && <span className="text-accent">{p.category}</span>}
            <span className="glass flex items-center gap-2 rounded-full px-3 py-1">
              <span className={`h-2 w-2 rounded-full ${LED[p.status] || 'bg-slate-400'}`} /> {label(p.status)}
            </span>
            {dates && <span className="text-slate-500">{dates}</span>}
          </div>
          <h1 className="text-gradient rise mt-5 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl" style={{ '--d': '100ms' }}>
            {p.title}
          </h1>
          <p className="rise mt-5 max-w-3xl text-xl leading-relaxed text-slate-600 dark:text-slate-400" style={{ '--d': '200ms' }}>{p.summary}</p>
          <div className="rise mt-6 flex flex-wrap gap-2" style={{ '--d': '300ms' }}>
            {p.techStack.map((t) => (
              <span key={t} className="rounded-md border border-accent/30 bg-accent/10 px-2.5 py-1 font-mono text-xs text-accent">{t}</span>
            ))}
          </div>
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ '--d': '400ms' }}>
            {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer" className="btn-glow">Live demo <ArrowUpRight className="h-4 w-4" /></a>}
            {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer" className="btn-outline"><Code className="h-4 w-4" /> Source code</a>}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-14 px-6 pb-24">
        <Reveal>
          <Tilt max={3} scale={1.01} className="rounded-3xl">
            <div className="glass overflow-hidden rounded-3xl p-2">
              {p.coverImage
                ? <img src={assetUrl(p.coverImage)} alt={p.title} className="w-full rounded-2xl" />
                : <CircuitArt className="aspect-video w-full rounded-2xl" />}
            </div>
          </Tilt>
        </Reveal>

        {paragraphs.length > 0 && (
          <Reveal>
            <div className="glass mx-auto max-w-3xl space-y-5 rounded-3xl p-8 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
              <div className="font-mono text-xs uppercase tracking-widest text-accent">// overview</div>
              {paragraphs.map((t, i) => <p key={i} className="whitespace-pre-line">{t}</p>)}
            </div>
          </Reveal>
        )}

        {p.images.length > 0 && (
          <div>
            <div className="mb-6 font-mono text-xs uppercase tracking-widest text-accent">// gallery</div>
            <div className="grid gap-5 sm:grid-cols-2">
              {p.images.map((src, i) => (
                <Reveal key={src} delay={(i % 2) * 100}>
                  <button onClick={() => setZoom(src)} className="glass group block w-full overflow-hidden rounded-2xl p-1.5">
                    <img src={assetUrl(src)} alt="" className="w-full rounded-xl transition duration-500 group-hover:scale-[1.03]" />
                  </button>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </main>

      {zoom && (
        <div onClick={() => setZoom('')} className="fixed inset-0 z-[60] flex cursor-zoom-out items-center justify-center bg-black/85 p-6">
          <img src={assetUrl(zoom)} alt="" className="max-h-full max-w-full rounded-2xl" />
        </div>
      )}
    </div>
  );
}
