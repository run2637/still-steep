/* Still & Steep · shared data and behaviour for every page. Prices are sample USD prices from the design file. */
const PRODUCTS = [
  {id:'p03', name:'Bingdao White Tea', cn:'冰岛白茶', cat:'White tea · Pressed cake', price:24, size:'200g pressed cake', brew:'5g · 150ml · 90–95°C · 10–20 s', maker:'Dian Ge Qin Lan · 滇戈钦澜', note:'A 200g white tea cake from Mengku, Lincang: leaves and silvery buds with a clear, apricot-coloured cup.', tags:['floral','sweet'], type:'tea'},
  {id:'p02', name:'Mu Chun Raw Pu’er', cn:'沐春 · 普洱生茶', cat:'Raw pu’er · Loose leaf', price:12, from:true, size:'50g or 100g tin', brew:'5g · 150ml · 95–100°C · 5–10 s', maker:'Dian Ge Qin Lan · 滇戈钦澜', note:'2026 spring leaves from Mengku, Lincang. Sun-dried Yunnan large-leaf tea with a golden liquor.', tags:['brisk','floral'], type:'tea'},
  {id:'p09', name:'Dijie White Tea Pearls', cn:'地界白茶 · 龙珠', cat:'White tea · Pressed pearls', price:10, size:'12 pearls × 8g', brew:'1 pearl · 150ml · 90–95°C · 10–20 s', maker:'Dian Ge Qin Lan · 滇戈钦澜', note:'2025 white tea from Lincang pressed into individually wrapped pearls: one pearl, one pot.', tags:['sweet','floral'], type:'tea'},
  {id:'p06', name:'Snow Mountain Black Tea', cn:'雪山野生红', cat:'Black tea · Yunnan large leaf', price:18, size:'150g tin', brew:'3–5g · 150ml · 85–90°C · 5–10 s', maker:'Dian Ge Qin Lan · 滇戈钦澜', note:'Dark leaves with golden tips from Mengku, Lincang, in a 150g red tin.', tags:['roasty','sweet'], type:'tea'},
  {id:'p05', name:'Single-tree Black Tea', cn:'单株红茶', cat:'Black tea · Loose leaf', price:36, size:'50g tin', brew:'3–5g · 150ml · 85–90°C · 5–10 s', maker:'Dian Ge Qin Lan · 滇戈钦澜', note:'Single-tree black tea from Lincang. Dark, fine leaves in a 50g tin.', tags:['roasty','earthy'], type:'tea'},
  {id:'p04', name:'Dijie Single-tree Raw Tea', cn:'地界 · 单株生茶品鉴装', cat:'Raw pu’er · Tasting pack', price:9, size:'2 sachets · about 7g each', brew:'7g · 150–200ml · 95–100°C · 5–10 s', maker:'Dian Ge Qin Lan · 滇戈钦澜', note:'A single-tree raw tea portioned into sachets: a compact way to taste.', tags:['brisk','earthy'], type:'tea'},
  {id:'p13', name:'Xinghan Yuyun · Bingdao', cn:'星汉余韵 · 冰岛', cat:'Raw pu’er · Pressed cake', price:54, size:'200g cake', brew:'8g · 150ml · 95–100°C · 5–8 s', maker:'Dian Ge Qin Lan · 滇戈钦澜', note:'White wrapper with Yunnan folk artwork and a Bingdao stamp.', tags:['floral','brisk'], type:'tea'},
  {id:'p10', name:'Lv Shui Tang', cn:'绿水塘', cat:'Raw pu’er · Pressed cake', price:28, size:'200g cake', brew:'8g · 150ml · 95–100°C · 5–8 s', maker:'Dian Ge Qin Lan · 滇戈钦澜', note:'White wrapper with a green geometric border.', tags:['brisk','earthy'], type:'tea'},
  {id:'p11', name:'Ba Wai · Diancang Zhenpin', cn:'坝歪 · 典藏臻品', cat:'Raw pu’er · Pressed cake', price:42, size:'200g cake', brew:'8g · 150ml · 95–100°C · 5–8 s', maker:'Dian Ge Qin Lan · 滇戈钦澜', note:'White wrapper with blue Ba Wai lettering.', tags:['earthy','brisk'], type:'tea'},
  {id:'p12', name:'Yun Jian Cang Chun', cn:'云间藏春', cat:'Raw pu’er · Pressed cake', price:13, size:'200g cake', brew:'8g · 150ml · 95–100°C · 5–8 s', maker:'Dian Ge Qin Lan · 滇戈钦澜', note:'Yunnan raw pu’er in a 200g pressed cake. Product photograph coming soon.', tags:['brisk'], type:'tea'},
  {id:'p08', name:'Handmade Glazed Gaiwan', cn:'手工釉陶盖碗', cat:'Yunnan pottery · Gaiwan', price:49, size:'About 130ml · three glazes', brew:'Hand-thrown Jianshui clay, clear glaze', maker:'LaRuya · 澜瑞雅器', note:'Hand-thrown Jianshui clay with a clear glaze.', tags:[], type:'ware'},
  {id:'p07', name:'Carved & Inlaid Zitao Gaiwan', cn:'阴刻阳填紫陶盖碗', cat:'Yunnan pottery · Zitao', price:124, size:'Gaiwan set', brew:'Jianshui zitao, carved and inlaid by hand', maker:'LaRuya · 澜瑞雅器', note:'Jianshui purple clay, carved and inlaid by hand.', tags:[], type:'ware'},
  {id:'p01', name:'Hand-pinched Coffee Mug', cn:'手捏釉陶咖啡杯', cat:'Yunnan pottery · Mug', price:42, size:'220ml cup · dark woodgrain', brew:'Hand-pinched clay with a kiln-changed glaze', maker:'LaRuya · 澜瑞雅器', note:'Hand-pinched Yunnan clay with a kiln-changed glaze.', tags:[], type:'ware'}
];
const FREE_SHIP = 80;
const $ = (s, r=document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money = n => '$' + n.toFixed(2);
const byId = id => PRODUCTS.find(p => p.id === id);
const img = id => `images/${id}.jpg`;

const ICON = {
  search:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
  bag:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M5 8h14l-1 12H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="m15 5-7 7 7 7"/></svg>',
  home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/></svg>',
  leaf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 3c4 3.5 5 8 4 11.5-.7 2.4-2.2 4-4 4.8-1.8-.8-3.3-2.4-4-4.8C7 11 8 6.5 12 3Z"/><path d="M12 7v14"/></svg>',
  spark:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><path d="M12 3l1.8 4.6 4.7 1.9-4.7 1.9L12 16l-1.8-4.6L5.5 9.5l4.7-1.9z"/></svg>',
  qr:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9"><rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/></svg>'
};
const MARK = '<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M32 9.6c6 5.6 7.6 12.4 6.7 17.6-.8 4.6-3.6 7.8-6.7 9.1-3.1-1.3-5.9-4.5-6.7-9.1C24.4 22 26 15.2 32 9.6Z" fill="#f6f4ef"/><path d="M32 14.7v16.5" stroke="#2f4a3a" stroke-width="1.2" stroke-linecap="round"/><path d="M32 35.2v4.3" stroke="#f6f4ef" stroke-width="1.2"/><rect x="10.4" y="39" width="43.2" height="1.4" rx=".7" fill="#f6f4ef"/><path d="M26 41h12l-3 18h-6z" fill="#f6f4ef" opacity=".25"/></svg>';

/* bag kept in this browser only */
function readBag(){ try { return JSON.parse(localStorage.getItem('ss-bag') || '{}'); } catch(e){ return {}; } }
function writeBag(b){ try { localStorage.setItem('ss-bag', JSON.stringify(b)); } catch(e){} updateBadge(); }
function bagCount(){ return Object.values(readBag()).reduce((a,n)=>a+n,0); }
function lineInfo(key){ const [id, opt] = key.split(':'); const p = byId(id); if (!p) return null; if (id==='p02') { const o = [['50g tin',12],['100g tin',22]][+opt||0]; return {p, label:o[0], price:o[1]}; } return {p, label:p.size, price:p.price}; }
function addToBag(key, n=1){ const b = readBag(); b[key] = (b[key]||0) + n; writeBag(b); const li = lineInfo(key); toast(`Added to bag · ${li ? li.p.name : ''}`); }
function updateBadge(){ document.querySelectorAll('[data-badge]').forEach(el => { const c = bagCount(); el.textContent = c ? String(c) : ''; }); }

let tt;
function toast(msg){ let t = $('#toast'); if (!t){ t = document.createElement('div'); t.id='toast'; t.className='toast'; t.setAttribute('role','status'); document.body.appendChild(t); } t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(()=>t.classList.remove('on'), 2200); }

function topbar(title){
  const right = `<a class="iconbtn" href="index.html#search" aria-label="Search">${ICON.search}</a><a class="iconbtn" href="bag.html" aria-label="Bag">${ICON.bag}<span class="badge" data-badge></span></a>`;
  if (!title) return `<header class="topbar"><a class="brand" href="index.html">${MARK}<span><b>Still &amp; Steep</b><small>静沏 · Yunnan tea</small></span></a>${right}</header>`;
  return `<header class="topbar"><a class="iconbtn" href="index.html" onclick="if(history.length>1){history.back();return false}" aria-label="Back">${ICON.back}</a><h1>${esc(title)}</h1>${right}</header>`;
}
function tabbar(cur){
  const t = [['index.html','Discover',ICON.home,'home'],['index.html#tea','Tea',ICON.leaf,'tea'],['guide.html','Tea guide',ICON.spark,'guide'],['qr.html','Scan',ICON.qr,'qr']];
  return `<nav class="tabbar" aria-label="Main">${t.map(([h,l,i,k])=>`<a href="${h}"${k===cur?' aria-current="page"':''}>${i}<span>${l}</span></a>`).join('')}</nav>`;
}
function pcard(p){
  return `<a class="pcard" href="product.html?id=${p.id}"><div class="ph" style="background-image:url('${img(p.id)}')" role="img" aria-label="${esc(p.name)}"></div><span class="meta">${esc(p.cat)}</span><h3>${esc(p.name)}</h3><span class="price">${p.from?'From ':''}${money(p.price)}</span></a>`;
}
document.addEventListener('DOMContentLoaded', updateBadge);
