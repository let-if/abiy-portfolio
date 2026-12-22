// import { useEffect, useState } from 'react';
// import { api, errMsg } from '../lib/api.js';
// import { Button, Card, inputCls } from '../components/ui.jsx';

// export default function SectionsManager() {
//   const [items, setItems] = useState([]);
//   const [error, setError] = useState('');
//   const [savedId, setSavedId] = useState(null);

//   const load = () => api.get('/admin/sections').then(setItems).catch((e) => setError(errMsg(e)));
//   useEffect(() => { load(); }, []);

//   const edit = (id, patch) => setItems((xs) => xs.map((x) => (x.id === id ? { ...x, ...patch } : x)));

//   async function save(s) {
//     setError('');
//     try {
//       await api.patch(`/admin/sections/${s.id}`, { title: s.title, subtitle: s.subtitle || '', visible: s.visible });
//       setSavedId(s.id); setTimeout(() => setSavedId(null), 1500);
//     } catch (e) { setError(errMsg(e)); }
//   }

//   async function move(i, dir) {
//     const j = i + dir;
//     if (j < 0 || j >= items.length) return;
//     const next = [...items];
//     [next[i], next[j]] = [next[j], next[i]];
//     setItems(next);
//     try { await api.put('/admin/sections/reorder', { ids: next.map((x) => String(x.id)) }); }
//     catch (e) { setError(errMsg(e)); load(); }
//   }

//   return (
//     <div className="max-w-3xl">
//       <h1 className="mb-2 text-2xl font-bold">Page sections</h1>
//       <p className="mb-6 text-sm text-slate-500">Reorder, rename or hide the sections on the public front page.</p>
//       {error && <p className="mb-4 text-red-600">{error}</p>}
//       <div className="space-y-3">
//         {items.map((s, i) => (
//           <Card key={s.id} className="flex flex-wrap items-center gap-3">
//             <div className="flex flex-col">
//               <button onClick={() => move(i, -1)} disabled={i === 0} className="disabled:opacity-30">▲</button>
//               <button onClick={() => move(i, 1)} disabled={i === items.length - 1} className="disabled:opacity-30">▼</button>
//             </div>
//             <div className="min-w-[160px] flex-1 space-y-2">
//               <div className="text-xs uppercase text-slate-500">{s.key}</div>
//               <input className={inputCls} value={s.title} onChange={(e) => edit(s.id, { title: e.target.value })} />
//               <input className={inputCls} placeholder="Subtitle (optional)" value={s.subtitle || ''} onChange={(e) => edit(s.id, { subtitle: e.target.value })} />
//             </div>
//             <label className="flex items-center gap-2 text-sm">
//               <input type="checkbox" checked={s.visible} onChange={(e) => edit(s.id, { visible: e.target.checked })} /> Visible
//             </label>
//             <Button onClick={() => save(s)}>{savedId === s.id ? 'Saved ✓' : 'Save'}</Button>
//           </Card>
//         ))}
//       </div>
//     </div>
//   );
// }
import { useEffect, useState } from 'react';
import { api, errMsg } from '../lib/api.js';
import { PageHeader, Panel, Alert, Toggle, IconButton, Skeleton } from './AdminUI.jsx';
import { Layers, ChevronUp, ChevronDown, Check } from '../components/fx/Icons.jsx';

export default function SectionsManager() {
  const [items, setItems] = useState(null);
  const [dirty, setDirty] = useState(new Set());
  const [savedId, setSavedId] = useState(null);
  const [error, setError] = useState('');

  const load = () => api.get('/admin/sections').then(setItems).catch((e) => setError(errMsg(e)));
  useEffect(() => { load(); }, []);

  const edit = (id, patch) => {
    setItems((xs) => xs.map((x) => (x.id === id ? { ...x, ...patch } : x)));
    if ('title' in patch || 'subtitle' in patch) setDirty((d) => new Set(d).add(id));
  };

  async function save(s) {
    setError('');
    try {
      await api.patch(`/admin/sections/${s.id}`, { title: s.title, subtitle: s.subtitle || '', visible: s.visible });
      setDirty((d) => { const n = new Set(d); n.delete(s.id); return n; });
      setSavedId(s.id); setTimeout(() => setSavedId(null), 1600);
    } catch (e) { setError(errMsg(e)); }
  }

  async function setVisible(s, visible) {
    edit(s.id, { visible });
    try { await api.patch(`/admin/sections/${s.id}`, { visible }); }
    catch (e) { setError(errMsg(e)); edit(s.id, { visible: !visible }); }
  }

  async function move(i, dir) {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    setItems(next);
    try { await api.put('/admin/sections/reorder', { ids: next.map((x) => String(x.id)) }); }
    catch (e) { setError(errMsg(e)); load(); }
  }

  return (
    <div>
      <PageHeader icon={Layers} title="Page sections"
        subtitle="Reorder, rename or hide the sections of the public front page. Visibility and order save instantly." />
      {error && <div className="mb-5"><Alert>{error}</Alert></div>}
      {!items ? <Skeleton rows={5} /> : (
        <div className="grid gap-8 xl:grid-cols-[1fr_300px]">
          <div className="space-y-3">
            {items.map((s, i) => (
              <div key={s.id} className={`glass rounded-2xl p-4 transition hover:border-accent/40 ${s.visible ? '' : 'opacity-60'}`}>
                <div className="flex flex-wrap items-start gap-4">
                  <div className="flex flex-col items-center gap-1">
                    <IconButton title="Move up" onClick={() => move(i, -1)} disabled={i === 0} className="!h-7 !w-7"><ChevronUp className="h-4 w-4" /></IconButton>
                    <span className="font-mono text-xs text-slate-400">{String(i + 1).padStart(2, '0')}</span>
                    <IconButton title="Move down" onClick={() => move(i, 1)} disabled={i === items.length - 1} className="!h-7 !w-7"><ChevronDown className="h-4 w-4" /></IconButton>
                  </div>
                  <div className="min-w-[200px] flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="rounded-md bg-accent/10 px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-accent">{s.key}</span>
                      {dirty.has(s.id) && <span className="text-xs text-spark">● unsaved</span>}
                    </div>
                    <input className="field" value={s.title} onChange={(e) => edit(s.id, { title: e.target.value })} placeholder="Title" />
                    <input className="field" value={s.subtitle || ''} onChange={(e) => edit(s.id, { subtitle: e.target.value })} placeholder="Subtitle (optional)" />
                  </div>
                  <div className="flex flex-col items-end gap-3">
                    <div className="flex items-center gap-2 text-xs text-slate-500">
                      {s.visible ? 'Visible' : 'Hidden'}
                      <Toggle checked={s.visible} onChange={(v) => setVisible(s, v)} label={`Toggle ${s.title}`} />
                    </div>
                    <button onClick={() => save(s)} className="btn-glow !px-4 !py-2 text-sm">
                      {savedId === s.id ? <><Check className="h-4 w-4" /> Saved</> : 'Save text'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="xl:sticky xl:top-24 xl:self-start">
            <Panel>
              <div className="mb-4 font-mono text-[11px] uppercase tracking-widest text-slate-500">navigation preview</div>
              <div className="flex flex-wrap gap-2">
                {items.filter((s) => s.visible && s.key !== 'hero').map((s) => (
                  <span key={s.id} className="rounded-lg bg-accent/10 px-3 py-1.5 text-sm font-medium text-accent">{s.title}</span>
                ))}
              </div>
              <p className="mt-4 text-xs leading-relaxed text-slate-500">
                This is the order of the navbar on the site. Sections with no content (for example no projects yet) are hidden automatically.
              </p>
            </Panel>
          </div>
        </div>
      )}
    </div>
  );
}
