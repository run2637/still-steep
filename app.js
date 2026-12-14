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
  if (qty+(l?.qty||0)>20) { toast('Maximum 20 per option. Edit your bag.'); return false; }
  if (l) l.qty += qty; else b.push({ id, sku, gift, qty });
  writeBag(b); toast(`Added to bag · ${P(id).name}`);
}
function linePrice(l) { const p = P(l.id); return (p.skus[l.sku] || p.skus[0])[2] + (l.gift ? 8 : 0); }
function updateBadge() { const n = bagCount(); document.querySelectorAll('[data-badge]').forEach(e => { e.textContent = n; e.hidden = !n; }); }
function toast(t) { let el = $('.toast'); if (!el) { el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); } el.textContent = t; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(() => el.classList.remove('on'), 1800); }
function goBack(e) { if (e) e.preventDefault(); if (history.length > 1 && document.referrer.startsWith(location.origin)) history.back(); else location.href = 'shop.html'; }

/* Masthead (home) and App bar (sub-pages) */
function masthead() {
  return `<header class="top"><div class="masthead"><a href="shop.html" aria-label="Still &amp; Steep home"><img class="logo" src="ic/logo-reverse.png" alt="Still &amp; Steep · 静沏 · Yunnan tea" width="240" height="41"></a>
  <div class="acts"><a class="circ" href="search.html" aria-label="Find tea">${ic('search')}</a><a class="circ" href="bag.html" aria-label="Shopping bag">${ic('bag')}<span class="badge" data-badge hidden></span></a></div></div></header>`;
}
function appbar(title, o = {}) {
  const back = o.back !== false, search = o.search !== false, bag = o.bag !== false;
  return `<header class="top"><div class="appbar${back ? '' : ' solo'}">${back ? `<a class="ab" href="shop.html" onclick="goBack(event)" aria-label="Back">${ic('back')}</a>` : ''}
  <h1 class="t label">${esc(title)}</h1>${search ? `<a class="ab" href="search.html" aria-label="Search">${ic('search')}</a>` : ''}${bag ? `<a class="ab" href="bag.html" aria-label="Bag">${ic('bag')}<span class="badge" data-badge hidden></span></a>` : ''}</div></header>`;
}
function tabbar(sel) {
  const T = [['Discover', 'home', 'shop.html'], ['Shop', 'leaf', 'collection.html'], ['Brew', 'book', 'brew.html'], ['Account', 'user', 'account.html']];
  return `<div class="tabbar"><nav aria-label="Main">${T.map(([t, i, h]) => `<a href="${h}"${t === sel ? ' aria-current="page"' : ''}>${ic(i)}<span>${t}</span></a>`).join('')}</nav></div>`;
}
function cats(sel) {
  const C = [['Tea', 'collection.html'], ['Ceramics', 'teaware.html'], ['Yunnan coffee', 'coffee.html']];
  return `<nav class="cats" aria-label="Categories">${C.map(([t, h]) => `<a href="${h}"${t === sel ? ' aria-current="page"' : ''}><span>${t}</span></a>`).join('')}</nav>`;
}
function card(id, o = {}) {
  const p = P(id);
  const media = p.pack ? `<div class="pack"><img src="${img(p.hero)}" alt=""><p class="caption center">Packaging concepts</p></div>` : `<img class="ph" src="${img(o.photo || p.hero)}" alt="${esc(p.name)}" loading="lazy">`;
  const url = `product.html?id=${id}`;
  return `<article class="pcard${o.fixed ? ' fixed' : ''}${o.wide ? ' wide' : ''}">
    <a class="pcard-main" href="${url}">${media}<p class="ov ${p.pack ? 'body' : 'over'}">${esc(p.over)}</p><p class="nm pname">${esc(p.name)}</p><p class="sz body muted">${esc(CARD[id])}</p></a>
    ${priceButton(p)}
    <a class="vd" href="${url}" aria-label="View details · ${esc(p.name)}">View details</a>
  </article>`;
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

// Quantity draft is isolated until the shopper confirms it.
function editQuantity(title, unit, current, other, limit, save, bagMode=false) {
  const d=document.createElement('dialog');
  d.className='quantity-panel';
  d.setAttribute('aria-labelledby','qtyTitle');
  d.innerHTML=`<form class="stack"><div class="row"><h2 class="titleL grow" id="qtyTitle">Enter quantity</h2><button type="button" aria-label="Close quantity" class="qtyClose">${ic('close')}</button></div>
    <label for="qtyInput" class="body">${esc(title)} · ${money(unit)} each</label>
    <input id="qtyInput" type="text" inputmode="numeric" autocomplete="off" aria-describedby="qtyHint" value="${current}">
    <p class="caption" id="qtyHint">Enter 1 to ${limit}</p>
    <output class="stack" aria-live="polite"></output><button class="btn" type="submit"></button></form>`;
  document.body.append(d);
  const input=d.querySelector('input'), btn=d.querySelector('[type=submit]'), out=d.querySelector('output');
  function update(){
    const q=Number(input.value), valid=/^[1-9][0-9]?$/.test(input.value)&&q<=limit;
    btn.disabled=!valid;input.setAttribute('aria-invalid',String(!valid));
    btn.textContent=bagMode?'Update bag':'Confirm';
    if(!valid){out.textContent='Enter a whole number from 1 to '+limit+'.';return}
    const amount=unit*q, total=other+amount;
    out.innerHTML=`<b>${q} × ${money(unit)} = ${money(amount)}</b><span class="body">Bag subtotal · ${money(total)}<br>${total>=FREE_SHIP?'Free standard shipping':money(FREE_SHIP-total)+' away from free shipping'}</span>`;
    btn.textContent+=' · '+money(amount)
  }
  input.oninput=update; d.querySelector('.qtyClose').onclick=()=>d.close();
  d.onclose=()=>d.remove();
  d.querySelector('form').onsubmit=e=>{e.preventDefault();update();if(!btn.disabled){d.close();save(Number(input.value))}};
  update();d.showModal();input.focus();input.select();
}

function savedIds(){
  try {return JSON.parse(localStorage.getItem('ss-saved')||'[]').filter(id=>P(id))}catch{return []}
}
function showPanel(title,content){
  const panel=document.createElement('dialog');
  panel.className='quantity-panel';panel.setAttribute('aria-label',title);
  panel.innerHTML=`<div class="stack"><div class="row"><h2 class="titleL grow">${esc(title)}</h2><button class="qtyClose" aria-label="Close">${ic('close')}</button></div>${content}</div>`;
  panel.querySelector('button').onclick=()=>panel.close();
  panel.onclose=()=>panel.remove();document.body.append(panel);panel.showModal();return panel;
}

function priceButton(product) {
  const count = product.skus.length;
  return `<button type="button" class="price-block price-button" data-product-prices="${product.id}"
    aria-label="${esc(product.name + ': ' + product.priceLabel + ', view size & price options')}">
    <span>${esc(product.priceLabel)}</span><small>${count} ${count === 1 ? 'option' : 'options'}</small>
  </button>`;
}

document.addEventListener('click', event => {
  const button = event.target.closest('[data-product-prices]');
  if (!button) return;
  const product = P(button.dataset.productPrices);
  if (!product) return;
  const rows = product.skus.map(([size, , price]) => `
    <div class="price-option"><span>${esc(size)}</span><strong class="price-block">${money(price)}</strong></div>`).join('');
  const panel = showPanel('Sizes & prices', `<p class="body muted">${esc(product.name)} · USD</p><div class="stack" style="--g:8px">${rows}</div>`);
  panel.addEventListener('close', () => button.focus());
});

function photoGallery(label, photos, product = false, format = "mixed") {
  const slides = photos.map(([hash, caption, url], index) => {
    const image = `<img src="${img(hash)}" alt="${esc(caption)}" loading="${index ? 'lazy' : 'eager'}" decoding="async">`;
    const destination = url || (product ? img(hash) : '');
    return `<figure class="photo-slide">
      ${destination ? `<a class="gallery-link" href="${esc(destination)}" ${index ? 'tabindex="-1"' : ''}>${image}</a>` : image}
      <figcaption class="caption muted">${esc(caption)}</figcaption>
    </figure>`;
  }).join('');
  const controls = photos.length > 1 ? `
    <div class="gallery-controls">
      <button type="button" data-gallery-step="-1" aria-label="Previous photo">‹</button>
      <span class="caption"><span data-gallery-index>1</span> / ${photos.length}</span>
      <button type="button" data-gallery-step="1" aria-label="Next photo">›</button>
    </div>` : '';
  return `<section class="photo-gallery${product ? ' product-gallery' : ''}" aria-label="${esc(label)}" data-format="${format}">
    <div class="photo-track" role="group" aria-label="Photos" tabindex="0">${slides}</div>
    ${controls}
  </section>`;
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.photo-gallery').forEach(gallery => {
    const track = gallery.querySelector('.photo-track');
    const slides = Array.from(track.children);
    if (slides.length < 2) return;
    const index = gallery.querySelector('[data-gallery-index]');
    const [previous, next] = gallery.querySelectorAll('[data-gallery-step]');
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    let interacting = false;
    let timer;
    const current = () => Math.min(slides.length - 1, Math.max(0, Math.round(track.scrollLeft / (track.clientWidth || 1))));
    function update() {
      const active = current();
      index.textContent = active + 1;
      slides.forEach((slide, position) => {
        const link = slide.querySelector('.gallery-link');
        if (link) link.tabIndex = position === active ? 0 : -1;
      });
    }
    function move(step) {
      const currentIndex = current();
      const target = (currentIndex + step + slides.length) % slides.length;
      const wraps = Math.abs(target - currentIndex) > 1;
      track.scrollTo({
        left: target * track.clientWidth,
        behavior: reduceMotion.matches || wraps ? 'instant' : 'smooth'
      });
    }
    function schedule() {
      clearTimeout(timer);
      if (reduceMotion.matches || !visible || interacting || document.hidden || gallery.querySelector(':focus-visible')) return;
      timer = setTimeout(() => {
        move(1);
        schedule();
      }, 3000);
    }
    function manualMove(step) {
      move(step);
      schedule();
    }
    previous.addEventListener('click', () => manualMove(-1));
    next.addEventListener('click', () => manualMove(1));
    track.addEventListener('scroll', update, { passive: true });
    track.addEventListener('pointerdown', () => {
      interacting = true;
      schedule();
    });
    function endInteraction() {
      if (!interacting) return;
      interacting = false;
      schedule();
    }
    document.addEventListener('pointerup', endInteraction);
    document.addEventListener('pointercancel', endInteraction);
    track.addEventListener('keydown', event => {
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      event.preventDefault();
      manualMove(event.key === 'ArrowLeft' ? -1 : 1);
    });
    gallery.addEventListener('focusin', schedule);
    gallery.addEventListener('focusout', () => setTimeout(schedule, 0));
    document.addEventListener('visibilitychange', schedule);
    reduceMotion.addEventListener('change', schedule);
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      schedule();
    }, { threshold: 0.45 }).observe(track);
    update();
    schedule();
  });
});
