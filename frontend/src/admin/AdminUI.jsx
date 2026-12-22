// import { useEffect } from 'react';
// import {
//   X, AlertIcon, Check, Folder, Chip, Briefcase, Cap, Trophy, Award, Book, Chart, Share, Bolt,
// } from '../components/fx/Icons.jsx';

// const ICONS = {
//   projects: Folder, skills: Chip, experiences: Briefcase, education: Cap, achievements: Trophy,
//   certifications: Award, publications: Book, stats: Chart, 'social-links': Share,
// };
// export const resourceIcon = (key) => ICONS[key] || Bolt;

// export function PageHeader({ icon: Icon, title, subtitle, badge, actions }) {
//   return (
//     <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
//       <div className="flex items-center gap-4">
//         {Icon && (
//           <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-accent to-cyan-400 text-white shadow-lg shadow-accent/30">
//             <Icon className="h-7 w-7" />
//           </span>
//         )}
//         <div>
//           <h1 className="flex items-center gap-3 text-3xl font-extrabold tracking-tight">
//             {title}
//             {badge != null && (
//               <span className="rounded-full bg-accent/10 px-3 py-0.5 font-mono text-sm font-semibold text-accent">{badge}</span>
//             )}
//           </h1>
//           {subtitle && <p className="mt-1 text-slate-500 dark:text-slate-400">{subtitle}</p>}
//         </div>
//       </div>
//       {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
//     </div>
//   );
// }

// export function Panel({ className = '', children }) {
//   return <div className={`glass rounded-3xl p-6 ${className}`}>{children}</div>;
// }

// export function Toggle({ checked, onChange, label, disabled }) {
//   return (
//     <button
//       type="button" role="switch" aria-checked={!!checked} aria-label={label} disabled={disabled}
//       onClick={() => onChange(!checked)}
//       className={`relative h-6 w-11 shrink-0 rounded-full transition ${
//         checked ? 'bg-accent shadow-[0_0_14px_-2px_var(--accent-color)]' : 'bg-slate-300 dark:bg-slate-700'
//       } disabled:opacity-50`}
//     >
//       <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : ''}`} />
//     </button>
//   );
// }

// export function IconButton({ title, danger = false, className = '', children, ...p }) {
//   return (
//     <button
//       type="button" title={title} aria-label={title} {...p}
//       className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-30 dark:border-white/10 dark:text-slate-300 ${
//         danger
//           ? 'hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-500'
//           : 'hover:border-accent/50 hover:bg-accent/10 hover:text-accent'
//       } ${className}`}
//     >
//       {children}
//     </button>
//   );
// }

// export function Alert({ children, type = 'error' }) {
//   const ok = type === 'success';
//   return (
//     <div className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
//       ok ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
//          : 'border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400'}`}>
//       {ok ? <Check className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />}
//       <div>{children}</div>
//     </div>
//   );
// }

// export function Skeleton({ rows = 4, className = 'h-20' }) {
//   return (
//     <div className="space-y-3">
//       {Array.from({ length: rows }).map((_, i) => (
//         <div key={i} className={`animate-pulse rounded-2xl bg-slate-200/70 dark:bg-white/5 ${className}`} />
//       ))}
//     </div>
//   );
// }

// export function Empty({ icon: Icon = Bolt, title, text, action }) {
//   return (
//     <div className="glass flex flex-col items-center rounded-3xl px-6 py-16 text-center">
//       <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent">
//         <Icon className="h-8 w-8" />
//       </span>
//       <h3 className="text-lg font-bold">{title}</h3>
//       {text && <p className="mt-1 max-w-sm text-slate-500 dark:text-slate-400">{text}</p>}
//       {action && <div className="mt-6">{action}</div>}
//     </div>
//   );
// }

// const SIZES = { sm: 'max-w-md', md: 'max-w-2xl', lg: 'max-w-4xl' };

// export function Modal({ open, onClose, title, subtitle, size = 'md', children }) {
//   useEffect(() => {
//     if (!open) return;
//     const onKey = (e) => e.key === 'Escape' && onClose();
//     document.addEventListener('keydown', onKey);
//     const prev = document.body.style.overflow;
//     document.body.style.overflow = 'hidden';
//     return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
//   }, [open, onClose]);

//   if (!open) return null;
//   return (
//     <div
//       className="fixed inset-0 z-[70] overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-sm"
//       onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
//     >
//       <div className={`rise relative mx-auto my-8 w-full ${SIZES[size]} rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-slate-900 sm:p-8`}>
//         <div className="absolute inset-x-0 top-0 h-1 rounded-t-3xl bg-linear-to-r from-accent via-cyan-400 to-spark" />
//         <div className="mb-6 flex items-start justify-between gap-4">
//           <div>
//             <h2 className="text-xl font-extrabold tracking-tight">{title}</h2>
//             {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
//           </div>
//           <IconButton title="Close" onClick={onClose}><X className="h-4 w-4" /></IconButton>
//         </div>
//         {children}
//       </div>
//     </div>
//   );
// }

// export function ConfirmDialog({ open, title, text, confirmLabel = 'Delete', busy, onConfirm, onCancel }) {
//   return (
//     <Modal open={open} onClose={onCancel} title={title} size="sm">
//       <p className="text-slate-600 dark:text-slate-400">{text}</p>
//       <div className="mt-6 flex justify-end gap-3">
//         <button type="button" className="btn-outline" onClick={onCancel}>Cancel</button>
//         <button type="button" disabled={busy} onClick={onConfirm}
//           className="inline-flex items-center justify-center rounded-[.9rem] bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/30 transition hover:-translate-y-0.5 hover:bg-red-700 disabled:opacity-60">
//           {busy ? 'Working…' : confirmLabel}
//         </button>
//       </div>
//     </Modal>
//   );
// }

// export const fmtSize = (b = 0) => (b > 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);
import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
  X, AlertIcon, Check, Folder, Chip, Briefcase, Cap, Trophy, Award, Book, Chart, Share, Bolt,
} from '../components/fx/Icons.jsx';

const ICONS = {
  projects: Folder, skills: Chip, experiences: Briefcase, education: Cap, achievements: Trophy,
  certifications: Award, publications: Book, stats: Chart, 'social-links': Share,
};
export const resourceIcon = (key) => ICONS[key] || Bolt;

export function PageHeader({ icon: Icon, title, subtitle, badge, actions }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div className="flex items-center gap-4">
        {Icon && (
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-linear-to-br from-accent to-cyan-400 text-white shadow-lg shadow-accent/30">
            <Icon className="h-7 w-7" />
          </span>
        )}
        <div>
          <h1 className="flex items-center gap-3 text-3xl font-extrabold tracking-tight">
            {title}
            {badge != null && (
              <span className="rounded-full bg-accent/10 px-3 py-0.5 font-mono text-sm font-semibold text-accent">{badge}</span>
            )}
          </h1>
          {subtitle && <p className="mt-1 text-slate-500 dark:text-slate-400">{subtitle}</p>}
        </div>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-3">{actions}</div>}
    </div>
  );
}

export function Panel({ className = '', children }) {
  return <div className={`glass rounded-3xl p-6 ${className}`}>{children}</div>;
}

export function Toggle({ checked, onChange, label, disabled }) {
  return (
    <button
      type="button" role="switch" aria-checked={!!checked} aria-label={label} disabled={disabled}
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition ${
        checked ? 'bg-accent shadow-[0_0_14px_-2px_var(--accent-color)]' : 'bg-slate-300 dark:bg-slate-700'
      } disabled:opacity-50`}
    >
      <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : ''}`} />
    </button>
  );
}

export function IconButton({ title, danger = false, className = '', children, ...p }) {
  return (
    <button
      type="button" title={title} aria-label={title} {...p}
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:-translate-y-0.5 disabled:pointer-events-none disabled:opacity-30 dark:border-white/10 dark:text-slate-300 ${
        danger
          ? 'hover:border-red-500/50 hover:bg-red-500/10 hover:text-red-500'
          : 'hover:border-accent/50 hover:bg-accent/10 hover:text-accent'
      } ${className}`}
    >
      {children}
    </button>
  );
}

export function Alert({ children, type = 'error' }) {
  const ok = type === 'success';
  return (
    <div className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
      ok ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
         : 'border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400'}`}>
      {ok ? <Check className="mt-0.5 h-4 w-4 shrink-0" /> : <AlertIcon className="mt-0.5 h-4 w-4 shrink-0" />}
      <div>{children}</div>
    </div>
  );
}

export function Skeleton({ rows = 4, className = 'h-20' }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className={`animate-pulse rounded-2xl bg-slate-200/70 dark:bg-white/5 ${className}`} />
      ))}
    </div>
  );
}

export function Empty({ icon: Icon = Bolt, title, text, action }) {
  return (
    <div className="glass flex flex-col items-center rounded-3xl px-6 py-16 text-center">
      <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent">
        <Icon className="h-8 w-8" />
      </span>
      <h3 className="text-lg font-bold">{title}</h3>
      {text && <p className="mt-1 max-w-sm text-slate-500 dark:text-slate-400">{text}</p>}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

const SIZES = { sm: 'max-w-md', md: 'max-w-2xl', lg: 'max-w-4xl' };

export function Modal({ open, onClose, title, subtitle, size = 'md', children }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = prev; };
  }, [open, onClose]);

  if (!open) return null;
  // Rendered into <body> so no ancestor (animation/transform/backdrop-filter) can clip or resize the overlay
  return createPortal(
    <div
      className="fixed inset-0 z-[70] overflow-y-auto bg-slate-950/70 p-4 backdrop-blur-sm"
      onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className={`rise relative mx-auto my-8 w-full ${SIZES[size]} rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/10 dark:bg-slate-900 sm:p-8`}>
        <div className="absolute inset-x-0 top-0 h-1 rounded-t-3xl bg-linear-to-r from-accent via-cyan-400 to-spark" />
        <div className="mb-6 flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-extrabold tracking-tight">{title}</h2>
            {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
          </div>
          <IconButton title="Close" onClick={onClose}><X className="h-4 w-4" /></IconButton>
        </div>
        {children}
      </div>
    </div>,
    document.body
  );
}

export function ConfirmDialog({ open, title, text, confirmLabel = 'Delete', busy, onConfirm, onCancel }) {
  return (
    <Modal open={open} onClose={onCancel} title={title} size="sm">
      <p className="text-slate-600 dark:text-slate-400">{text}</p>
      <div className="mt-6 flex justify-end gap-3">
        <button type="button" className="btn-outline" onClick={onCancel}>Cancel</button>
        <button type="button" disabled={busy} onClick={onConfirm}
          className="inline-flex items-center justify-center rounded-[.9rem] bg-red-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-red-600/30 transition hover:-translate-y-0.5 hover:bg-red-700 disabled:opacity-60">
          {busy ? 'Working…' : confirmLabel}
        </button>
      </div>
    </Modal>
  );
}

export const fmtSize = (b = 0) => (b > 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.max(1, Math.round(b / 1024))} KB`);