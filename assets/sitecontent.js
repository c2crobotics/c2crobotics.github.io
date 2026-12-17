/* Staff news posts and approved event photos, written by coaches/admins in the portal,
   shown on the public News and Gallery pages.

   Only shown when the portal runs on its real database (CONFIG.MODE 'supabase'), so the
   portal's built-in demo samples never appear on the public site. To preview with demo
   content on a computer, add ?preview=1 to the page address. */
import { CONFIG } from '../portal/js/config.js';
import { loadNews, loadGallery } from '../portal/js/site-content.js';

const $ = s => document.querySelector(s);
const zh = () => { try { return localStorage.getItem('c2c-lang') === 'zh'; } catch (e) { return false; } };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safeUrl = u => /^https?:\/\//.test(u || '') || /^(\.\/|assets\/|portal\/)/.test(u || '') ? u : '';
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const fmt = iso => { if (!iso) return ''; const [y, m, d] = iso.split('-').map(Number); return zh() ? `${y}年${m}月${d}日` : `${MON[m - 1]} ${d}, ${y}`; };
const paras = t => esc(t).split(/\n{2,}|\r?\n/).filter(x => x.trim()).map(x => `<p>${x}</p>`).join('');

const on = CONFIG.MODE === 'supabase' || (new URLSearchParams(location.search).has('preview')&&/^(localhost|127\.0\.0\.1)$/.test(location.hostname));

async function news() {
  const box = $('#staffNews'); if (!box) return;
  const posts = on ? await loadNews({ limit: 10 }) : [];
  const sec = box.closest('section');
  if (!posts.length) { if (sec) sec.hidden = true; return; }
  if (sec) sec.hidden = false;
  const draw = () => {
    box.innerHTML = posts.map(p => {
      const t = zh() && p.title_zh ? p.title_zh : p.title, b = zh() && p.body_zh ? p.body_zh : p.body, img = safeUrl(p.photo_url);
      return `<article class="sn">${img ? `<div class="sn-img"><img src="${esc(img)}" alt="" loading="lazy"></div>` : ''}
        <div class="sn-bd"><span class="mono blue">${fmt(p.post_date)}</span><h3>${esc(t)}</h3>${paras(b)}</div></article>`;
    }).join('');
  };
  draw(); document.addEventListener('click', e => { if (e.target.closest('.lang button')) setTimeout(draw, 80); });
}

async function gallery() {
  const box = $('#newPhotos'); if (!box) return;
  const photos = on ? await loadGallery({ limit: 200 }) : [];
  const sec = box.closest('section');
  if (!photos.length) { if (sec) sec.hidden = true; return; }
  if (sec) sec.hidden = false;
  box.innerHTML = photos.map(p => {
    const u = safeUrl(p.photo_url); if (!u) return '';
    const cap = [p.event_name, fmt(p.event_date), p.caption].filter(Boolean).join(' · ');
    return `<a class="np" href="${esc(u)}" target="_blank" rel="noopener" title="${esc(cap)}"><img src="${esc(u)}" alt="${esc(p.caption || p.event_name || '')}" loading="lazy"><span>${esc(p.event_name || '')}</span></a>`;
  }).join('');
}

news(); gallery();
