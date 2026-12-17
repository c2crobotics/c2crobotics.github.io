/* Public site content written in the portal: staff news posts and gallery photos.

   PUBLIC PAGES (news.html, gallery.html, index.html) only need the readers:
     const ann = await loadAnnouncements({ limit: 3 });
       // [{ id, text, text_zh, link, starts_on, ends_on, pinned }]  active today, pinned first
     import { loadNews, loadGallery } from './portal/js/site-content.js';
     const posts  = await loadNews({ limit: 10 });
       // [{ id, title, title_zh, body, body_zh, post_date: 'YYYY-MM-DD', photo_url | null }]
     const photos = await loadGallery({ limit: 200 });
       // [{ id, event_name, event_date: 'YYYY-MM-DD' | null, caption | null, photo_url, width, height }]
   Both are newest first, contain only published posts / approved photos, and return []
   on any error so the page still renders. Supabase mode reads the REST API with the
   public anon key (RLS + column grants in schema.sql); demo mode returns this browser's
   portal demo content, or built-in samples.

   PORTAL (coaches/admins) uses the rest: drafts, uploads, approvals. */
import { CONFIG } from './config.js?v=20261204233205';

const live = () => CONFIG.MODE === 'supabase' && CONFIG.SUPABASE_URL && CONFIG.SUPABASE_ANON_KEY;
const NEWS_COLS = 'id,title,title_zh,body,body_zh,post_date,photo_url';
const GALLERY_COLS = 'id,event_name,event_date,caption,photo_url,width,height';

async function rest(path) {
  const r = await fetch(`${CONFIG.SUPABASE_URL}/rest/v1/${path}`, {
    headers: { apikey: CONFIG.SUPABASE_ANON_KEY, Authorization: `Bearer ${CONFIG.SUPABASE_ANON_KEY}` },
  });
  if (!r.ok) throw new Error(`site content ${r.status}`);
  return r.json();
}

export async function loadNews({ limit = 10 } = {}) {
  try {
    if (live()) return await rest(`news_posts?select=${NEWS_COLS}&status=eq.published&order=post_date.desc,created_at.desc&limit=${limit}`);
    const st = await mockStore();
    return (await withUrls(st.news.filter(p => p.status === 'published'))).sort(newest('post_date')).slice(0, limit).map(p => pickCols(p, NEWS_COLS));
  } catch { return []; }
}
export async function loadGallery({ limit = 200 } = {}) {
  try {
    if (live()) return await rest(`gallery_photos?select=${GALLERY_COLS}&status=eq.approved&order=event_date.desc.nullslast,created_at.desc&limit=${limit}`);
    const st = await mockStore();
    return (await withUrls(st.photos.filter(p => p.status === 'approved'))).sort(newest('event_date')).slice(0, limit).map(p => pickCols(p, GALLERY_COLS));
  } catch { return []; }
}
/* Home-page announcement strip: published, active today (null dates = open-ended),
   pinned first, then newest. Demo mode has no built-in samples, so nothing made-up
   shows publicly; only what was posted in the portal in this browser. */
const ANN_COLS = 'id,text,text_zh,link,starts_on,ends_on,pinned';
export async function loadAnnouncements({ limit = 3 } = {}) {
  try {
    const d = new Date().toLocaleDateString('en-CA');
    let rows;
    if (live()) rows = await rest(`site_announcements?select=${ANN_COLS},created_at&status=eq.published&and=(or(starts_on.is.null,starts_on.lte.${d}),or(ends_on.is.null,ends_on.gte.${d}))&order=pinned.desc,created_at.desc&limit=${limit}`);
    else rows = ((await mockStore()).ann || []).filter(a => a.status === 'published' && (!a.starts_on || a.starts_on <= d) && (!a.ends_on || a.ends_on >= d))
      .sort((a, b) => (b.pinned - a.pinned) || String(b.created_at).localeCompare(String(a.created_at))).slice(0, limit);
    return rows.map(a => ({ ...pickCols(a, ANN_COLS), pinned: !!a.pinned }));
  } catch { return []; }
}
/* a link may be an https:// address or a page on this site (e.g. calendar.html#jan) */
export const validLink = l => !l || /^https:\/\/\S+$/.test(l) || /^[A-Za-z0-9_./-]+\.html([?#]\S*)?$/.test(l);

/* Class "spots left": { [classId]: { cap, taken } }. Ids are the website's class ids
   (summer: assets/data.js courses[].id; fall weekly: 'fall-' + slug of loc|name|grades).
   Only classes an admin has set appear. Demo mode: only what was set in this browser. */
export async function loadClassSeats() {
  try {
    const rows = live() ? await rest('class_seats?select=class_id,cap,taken&limit=1000') : Object.entries((await mockStore()).seats || {}).map(([class_id, v]) => ({ class_id, ...v }));
    return Object.fromEntries(rows.filter(r => r && r.class_id && Number.isFinite(+r.cap)).map(r => [r.class_id, { cap: +r.cap, taken: +r.taken || 0 }]));
  } catch { return {}; }
}

/* Volunteer sign-up from the public site. Resolves true; throws Error('invalid' | 'rate' | 'failed').
   row = { event_sku, event_name, event_date, roles: string[], shift, name, email, phone,
           age_group: 'adult'|'student', experience, notes } */
const VOL_KEYS = ['event_sku', 'event_name', 'event_date', 'roles', 'shift', 'name', 'email', 'phone', 'age_group', 'experience', 'notes'];
function cleanVolunteer(r) {
  const str = (v, n) => (v == null ? '' : String(v)).trim().slice(0, n) || null;
  const row = {
    event_sku: str(r.event_sku, 60), event_name: str(r.event_name, 200), event_date: /^\d{4}-\d{2}-\d{2}$/.test(r.event_date || '') ? r.event_date : null,
    roles: (Array.isArray(r.roles) ? r.roles : []).map(x => String(x).trim().slice(0, 40)).filter(Boolean).slice(0, 8),
    shift: str(r.shift, 80), name: str(r.name, 100), email: str(r.email, 200), phone: str(r.phone, 40),
    age_group: r.age_group === 'student' ? 'student' : 'adult', experience: str(r.experience, 1000), notes: str(r.notes, 1000),
  };
  if (!row.event_name || !row.name || !row.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(row.email)) throw new Error('invalid');
  return row;
}
export async function submitVolunteer(r) {
  const row = cleanVolunteer(r);
  if (!live()) {
    const st = await mockStore(); st.vol ||= [];
    const hourAgo = new Date(Date.now() - 36e5).toISOString();
    if (st.vol.filter(v => v.email.toLowerCase() === row.email.toLowerCase() && v.created_at > hourAgo).length >= 5) throw new Error('rate');
    st.vol.push({ ...row, id: uid(), created_at: new Date().toISOString() });
    await mockSave(st); return true;
  }
  const res = await fetch(`${CONFIG.SUPABASE_URL}/rest/v1/volunteer_signups`, {
    method: 'POST',
    headers: { apikey: CONFIG.SUPABASE_ANON_KEY, Authorization: `Bearer ${CONFIG.SUPABASE_ANON_KEY}`, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
    body: JSON.stringify(Object.fromEntries(VOL_KEYS.map(k => [k, row[k]]))),
  });
  if (res.ok) return true;
  const msg = await res.text().catch(() => '');
  throw new Error(/too many/i.test(msg) ? 'rate' : res.status === 400 ? 'invalid' : 'failed');
}

const newest = k => (a, b) => String(b[k] || '').localeCompare(String(a[k] || '')) || String(b.created_at || '').localeCompare(String(a.created_at || ''));
const pickCols = (o, cols) => Object.fromEntries(cols.split(',').map(c => [c, o[c] ?? null]));

/* ===================== portal side (staff) ===================== */
const sb = async () => (await import('./auth.js?v=20261204233205')).supabaseClient();
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `x${Date.now().toString(36)}${Math.random().toString(36).slice(2)}`);
const today = () => new Date().toLocaleDateString('en-CA');   // local YYYY-MM-DD

/* Resize an image file to at most `max` px on its longest side, as JPEG. */
export async function resizeImage(file, max = 1600, quality = 0.85) {
  const bmp = await createImageBitmap(file, { imageOrientation: 'from-image' }).catch(() => null);
  const src = bmp || await new Promise((ok, fail) => { const i = new Image(); i.onload = () => ok(i); i.onerror = fail; i.src = URL.createObjectURL(file); });
  const w0 = src.width, h0 = src.height, k = Math.min(1, max / Math.max(w0, h0));
  const w = Math.round(w0 * k), h = Math.round(h0 * k);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  c.getContext('2d').drawImage(src, 0, 0, w, h);
  bmp?.close?.();
  const blob = await new Promise(ok => c.toBlob(ok, 'image/jpeg', quality));
  return { blob, width: w, height: h };
}

export async function staffNews() {
  if (!live()) return withUrls((await mockStore()).news.slice().sort(newest('post_date')));
  const { data, error } = await (await sb()).from('news_posts').select('*').order('post_date', { ascending: false });
  if (error) throw error;
  return data;
}
export async function staffPhotos() {
  if (!live()) return withUrls((await mockStore()).photos.slice().sort(newest('created_at')));
  const c = await sb();
  const { data, error } = await c.from('gallery_photos').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  // pending images live in the private bucket: short-lived signed links for staff only
  const pend = data.filter(p => p.status === 'pending' && p.pending_path);
  if (pend.length) {
    const { data: urls } = await c.storage.from('site-media-pending').createSignedUrls(pend.map(p => p.pending_path), 3600);
    (urls || []).forEach((u, i) => { pend[i].preview_url = u.signedUrl; });
  }
  return data;
}

/* post: { id?, title, title_zh, body, body_zh, post_date, status }, photo: File | null, removePhoto */
export async function saveNews(post, photo, removePhoto, me) {
  const id = post.id || uid();
  const row = {
    id, title: post.title.trim(), title_zh: post.title_zh?.trim() || null, body: post.body.trim(), body_zh: post.body_zh?.trim() || null,
    post_date: post.post_date || today(), status: post.status === 'published' ? 'published' : 'draft', updated_at: new Date().toISOString(),
  };
  if (!live()) {
    const st = await mockStore();
    const old = st.news.find(p => p.id === id);
    let photo_url = removePhoto ? null : old?.photo_url ?? null;
    if (photo) { const { blob } = await resizeImage(photo); await idbPut(`news/${id}`, blob); photo_url = `idb:news/${id}`; }
    const next = { ...old, ...row, photo_url, author_id: old?.author_id || me.id, author_name: old?.author_name || me.name, created_at: old?.created_at || new Date().toISOString() };
    st.news = st.news.filter(p => p.id !== id).concat(next);
    return mockSave(st);
  }
  const c = await sb();
  if (photo) {
    const { blob } = await resizeImage(photo);
    const path = `news/${id}-${Date.now().toString(36)}.jpg`;
    const up = await c.storage.from('site-media').upload(path, blob, { contentType: 'image/jpeg', upsert: true });
    if (up.error) throw up.error;
    row.photo_url = c.storage.from('site-media').getPublicUrl(path).data.publicUrl;
  } else if (removePhoto) row.photo_url = null;
  const { error } = post.id
    ? await c.from('news_posts').update(row).eq('id', id)
    : await c.from('news_posts').insert({ ...row, author_name: me.name });
  if (error) throw error;
}
export async function staffAnnouncements() {
  if (!live()) return ((await mockStore()).ann || []).slice().sort((a, b) => (b.pinned - a.pinned) || String(b.created_at).localeCompare(String(a.created_at)));
  const { data, error } = await (await sb()).from('site_announcements').select('*').order('pinned', { ascending: false }).order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}
/* a: { id?, text, text_zh, link, starts_on, ends_on, pinned, status } */
export async function saveAnnouncement(a, me) {
  const text = a.text.trim().slice(0, 140), link = (a.link || '').trim() || null;
  if (!text) throw new Error('text');
  if (!validLink(link)) throw new Error('link');
  const row = { text, text_zh: a.text_zh?.trim().slice(0, 140) || null, link, starts_on: a.starts_on || null, ends_on: a.ends_on || null,
    pinned: !!a.pinned, status: a.status === 'published' ? 'published' : 'draft', updated_at: new Date().toISOString() };
  if (row.starts_on && row.ends_on && row.ends_on < row.starts_on) throw new Error('dates');
  if (!live()) {
    const st = await mockStore(); st.ann ||= [];
    const old = st.ann.find(x => x.id === a.id);
    const next = { ...old, ...row, id: a.id || uid(), author_id: old?.author_id || me.id, author_name: old?.author_name || me.name, created_at: old?.created_at || new Date().toISOString() };
    st.ann = st.ann.filter(x => x.id !== next.id).concat(next);
    return mockSave(st);
  }
  const c = await sb();
  const { error } = a.id ? await c.from('site_announcements').update(row).eq('id', a.id) : await c.from('site_announcements').insert({ ...row, author_name: me.name });
  if (error) throw error;
}
export async function deleteAnnouncement(id) {
  if (!live()) { const st = await mockStore(); st.ann = (st.ann || []).filter(x => x.id !== id); return mockSave(st); }
  const { error } = await (await sb()).from('site_announcements').delete().eq('id', id);
  if (error) throw error;
}

export async function staffSeats() {
  if (!live()) return (await mockStore()).seats || {};
  const { data, error } = await (await sb()).from('class_seats').select('class_id,label,cap,taken,updated_at');
  if (error) throw error;
  return Object.fromEntries(data.map(r => [r.class_id, r]));
}
/* rows: [{ class_id, label, cap, taken }]; a blank cap removes the class from the public list */
export async function saveSeats(rows) {
  const set = rows.filter(r => r.cap !== '' && r.cap != null).map(r => ({ class_id: r.class_id, label: r.label || null, cap: Math.max(0, Math.min(999, Math.round(+r.cap))), taken: Math.max(0, Math.min(999, Math.round(+r.taken || 0))) }));
  const clear = rows.filter(r => r.cap === '' || r.cap == null).map(r => r.class_id);
  if (!live()) {
    const st = await mockStore(); st.seats ||= {};
    for (const r of set) st.seats[r.class_id] = { label: r.label, cap: r.cap, taken: r.taken };
    for (const id of clear) delete st.seats[id];
    return mockSave(st);
  }
  const c = await sb();
  if (set.length) { const { error } = await c.from('class_seats').upsert(set.map(r => ({ ...r, updated_at: new Date().toISOString() }))); if (error) throw error; }
  if (clear.length) { const { error } = await c.from('class_seats').delete().in('class_id', clear); if (error) throw error; }
}
export async function staffVolunteers() {
  if (!live()) return ((await mockStore()).vol || []).slice().sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
  const { data, error } = await (await sb()).from('volunteer_signups').select('*').order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}
export async function deleteVolunteer(id) {
  if (!live()) { const st = await mockStore(); st.vol = (st.vol || []).filter(v => v.id !== id); return mockSave(st); }
  const { error } = await (await sb()).from('volunteer_signups').delete().eq('id', id);
  if (error) throw error;
}

export async function deleteNews(id) {
  if (!live()) { const st = await mockStore(); st.news = st.news.filter(p => p.id !== id); await idbDel(`news/${id}`); return mockSave(st); }
  const { error } = await (await sb()).from('news_posts').delete().eq('id', id);
  if (error) throw error;
}

/* meta: { event_name, event_date, caption, consent }, files: File[]; onEach(i, n) for progress */
export async function uploadPhotos(meta, files, me, onEach) {
  if (!meta.consent) throw new Error('consent');
  const c = live() ? await sb() : null;
  const st = live() ? null : await mockStore();
  for (let i = 0; i < files.length; i++) {
    onEach?.(i, files.length);
    const { blob, width, height } = await resizeImage(files[i]);
    const id = uid();
    const base = { id, event_name: meta.event_name.trim(), event_date: meta.event_date || null, caption: meta.caption?.trim() || null, width, height, status: 'pending', consent: true };
    if (!live()) {
      await idbPut(`gallery/${id}`, blob);
      st.photos.push({ ...base, pending_path: `idb:gallery/${id}`, photo_url: null, uploaded_by: me.id, uploader_name: me.name, created_at: new Date().toISOString() });
      continue;
    }
    const path = `${id}.jpg`;
    const up = await c.storage.from('site-media-pending').upload(path, blob, { contentType: 'image/jpeg' });
    if (up.error) throw up.error;
    const { error } = await c.from('gallery_photos').insert({ ...base, pending_path: path, uploader_name: me.name });
    if (error) throw error;
  }
  if (st) await mockSave(st);
}

/* Approve: copy the image to the public bucket, store its public URL, delete the pending copy. */
export async function reviewPhoto(photo, approve, me) {
  if (!live()) {
    const st = await mockStore();
    const p = st.photos.find(x => x.id === photo.id);
    if (!p) return;
    if (approve) { p.status = 'approved'; p.photo_url = p.pending_path || p.photo_url; p.pending_path = null; }
    else { p.status = 'rejected'; if (p.pending_path?.startsWith('idb:')) await idbDel(p.pending_path.slice(4)); p.pending_path = null; }
    p.reviewed_by = me.id; p.reviewed_at = new Date().toISOString();
    return mockSave(st);
  }
  const c = await sb();
  const patch = { status: approve ? 'approved' : 'rejected', reviewed_by: me.id, reviewed_at: new Date().toISOString(), pending_path: null };
  if (approve && photo.pending_path) {
    const dl = await c.storage.from('site-media-pending').download(photo.pending_path);
    if (dl.error) throw dl.error;
    const path = `gallery/${photo.id}.jpg`;
    const up = await c.storage.from('site-media').upload(path, dl.data, { contentType: 'image/jpeg', upsert: true });
    if (up.error) throw up.error;
    patch.photo_url = c.storage.from('site-media').getPublicUrl(path).data.publicUrl;
  }
  const { error } = await c.from('gallery_photos').update(patch).eq('id', photo.id);
  if (error) throw error;
  if (photo.pending_path) await c.storage.from('site-media-pending').remove([photo.pending_path]);   // rejected photos are not kept
}
/* Take an approved photo down again, or delete a pending one. */
export async function deletePhoto(photo) {
  if (!live()) { const st = await mockStore(); st.photos = st.photos.filter(p => p.id !== photo.id); await idbDel(`gallery/${photo.id}`); return mockSave(st); }
  const c = await sb();
  if (photo.pending_path) await c.storage.from('site-media-pending').remove([photo.pending_path]);
  if (photo.photo_url) await c.storage.from('site-media').remove([`gallery/${photo.id}.jpg`]);
  const { error } = await c.from('gallery_photos').delete().eq('id', photo.id);
  if (error) throw error;
}

/* ===================== demo mode store ===================== */
const KEY = 'c2c-site-content-v1';
// the gallery ships .webp only; demo names below still say .jpg
const asset = f => new URL(`../../assets/img/gallery/lg/${f.replace(/\.jpg$/, '.webp')}`, import.meta.url).href;
function sample() {
  const d = n => { const x = new Date(); x.setDate(x.getDate() - n); return x.toISOString().slice(0, 10); };
  const at = n => new Date(Date.now() - n * 864e5).toISOString();
  const news = [
    { id: 'demo-news-1', title: 'Sugar Rush: three C2C teams in the eliminations', title_zh: 'Sugar Rush：三支 C2C 队伍进入淘汰赛',
      body: 'A great day at Sugar Rush. 62880A, 62880C and 88288A all made the elimination rounds, and 62880A took home the Judges Award. Thank you to every parent who drove, cheered and packed lunches.',
      body_zh: 'Sugar Rush 收获满满。62880A、62880C 和 88288A 都进入了淘汰赛，62880A 还获得了评委奖。感谢每一位接送、加油和准备午餐的家长。',
      post_date: d(3), photo_url: asset('sugarrush-004.jpg'), status: 'published', author_id: 'p-coach-park', author_name: 'Daniel Park', created_at: at(3) },
    { id: 'demo-news-2', title: 'Winter break practice schedule', title_zh: null,
      body: 'Practices continue over winter break, except Dec 24 to Jan 1. Teams going to the Brooklyn Signature Event should plan for two extra build days; coaches will share the times.',
      body_zh: null, post_date: d(8), photo_url: null, status: 'published', author_id: 'p-coach-zhang', author_name: 'Sophia Zhang', created_at: at(8) },
    { id: 'demo-news-3', title: 'Draft: spring camp dates', title_zh: null, body: 'Spring camp dates will be announced soon.', body_zh: null,
      post_date: d(0), photo_url: null, status: 'draft', author_id: 'p-coach-park', author_name: 'Daniel Park', created_at: at(0) },
  ];
  const ph = (i, f, n, status = 'approved') => ({ id: `demo-photo-${i}`, event_name: 'Sugar Rush VEX V5 Robotics Competition', event_date: d(3), caption: null,
    photo_url: status === 'approved' ? asset(f) : null, pending_path: status === 'pending' ? asset(f) : null, width: 1600, height: 1067, status, consent: true,
    uploaded_by: 'p-coach-park', uploader_name: 'Daniel Park', created_at: at(n) });
  const photos = [ph(1, 'sugarrush-004.jpg', 3), ph(2, 'sugarrush-009.jpg', 3), ph(3, 'sugarrush-010.jpg', 3), ph(4, 'sugarrush-005.jpg', 3),
    ph(5, 'sugarrush-006.jpg', 3), ph(6, 'sugarrush-007.jpg', 3), ph(7, 'sugarrush-008.jpg', 1, 'pending')];
  return { news, photos, ann: [], seats: {}, vol: [] };   // no sample announcements: the home page shows only real ones
}
async function mockStore() {
  try { const v = JSON.parse(localStorage.getItem(KEY)); if (v?.news && v?.photos) return v; } catch {}
  const v = sample(); await mockSave(v); return v;
}
async function mockSave(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch {} }

/* demo images uploaded in this browser live in IndexedDB; 'idb:<key>' becomes an object URL */
const urls = {};
async function withUrls(list) {
  return Promise.all(list.map(async p => {
    const o = { ...p };
    for (const k of ['photo_url', 'pending_path']) {
      if (typeof o[k] === 'string' && o[k].startsWith('idb:')) {
        const key = o[k].slice(4);
        if (!urls[key]) { const b = await idbGet(key).catch(() => null); urls[key] = b ? URL.createObjectURL(b) : null; }
        if (k === 'photo_url') o.photo_url = urls[key]; else o.preview_url = urls[key];
      } else if (k === 'pending_path' && o[k]) o.preview_url = o[k];
    }
    return o;
  }));
}
function idb(op, key, val) {
  return new Promise((ok, fail) => {
    const req = indexedDB.open('c2c-site-media', 1);
    req.onupgradeneeded = () => req.result.createObjectStore('files');
    req.onerror = () => fail(req.error);
    req.onsuccess = () => {
      const tx = req.result.transaction('files', op === 'get' ? 'readonly' : 'readwrite');
      const st = tx.objectStore('files');
      const r = op === 'get' ? st.get(key) : op === 'put' ? st.put(val, key) : st.delete(key);
      r.onsuccess = () => ok(r.result); r.onerror = () => fail(r.error);
    };
  });
}
const idbGet = k => idb('get', k), idbPut = (k, v) => idb('put', k, v), idbDel = k => idb('del', k).catch(() => {});
