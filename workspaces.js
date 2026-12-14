const merchant = {
  store: { title: 'Choose a store', intro: 'Select the store to open in the merchant workspace.', rows: [
    ['滇戈钦澜 · Dian Ge Qin Lan', 'Yunnan tea and teaware', 'dashboard']
  ] },
  dashboard: { title: 'Store dashboard', intro: '滇戈钦澜 · Dian Ge Qin Lan', metrics: [['Today’s sales', '$1,286'], ['Today’s orders', '37']], rows: [
    ['Pending shipment', '12 sample orders', 'orders'], ['Stock alerts', 'Review catalogue inventory', 'products'], ['Customer conversations', 'Review storefront messages', 'messages']
  ] },
  orders: { title: 'Orders', intro: 'Review sample orders and fulfilment.', rows: [
    ['SS-10436 · Pending shipment', 'Snow Mountain Black Tea · Germany', 'shipment'], ['SS-10438 · Pending shipment', 'Bingdao White Tea · Japan']
  ] },
  shipment: { title: 'Order SS-10436', intro: 'Shipment preview', rows: [
    ['Snow Mountain Black Tea', '150g tin × 2 · Gift box'], ['Delivery', 'DHL Express · Germany']
  ], action: ['Preview shipment', 'shipment-result'], back: ['Back to orders', 'orders'] },
  'shipment-result': { title: 'Shipment preview', intro: 'The sample confirms the next step in the fulfilment flow.', back: ['Back to orders', 'orders'] },
  products: { title: 'Products', intro: 'Catalogue preview', rows: [
    ['Bingdao White Tea', 'In stock · Flavour labels 4/6', 'product-edit'], ['Mu Chun Raw Pu’er', 'In stock · 50g and 100g tins'], ['Snow Mountain Black Tea', 'Low stock · 8 units']
  ] },
  'product-edit': { title: 'Bingdao White Tea', intro: 'Product details', rows: [
    ['Category', 'White tea'], ['Stock', '46 units'], ['Flavour labels', '4 of 6 complete']
  ], back: ['Back to products', 'products'] },
  messages: { title: 'Messages', intro: 'Customer service preview', rows: [['Ana Lin', 'Shipping and damage enquiry', 'conversation']] },
  conversation: { title: 'Ana Lin', intro: 'Sample customer conversation', rows: [
    ['Shipping and damage enquiry', 'Review the reported issue and its history.']
  ], back: ['Back to messages', 'messages'] },
  account: { title: 'Business account', intro: 'Manage the sample store workspace.', rows: [
    ['Store workspace', 'Go to the store overview', 'dashboard'], ['Business profile', 'Review the selected store', 'store']
  ], action: ['Choose a workspace', 'roles.html'] }
};

const admin = {
  access: { title: 'Check your access', intro: 'Preview the identity and role check for the platform workspace.', rows: [
    ['Identity verification', 'Sample work account'], ['Administration access', 'An assigned role is required']
  ], action: ['Preview admin workspace', 'overview'], back: ['View no-access state', 'denied'] },
  denied: { title: 'This workspace is restricted', intro: 'An assigned administration role is required.', back: ['Back to access check', 'access'] },
  overview: { title: 'Platform overview', intro: 'Review sample activity across the store.', rows: [
    ['Merchant review', 'Review business profiles and requests', 'merchant-review'], ['Catalogue review', 'Review product details and images', 'catalogue'], ['Orders and service', 'Review fulfilment and after-sales workflows', 'order-service'], ['Operations', 'Review market and delivery settings', 'operations'], ['Roles and access', 'Review workspace permissions', 'roles']
  ], action: ['Launch checklist', 'launch'] },
  'merchant-review': { title: 'Business review queue', rows: [['Sample merchant profile', 'Business information awaits verification', 'business-profile']], back: ['Back to platform overview', 'overview'] },
  'business-profile': { title: 'Review the business', rows: [['Registration documents', 'Verification pending'], ['Business contact', 'Verification pending'], ['Payment and fulfilment', 'Connection required']], action: ['Preview request for information', 'request-info'], back: ['Back to review queue', 'merchant-review'] },
  'request-info': { title: 'Review feedback', intro: 'The sample request for information is ready for review.', back: ['Back to the business profile', 'business-profile'] },
  catalogue: { title: 'Catalogue review', rows: [['Mu Chun Raw Pu’er', 'Verify size and packaging options', 'catalogue-detail'], ['Carved & Inlaid Zitao Gaiwan', 'Verify material, capacity and imagery'], ['Yun Jian Cang Chun', 'Product photography pending']], back: ['Back to platform overview', 'overview'] },
  'catalogue-detail': { title: 'Mu Chun Raw Pu’er', rows: [['Size options', '50g and 100g tins'], ['Images and claims', 'Review against the supplied catalogue']], back: ['Back to catalogue review', 'catalogue'] },
  'order-service': { title: 'Orders and service', rows: [['Order detail and fulfilment', 'Shipment and tracking preview'], ['After-sales review', 'Return and replacement preview']], back: ['Back to platform overview', 'overview'] },
  operations: { title: 'Operations', rows: [['Markets and delivery', 'Verify the delivery coverage'], ['Tax and duties', 'Verify rates and collection rules']], back: ['Back to platform overview', 'overview'] },
  roles: { title: 'Roles and access', rows: [['Merchant', 'Store-scoped workspace'], ['Super Admin', 'Platform review workspace']], action: ['View restricted state', 'denied'], back: ['Back to platform overview', 'overview'] },
  launch: { title: 'Launch checklist', rows: [['Design and prototype', 'Review the role entrances'], ['Authentication and permissions', 'Connection required'], ['Catalogue and fulfilment', 'Verification required'], ['Payments and publication', 'Verification required']], back: ['Back to platform overview', 'overview'] }
};

const params = new URLSearchParams(location.search);
const role = params.get('role');
const roleName = role === 'merchant' ? 'Merchant' : role === 'admin' ? 'Super Admin' : null;
if (!roleName) {
  location.replace('roles.html');
} else {
  const views = role === 'merchant' ? merchant : admin;
  const initialView = role === 'merchant' ? 'store' : 'access';
  const requested = params.get('view');
  const viewName = Object.hasOwn(views, requested) ? requested : initialView;
  const { title, intro, rows = [], metrics = [], action, back } = views[viewName];
  const url = view => view === 'roles.html' ? view : `workspace.html?role=${role}&view=${view}`;
  document.title = `${title} · Still & Steep`;
  document.querySelector('#workspace-name').textContent = roleName;
  document.querySelector('#workspace-content').innerHTML = `
    <p class="kicker">Preview · Sample data</p>
    <h1>${title}</h1>
    ${intro ? `<p class="intro">${intro}</p>` : ''}
    ${metrics.length ? `<div class="metrics">${metrics.map(([name, value]) => `<div class="metric">${name}<strong>${value}</strong></div>`).join('')}</div>` : ''}
    ${rows.length ? `<ul class="work-list">${rows.map(([label, description, target]) => {
        const items = `<h2>${label}</h2><p>${description}</p>`;
        return `<li>${target ? `<a class="work-card" href="${url(target)}">${items}</a>` : `<div class="work-card">${items}</div>`}</li>`;
      }).join('')}</ul>` : ''}
    ${action ? `<a class="action" href="${url(action[1])}">${action[0]}</a>` : ''}
    ${back ? `<a class="action secondary" href="${url(back[1])}">${back[0]}</a>` : ''}`;
  if (role === 'merchant' && viewName !== 'store') {
    const nav = document.querySelector('#workspace-nav');
    nav.hidden = false;
    nav.className = 'bottom';
    nav.innerHTML = [['Dashboard','工作台','dashboard'], ['Orders','订单','orders'], ['Products','商品','products'], ['Messages','消息','messages'], ['Account','我的','account']]
      .map(([en, zh, view]) => `<a href="${url(view)}"${view === viewName ? ' aria-current="page"' : ''}>${en}<small lang="zh-CN">${zh}</small></a>`).join('');
  }
}
