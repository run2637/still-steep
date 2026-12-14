const coffeeSources = {
  processing: 'https://icocoffee.org/wp-content/uploads/2022/11/CDR2020.pdf#page=62',
  varieties: 'https://www.baoshan.gov.cn/info/3644/4087324.htm',
};
const coffeeMethods = [
  { id: 'washed', name: 'Washed', zh: '水洗', image: '342a5a4356', summary: 'Fruit and mucilage are removed before the beans are dried.',
    steps: ['Remove the fruit skin and pulp', 'Remove the remaining mucilage', 'Dry the beans in parchment'],
    compare: 'Try a washed and a natural coffee at a similar roast level. Compare how each aroma changes as the cup cools.' },
  { id: 'natural', name: 'Natural', zh: '日晒', image: '60d0027729', summary: 'Whole coffee cherries are dried before the fruit layers are removed.',
    steps: ['Sort ripe cherries', 'Dry the fruit whole', 'Remove the dried layers'],
    compare: 'Taste this style beside a washed coffee. Let both cups cool and note the aromas and mouthfeel you actually notice.' },
  { id: 'honey', name: 'Honey', zh: '蜜处理', image: 'bebd2b8be6', summary: 'Coffee is dried with some or all of the sticky mucilage left on.',
    steps: ['Remove skin and pulp', 'Keep some or all of the mucilage', 'Dry the beans in parchment'],
    compare: 'Compare a honey-processed coffee with a washed example. The word honey refers to the fruit layer retained during drying.' }
];
const coffeeVarieties = [
  { id: 'catimor', name: 'Catimor', zh: '卡蒂姆', image: '342a5a4356', summary: 'A group of related coffee lines widely planted in Yunnan.',
    compare: 'When comparing two Catimor coffees, check the specific line, origin and processing method on each label.' },
  { id: 'typica', name: 'Typica', zh: '铁皮卡', image: '60d0027729', summary: 'A traditional Arabica variety grown in Baoshan.',
    compare: 'For a side-by-side tasting with Bourbon, choose coffees with similar processing and roast levels.' },
  { id: 'bourbon', name: 'Bourbon', zh: '波旁', image: 'bebd2b8be6', summary: 'A traditional Arabica variety grown alongside Typica in Baoshan.',
    compare: 'Compare the bag’s variety and process fields separately. Either one can differ between two lots.' },
  { id: 'gesha', name: 'Gesha', zh: '瑰夏', image: 'df8643aa9f', summary: 'An Arabica variety included in Baoshan’s coffee variety trials and promotion.',
    compare: 'Check the farm, variety and lot together when comparing labels.' },
  { id: 'caturra', name: 'Caturra', zh: '卡杜拉', image: '60d0027729', summary: 'A Bourbon mutation included in Baoshan’s coffee variety trials and promotion.',
    compare: 'Compare Caturra and Bourbon at the same brew ratio to focus your tasting notes.' }
];

const coffeeUrl = (kind, id) => `coffee.html?${kind}=${id}#coffee-processes`;
const coffeeName = entry => `${entry.name} · ${entry.zh}`;

function coffeeHero() {
  return photoGallery('Yunnan coffee gallery', [
    ['df8643aa9f', 'Coffee at the table', '#coffee-processes'],
    ...coffeeMethods.map(entry => [entry.image, coffeeName(entry), coffeeUrl('process', entry.id)]),
    ['coffee-packaging-axial', 'Coffee packaging study · Axial Rules', 'coffee.html?view=packaging#coffee-processes'],
    ['7cb78e08c7', 'Coffee packaging study · Process Series', 'coffee.html?view=packaging#coffee-processes'],
    ['6f5d2270ba', 'Hand-pinched coffee mug', 'product.html?id=P01']
  ]);
}

function coffeeCard(entry, kind) {
  return `<a class="coffee-card" href="${coffeeUrl(kind, entry.id)}">
    <img src="${img(entry.image)}" alt="" loading="lazy" decoding="async">
    <div class="stack" style="--g:4px">
      <strong>${esc(coffeeName(entry))}</strong>
      <span class="caption muted">${esc(entry.summary)}</span>
    </div>
  </a>`;
}

function coffeeIndex() {
  return `<section class="stack" id="coffee-processes" style="--g:12px">
    <h2 class="titleL">Processing methods</h2>
    ${coffeeMethods.map(entry => coffeeCard(entry, 'process')).join('')}
  </section>
  <section class="stack" style="--g:12px">
    <h2 class="titleL">Arabica varieties</h2>
    <p class="body muted">Five varieties to explore in Yunnan. Images illustrate coffee and preparation.</p>
    <div class="coffee-varieties">${coffeeVarieties.map(entry => coffeeCard(entry, 'variety')).join('')}</div>
  </section>
  <section class="stack" style="--g:12px">
    <h2 class="titleL">Packaging concepts</h2>
    ${packEntry('Compare the coffee packs', 'Three visual directions for the three process categories.', 'coffee.html?view=packaging#coffee-processes', 'coffee-packaging-axial')}
  </section>
  <section class="stack" style="--g:12px">
    <h2 class="titleL">Coffee accessories</h2>
    ${card('P01', { wide: true, photo: '6f5d2270ba' })}
  </section>`;
}

function coffeeDetail(entry, kind) {
  const isMethod = kind === 'process';
  const entries = isMethod ? coffeeMethods : coffeeVarieties;
  const related = isMethod ? entries.filter(item => item.id !== entry.id) : coffeeMethods;
  const photos = [
    [entry.image, isMethod ? coffeeName(entry) + ' · illustration' : 'Coffee imagery · illustration', img(entry.image)],
    ['df8643aa9f', 'Coffee at the table', 'product.html?id=P01'],
    ['7cb78e08c7', 'Packaging study · Process Series', 'coffee.html?view=packaging#coffee-processes']
  ].filter(([hash], index, list) => list.findIndex(([key]) => key === hash) === index);
  return `<section class="stack" style="--g:14px" id="coffee-processes">
    <a class="link u" href="coffee.html#coffee-processes">‹ All Yunnan coffee</a>
    <h2 class="headline">${esc(coffeeName(entry))}</h2>
    <p class="bodyL">${esc(entry.summary)}</p>
    ${photoGallery(coffeeName(entry) + ' gallery', photos, false, 'wide')}
    ${isMethod ? `<div class="coffee-note stack"><h3 class="titleL">How it’s processed</h3><ol>${entry.steps.map(step => `<li>${esc(step)}</li>`).join('')}</ol></div>` : ''}
    <div class="coffee-note stack"><h3 class="titleL">What to compare</h3><p class="body">${esc(entry.compare)}</p></div>
    <p class="caption muted">Coffee lot and availability to be confirmed.</p>
    <a class="link u" href="${isMethod ? coffeeSources.processing : coffeeSources.varieties}" target="_blank" rel="noopener noreferrer">${isMethod ? 'Processing reference' : 'Yunnan variety reference'}</a>
  </section>
  <section class="stack" style="--g:12px">
    <h2 class="titleL">${isMethod ? 'Compare other processes' : 'Explore the processing methods'}</h2>
    ${related.map(item => coffeeCard(item, 'process')).join('')}
  </section>`;
}

function coffeePacks() {
  return `<section class="stack" style="--g:14px" id="coffee-processes">
    <a class="link u" href="coffee.html#coffee-processes">‹ All Yunnan coffee</a>
    <h2 class="headline">Coffee packaging concepts</h2>
    <p class="body">Washed, Natural and Honey packs across three design directions.</p>
    ${photoGallery('Coffee packaging studies', [
      ['coffee-packaging-axial', 'Axial Rules · packaging concept', 'img/coffee-packaging-axial.jpg'],
      ['7cb78e08c7', 'Process Series · packaging concept', 'img/7cb78e08c7.jpg'],
      ['cef688ac23', 'Wrapped Colour · packaging concept', 'img/cef688ac23.jpg']
    ], false, 'wide')}
  </section>
  <section class="stack" style="--g:12px"><h2 class="titleL">The three processes</h2>
    ${coffeeMethods.map(entry => coffeeCard(entry, 'process')).join('')}
  </section>`;
}
