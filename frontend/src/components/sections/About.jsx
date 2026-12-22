// import SectionShell from '../SectionShell.jsx';
// import { Tag } from '../ui.jsx';

// export default function About({ data, section }) {
//   const p = data.profile || {};
//   const rows = [
//     ['University', p.university],
//     ['Department', p.department],
//     ['Location', p.location],
//   ].filter(([, v]) => v);
//   return (
//     <SectionShell section={section}>
//       <div className="grid gap-10 md:grid-cols-[2fr_1fr]">
//         <p className="whitespace-pre-line text-lg leading-relaxed text-slate-600 dark:text-slate-300">
//           {p.about || p.bio}
//         </p>
//         <div className="space-y-4">
//           {rows.map(([k, v]) => (
//             <div key={k}>
//               <div className="text-xs uppercase tracking-wide text-slate-500">{k}</div>
//               <div className="font-medium">{v}</div>
//             </div>
//           ))}
//           {p.majors?.length > 0 && (
//             <div>
//               <div className="mb-2 text-xs uppercase tracking-wide text-slate-500">Majors</div>
//               <div className="flex flex-wrap gap-2">{p.majors.map((m) => <Tag key={m}>{m}</Tag>)}</div>
//             </div>
//           )}
//         </div>
//       </div>
//     </SectionShell>
//   );
// }
import SectionShell from '../SectionShell.jsx';
import Reveal from '../fx/Reveal.jsx';
import Tilt from '../fx/Tilt.jsx';
import { iconFor } from '../fx/Icons.jsx';

export default function About({ data, section }) {
  const p = data.profile || {};
  const paragraphs = (p.about || p.bio || '').split(/\n{2,}/).filter(Boolean);
  const rows = [
    ['Name', p.fullName],
    ['Role', p.title || p.headline],
    ['University', p.university],
    ['Department', p.department],
    ['Location', p.location],
    ['Contact', p.email],
  ].filter(([, v]) => v);

  return (
    <SectionShell section={section}>
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <Reveal className="space-y-5 text-lg leading-relaxed text-slate-600 dark:text-slate-300">
            {paragraphs.map((t, i) => <p key={i} className="whitespace-pre-line">{t}</p>)}
          </Reveal>
          {p.majors?.length > 0 && (
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {p.majors.map((m, i) => {
                const Ic = iconFor(m);
                return (
                  <Reveal key={m} delay={i * 100}>
                    <Tilt className="rounded-2xl">
                      <div className="glass flex items-center gap-4 rounded-2xl p-5">
                        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-accent to-cyan-400 text-white shadow-lg shadow-accent/30">
                          <Ic className="h-6 w-6" />
                        </span>
                        <div>
                          <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500">Major</div>
                          <div className="font-semibold leading-snug">{m}</div>
                        </div>
                      </div>
                    </Tilt>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>

        <Reveal delay={150}>
          <Tilt max={5} className="rounded-2xl">
            <div className="glass overflow-hidden rounded-2xl">
              <div className="flex items-center justify-between border-b border-slate-200/70 px-5 py-3 font-mono text-xs uppercase tracking-widest text-accent dark:border-white/10">
                <span>Datasheet</span>
                <span className="flex items-center gap-2 text-slate-500">
                  <span className="led h-2 w-2 rounded-full bg-emerald-400" /> Active
                </span>
              </div>
              <dl className="divide-y divide-slate-200/70 dark:divide-white/10">
                {rows.map(([k, v]) => (
                  <div key={k} className="grid grid-cols-[96px_1fr] gap-3 px-5 py-3.5 text-sm">
                    <dt className="font-mono text-xs uppercase tracking-wider text-slate-500">{k}</dt>
                    <dd className="break-words font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="border-t border-slate-200/70 px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-slate-400 dark:border-white/10">
                Rev. {new Date().getFullYear()}
              </div>
            </div>
          </Tilt>
        </Reveal>
      </div>
    </SectionShell>
  );
}
