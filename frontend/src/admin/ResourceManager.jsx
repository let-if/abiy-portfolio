// import { useCallback, useEffect, useState } from 'react';
// import { useParams } from 'react-router-dom';
// import { api, errMsg } from '../lib/api.js';
// import { Button, Card } from '../components/ui.jsx';
// import Form from './Form.jsx';
// import { RESOURCES } from './resources.js';

// export default function ResourceManager() {
//   const { resource } = useParams();
//   const cfg = RESOURCES[resource];
//   if (!cfg) return <p className="text-slate-500">Unknown section.</p>;
//   return <Manager key={resource} path={resource} cfg={cfg} />;
// }

// function Manager({ path, cfg }) {
//   const [items, setItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [editing, setEditing] = useState(null); // null = closed, {} = new, item = edit

//   const load = useCallback(
//     () => api.get(`/admin/${path}`).then(setItems).catch((e) => setError(errMsg(e))).finally(() => setLoading(false)),
//     [path]
//   );
//   useEffect(() => { load(); }, [load]);

//   async function save(payload) {
//     if (editing.id) await api.patch(`/admin/${path}/${editing.id}`, payload);
//     else await api.post(`/admin/${path}`, payload);
//     setEditing(null);
//     await load();
//   }

//   async function remove(it) {
//     if (!window.confirm(`Delete "${it[cfg.titleField]}"?`)) return;
//     try { await api.del(`/admin/${path}/${it.id}`); setItems((xs) => xs.filter((x) => x.id !== it.id)); }
//     catch (e) { setError(errMsg(e)); }
//   }

//   async function toggle(it) {
//     try {
//       const upd = await api.patch(`/admin/${path}/${it.id}`, { [cfg.flag]: !it[cfg.flag] });
//       setItems((xs) => xs.map((x) => (x.id === it.id ? upd : x)));
//     } catch (e) { setError(errMsg(e)); }
//   }

//   async function move(i, dir) {
//     const j = i + dir;
//     if (j < 0 || j >= items.length) return;
//     const next = [...items];
//     [next[i], next[j]] = [next[j], next[i]];
//     setItems(next);
//     try { await api.put(`/admin/${path}/reorder`, { ids: next.map((x) => x.id) }); }
//     catch (e) { setError(errMsg(e)); load(); }
//   }

//   return (
//     <div className="max-w-4xl">
//       <div className="mb-6 flex items-center justify-between">
//         <h1 className="text-2xl font-bold">{cfg.label}</h1>
//         <Button onClick={() => setEditing({})}>+ Add {cfg.singular.toLowerCase()}</Button>
//       </div>
//       {error && <p className="mb-4 text-red-600">{error}</p>}
//       {loading ? <p className="text-slate-500">Loading…</p> : items.length === 0 ? (
//         <p className="text-slate-500">Nothing here yet. Click “Add” to create the first one.</p>
//       ) : (
//         <div className="space-y-3">
//           {items.map((it, i) => (
//             <Card key={it.id} className="flex items-center gap-3">
//               <div className="flex flex-col text-xs">
//                 <button onClick={() => move(i, -1)} disabled={i === 0} className="disabled:opacity-30">▲</button>
//                 <button onClick={() => move(i, 1)} disabled={i === items.length - 1} className="disabled:opacity-30">▼</button>
//               </div>
//               <div className="min-w-0 flex-1">
//                 <div className="truncate font-medium">{it[cfg.titleField]}</div>
//                 <div className="truncate text-sm text-slate-500">{cfg.subtitle?.(it)}</div>
//               </div>
//               <label className="flex items-center gap-1.5 text-xs text-slate-500">
//                 <input type="checkbox" checked={!!it[cfg.flag]} onChange={() => toggle(it)} />
//                 {cfg.flagLabel}
//               </label>
//               <Button variant="ghost" onClick={() => setEditing(it)}>Edit</Button>
//               <Button variant="danger" onClick={() => remove(it)}>Delete</Button>
//             </Card>
//           ))}
//         </div>
//       )}

//       {editing && (
//         <div className="fixed inset-0 z-50 overflow-y-auto bg-black/50 p-4">
//           <div className="mx-auto my-8 max-w-2xl rounded-2xl bg-white p-6 dark:bg-slate-900">
//             <h2 className="mb-4 text-xl font-bold">{editing.id ? 'Edit' : 'Add'} {cfg.singular.toLowerCase()}</h2>
//             <Form fields={cfg.fields} initial={editing} onSubmit={save} onCancel={() => setEditing(null)} />
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { api, assetUrl, errMsg } from '../lib/api.js';
import { RESOURCES } from './resources.js';
import Form from './Form.jsx';
import {
  PageHeader, Alert, Toggle, IconButton, Skeleton, Empty, Modal, ConfirmDialog, resourceIcon,
} from './AdminUI.jsx';
import { Plus, Pencil, Trash, ChevronUp, ChevronDown, Search, Star } from '../components/fx/Icons.jsx';
import { label } from '../lib/format.js';

export default function ResourceManager() {
  const { resource } = useParams();
  const cfg = RESOURCES[resource];
  if (!cfg) return <Alert>Unknown section.</Alert>;
  return <Manager key={resource} path={resource} cfg={cfg} />;
}

function badgesFor(path, it) {
  const b = [];
  if (path === 'projects') { if (it.featured) b.push('★ Featured'); if (it.status) b.push(label(it.status)); if (it.category) b.push(it.category); }
  if (path === 'skills') b.push(`${it.level}%`);
  if (path === 'experiences') { if (it.current) b.push('Current'); if (it.type) b.push(label(it.type)); }
  if (path === 'education' && it.current) b.push('Current');
  return b;
}

function Manager({ path, cfg }) {
  const Ic = resourceIcon(path);
  const [sp, setSp] = useSearchParams();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState(null); // null = closed, {} = new, item = edit
  const [confirm, setConfirm] = useState(null);
  const [busy, setBusy] = useState(false);
  const [q, setQ] = useState('');

  const load = useCallback(
    () => api.get(`/admin/${path}`).then(setItems).catch((e) => setError(errMsg(e))).finally(() => setLoading(false)),
    [path]
  );
  useEffect(() => { load(); }, [load]);

  useEffect(() => {
    if (sp.get('new') === '1') {
      setEditing({});
      sp.delete('new');
      setSp(sp, { replace: true });
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  async function save(payload) {
    if (editing.id) await api.patch(`/admin/${path}/${editing.id}`, payload);
    else await api.post(`/admin/${path}`, payload);
    setEditing(null);
    await load();
  }

  async function remove() {
    setBusy(true);
    try {
      await api.del(`/admin/${path}/${confirm.id}`);
      setItems((xs) => xs.filter((x) => x.id !== confirm.id));
      setConfirm(null);
    } catch (e) { setError(errMsg(e)); setConfirm(null); }
    finally { setBusy(false); }
  }

  async function toggle(it) {
    try {
      const upd = await api.patch(`/admin/${path}/${it.id}`, { [cfg.flag]: !it[cfg.flag] });
      setItems((xs) => xs.map((x) => (x.id === it.id ? upd : x)));
    } catch (e) { setError(errMsg(e)); }
  }

  async function move(i, dir) {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[i], next[j]] = [next[j], next[i]];
    setItems(next);
    try { await api.put(`/admin/${path}/reorder`, { ids: next.map((x) => x.id) }); }
    catch (e) { setError(errMsg(e)); load(); }
  }

  const searching = q.trim().length > 0;
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return items
      .map((it, index) => ({ it, index }))
      .filter(({ it }) => !s || `${it[cfg.titleField]} ${cfg.subtitle?.(it) || ''}`.toLowerCase().includes(s));
  }, [items, q, cfg]);

  return (
    <div>
      <PageHeader icon={Ic} title={cfg.label} badge={items.length}
        subtitle={`Add, edit, reorder and show or hide ${cfg.label.toLowerCase()} on the public site.`}
        actions={<button className="btn-glow" onClick={() => setEditing({})}><Plus className="h-4 w-4" /> Add {cfg.singular.toLowerCase()}</button>} />

      {error && <div className="mb-5"><Alert>{error}</Alert></div>}

      {items.length > 4 && (
        <div className="relative mb-5 max-w-sm">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input className="field !pl-10" placeholder={`Search ${cfg.label.toLowerCase()}…`} value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
      )}

      {loading ? <Skeleton rows={4} /> : items.length === 0 ? (
        <Empty icon={Ic} title={`No ${cfg.label.toLowerCase()} yet`}
          text={`Create the first ${cfg.singular.toLowerCase()} and it will appear on the portfolio.`}
          action={<button className="btn-glow" onClick={() => setEditing({})}><Plus className="h-4 w-4" /> Add {cfg.singular.toLowerCase()}</button>} />
      ) : (
        <div className="space-y-3">
          {rows.map(({ it, index }) => {
            const img = it.coverImage || it.imageUrl || it.avatarUrl;
            const on = !!it[cfg.flag];
            return (
              <div key={it.id}
                className={`glass group flex flex-wrap items-center gap-4 rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-accent/40 ${on ? '' : 'opacity-60'}`}>
                <span className="hidden w-6 text-center font-mono text-xs text-slate-400 sm:block">{index + 1}</span>
                {img ? (
                  <img src={assetUrl(img)} alt="" className="h-14 w-20 shrink-0 rounded-xl object-cover" />
                ) : (
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-accent/20 to-cyan-400/20 text-accent">
                    <Ic className="h-6 w-6" />
                  </span>
                )}
                <div className="min-w-[160px] flex-1">
                  <div className="truncate font-bold">{it[cfg.titleField] || 'Untitled'}</div>
                  <div className="truncate text-sm text-slate-500">{cfg.subtitle?.(it)}</div>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {badgesFor(path, it).map((b) => (
                      <span key={b} className="inline-flex items-center gap-1 rounded-md bg-accent/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent">
                        {b.startsWith('★') ? <><Star className="h-3 w-3" />{b.slice(2)}</> : b}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="hidden md:inline">{on ? cfg.flagLabel : `Not ${cfg.flagLabel.toLowerCase()}`}</span>
                  <Toggle checked={on} onChange={() => toggle(it)} label={cfg.flagLabel} />
                </div>
                <div className="flex items-center gap-1.5">
                  <IconButton title="Move up" onClick={() => move(index, -1)} disabled={searching || index === 0}><ChevronUp className="h-4 w-4" /></IconButton>
                  <IconButton title="Move down" onClick={() => move(index, 1)} disabled={searching || index === items.length - 1}><ChevronDown className="h-4 w-4" /></IconButton>
                  <IconButton title="Edit" onClick={() => setEditing(it)}><Pencil className="h-4 w-4" /></IconButton>
                  <IconButton title="Delete" danger onClick={() => setConfirm(it)}><Trash className="h-4 w-4" /></IconButton>
                </div>
              </div>
            );
          })}
          {rows.length === 0 && <p className="py-10 text-center text-slate-500">No match for “{q}”.</p>}
        </div>
      )}

      <Modal open={!!editing} onClose={() => setEditing(null)} size="md"
        title={`${editing?.id ? 'Edit' : 'Add'} ${cfg.singular.toLowerCase()}`}
        subtitle="Fields marked * are required.">
        {editing && (
          <Form key={editing.id || 'new'} fields={cfg.fields} initial={editing}
            onSubmit={save} onCancel={() => setEditing(null)}
            submitLabel={editing.id ? 'Save changes' : `Create ${cfg.singular.toLowerCase()}`} />
        )}
      </Modal>

      <ConfirmDialog open={!!confirm} busy={busy} title={`Delete ${cfg.singular.toLowerCase()}?`}
        text={`“${confirm?.[cfg.titleField] ?? ''}” will be permanently removed from the portfolio.`}
        onConfirm={remove} onCancel={() => setConfirm(null)} />
    </div>
  );
}
