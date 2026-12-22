// const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');

// // Uploaded files come back as "/uploads/xyz.png" – prefix with the API host
// export const assetUrl = (u) => (!u ? '' : /^(https?:|data:)/.test(u) ? u : `${BASE}${u}`);

// export function errMsg(err) {
//   if (err?.errors?.length) return err.errors.map((e) => `${e.path}: ${e.message}`).join(' · ');
//   return err?.message || 'Something went wrong';
// }

// async function request(path, { method = 'GET', body, form } = {}) {
//   const res = await fetch(`${BASE}/api${path}`, {
//     method,
//     credentials: 'include',
//     headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
//     body: form ?? (body !== undefined ? JSON.stringify(body) : undefined),
//   });
//   if (res.status === 204) return null;
//   const data = await res.json().catch(() => null);
//   if (!res.ok) {
//     const err = new Error(data?.message || res.statusText);
//     err.status = res.status;
//     err.errors = data?.errors;
//     throw err;
//   }
//   return data;
// }

// export const api = {
//   get: (p) => request(p),
//   post: (p, body) => request(p, { method: 'POST', body: body ?? {} }),
//   patch: (p, body) => request(p, { method: 'PATCH', body }),
//   put: (p, body) => request(p, { method: 'PUT', body }),
//   del: (p) => request(p, { method: 'DELETE' }),
//   upload: (file) => {
//     const form = new FormData();
//     form.append('file', file);
//     return request('/admin/media', { method: 'POST', form });
//   },
// };
const BASE = (import.meta.env.VITE_API_URL || 'http://localhost:5000').replace(/\/$/, '');
const TOKEN_KEY = 'admin_token';

// The API (onrender.com) and the site (vercel.app) are different sites, so browsers may block the
// login cookie. We therefore also keep the JWT and send it as a Bearer token.
export const getToken = () => { try { return localStorage.getItem(TOKEN_KEY); } catch { return null; } };
export const setToken = (t) => {
  try { if (t) localStorage.setItem(TOKEN_KEY, t); else localStorage.removeItem(TOKEN_KEY); } catch {}
};

// Uploaded files come back as "/uploads/xyz.png" – prefix with the API host
export const assetUrl = (u) => (!u ? '' : /^(https?:|data:)/.test(u) ? u : `${BASE}${u}`);

export function errMsg(err) {
  if (err?.errors?.length) return err.errors.map((e) => `${e.path}: ${e.message}`).join(' · ');
  return err?.message || 'Something went wrong';
}

async function request(path, { method = 'GET', body, form } = {}) {
  const headers = {};
  if (body !== undefined) headers['Content-Type'] = 'application/json';
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(`${BASE}/api${path}`, {
    method,
    credentials: 'include',
    headers,
    body: form ?? (body !== undefined ? JSON.stringify(body) : undefined),
  });
  if (res.status === 204) return null;
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const err = new Error(data?.message || res.statusText);
    err.status = res.status;
    err.errors = data?.errors;
    throw err;
  }
  return data;
}

export const api = {
  get: (p) => request(p),
  post: (p, body) => request(p, { method: 'POST', body: body ?? {} }),
  patch: (p, body) => request(p, { method: 'PATCH', body }),
  put: (p, body) => request(p, { method: 'PUT', body }),
  del: (p) => request(p, { method: 'DELETE' }),
  upload: (file) => {
    const form = new FormData();
    form.append('file', file);
    return request('/admin/media', { method: 'POST', form });
  },
};
