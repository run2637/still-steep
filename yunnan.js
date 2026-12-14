const yunnanTeaAreas = {
  lincang: ['Lincang · 临沧', 'Browse the current Lincang collection by locality or tea style.', '6e1b1e3c7a', ['P02','P03','P04','P05','P06','P09','P10','P11','P12','P13']],
  mengku: ['Mengku · 勐库', 'Teas with Mengku noted in the existing product records. Individual batches are described on the product pages.', 'b3f32583bf', ['P02','P03','P06','P10','P11','P12','P13']],
  bingdao: ['Bingdao · 冰岛', 'Bingdao-labelled teas and the neighbouring villages included in the Bingdao area.', '5637860bc4', ['P03','P13']],
  dijie: ['Dijie · 地界', 'Single-tree raw tea and white tea pearls, alongside our existing Dijie field photography.', '6e1b1e3c7a', ['P04','P09']],
  bawai: ['Ba Wai · 坝歪', 'Browse the existing Ba Wai-labelled raw Pu’er cake. For lot details, refer to the product record.', 'c953f51bd7', ['P11']],
  lvshuitang: ['Lv Shui Tang · 绿水塘', 'Explore the existing 200 g raw Pu’er cake and its product records.', '959a123203', ['P10']]
};
const yunnanPottery = {
  zitao: ['Jianshui zitao · 建水紫陶', 'Hand-thrown, carved and inlaid. Explore calligraphy and ginkgo decoration with optional matching trays.', 'e2199db7fa', '4bf5a50338', 'P07'],
  glazed: ['Glazed gaiwan · 手工釉陶盖碗', 'Jianshui clay with warm yellow, celadon and blue-toned glaze options.', '43d113ea22', '9d5c4330f2', 'P08'],
  mug: ['Hand-pinched cup · 手捏咖啡杯', 'Explore two sizes, two finishes and optional matching saucers.', 'a3024dd90d', '8093138e71', 'P01']
};
function yunnanEntry(url, image, name, description) {
  return `<a class="yunnan-entry" href="${url}"><img src="${img(image)}" alt="" loading="lazy">
    <div class="stack" style="--g:4px"><span class="label">${esc(name)}</span><span class="caption muted">${esc(description)}</span></div></a>`;
}
function teaAreaLinks(keys) {
  return keys.map(key => {
    const [name, description, image] = yunnanTeaAreas[key];
    return yunnanEntry('collection.html?origin=' + key, image, name, description);
  }).join('');
}
function potteryLinks(keys) {
  return keys.map(key => {
    const [name, description, image] = yunnanPottery[key];
    return yunnanEntry('teaware.html?clay=' + key, image, name, description);
  }).join('');
}
