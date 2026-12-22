// import { useState } from 'react';
// import { Link } from 'react-router-dom';
// import SectionShell from '../SectionShell.jsx';
// import { Tag } from '../ui.jsx';
// import { assetUrl } from '../../lib/api.js';
// import { label } from '../../lib/format.js';

// export default function Projects({ data, section }) {
//   const [cat, setCat] = useState('All');
//   const cats = ['All', ...new Set(data.projects.map((p) => p.category).filter(Boolean))];
//   const list = data.projects
//     .filter((p) => cat === 'All' || p.category === cat)
//     .sort((a, b) => Number(b.featured) - Number(a.featured));
//   return (
//     <SectionShell section={section}>
//       {cats.length > 2 && (
//         <div className="mb-8 flex flex-wrap gap-2">
//           {cats.map((c) => (
//             <button key={c} onClick={() => setCat(c)}
//               className={`rounded-full px-4 py-1.5 text-sm ${cat === c ? 'bg-accent text-white' : 'border border-slate-300 dark:border-slate-700'}`}>
//               {c}
//             </button>
//           ))}
//         </div>
//       )}
//       <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//         {list.map((p) => (
//           <Link key={p.id} to={`/projects/${p.slug}`}
//             className="group overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
//             <div className="aspect-video bg-accent/10">
//               {p.coverImage && <img src={assetUrl(p.coverImage)} alt={p.title} className="h-full w-full object-cover" />}
//             </div>
//             <div className="p-5">
//               <div className="mb-2 flex items-center gap-2 text-xs text-slate-500">
//                 {p.featured && <span className="text-accent">★ Featured</span>}
//                 <span>{label(p.status)}</span>
//               </div>
//               <h3 className="font-semibold group-hover:text-accent">{p.title}</h3>
//               <p className="mt-2 line-clamp-3 text-sm text-slate-600 dark:text-slate-400">{p.summary}</p>
//               <div className="mt-4 flex flex-wrap gap-1.5">
//                 {p.techStack.slice(0, 4).map((t) => <Tag key={t}>{t}</Tag>)}
//               </div>
//             </div>
//           </Link>
//         ))}
//       </div>
//     </SectionShell>
//   );
// }
import { useState } from 'react';
import { Link } from 'react-router-dom';
import SectionShell from '../SectionShell.jsx';
import Reveal from '../fx/Reveal.jsx';
import Tilt from '../fx/Tilt.jsx';
import CircuitArt from '../fx/CircuitArt.jsx';
import { Star, ArrowUpRight } from '../fx/Icons.jsx';
import { assetUrl } from '../../lib/api.js';
import { label } from '../../lib/format.js';

const LED = { COMPLETED: 'bg-emerald-400', IN_PROGRESS: 'bg-amber-400 led', PLANNED: 'bg-sky-400' };

function ProjectCard({ p, wide }) {
  return (
    <Link to={`/projects/${p.slug}`} className="group block h-full">
      <Tilt max={6} className="h-full rounded-3xl">
        <article className={`glass relative h-full overflow-hidden rounded-3xl ${wide ? 'md:flex' : ''}`}>
          <div className={`relative overflow-hidden ${wide ? 'md:w-[55%]' : 'aspect-video'}`}>
            {p.coverImage ? (
              <img src={assetUrl(p.coverImage)} alt={p.title}
                className="h-full min-h-[220px] w-full object-cover transition duration-700 group-hover:scale-110" />
            ) : (
              <CircuitArt className="h-full min-h-[220px] w-full transition duration-700 group-hover:scale-110" />
            )}
            <div className="absolute inset-0 bg-linear-to-t from-slate-950/60 via-transparent to-transparent" />
            <span className="glass absolute left-4 top-4 flex items-center gap-2 rounded-full px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-white !bg-slate-900/60">
              <span className={`h-2 w-2 rounded-full ${LED[p.status] || 'bg-slate-400'}`} /> {label(p.status)}
            </span>
            {p.featured && (
              <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-spark px-3 py-1 text-[11px] font-bold uppercase text-slate-900">
                <Star className="h-3 w-3" /> Featured
              </span>
            )}
          </div>
          <div className={`flex flex-col p-6 ${wide ? 'md:w-[45%] md:justify-center md:p-8' : ''}`}>
            {p.category && <div className="font-mono text-xs uppercase tracking-widest text-accent">{p.category}</div>}
            <h3 className={`mt-2 font-bold leading-snug transition group-hover:text-accent ${wide ? 'text-2xl' : 'text-xl'}`}>{p.title}</h3>
            <p className={`mt-3 text-slate-600 dark:text-slate-400 ${wide ? 'line-clamp-5' : 'line-clamp-3'}`}>{p.summary}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {p.techStack.slice(0, wide ? 6 : 4).map((t) => (
                <span key={t} className="rounded-md border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[11px] text-accent">{t}</span>
              ))}
            </div>
            <div className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-accent">
              View project <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
          </div>
        </article>
      </Tilt>
    </Link>
  );
}

export default function Projects({ data, section }) {
  const [cat, setCat] = useState('All');
  const cats = ['All', ...new Set(data.projects.map((p) => p.category).filter(Boolean))];
  const list = data.projects
    .filter((p) => cat === 'All' || p.category === cat)
    .sort((a, b) => Number(b.featured) - Number(a.featured));

  return (
    <SectionShell section={section}>
      {cats.length > 2 && (
        <div className="mb-10 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`rounded-full px-5 py-2 text-sm font-medium transition ${
                cat === c ? 'bg-accent text-white shadow-lg shadow-accent/30' : 'glass hover:text-accent'}`}>
              {c}
            </button>
          ))}
        </div>
      )}
      <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => {
          const wide = p.featured && i === 0 && list.length > 1;
          return (
            <Reveal key={p.id} delay={(i % 3) * 100} className={`h-full ${wide ? 'lg:col-span-3' : ''}`}>
              <ProjectCard p={p} wide={wide} />
            </Reveal>
          );
        })}
      </div>
    </SectionShell>
  );
}
