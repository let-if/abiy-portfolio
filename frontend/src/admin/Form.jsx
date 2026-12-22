// import { useRef, useState } from 'react';
// import { Button, inputCls } from '../components/ui.jsx';
// import { api, assetUrl, errMsg } from '../lib/api.js';

// function initValues(fields, initial) {
//   const v = {};
//   for (const f of fields) {
//     const raw = initial?.[f.name];
//     if (f.type === 'boolean') v[f.name] = raw ?? f.default ?? false;
//     else if (f.type === 'tags') v[f.name] = (raw || []).join(', ');
//     else if (f.type === 'images') v[f.name] = raw || [];
//     else if (f.type === 'date') v[f.name] = raw ? String(raw).slice(0, 10) : '';
//     else v[f.name] = raw ?? f.default ?? '';
//   }
//   return v;
// }

// function toPayload(fields, values) {
//   const out = {};
//   for (const f of fields) {
//     const v = values[f.name];
//     if (f.type === 'tags') out[f.name] = v.split(',').map((s) => s.trim()).filter(Boolean);
//     else if (f.type === 'number') out[f.name] = v === '' ? (f.nullable ? null : undefined) : Number(v);
//     else out[f.name] = v;
//   }
//   return out;
// }

// function Upload({ accept, onUploaded, children }) {
//   const ref = useRef(null);
//   const [busy, setBusy] = useState(false);
//   const [err, setErr] = useState('');
//   async function pick(e) {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     setBusy(true); setErr('');
//     try { onUploaded((await api.upload(file)).url); }
//     catch (x) { setErr(errMsg(x)); }
//     finally { setBusy(false); e.target.value = ''; }
//   }
//   return (
//     <>
//       <input ref={ref} type="file" accept={accept} className="hidden" onChange={pick} />
//       <Button type="button" variant="ghost" disabled={busy} onClick={() => ref.current.click()}>
//         {busy ? 'Uploading…' : children}
//       </Button>
//       {err && <span className="text-xs text-red-600">{err}</span>}
//     </>
//   );
// }

// function FieldInput({ f, value, set }) {
//   switch (f.type) {
//     case 'textarea':
//       return <textarea className={inputCls} rows={f.rows || 4} value={value} onChange={(e) => set(e.target.value)} required={f.required} />;
//     case 'select':
//       return (
//         <select className={inputCls} value={value} onChange={(e) => set(e.target.value)}>
//           {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
//         </select>
//       );
//     case 'boolean':
//       return (
//         <label className="flex items-center gap-2 pt-2 text-sm">
//           <input type="checkbox" checked={!!value} onChange={(e) => set(e.target.checked)} className="h-4 w-4 accent-[var(--accent-color)]" />
//           Yes
//         </label>
//       );
//     case 'image':
//     case 'file':
//       return (
//         <div className="space-y-2">
//           <div className="flex gap-2">
//             <input className={inputCls} value={value} onChange={(e) => set(e.target.value)} placeholder="URL or upload →" />
//             <Upload accept={f.type === 'file' ? 'application/pdf,image/*' : 'image/*'} onUploaded={set}>Upload</Upload>
//           </div>
//           {f.type === 'image' && value && <img src={assetUrl(value)} alt="" className="h-24 rounded-lg object-cover" />}
//           {f.type === 'file' && value && <a href={assetUrl(value)} target="_blank" rel="noreferrer" className="text-sm text-accent">Open file</a>}
//         </div>
//       );
//     case 'images':
//       return (
//         <div className="space-y-2">
//           <div className="flex flex-wrap gap-2">
//             {value.map((src) => (
//               <div key={src} className="relative">
//                 <img src={assetUrl(src)} alt="" className="h-20 w-28 rounded-lg object-cover" />
//                 <button type="button" onClick={() => set(value.filter((x) => x !== src))}
//                   className="absolute -right-2 -top-2 h-6 w-6 rounded-full bg-red-600 text-xs text-white">×</button>
//               </div>
//             ))}
//           </div>
//           <Upload accept="image/*" onUploaded={(url) => set([...value, url])}>Add image</Upload>
//         </div>
//       );
//     case 'number':
//       return <input type="number" className={inputCls} value={value} onChange={(e) => set(e.target.value)} required={f.required} />;
//     case 'date':
//       return <input type="date" className={inputCls} value={value} onChange={(e) => set(e.target.value)} required={f.required} />;
//     default:
//       return <input className={inputCls} value={value} onChange={(e) => set(e.target.value)} required={f.required} placeholder={f.placeholder} />;
//   }
// }

// export default function Form({ fields, initial, onSubmit, onCancel, submitLabel = 'Save' }) {
//   const [values, setValues] = useState(() => initValues(fields, initial));
//   const [saving, setSaving] = useState(false);
//   const [error, setError] = useState('');
//   const [saved, setSaved] = useState(false);

//   async function submit(e) {
//     e.preventDefault();
//     setSaving(true); setError(''); setSaved(false);
//     try { await onSubmit(toPayload(fields, values)); setSaved(true); }
//     catch (err) { setError(errMsg(err)); }
//     finally { setSaving(false); }
//   }

//   return (
//     <form onSubmit={submit} className="space-y-4">
//       <div className="grid gap-4 sm:grid-cols-2">
//         {fields.map((f) => (
//           <div key={f.name} className={f.half ? '' : 'sm:col-span-2'}>
//             <label className="mb-1 block text-sm font-medium">{f.label}{f.required && ' *'}</label>
//             <FieldInput f={f} value={values[f.name]} set={(v) => setValues((s) => ({ ...s, [f.name]: v }))} />
//           </div>
//         ))}
//       </div>
//       {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700 dark:bg-red-950 dark:text-red-300">{error}</p>}
//       <div className="flex items-center gap-3">
//         <Button type="submit" disabled={saving}>{saving ? 'Saving…' : submitLabel}</Button>
//         {onCancel && <Button type="button" variant="ghost" onClick={onCancel}>Cancel</Button>}
//         {saved && !onCancel && <span className="text-sm text-green-600">Saved ✓</span>}
//       </div>
//     </form>
//   );
// }
import { useEffect, useRef, useState } from 'react';
import { api, assetUrl, errMsg } from '../lib/api.js';
import { Toggle, Alert } from './AdminUI.jsx';
import { Image, FileIcon, UploadIcon, X, Plus } from '../components/fx/Icons.jsx';

function initValues(fields, initial) {
  const v = {};
  for (const f of fields) {
    const raw = initial?.[f.name];
    if (f.type === 'boolean') v[f.name] = raw ?? f.default ?? false;
    else if (f.type === 'tags') v[f.name] = (raw || []).join(', ');
    else if (f.type === 'images') v[f.name] = raw || [];
    else if (f.type === 'date') v[f.name] = raw ? String(raw).slice(0, 10) : '';
    else v[f.name] = raw ?? f.default ?? '';
  }
  return v;
}

function toPayload(fields, values) {
  const out = {};
  for (const f of fields) {
    const v = values[f.name];
    if (f.type === 'tags') out[f.name] = v.split(',').map((s) => s.trim()).filter(Boolean);
    else if (f.type === 'number') out[f.name] = v === '' ? (f.nullable ? null : undefined) : Number(v);
    else out[f.name] = v;
  }
  return out;
}

function UploadButton({ accept, onUploaded, children, className = '' }) {
  const ref = useRef(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  async function pick(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true); setErr('');
    try { onUploaded((await api.upload(file)).url); }
    catch (x) { setErr(errMsg(x)); }
    finally { setBusy(false); e.target.value = ''; }
  }
  return (
    <>
      <input ref={ref} type="file" accept={accept} className="hidden" onChange={pick} />
      <button type="button" disabled={busy} onClick={() => ref.current.click()}
        className={`btn-outline !px-4 !py-2 text-sm ${className}`}>
        <UploadIcon className="h-4 w-4" /> {busy ? 'Uploading…' : children}
      </button>
      {err && <span className="text-xs text-red-500">{err}</span>}
    </>
  );
}

const selectCls = 'field [&>option]:bg-white [&>option]:text-slate-900 dark:[&>option]:bg-slate-900 dark:[&>option]:text-slate-100';

function FieldInput({ f, value, set }) {
  switch (f.type) {
    case 'textarea':
      return <textarea className="field" rows={f.rows || 4} value={value} onChange={(e) => set(e.target.value)} required={f.required} />;
    case 'select':
      return (
        <select className={selectCls} value={value} onChange={(e) => set(e.target.value)}>
          {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      );
    case 'boolean':
      return (
        <div className="flex h-[46px] items-center gap-3">
          <Toggle checked={!!value} onChange={set} label={f.label} />
          <span className="text-sm text-slate-500">{value ? 'Enabled' : 'Disabled'}</span>
        </div>
      );
    case 'image':
    case 'file':
      return (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex h-24 w-32 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-dashed border-slate-300 bg-slate-100/60 text-slate-400 dark:border-white/15 dark:bg-white/5">
            {f.type === 'image' && value ? (
              <img src={assetUrl(value)} alt="" className="h-full w-full object-cover" />
            ) : value ? (
              <a href={assetUrl(value)} target="_blank" rel="noreferrer" className="flex flex-col items-center gap-1 text-xs text-accent">
                <FileIcon className="h-7 w-7" /> Open file
              </a>
            ) : f.type === 'image' ? <Image className="h-8 w-8" /> : <FileIcon className="h-8 w-8" />}
          </div>
          <div className="min-w-0 flex-1 space-y-2">
            <input className="field" value={value} onChange={(e) => set(e.target.value)} placeholder="URL or upload a file" />
            <div className="flex flex-wrap items-center gap-2">
              <UploadButton accept={f.type === 'file' ? 'application/pdf,image/*' : 'image/*'} onUploaded={set}>Upload</UploadButton>
              {value && (
                <button type="button" onClick={() => set('')} className="text-sm text-red-500 hover:underline">Remove</button>
              )}
            </div>
          </div>
        </div>
      );
    case 'images':
      return (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {value.map((src) => (
            <div key={src} className="group relative aspect-video overflow-hidden rounded-xl border border-slate-200 dark:border-white/10">
              <img src={assetUrl(src)} alt="" className="h-full w-full object-cover" />
              <button type="button" onClick={() => set(value.filter((x) => x !== src))} aria-label="Remove image"
                className="absolute right-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-white opacity-0 shadow transition group-hover:opacity-100">
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
          <div className="flex aspect-video flex-col items-center justify-center rounded-xl border border-dashed border-accent/40 bg-accent/5 p-2 text-center">
            <Plus className="mb-1 h-5 w-5 text-accent" />
            <UploadButton accept="image/*" onUploaded={(url) => set([...value, url])} className="!px-2 !py-1 text-xs">Add</UploadButton>
          </div>
        </div>
      );
    case 'tags': {
      const chips = value.split(',').map((s) => s.trim()).filter(Boolean);
      return (
        <div className="space-y-2">
          <input className="field" value={value} onChange={(e) => set(e.target.value)} placeholder="MATLAB, Simulink, PLC…" />
          {chips.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {chips.map((c, i) => (
                <span key={`${c}-${i}`} className="rounded-md border border-accent/30 bg-accent/10 px-2 py-0.5 font-mono text-[11px] text-accent">{c}</span>
              ))}
            </div>
          )}
        </div>
      );
    }
    case 'number':
      return <input type="number" className="field" value={value} onChange={(e) => set(e.target.value)} required={f.required} />;
    case 'date':
      return <input type="date" className="field" value={value} onChange={(e) => set(e.target.value)} required={f.required} />;
    default:
      return <input className="field" value={value} onChange={(e) => set(e.target.value)} required={f.required} placeholder={f.placeholder} />;
  }
}

export default function Form({ fields, initial, onSubmit, onCancel, onChange, submitLabel = 'Save changes' }) {
  const [values, setValues] = useState(() => initValues(fields, initial));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => { onChange?.(values); }, [values]); // eslint-disable-line react-hooks/exhaustive-deps

  async function submit(e) {
    e.preventDefault();
    setSaving(true); setError(''); setSaved(false);
    try { await onSubmit(toPayload(fields, values)); setSaved(true); }
    catch (err) { setError(errMsg(err)); }
    finally { setSaving(false); }
  }

  return (
    <form onSubmit={submit} className="space-y-6">
      <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
        {fields.map((f) => (
          <div key={f.name} className={f.half ? '' : 'sm:col-span-2'}>
            <label className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {f.label}{f.required && <span className="text-accent"> *</span>}
            </label>
            <FieldInput f={f} value={values[f.name]} set={(v) => setValues((s) => ({ ...s, [f.name]: v }))} />
          </div>
        ))}
      </div>
      {error && <Alert>{error}</Alert>}
      <div className="flex flex-wrap items-center gap-3 border-t border-slate-200/70 pt-5 dark:border-white/10">
        <button type="submit" disabled={saving} className="btn-glow">{saving ? 'Saving…' : submitLabel}</button>
        {onCancel && <button type="button" className="btn-outline" onClick={onCancel}>Cancel</button>}
        {saved && !onCancel && <span className="text-sm font-medium text-emerald-500">Saved ✓</span>}
      </div>
    </form>
  );
}
