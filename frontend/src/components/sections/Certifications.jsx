
// import SectionShell from '../SectionShell.jsx';
// import Reveal from '../fx/Reveal.jsx';
// import Tilt from '../fx/Tilt.jsx';
// import { Award, ArrowUpRight } from '../fx/Icons.jsx';
// import { fmtDate } from '../../lib/format.js';

// export default function Certifications({ data, section }) {
//   return (
//     <SectionShell section={section}>
//       <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//         {data.certifications.map((c, i) => (
//           <Reveal key={c.id} delay={(i % 3) * 100} className="h-full">
//             <Tilt className="h-full rounded-2xl">
//               <div className="glass relative flex h-full flex-col overflow-hidden rounded-2xl p-6 pt-7">
//                 <div className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-accent via-cyan-400 to-spark" />
//                 <div className="flex items-start justify-between gap-3">
//                   <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
//                     <Award className="h-6 w-6" />
//                   </span>
//                   <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-emerald-500">
//                     Certified
//                   </span>
//                 </div>
//                 <h3 className="mt-4 text-lg font-bold leading-snug">{c.name}</h3>
//                 <div className="mt-1 font-medium text-accent">{c.issuer}</div>
//                 <div className="mt-3 font-mono text-xs text-slate-500">
//                   {c.issueDate && `Issued ${fmtDate(c.issueDate)}`}
//                   {c.expiryDate && ` · Expires ${fmtDate(c.expiryDate)}`}
//                 </div>
//                 {c.credentialUrl && (
//                   <a href={c.credentialUrl} target="_blank" rel="noreferrer"
//                     className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-accent">
//                     View credential <ArrowUpRight className="h-4 w-4" />
//                   </a>
//                 )}
//               </div>
//             </Tilt>
//           </Reveal>
//         ))}
//       </div>
//     </SectionShell>
//   );
// }
import { useEffect, useState } from 'react';
import SectionShell from '../SectionShell.jsx';
import Reveal from '../fx/Reveal.jsx';
import Tilt from '../fx/Tilt.jsx';
import { Award, ArrowUpRight, Search } from '../fx/Icons.jsx';
import { assetUrl } from '../../lib/api.js';
import { fmtDate } from '../../lib/format.js';

export default function Certifications({ data, section }) {
  const [zoom, setZoom] = useState('');

  useEffect(() => {
    if (!zoom) return;
    const onKey = (e) => e.key === 'Escape' && setZoom('');
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [zoom]);

  return (
    <SectionShell section={section}>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {data.certifications.map((c, i) => (
          <Reveal key={c.id} delay={(i % 3) * 100} className="h-full">
            <Tilt className="h-full rounded-2xl">
              <div className="glass relative flex h-full flex-col overflow-hidden rounded-2xl p-6 pt-7">
                <div className="absolute inset-x-0 top-0 h-1.5 bg-linear-to-r from-accent via-cyan-400 to-spark" />

                {c.imageUrl && (
                  <button
                    type="button"
                    onClick={() => setZoom(c.imageUrl)}
                    aria-label={`Enlarge certificate: ${c.name}`}
                    className="group relative mb-5 block aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-xl border border-slate-200 bg-slate-100 dark:border-white/10 dark:bg-white/5"
                  >
                    <img
                      src={assetUrl(c.imageUrl)}
                      alt={`${c.name} certificate`}
                      loading="lazy"
                      className="h-full w-full object-contain transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-slate-950/50 opacity-0 transition group-hover:opacity-100">
                      <span className="flex items-center gap-2 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-slate-900">
                        <Search className="h-3.5 w-3.5" /> View full certificate
                      </span>
                    </span>
                  </button>
                )}

                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <Award className="h-6 w-6" />
                  </span>
                  <span className="rounded-md border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest text-emerald-500">
                    Certified
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold leading-snug">{c.name}</h3>
                <div className="mt-1 font-medium text-accent">{c.issuer}</div>
                <div className="mt-3 font-mono text-xs text-slate-500">
                  {c.issueDate && `Issued ${fmtDate(c.issueDate)}`}
                  {c.expiryDate && ` · Expires ${fmtDate(c.expiryDate)}`}
                </div>
                {c.credentialUrl && (
                  <a href={c.credentialUrl} target="_blank" rel="noreferrer"
                    className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-accent">
                    View credential <ArrowUpRight className="h-4 w-4" />
                  </a>
                )}
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>

      {zoom && (
        <div
          onClick={() => setZoom('')}
          className="fixed inset-0 z-[80] flex cursor-zoom-out items-center justify-center bg-black/85 p-6 backdrop-blur-sm"
        >
          <img src={assetUrl(zoom)} alt="Certificate" className="max-h-full max-w-full rounded-2xl shadow-2xl" />
        </div>
      )}
    </SectionShell>
  );
}