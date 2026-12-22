// export default function Footer({ name, text }) {
//   return (
//     <footer className="border-t border-slate-200 py-8 text-center text-sm text-slate-500 dark:border-slate-800 dark:text-slate-400">
//       {text || `© ${new Date().getFullYear()} ${name}. All rights reserved.`}
//     </footer>
//   );
// }
import { Bolt, Arrow } from '../fx/Icons.jsx';

export default function Footer({ name, text, sections = [] }) {
  const links = sections.filter((s) => s.key !== 'hero');
  return (
    <footer className="relative border-t border-slate-200 dark:border-white/10">
      <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-accent to-transparent" />
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-accent to-cyan-400 text-white">
            <Bolt className="h-5 w-5" />
          </span>
          <div>
            <div className="font-semibold">{name}</div>
            <div className="text-sm text-slate-500 dark:text-slate-400">
              {text || `© ${new Date().getFullYear()} ${name}. All rights reserved.`}
            </div>
          </div>
        </div>
        <nav className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-sm text-slate-600 dark:text-slate-400">
          {links.map((s) => (
            <a key={s.key} href={`/#${s.key}`} className="hover:text-accent">{s.title}</a>
          ))}
        </nav>
        <a href="/#hero" className="btn-outline !py-2 text-sm">
          Back to top <Arrow className="h-4 w-4 -rotate-90" />
        </a>
      </div>
    </footer>
  );
}
