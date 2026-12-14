const searchTypes = {
  white: ['white tea', 'white teas', '白茶', '白茶饼', '白茶餅'],
  black: ['black tea', 'black teas', 'red tea', '红茶', '紅茶', '滇红', '滇紅'],
  raw: ["raw pu'er", 'raw puer', 'raw puerh', 'raw pu er', 'pu erh', 'puer', 'puerh', '普洱', '生茶', '生普', '普洱生茶'],
  pottery: ['ceramics', 'ceramic', 'pottery', 'teaware', '茶具', '陶瓷', '紫陶', '建水紫陶', '瓷器']
};
const searchNames = {
  P01: ['手捏杯', '咖啡杯', '陶瓷杯', '马克杯', '馬克杯'],
  P02: ['沐春', '沐春生茶'],
  P03: ['冰岛', '冰島', '冰岛白茶', '冰島白茶'],
  P04: ['地界', '单株', '單株', '地界单株生茶'],
  P05: ['单株', '單株', '单株红茶', '單株紅茶'],
  P06: ['雪山', '雪山红茶', '雪山紅茶', '大叶种红茶'],
  P07: ['盖碗', '蓋碗', '建水', '刻填', '紫陶盖碗'],
  P08: ['盖碗', '蓋碗', '釉面盖碗', '手工盖碗'],
  P09: ['地界', '龙珠', '龍珠', '白茶龙珠', '地界白茶'],
  P10: ['绿水塘', '綠水塘'],
  P11: ['坝歪', '壩歪', '典藏臻品', '典藏珍品'],
  P12: ['云涧藏春', '雲澗藏春', '云间藏春', '雲間藏春'],
  P13: ['冰岛', '冰島', '星汉余韵', '星漢餘韻']
};
const coffeeEntry = {
  title: 'Yunnan coffee',
  href: 'coffee.html',
  aliases: ['coffee', 'yunnan coffee', 'yunnan arabica', 'arabica', 'small bean coffee', '咖啡', '云南咖啡', '雲南咖啡', '小粒咖啡', '云南小粒咖啡', '雲南小粒咖啡']
};
const coffeeSearchTopics = [
  ['Washed · 水洗', 'process=washed', ['washed', 'washed coffee', '水洗', '水洗咖啡']],
  ['Natural · 日晒', 'process=natural', ['natural process', 'natural coffee', '日晒', '日曬', '日晒咖啡']],
  ['Honey · 蜜处理', 'process=honey', ['honey process', 'honey coffee', '蜜处理', '蜜處理']],
  ['Catimor · 卡蒂姆', 'variety=catimor', ['catimor', 'catimor coffee', '卡蒂姆', '卡蒂莫']],
  ['Typica · 铁皮卡', 'variety=typica', ['typica', 'typica coffee', '铁皮卡', '鐵皮卡', '铁毕卡']],
  ['Bourbon · 波旁', 'variety=bourbon', ['bourbon', 'bourbon coffee', '波旁', '波邦']],
  ['Gesha · 瑰夏', 'variety=gesha', ['gesha', 'geisha', 'gesha coffee', '瑰夏']],
  ['Caturra · 卡杜拉', 'variety=caturra', ['caturra', 'caturra coffee', '卡杜拉']]
].map(([title, query, aliases]) => ({ title, href: `coffee.html?${query}#coffee-processes`, aliases }));
function normalizeSearch(text) {
  return String(text ?? '').normalize('NFKD').toLowerCase().replace(/\p{Mark}|['’‘]/gu, '')
    .replace(/[^\p{Letter}\p{Number}]+/gu, ' ').trim();
}

function searchCatalog(query, products = PRODUCTS) {
  const text = normalizeSearch(query);
  if (!text) return { ids: [], categories: [] };
  const words = text.split(' ');
  const compact = text.replaceAll(' ', '');
  function score(fields) {
    const values = fields.map(normalizeSearch).filter(Boolean);
    if (values.includes(text)) return 3;
    if (values.some(value => value.includes(text) || (/\p{Script=Han}/u.test(text) && value.replaceAll(' ', '').includes(compact)))) return 2;
    return words.every(word => values.some(value => value.includes(word))) ? 1 : 0;
  }
  const exactType = Object.entries(searchTypes).find(([, aliases]) => aliases.some(alias => normalizeSearch(alias) === text))?.[0];
  const ids = products.filter(product => !exactType || (product.type || product.kind) === exactType)
    .map(product => {
      const kind = product.type || product.kind;
      const primary = [product.name, ...(searchNames[product.id] || []), ...(searchTypes[kind] || [])];
      if (product.kind === 'tea') primary.push('tea', 'teas', '云南茶', '雲南茶', '茶叶', '茶葉');
      const fields = [product.over, product.desc, product.size, product.maker, ...product.skus.flatMap(([size, code]) => [size, code])];
      return { id: product.id, rank: score(primary) * 2 || score([...primary, ...fields]) };
    })
    .filter(result => result.rank)
    .sort((a, b) => b.rank - a.rank)
    .map(result => result.id);
  const topic = coffeeSearchTopics.find(entry => entry.aliases.some(alias => text === normalizeSearch(alias)));
  return { ids, categories: exactType ? [] : topic ? [topic] : score(coffeeEntry.aliases) ? [coffeeEntry] : [] };
}
