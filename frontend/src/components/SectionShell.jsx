// export default function SectionShell({ section, children }) {
//   return (
//     <section id={section.key} className="scroll-mt-20 py-20">
//       <div className="mx-auto max-w-6xl px-6">
//         <div className="mb-10">
//           <h2 className="text-3xl font-bold tracking-tight">{section.title}</h2>
//           {section.subtitle && (
//             <p className="mt-2 max-w-2xl text-slate-500 dark:text-slate-400">{section.subtitle}</p>
//           )}
//           <div className="mt-4 h-1 w-12 rounded bg-accent" />
//         </div>
//         {children}
//       </div>
//     </section>
//   );
// }
import Reveal from './fx/Reveal.jsx';

export default function SectionShell({ section, children }) {
  return (
    <section id={section.key} className="relative scroll-mt-20 py-24">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal className="mb-14">
          <div className="mb-3 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-accent">
            <span className="h-px w-10 bg-accent" />
            {section.key}
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{section.title}</h2>
          {section.subtitle && (
            <p className="mt-4 max-w-2xl text-lg text-slate-600 dark:text-slate-400">{section.subtitle}</p>
          )}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
