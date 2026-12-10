/* Shared UI for every page: app bar, tab bar, product cards, bag (saved in this browser only). */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const money = n => '$' + n.toFixed(2);
const img = h => `img/${h}.jpg`;
const P = id => PRODUCTS.find(p => p.id === id);
const ic = (n, s = '') => `<i class="ic ic-${n} ${s}" aria-hidden="true"></i>`;
const FREE_SHIP = 80;

/* bag: [{id, sku, gift, qty}] */
function readBag() { try { return JSON.parse(localStorage.getItem('ss-bag2') || '[]'); } catch (e) { return []; } }
function writeBag(b) { try { localStorage.setItem('ss-bag2', JSON.stringify(b)); } catch (e) {} updateBadge(); }
function bagCount() { return readBag().reduce((a, l) => a + l.qty, 0); }
function addToBag(id, sku = 0, gift = 0, qty = 1) {
  const b = readBag(); const l = b.find(x => x.id === id && x.sku === sku && x.gift === gift);
  if (l) l.qty += qty; else b.push({ id, sku, gift, qty });
  writeBag(b); toast(`Added to bag · ${P(id).name}`);
}
function linePrice(l) { const p = P(l.id); return (p.skus[l.sku] || p.skus[0])[2] + (l.gift ? 8 : 0); }
function updateBadge() { const n = bagCount(); document.querySelectorAll('[data-badge]').forEach(e => { e.textContent = n; e.hidden = !n; }); }
function toast(t) { let el = $('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); } el.textContent = t; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 1800); }
function goBack(e) { if (e) e.preventDefault(); if (history.length > 1 && document.referrer.startsWith(location.origin)) history.back(); else location.href = 'index.html'; }

/* Masthead (home) and App bar (sub-pages) */
function masthead() {
  return `<header class="top"><div class="masthead"><a href="index.html" aria-label="Still &amp; Steep home"><img class="logo" src="ic/logo-reverse.png" alt="Still &amp; Steep · 静沏 · Yunnan tea" width="240" height="41"></a>
  <div class="acts"><a class="circ" href="search.html" aria-label="Find tea">${ic('search')}</a><a class="circ" href="bag.html" aria-label="Shopping bag">${ic('bag')}<span class="badge" data-badge hidden></span></a></div></div></header>`;
}
function appbar(title, o = {}) {
  const back = o.back !== false, search = o.search !== false, bag = o.bag !== false;
  return `<header class="top"><div class="appbar${back ? '' : ' solo'}">${back ? `<a class="ab" href="index.html" onclick="goBack(event)" aria-label="Back">${ic('back')}</a>` : ''}
  <h1 class="t label">${esc(title)}</h1>${search ? `<a class="ab" href="search.html" aria-label="Search">${ic('search')}</a>` : ''}${bag ? `<a class="ab" href="bag.html" aria-label="Bag">${ic('bag')}<span class="badge" data-badge hidden></span></a>` : ''}</div></header>`;
}
function tabbar(sel) {
  const T = [['Discover', 'home', 'index.html'], ['Shop', 'leaf', 'collection.html'], ['Brew', 'book', 'brew.html'], ['Account', 'user', 'account.html']];
  return `<div class="tabbar"><nav aria-label="Main">${T.map(([t, i, h]) => `<a href="${h}"${t === sel ? ' aria-current="page"' : ''}>${ic(i)}<span>${t}</span></a>`).join('')}</nav></div>`;
}
function cats(sel) {
  const C = [['Tea', 'collection.html'], ['Ceramics', 'teaware.html'], ['Yunnan coffee', 'coffee.html']];
  return `<nav class="cats" aria-label="Categories">${C.map(([t, h]) => `<a href="${h}"${t === sel ? ' aria-current="page"' : ''}><span>${t}</span></a>`).join('')}</nav>`;
}
function card(id, o = {}) {
  const p = P(id);
  const media = p.pack ? `<div class="pack"><img src="${img(p.hero)}" alt=""><p class="caption center">Packaging concepts</p></div>` : `<img class="ph" src="${img(o.photo || p.hero)}" alt="${esc(p.name)}" loading="lazy">`;
  return `<a class="pcard${o.fixed ? ' fixed' : ''}${o.wide ? ' wide' : ''}" href="product.html?id=${id}">${media}
  <p class="ov ${p.pack ? 'body' : 'over'}">${esc(p.over)}</p><p class="nm pname">${esc(p.name)}</p><p class="sz body muted">${esc(CARD[id])}</p><p class="pr body">${esc(p.priceLabel)}</p><span class="vd">View details</span></a>`;
}
function grid(ids, o) { let h = ''; for (let i = 0; i < ids.length; i += 2) h += `<div class="grid2">${card(ids[i], o)}${ids[i + 1] ? card(ids[i + 1], o) : ''}</div>`; return h; }
function packEntry(head, body, href = 'packaging.html', pic = 'b2f0275ae3') {
  return `<a class="packentry" href="${href}"><img src="${img(pic)}" alt=""><div class="stack" style="--g:4px"><p class="title">${esc(head)}</p><p class="body">${esc(body)}</p><p class="body">Explore packaging →</p></div></a>`;
}
function originEntry() {
  return `<a class="origin" href="origin.html"><img src="${img('6e1b1e3c7a')}" alt="Tea pickers in Bingdao Dijie"><div class="stack" style="--g:4px"><p class="over sage">YUNNAN · BINGDAO</p><p class="titleL">Tea picking in Bingdao Dijie</p><p class="link">Read the story  →</p></div></a>`;
}
const brandFoot = (center) => center ? `<div class="stack" style="--g:8px;align-items:center;padding:16px 0"><img src="ic/mono-ink.png" alt="" width="34" height="40"><p class="caption muted center">Still &amp; Steep</p></div>` : `<div class="brandfoot"><img src="ic/mono-ink.png" alt=""><p class="caption muted">Still &amp; Steep</p></div>`;
const avatar = (large) => `<span class="av${large ? ' l' : ''}"><img src="ic/${large ? 'mark-ink' : 'mark-reverse'}.png" alt=""></span>`;

function mount(o) {
  const app = $('.app');
  app.insertAdjacentHTML('afterbegin', o.home ? masthead() : appbar(o.title, o));
  if (o.tab) { app.classList.add('has-tabs'); document.body.insertAdjacentHTML('beforeend', tabbar(o.tab)); }
  updateBadge();
}
/* Flavour radar (Figma "Mini compass" 88px and "Radar" 292×236): axes Floral, Sweet, Fruity, Brisk, Roasty, Earthy; values 0..1 */
function radar(v, big) {
  const W = big ? 292 : 88, H = big ? 236 : 88, cx = big ? 146 : 44, cy = big ? 118 : 44, R = big ? 92 : 40;
  const ang = i => (-90 + i * 60) * Math.PI / 180, pt = (i, r) => [cx + Math.cos(ang(i)) * r, cy + Math.sin(ang(i)) * r];
  const ring = k => Array.from({ length: 6 }, (_, i) => pt(i, R * k).map(n => n.toFixed(1)).join(',')).join(' ');
  const L = ['Floral', 'Sweet', 'Fruity', 'Brisk', 'Roasty', 'Earthy'];
  let s = `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="Flavour profile: ${L.map((l, i) => l + ' ' + Math.round(v[i] * 100) + '%').join(', ')}" style="max-width:100%">`;
  s += `<polygon points="${ring(1)}" fill="#fff" stroke="#c5c7c5"/><polygon points="${ring(.67)}" fill="none" stroke="#c5c7c5"/><polygon points="${ring(.33)}" fill="none" stroke="#c5c7c5"/>`;
  for (let i = 0; i < 6; i++) { const [x, y] = pt(i, R); s += `<line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#c5c7c5"/>`; }
  s += `<polygon points="${v.map((r, i) => pt(i, R * Math.max(.08, r)).map(n => n.toFixed(1)).join(',')).join(' ')}" fill="#dae7de" fill-opacity=".9" stroke="#2f4a3a" stroke-width="1.5"/>`;
  v.forEach((r, i) => { const [x, y] = pt(i, R * Math.max(.08, r)); s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${big ? 3.5 : 2}" fill="#2f4a3a"/>`; });
  if (big) [[146, 16, 'middle'], [238, 70, 'start'], [238, 174, 'start'], [146, 228, 'middle'], [54, 174, 'end'], [54, 70, 'end']].forEach(([x, y, a], i) => s += `<text x="${x}" y="${y}" text-anchor="${a}" font-family="DM Sans" font-weight="600" font-size="14" fill="#2f4a3a">${L[i]}</text>`);
  return s + '</svg>';
}
const FIGMA_PROFILE = [0.82, 0.7, 0.5, 0.33, 0.2, 0.3];
