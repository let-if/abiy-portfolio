// import { useEffect, useRef, useState } from 'react';
// import { api, assetUrl, errMsg } from '../lib/api.js';
// import { Button, Card } from '../components/ui.jsx';

// export default function MediaPage() {
//   const [items, setItems] = useState([]);
//   const [error, setError] = useState('');
//   const [busy, setBusy] = useState(false);
//   const [copied, setCopied] = useState('');
//   const ref = useRef(null);

//   const load = () => api.get('/admin/media').then(setItems).catch((e) => setError(errMsg(e)));
//   useEffect(() => { load(); }, []);

//   async function pick(e) {
//     const files = [...(e.target.files || [])];
//     setBusy(true); setError('');
//     try { for (const f of files) await api.upload(f); await load(); }
//     catch (x) { setError(errMsg(x)); }
//     finally { setBusy(false); e.target.value = ''; }
//   }
//   async function remove(m) {
//     if (!window.confirm('Delete this file?')) return;
//     try { await api.del(`/admin/media/${m.id}`); setItems((xs) => xs.filter((x) => x.id !== m.id)); }
//     catch (e) { setError(errMsg(e)); }
//   }
//   const copy = async (url) => {
//     try { await navigator.clipboard.writeText(url); setCopied(url); setTimeout(() => setCopied(''), 1500); } catch {}
//   };

//   return (
//     <div>
//       <div className="mb-6 flex items-center justify-between">
//         <h1 className="text-2xl font-bold">Media library</h1>
//         <input ref={ref} type="file" multiple accept="image/*,application/pdf" className="hidden" onChange={pick} />
//         <Button onClick={() => ref.current.click()} disabled={busy}>{busy ? 'Uploading…' : '+ Upload files'}</Button>
//       </div>
//       {error && <p className="mb-4 text-red-600">{error}</p>}
//       <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
//         {items.map((m) => (
//           <Card key={m.id} className="p-3">
//             <div className="mb-2 flex aspect-video items-center justify-center overflow-hidden rounded-lg bg-slate-100 dark:bg-slate-800">
//               {m.mimeType.startsWith('image/')
//                 ? <img src={assetUrl(m.url)} alt="" className="h-full w-full object-cover" />
//                 : <span className="text-sm">📄 {m.mimeType.split('/')[1]}</span>}
//             </div>
//             <div className="truncate text-xs" title={m.originalName}>{m.originalName}</div>
//             <div className="mt-2 flex gap-2">
//               <button onClick={() => copy(m.url)} className="text-xs text-accent">{copied === m.url ? 'Copied ✓' : 'Copy URL'}</button>
//               <button onClick={() => remove(m)} className="text-xs text-red-600">Delete</button>
//             </div>
//           </Card>
//         ))}
//       </div>
//       {items.length === 0 && <p className="text-slate-500">No files uploaded yet.</p>}
//     </div>
//   );
// }
import { useEffect, useMemo, useRef, useState } from 'react';
import { api, assetUrl, errMsg } from '../lib/api.js';
import Tilt from '../components/fx/Tilt.jsx';
import { PageHeader, Alert, Empty, Skeleton, ConfirmDialog, IconButton, fmtSize } from './AdminUI.jsx';
import { Image, UploadIcon, Copy, Check, Trash, FileIcon, Search, ArrowUpRight } from '../components/fx/Icons.jsx';

export default function MediaPage() {
  const [items, setItems] = useState(null);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState('');
  const [over, setOver] = useState(false);
  const [copied, setCopied] = useState('');
  const [confirm, setConfirm] = useState(null);
  const [busy, setBusy] = useState(false);
  const [tab, setTab] = useState('all');
  const [q, setQ] = useState('');
  const ref = useRef(null);

  const load = () => api.get('/admin/media').then(setItems).catch((e) => setError(errMsg(e)));
  useEffect(() => { load(); }, []);

  async function upload(files) {
    const list = [...files];
    if (!list.length) return;
    setError('');
    try {
      for (let i = 0; i < list.length; i++) {
        setProgress(`Uploading ${i + 1} of ${list.length}…`);
        await api.upload(list[i]);
      }
      await load();
    } catch (e) { setError(errMsg(e)); }
    finally { setProgress(''); }
  }

  async function remove() {
    setBusy(true);
    try {
      await api.del(`/admin/media/${confirm.id}`);
      setItems((xs) => xs.filter((x) => x.id !== confirm.id));
    } catch (e) { setError(errMsg(e)); }
    finally { setBusy(false); setConfirm(null); }
  }

  const copy = async (url) => {
    try { await navigator.clipboard.writeText(url); setCopied(url); setTimeout(() => setCopied(''), 1500); } catch {}
  };

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return (items || []).filter((m) =>
      (tab === 'all' || (tab === 'images' ? m.mimeType.startsWith('image/') : !m.mimeType.startsWith('image/'))) &&
      (!s || m.originalName.toLowerCase().includes(s)));
  }, [items, tab, q]);
  const total = (items || []).reduce((a, m) => a + m.size, 0);

  return (
    <div>
      <PageHeader icon={Image} title="Media library" badge={items?.length}
        subtitle={items ? `${items.length} files · ${fmtSize(total)} used` : 'Images and documents used across your portfolio.'}
        actions={<button className="btn-glow" onClick={() => ref.current.click()}><UploadIcon className="h-4 w-4" /> Upload files</button>} />
      <input ref={ref} type="file" multiple accept="image/*,application/pdf" className="hidden"
        onChange={(e) => { upload(e.target.files); e.target.value = ''; }} />

      <div
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); upload(e.dataTransfer.files); }}
        onClick={() => ref.current.click()}
        className={`mb-8 flex cursor-pointer flex-col items-center justify-center rounded-3xl border-2 border-dashed px-6 py-10 text-center transition ${
          over ? 'scale-[1.01] border-accent bg-accent/10' : 'border-slate-300 bg-white/40 hover:border-accent/60 dark:border-white/15 dark:bg-white/[0.02]'}`}>
        <span className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent/10 text-accent">
          <UploadIcon className="h-7 w-7" />
        </span>
        <div className="font-semibold">{progress || 'Drag & drop files here, or click to browse'}</div>
        <div className="mt-1 text-sm text-slate-500">JPG, PNG, WebP, GIF, SVG or PDF · up to 10 MB each</div>
      </div>

      {error && <div className="mb-5"><Alert>{error}</Alert></div>}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-2">
          {[['all', 'All'], ['images', 'Images'], ['docs', 'Documents']].map(([k, t]) => (
            <button key={k} onClick={() => setTab(k)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${tab === k ? 'bg-accent text-white shadow-lg shadow-accent/30' : 'glass hover:text-accent'}`}>{t}</button>
          ))}
        </div>
        <div className="relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input className="field !py-2 !pl-10" placeholder="Search files…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      </div>

      {!items ? <Skeleton rows={2} className="h-48" /> : items.length === 0 ? (
        <Empty icon={Image} title="No files yet" text="Upload photos, project images and your resume PDF." />
      ) : (
        <div className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-4">
          {shown.map((m) => (
            <Tilt key={m.id} max={6} className="rounded-2xl">
              <div className="glass overflow-hidden rounded-2xl">
                <div className="relative flex aspect-video items-center justify-center overflow-hidden bg-slate-100 dark:bg-white/5">
                  {m.mimeType.startsWith('image/')
                    ? <img src={assetUrl(m.url)} alt="" className="h-full w-full object-cover" />
                    : <div className="flex flex-col items-center text-accent"><FileIcon className="h-10 w-10" /><span className="mt-1 font-mono text-xs uppercase">{m.mimeType.split('/')[1]}</span></div>}
                </div>
                <div className="p-3.5">
                  <div className="truncate text-sm font-semibold" title={m.originalName}>{m.originalName}</div>
                  <div className="mt-0.5 font-mono text-[11px] text-slate-500">{fmtSize(m.size)}</div>
                  <div className="mt-3 flex items-center gap-1.5">
                    <button onClick={() => copy(m.url)}
                      className="flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-1.5 text-xs font-medium transition hover:border-accent hover:text-accent dark:border-white/10">
                      {copied === m.url ? <><Check className="h-3.5 w-3.5" /> Copied</> : <><Copy className="h-3.5 w-3.5" /> Copy URL</>}
                    </button>
                    <a href={assetUrl(m.url)} target="_blank" rel="noreferrer" title="Open" aria-label="Open"
                      className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 transition hover:border-accent hover:text-accent dark:border-white/10">
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                    <IconButton title="Delete" danger className="!h-8 !w-8 !rounded-lg" onClick={() => setConfirm(m)}><Trash className="h-4 w-4" /></IconButton>
                  </div>
                </div>
              </div>
            </Tilt>
          ))}
          {shown.length === 0 && <p className="col-span-full py-10 text-center text-slate-500">No files match.</p>}
        </div>
      )}

      <ConfirmDialog open={!!confirm} busy={busy} title="Delete file?"
        text={`“${confirm?.originalName || ''}” will be removed. Pages that still use it will show a broken image.`}
        onConfirm={remove} onCancel={() => setConfirm(null)} />
    </div>
  );
}
