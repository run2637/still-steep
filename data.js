/* Product content copied from the Figma product screens (page 03, WEB-M / product-Pxx). Images: img/<first 10 chars of Figma image hash>.jpg */
const SHIP_STD = 'Free standard shipping over $80 · Duties & taxes prepaid at checkout';
const READY = 'In stock · Ready to ship';
const NOTE_USD = 'Prices in USD. Duties & taxes for your destination are shown before you pay.';
const DGQL = 'Dian Ge Qin Lan · 滇戈钦澜', LRY = 'LaRuya · 澜瑞雅器';
const XH_RECORDS = (leaf, prod) => [['Tea and form', 'Raw Pu’er · pressed cake', 'Body'], ['Ingredients', 'Sun-dried Yunnan large-leaf tea', 'Body'], ['Origin record', 'Mengku, Shuangjiang, Lincang, Yunnan', 'Body'], ['Leaf date', leaf, 'Body'], ['Production date', prod, 'Body'], ['Producer', 'Gongming Tea Co., Ltd., Mengku, Shuangjiang', 'Body'], ['Label records', 'GB/T 22111 · SC11453092556972 (as recorded)', 'Caption'], ['Brewing suggestion', 'About 8g per 150mL at 95–100°C. Steep 5–8 seconds for the first three infusions, then extend gradually.', 'Body']];
const XH = { infoTitle: 'Origin, ingredients & brewing', care: 'Store in a clean, ventilated, dry place away from light and odours.', note: 'Batch and label records are to be confirmed.', ship: [READY, SHIP_STD], skuNote: '', skuPriceBody: true, help: false, footerFirst: true, galleryNote: 'Preparation illustrations are for reference. Actual tea and liquor may differ.' };

const PRODUCTS = [
 { id: 'P02', kind: 'tea', type: 'raw', over: "RAW PU'ER · LOOSE LEAF", name: "Mu Chun Raw Pu'er", hero: 'b3f32583bf', maker: DGQL,
   desc: '2026 spring leaves from Mengku, Lincang. Yunnan large-leaf sun-dried tea, with a golden liquor and a fresh floral-fruity character.', size: '50g / 100g tin', priceLabel: 'From $12.00', price: 12,
   ship: [READY, 'Ships from Jianshui, Yunnan within 3 days', SHIP_STD], skus: [['50g tin', 'LC-CC-MC-001-01', 12], ['100g tin', 'LC-CC-MC-001-02', 22]],
   records: [['Leaf origin', 'Mengku, Shuangjiang, Lincang, Yunnan'], ['Ingredient', 'Sun-dried Yunnan large-leaf tea'], ['Harvest / production', '28 Mar 2026 / 18 Apr 2026'], ['Producer', 'Gongming Tea Co., Mengku, Shuangjiang'], ['Supplied label data', 'GB/T 22111; SC11453092556972'], ['Suggested brewing', '5g / 150ml; 95–100°C; 5–10 sec, short initial infusions']],
   care: 'Store in a clean, ventilated, dry and odour-free place away from light. Packaging states suitability for long storage under the specified conditions.', note: '100g label, batch and first-flush status remain to be confirmed.',
   gallery: ['b3f32583bf', '34733c7387', '9559e2e7f5', '531bb3b392', '26779c05f4', '898a84fc03'], action: 'Choose size · From $12.00', sheet: true },
 { id: 'P03', kind: 'tea', type: 'white', over: 'WHITE TEA · PRESSED CAKE', name: 'Bingdao White Tea', hero: '5637860bc4', maker: DGQL,
   desc: 'A 200g white tea cake from Mengku, Lincang. A mix of leaves and silvery buds, with a clear apricot-coloured infusion.', size: '200g cake', priceLabel: '$24.00', price: 24,
   ship: [READY, 'Ships from Shuangjiang, Lincang within 3 days', SHIP_STD], skus: [['200g pressed cake', 'LC-BC-002-01', 24]],
   records: [['Origin', 'Mengku, Shuangjiang, Lincang; Bingdao area as supplied'], ['Ingredient', 'White tea, Yunnan large-leaf variety'], ['Harvest / production', '28 Mar 2025 / 8 Apr 2025'], ['Producer', 'Mianhua Tea Factory, Shuangjiang, as supplied'], ['Supplied label data', 'GB/T 31751; SC11453092500033'], ['Suggested brewing', '5g / 150ml; 90–95°C; 10–20 sec; gently separate the layers']],
   care: 'Store dry, ventilated and odour-free, away from light. Packaging states suitability for long storage under the specified conditions.', note: 'Ingredient details, batch, aroma and taste need confirmation. Packaging image 01 is a mockup, not label evidence.',
   gallery: ['253d665234', '4acedc40d9', '8e6b952158', '5637860bc4', '1d32f6e9f9', 'a3ae12bcab'], action: 'Add to bag · $24.00' },
 { id: 'P04', kind: 'tea', type: 'raw', over: "RAW PU'ER · TASTING PACK", name: 'Dijie Single-tree Raw Tea', hero: '1402b67ed3', maker: DGQL,
   desc: 'A single-tree raw tea from Lincang, portioned into individual sachets. A compact tasting format with a dark brown pack and black-and-gold box.', size: 'Approx. 7g sachet · 2 sachets per box', priceLabel: '$9.00', price: 9,
   ship: [READY, 'Ships from Jianshui, Yunnan within 3 days', SHIP_STD], skus: [['Approx. 7g sachet', 'LC-PE-001-01', 9]],
   records: [['Ingredient & origin', 'Sun-dried Yunnan large-leaf tea; Lincang, Yunnan'], ['Pack', 'Approx. 7g per sachet; 2 sachets per box'], ['Harvest / production', '18 Mar 2026 / 18 Apr 2026'], ['Producer', DGQL], ['Supplied label data', 'GB/T 22111; SC11453092556972'], ['Suggested brewing', '7g / 150–200ml; 95–100°C; 5–10 sec']],
   care: 'Store dry, ventilated and odour-free, away from light. Brew a sachet after opening.', note: 'Two sachets per box. Each sachet is hand-portioned, about 7g — one generous pot.', origin: true,
   gallery: ['1402b67ed3', '661cd617c9', '70f15b989c', '3d18277fa6', 'ca8cb628d5'], action: 'Add to bag · $9.00' },
 { id: 'P05', kind: 'tea', type: 'black', over: 'BLACK TEA · LOOSE LEAF', name: 'Single-tree Black Tea', hero: '3aa20b8bcd', maker: DGQL,
   desc: 'A 50g tin of single-tree black tea from Lincang. Dark, fine leaves produce a bright orange-red liquor.', size: '50g tin', priceLabel: '$36.00', price: 36,
   ship: [READY, 'Ships from Jianshui, Yunnan within 3 days', SHIP_STD], skus: [['50g tin', 'LC-HC-002-01', 36]],
   records: [['Origin', 'Lincang, Yunnan'], ['Ingredient, as supplied', 'Sun-dried Yunnan small-leaf tea'], ['Harvest / production', '28 Mar 2026 / 18 Apr 2026'], ['Producer', 'Gongming Tea Co., Mengku, Shuangjiang'], ['Supplied label data', 'GB/T 13738.2; SC11453092556972'], ['Suggested brewing', '3–5g / 150ml; 85–90°C; 5–10 sec']],
   care: 'Store dry, ventilated and odour-free, away from light. Confirm shelf-life information against the actual label.', note: '',
   gallery: ['3aa20b8bcd', '7a15f2bcff', '1f75d16770', 'd28a2bd4d4', '12575974e8'], action: 'Add to bag · $36.00' },
 { id: 'P06', kind: 'tea', type: 'black', over: 'BLACK TEA · YUNNAN LARGE LEAF', name: 'Snow Mountain Black Tea', hero: '464a8ed019', maker: DGQL,
   desc: 'Yunnan large-leaf black tea from Mengku, Lincang, in a 150g red tin. Dark leaves with golden tips and a bright orange-gold infusion.', size: '150g tin', priceLabel: '$18.00', price: 18,
   ship: [READY, 'Ships from Shuangjiang, Lincang within 3 days', SHIP_STD], skus: [['150g tin', 'LC-HC-001-01', 18]],
   records: [['Origin', 'Mengku, Shuangjiang, Lincang, Yunnan'], ['Ingredient', 'Yunnan large-leaf tea'], ['Leaf date / production', '16 Apr 2026 / 16 Apr 2026'], ['Producer', 'Gongming Tea Co., Mengku, Shuangjiang'], ['Supplied label data', 'GB/T 13738.2; SC11453092556972'], ['Suggested brewing', '3–5g / 150ml; 85–90°C; 5–10 sec'], ['Packed weight', 'Approx. 270g; outer dimensions to measure']],
   care: 'Store dry, ventilated and odour-free, away from light. Refer to the actual label for shelf-life information.', note: '',
   gallery: ['383e6e49c8', '0fbfdfbecc', '3106ad4815', '37cd8a73da', '464a8ed019'], action: 'Add to bag · $18.00' },
 { id: 'P09', kind: 'tea', type: 'white', over: 'WHITE TEA · PRESSED PEARLS', name: 'Dijie White Tea Pearls', hero: 'eec15c93f4', maker: DGQL,
   desc: '2025 white tea from Lincang, Yunnan, pressed into individually wrapped 8g pearls. A box of twelve for convenient brewing at home or on the go.', size: '12 pearls per box · 8g each', priceLabel: '$10.00', price: 10,
   ship: [READY, 'Ships from Shuangjiang, Lincang within 3 days', SHIP_STD], skus: [['12-pack · 8g per pearl', 'LC-BC-001-01', 10]], pearls: true,
   records: [['Ingredient & origin', 'Yunnan large-leaf white tea (Shoumei); Lincang, Yunnan'], ['Box size', '12 pearls per box; 8g each; nominal tea weight 96g'], ['Harvest / production', '18 Mar 2025 / 3 Apr 2025'], ['Leaf producer', 'Gongming Tea Co., Mengku, Shuangjiang, as supplied'], ['Supplied label data', 'GB/T 31751; SC11453092556972'], ['Suggested brewing', '1 pearl (8g), or half to taste / 150ml; 90–95°C; 10–20 sec']],
   care: 'Store dry, ventilated and odour-free, away from light. Packaging states suitability for long storage under the specified conditions.', note: '12 individually wrapped pearls per box, about 8g each — one pearl per pot.', origin: true,
   gallery: ['eec15c93f4', '2fe4743e34', '620181955a', 'ff5ffa86ab', '6378ff0c4d', '40b1d5dfc0'], action: 'Add to bag · $10.00' },
 Object.assign({ id: 'P10', kind: 'tea', type: 'raw', over: 'RAW PU’ER · PRESSED CAKE', name: 'Lv Shui Tang', hero: '959a123203', maker: DGQL, desc: 'White wrapper with a green geometric border.', size: '200g per cake', priceLabel: '$28.00', price: 28,
   skus: [['200g cake', 'LC-CC-XH-001-04', 28]], records: XH_RECORDS('2024-04-28', '2025-05-07'),
   gallery: [['959a123203', 'Front of wrapper · Product photograph'], ['cddf89fa7a', 'Unwrapped cake · illustration'], ['76c5a1e263', 'Pouring tea · illustration'], ['6ef739b637', 'Tea liquor · illustration']], action: 'Add to bag · $28.00' }, XH),
 Object.assign({ id: 'P11', kind: 'tea', type: 'raw', over: 'RAW PU’ER · PRESSED CAKE', name: 'Ba Wai · Diancang Zhenpin', hero: 'c953f51bd7', maker: DGQL, desc: 'White wrapper with blue Ba Wai lettering.', size: '200g per cake', priceLabel: '$42.00', price: 42,
   skus: [['200g cake', 'LC-CC-XH-001-03', 42]], records: XH_RECORDS('2024-04-08', '2025-05-28'),
   gallery: [['c953f51bd7', 'Front of wrapper · Product photograph'], ['e71bd0bf0e', 'Unwrapped cake · illustration'], ['cbc264baaa', 'Opening the cake · illustration'], ['528bd116dc', 'Pouring tea · illustration'], ['9a06ec4db9', 'Tea liquor · illustration']], action: 'Add to bag · $42.00' }, XH),
 Object.assign({ id: 'P13', kind: 'tea', type: 'raw', over: 'RAW PU’ER · PRESSED CAKE', name: 'Xinghan Yuyun · Bingdao', hero: '69942d2a65', maker: DGQL, desc: 'White wrapper with Yunnan folk artwork and a Bingdao stamp.', size: '200g per cake', priceLabel: '$54.00', price: 54,
   skus: [['200g cake', 'LC-CC-XH-001-01', 54]], records: XH_RECORDS('2024-04-08', '2025-05-28'),
   gallery: [['69942d2a65', 'Front of wrapper · Product photograph'], ['2407885663', 'Unwrapped cake · illustration'], ['ba06d1e61b', 'Opening the cake · illustration'], ['b01e46ad0d', 'Pouring tea · illustration'], ['12c7fcf461', 'Infused leaves · illustration']], action: 'Add to bag · $54.00' }, XH),
 Object.assign({ id: 'P12', kind: 'tea', type: 'raw', over: 'RAW PU’ER · PRESSED CAKE', name: 'Yun Jian Cang Chun', hero: 'cb3c3ca4df', pack: true, maker: DGQL, desc: 'Yunnan raw Pu’er in a 200g pressed cake.', size: '200g per cake', priceLabel: '$13.00', price: 13,
   skus: [['200g cake', 'LC-CC-XH-001-02', 13]], records: XH_RECORDS('2024-04-08', '2025-05-28'), gallery: [], action: 'Add to bag · $13.00' }, XH, { galleryNote: '' }),
 { id: 'P01', kind: 'pottery', over: 'YUNNAN POTTERY · COFFEE MUG', name: 'Hand-pinched Coffee Mug', hero: 'a3024dd90d', maker: LRY,
   desc: 'Hand-pinched Yunnan clay with a textured glaze. A smaller cup for filter coffee, a larger mug for milk coffee, with an optional matching saucer.', size: '120ml / 220ml · Cup or saucer set', priceLabel: 'From $36.00', price: 36,
   ship: [READY, 'Ships from Jianshui, Yunnan within 1 day', SHIP_STD],
   skus: [['Dark woodgrain · 220ml cup', 'SKU01', 42], ['Dark woodgrain · 120ml cup', 'SKU02', 36], ['Dark woodgrain · Large cup + saucer', 'SKU03', 56], ['Dark woodgrain · Small cup + saucer', 'SKU04', 48], ['Light beige · 220ml cup', 'SKU05', 42], ['Light beige · 120ml cup', 'SKU06', 36], ['Light beige · Large cup + saucer', 'SKU07', 56], ['Light beige · Small cup + saucer', 'SKU08', 48]],
   records: [['Maker', 'Ruizi'], ['Origin', 'Jianshui, Honghe, Yunnan'], ['Material & process', 'Jianshui clay, glaze; hand-pinched and electric-kiln fired'], ['Large', 'Approx. 220ml brimful / 180ml working; H8.5 × Ø7.8cm; approx. 200g'], ['Small', 'Approx. 120ml brimful; H7 × Ø6.5cm; approx. 110g'], ['Packing', '350g; 11 × 11 × 10cm, as supplied']],
   care: 'Wash with warm water and a soft cloth. Avoid thermal shock, direct flame and abrasive cleaning. Shape, glaze and texture vary by hand.', note: 'Confirm the glaze against the actual piece. Coffee and styling props are not included.', piece: true,
   gallery: ['a3024dd90d', '8093138e71', '2b41d029e0', '8df0e044e9', 'b419b13dd7', '6f5d2270ba', '74c76d7db9', '471dd3cbd5', '60c3e09030', 'f6a9f67c9f', 'f482e8cb0e'], action: 'Choose option · From $36.00', sheet: true },
 { id: 'P07', kind: 'pottery', over: 'YUNNAN POTTERY · JIANSHUI ZITAO', name: 'Carved & Inlaid Zitao Gaiwan', hero: 'e2199db7fa', maker: LRY,
   desc: 'Jianshui zitao clay, hand-thrown, carved and inlaid. Choose calligraphy or ginkgo decoration, as a gaiwan or with a matching tray.', size: '150ml brimful · Calligraphy / Ginkgo', priceLabel: 'From $124.00', price: 124,
   ship: [READY, 'Ships from Jianshui, Yunnan within 3 days', SHIP_STD],
   skus: [['Calligraphy · Gaiwan', 'LR-ZT-GW-001-01', 124], ['Calligraphy · Gaiwan + matching tray', 'LR-ZT-GW-001-02', 148], ['Ginkgo · Gaiwan', 'LR-ZT-GW-001-03', 124], ['Ginkgo · Gaiwan + matching tray', 'LR-ZT-GW-001-04', 148]],
   records: [['Maker', 'Ruizi'], ['Material & origin', 'Jianshui zitao clay; Jianshui, Yunnan'], ['Process', 'Hand-thrown, carved and inlaid; gas-kiln fired'], ['Capacity', '150ml brimful; 120ml recommended working volume'], ['Size & weight', 'H7.2 × Ø10.2cm; approx. 190g; gaiwan + tray approx. 280g'], ['Packing', 'Approx. 330g; 12 × 12 × 9cm, as supplied']],
   care: 'Clean with warm water and a soft cloth. Avoid abrasives, direct flame and thermal shock. Carved lines and inlay vary by hand.', note: 'Gaiwan includes bowl and lid; the set adds a matching tray. Tasting cups and other props shown are not automatically included.', piece: true,
   gallery: ['e2199db7fa', '4bf5a50338', '8d81ff66bf', '1a8884020c', 'f1f58e484f', '0544d9d37b'], action: 'Choose option · From $124.00', sheet: true },
 { id: 'P08', kind: 'pottery', over: 'YUNNAN POTTERY · GLAZED GAIWAN', name: 'Handmade Glazed Gaiwan', hero: '43d113ea22', maker: LRY,
   desc: 'Hand-thrown Jianshui clay with a clear glaze, fired in an electric kiln. Warm yellow, celadon and blue-toned glazes for everyday tea.', size: 'Approx. 130ml brimful · Three glazes', priceLabel: '$49.00', price: 49,
   ship: [READY, 'Ships from Jianshui, Yunnan within 3 days', SHIP_STD], skus: [['Warm yellow', 'LR-GW-001-01', 49], ['Celadon', 'LR-GW-001-02', 49], ['Blue tone', 'LR-GW-001-03', 49]],
   records: [['Maker', 'Ruizi'], ['Material & origin', 'Glazed Jianshui clay; Jianshui, Yunnan'], ['Process', 'Hand-thrown; electric-kiln fired'], ['Capacity', 'Approx. 130ml brimful; 100ml recommended working volume'], ['Size & weight', 'H7.2 × Ø10.2cm; approx. 120g'], ['Packing', '320g; 12 × 12 × 9cm']],
   care: 'Clean with warm water and a soft cloth. Avoid thermal shock, direct flame and abrasive pads. Shape and glaze thickness vary slightly by hand.', note: 'Bowl and lid only; no saucer or gift box. Images 03–06 are generated supplements. Cups and tea trays shown are not included.', piece: true,
   gallery: ['43d113ea22', '9d5c4330f2', '60c3e798fd', '54dc8617f9', '3c24f914d0', 'ad3b7987c1', '5adfc238a5', 'fa0df59580', 'a248e1625a'], action: 'Choose glaze · $49.00', sheet: true }
];
/* Card lines exactly as on the Figma product cards */
const CARD = { P02: '50g / 100g tin', P03: '200g cake', P04: 'Approx. 7g sachet · 2 sachets per box', P05: '50g tin', P06: '150g tin', P09: '12 pearls per box · 8g each', P10: '200g per cake', P11: '200g per cake', P12: '200g per cake', P13: '200g per cake', P01: '120ml / 220ml · Cup or saucer set', P07: '150ml brimful · Calligraphy / Ginkgo', P08: 'Approx. 130ml brimful · Three glazes' };
const CARD_OVER = { P01: 'YUNNAN POTTERY · COFFEE MUG', P07: 'YUNNAN POTTERY · JIANSHUI ZITAO', P08: 'YUNNAN POTTERY · GLAZED GAIWAN' };
const PAGE_OF = { P02: '80-2363', P03: '225-5177', P04: '225-5258', P05: '225-5339', P06: '225-5420', P09: '244-2237', P10: '288-3605', P11: '288-3778', P12: '288-3955', P13: '288-4115', P01: '225-5096', P07: '225-5501', P08: '225-5582' };
const CARTON = 'fbeb2d9a94', DIJIE04 = '6e1b1e3c7a';
