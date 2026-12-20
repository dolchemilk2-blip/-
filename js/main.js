// ===== Логика сайта: языки, меню, продукты, форма =====

const LANGS = ['az', 'ru', 'en'];
const DEFAULT_LANG = 'az';

// ===== Ключи переводов модуля CORE (translations.js не редактируем) =====
Object.assign(TRANSLATIONS.az, {
  'a11y.skip': 'Kataloqa keç',
  'a11y.brands': 'Brendlər',
  'a11y.species': 'Kimin üçün',
  'a11y.close': 'Bağla',
  'a11y.lang': 'Dil seçimi',
  'species.none.cats': '{brand} brendinin pişiklər üçün məhsulu yoxdur',
  'species.none.dogs': '{brand} brendinin itlər üçün məhsulu yoxdur',
  'species.none.baby': '{brand} brendinin küçüklər və pişik balaları üçün məhsulu yoxdur',
  'live.count': 'Göstərilən məhsul sayı: {n}',
  'sections.label': 'Kataloq bölmələri',
  'sections.all': 'Hamısı',
  'sections.both': 'Pişiklər və itlər üçün',
  'sections.none': 'Bu seçimdə məhsul yoxdur',
  'result.shown.one': '{n} məhsul göstərilir',
  'result.shown.other': '{n} məhsul göstərilir',
  'result.reset': 'Bütün bölmələr',
  'hero.carousel': 'karusel',
  'hero.label': 'Ev heyvanlarının fotoları',
  'hero.pause': 'Slayderi dayandır',
  'hero.play': 'Slayderi başlat',
  'sections.toFilters': 'Brend və filtrlər',
  'treats.general': "Nature's Protection funksional qəlyanaltıları",
  'result.bothSpecies': 'Tauro-nun bütün məhsulları həm pişiklər, həm də itlər üçündür',
  'result.sectionEmpty': '«{sec}» — bu seçimdə məhsul yoxdur, bütün bölmələr göstərilir',
  'products.babiesTextCare': 'Balalar üçün zərif qulluq',
  'products.babiesTextMisoko': 'Misoko-nun bütün məhsulları balalara da uyğundur: oyuncaqlar, bezlər, altlıqlar və spreylər',
  'home.rv.tag': 'Rəylər',
  'home.rv.title': 'Sahiblər nə deyir',
  'home.rv.ba': 'Əvvəl → Sonra',
  'home.rv.quote': '«Cəmi 3 ayda belə əla nəticə!!»',
  'home.rv.who': 'Şpits sahibi · Direct',
  'home.rv.count': '12 rəy · 5 əvvəl/sonra kollajı',
  'home.rv.cta': 'Bütün rəylərə baxın',
  'size.chart': 'Ölçü cədvəli',
  'size.size': 'Ölçü',
  'size.weight': 'İtin çəkisi',
  'size.waist': 'Bel çevrəsi',
  'size.male': 'Erkək itlər üçün',
  'size.female': 'Dişi itlər üçün',
  'size.hintWaist': 'İtin bel çevrəsini santimetr lentlə ölçün və cədvəllə tutuşdurun.',
  'size.has': 'Bu məhsulun ölçüləri seçilib: {list}.',
  'size.hint': 'Çəki aralıqları üst-üstə düşür — bel çevrəsinə baxın: onu santimetr lentlə ölçün.',
  'coat.red.label': 'Kürən tük',
  'coat.red.title': 'Kürən və qəhvəyi tük üçün',
  'coat.red.desc': 'Red Coat / Red Cats xətti RCE kompleksi ilə — kürən və qəhvəyi rəngin dolğunluğunu vurğulayır.'
});
Object.assign(TRANSLATIONS.ru, {
  'a11y.skip': 'Перейти к каталогу',
  'a11y.brands': 'Бренды',
  'a11y.species': 'Для кого',
  'a11y.close': 'Закрыть',
  'a11y.lang': 'Выбор языка',
  'species.none.cats': 'У {brand} нет товаров для кошек',
  'species.none.dogs': 'У {brand} нет товаров для собак',
  'species.none.baby': 'У {brand} нет товаров для малышей',
  'live.count': 'Показано товаров: {n}',
  'sections.label': 'Разделы каталога',
  'sections.all': 'Все',
  'sections.both': 'Для кошек и собак',
  'sections.none': 'Для этого фильтра товаров нет',
  'result.shown.one': 'Показан {n} товар',
  'result.shown.few': 'Показано {n} товара',
  'result.shown.many': 'Показано {n} товаров',
  'result.shown.other': 'Показано {n} товара',
  'result.reset': 'Все разделы',
  'hero.carousel': 'карусель',
  'hero.label': 'Фотографии питомцев',
  'hero.pause': 'Остановить слайдер',
  'hero.play': 'Запустить слайдер',
  'sections.toFilters': 'Бренд и фильтры',
  'treats.general': "Функциональные лакомства Nature's Protection",
  'result.bothSpecies': 'Все товары Tauro подходят и кошкам, и собакам',
  'result.sectionEmpty': '«{sec}» — нет товаров для этого фильтра, показаны все разделы',
  'products.babiesTextCare': 'Мягкий уход для щенков и котят',
  'products.babiesTextMisoko': 'Все товары Misoko подходят и малышам: игрушки, подгузники, пелёнки и спреи',
  'home.rv.tag': 'Отзывы',
  'home.rv.title': 'Что говорят владельцы',
  'home.rv.ba': 'До → После',
  'home.rv.quote': '«Всего за 3 месяца такой клёвый результат!!»',
  'home.rv.who': 'Хозяйка шпица · Direct',
  'home.rv.count': '12 отзывов · 5 коллажей до и после',
  'home.rv.cta': 'Смотреть все отзывы',
  'size.chart': 'Таблица размеров',
  'size.size': 'Размер',
  'size.weight': 'Вес собаки',
  'size.waist': 'Обхват талии',
  'size.male': 'Для кобелей',
  'size.female': 'Для сук',
  'size.hintWaist': 'Измерьте обхват талии собаки сантиметровой лентой и сверьте с таблицей.',
  'size.has': 'Выделены размеры этого товара: {list}.',
  'size.hint': 'Диапазоны веса пересекаются — ориентируйтесь на обхват талии: измерьте его сантиметровой лентой.'
});
Object.assign(TRANSLATIONS.en, {
  'a11y.skip': 'Skip to catalog',
  'a11y.brands': 'Brands',
  'a11y.species': 'Who it is for',
  'a11y.close': 'Close',
  'a11y.lang': 'Choose language',
  'species.none.cats': '{brand} has no products for cats',
  'species.none.dogs': '{brand} has no products for dogs',
  'species.none.baby': '{brand} has no products for puppies and kittens',
  'live.count': '{n} products shown',
  'sections.label': 'Catalogue sections',
  'sections.all': 'All',
  'sections.both': 'For cats and dogs',
  'sections.none': 'No products for this filter',
  'result.shown.one': 'Showing {n} product',
  'result.shown.other': 'Showing {n} products',
  'result.reset': 'All sections',
  'hero.carousel': 'carousel',
  'hero.label': 'Pet photos',
  'hero.pause': 'Pause slideshow',
  'hero.play': 'Play slideshow',
  'sections.toFilters': 'Brand & filters',
  'treats.general': "Nature's Protection functional treats",
  'result.bothSpecies': 'All Tauro products suit both cats and dogs',
  'result.sectionEmpty': '«{sec}» has no products for this filter — showing all sections',
  'products.babiesTextCare': 'Gentle care for puppies and kittens',
  'products.babiesTextMisoko': 'Every Misoko product suits puppies and kittens too: toys, diapers, pads and sprays',
  'home.rv.tag': 'Reviews',
  'home.rv.title': 'What owners say',
  'home.rv.ba': 'Before → After',
  'home.rv.quote': '“Such a great result in just 3 months!!”',
  'home.rv.who': 'Spitz owner · Direct',
  'home.rv.count': '12 reviews · 5 before & after collages',
  'home.rv.cta': 'See all reviews',
  'size.chart': 'Size chart',
  'size.size': 'Size',
  'size.weight': "Dog's weight",
  'size.waist': 'Waist',
  'size.male': 'For male dogs',
  'size.female': 'For female dogs',
  'size.hintWaist': "Measure your dog's waist with a tape measure and check it against the chart.",
  'size.has': 'Sizes of this product are highlighted: {list}.',
  'size.hint': 'The weight ranges overlap, so go by the waist: measure it with a tape measure.'
});

// ===== Общие утилиты =====
const VALID_BRANDS = ['np', 'araton', 'tpl', 'misoko'];
const BRAND_NAMES = { np: "Nature's Protection", araton: 'Araton', tpl: 'Tauro Pro Line', misoko: 'Misoko' };
const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
const reduceMotion = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
const emit = (name, detail) => document.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
const cssEsc = (s) => (window.CSS && CSS.escape) ? CSS.escape(s) : String(s).replace(/["\\]/g, '\\$&');
const LANG_HOOKS = [];   // функции, которые нужно перезапустить после смены языка (aria-метки, индикаторы)

// Перевод по ключу для текущего языка, с подстановкой {vars}
function tr(key, vars) {
  const dict = TRANSLATIONS[getLang()] || TRANSLATIONS.ru;
  let s = dict[key];
  if (s === undefined) s = TRANSLATIONS.ru[key] || '';
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));
  return s;
}

// Сообщение для скринридера (live-регион #npLive)
function announce(text) {
  const live = document.getElementById('npLive');
  if (!live) return;
  live.textContent = '';
  setTimeout(() => { live.textContent = text; }, 30);
}

// Базовые стили-страховки с нулевой специфичностью (любое правило в CSS их перекрывает)
(function injectBaseStyles() {
  if (document.getElementById('np-core-base')) return;
  const st = document.createElement('style');
  st.id = 'np-core-base';
  st.textContent =
    ':where(.sr-only){position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}' +
    ':where(.skip-link){position:fixed;left:16px;top:12px;z-index:1000;padding:10px 16px;border-radius:10px;background:#1f2a24;color:#fff;font-weight:600;text-decoration:none;transform:translateY(-200%)}' +
    ':where(.skip-link:focus-visible,.skip-link:focus){transform:none}' +
    ':where(.hero-bg__toggle){position:absolute;right:16px;bottom:16px;z-index:5;width:40px;height:40px;border-radius:50%;border:0;display:grid;place-items:center;background:rgba(255,255,255,.85);color:#1f2a24;cursor:pointer}' +
    ':where(.species__btn[aria-disabled="true"]){opacity:.45;cursor:not-allowed}';
  (document.head || document.documentElement).insertBefore(st, (document.head || document.documentElement).firstChild);
})();

// Текущий язык: из localStorage или по умолчанию
function getLang() {
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) { /* private mode */ }
  return LANGS.includes(saved) ? saved : DEFAULT_LANG;
}

// Применить переводы ко всем элементам с data-i18n
function applyTranslations(lang) {
  const dict = TRANSLATIONS[lang];
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const value = dict[key];
    if (value === undefined) return;
    if (el.hasAttribute('content')) {
      el.setAttribute('content', value);   // meta-теги
    } else {
      el.textContent = value;
    }
  });

  // <title> и meta description
  if (dict['meta.title']) document.title = dict['meta.title'];

  // Метка языка в кнопке
  const langLabel = document.getElementById('langLabel');
  if (langLabel) langLabel.textContent = lang.toUpperCase();

  // Перерисовать линейки и продукты на нужном языке (без анимации — текст меняется мгновенно)
  renderRanges(lang);
  renderProducts(currentBrand, lang);
  LANG_HOOKS.forEach(fn => { try { fn(lang); } catch (e) { /* ignore */ } });
}

function setLang(lang) {
  if (!LANGS.includes(lang)) return;
  try { localStorage.setItem('lang', lang); } catch (e) { /* private mode */ }
  applyTranslations(lang);
  emit('np:lang', { lang });
}

// ===== Линейки бренда =====
function renderRanges(lang) {
  const grid = document.getElementById('rangesGrid');
  if (!grid) return;
  grid.innerHTML = RANGES.map(r => {
    const t = r[lang] || r.ru;
    return `
      <article class="range">
        <div class="range__icon">${r.emoji}</div>
        <h3 class="range__name">${t.name}</h3>
        <p class="range__desc">${t.desc}</p>
      </article>`;
  }).join('');
}

// ===== Каталог по брендам =====
let currentBrand = 'np';
let currentSpecies = 'all'; // all | cats | dogs | baby
let currentSection = 'all'; // 'all' | sectionId (CATALOG_SECTIONS)
let MODAL_ITEMS = [];       // реестр карточек текущего рендера для модального окна
let MODAL_KEYS = [];        // ключи для поиска полного описания (js/descriptions.js)

// Ключ полного описания: только для Nature's Protection (наш сайт-источник)
function descKeyFor(brand, species, item) {
  if (brand !== 'np' || !item.en) return null;
  return (item.keySp || species) + '||' + (item.en.cat || '') + '||' + (item.en.name || '');
}

// ===== Разделы каталога (см. CATALOG_SECTIONS в js/catalog.js) =====
function sectionDefs(brand) {
  return (typeof CATALOG_SECTIONS !== 'undefined' && CATALOG_SECTIONS[brand]) || [];
}
function sectionDef(brand, id) {
  return sectionDefs(brand).find(d => d.id === id) || null;
}
// Раздел для группы Nature's Protection — по английскому названию группы из PRODUCTS
function npSectionId(g) {
  if (g.coat) return 'dry';   // Superior Care по цвету шерсти — вместе с остальным сухим кормом (один раздел)
  const en = (g.group && g.group.en) || '';
  if (/pouch/i.test(en)) return 'pouches';
  if (/veterinary/i.test(en)) return 'vet';
  if (/dry/i.test(en)) return 'dry';
  if (/wet/i.test(en)) return 'wet';
  if (/treat|snack/i.test(en)) return 'treats';
  if (/supplement|vitamin/i.test(en)) return 'supplements';
  return 'other';
}

// Добавить значок питомца к названию группы (для NP) + раздел и короткое название (sub)
function prefixGroups(groups, prefix, species) {
  return groups.map(g => {
    const sid = npSectionId(g);
    const def = sectionDef('np', sid);
    return Object.assign({}, g, {
      group: {
        az: prefix + g.group.az,
        ru: prefix + g.group.ru,
        en: prefix + g.group.en
      },
      sub: g.group,
      species: species,
      sectionId: sid,
      section: def ? { az: def.az, ru: def.ru, en: def.en } : g.group
    });
  });
}

// Возрастной порядок внутри группы: щенки/котята → взрослые → пожилые (стабильно: внутри этапа — исходный порядок)
const stageRank = it => {
  if (it.baby) return 0;
  const s = (it.en && ((it.en.cat || '') + ' ' + (it.en.name || ''))) || '';
  return /senior|ageing|mature/i.test(s) ? 2 : 1;
};
const byStage = items => items.map((it, i) => [it, i])
  .sort((a, b) => stageRank(a[0]) - stageRank(b[0]) || a[1] - b[1]).map(x => x[0]);
const stageSorted = groups => groups.map(g => (g.coat ? g : Object.assign({}, g, { items: byStage(g.items) })));

// Азербайджанские названия в PRODUCTS (translations.js не правим): кальки → принятые в магазинах слова
const AZ_FIX = [
  [/Funksional snacklər/g, 'Funksional qəlyanaltılar'], [/snackləri/g, 'qəlyanaltıları'], [/snacklər/g, 'qəlyanaltılar'],
  [/Mükafatlar/g, 'Qəlyanaltılar'], [/\(paket\)/g, '(jele)'], [/Baytar dieti/g, 'Baytarlıq pəhrizi']
];
function fixAz(o, keys) {
  if (!o) return;
  keys.forEach(k => {
    if (typeof o[k] === 'string') AZ_FIX.forEach(([re, to]) => { o[k] = o[k].replace(re, to); });
    else if (Array.isArray(o[k])) o[k] = o[k].map(x => AZ_FIX.reduce((v, [re, to]) => v.replace(re, to), String(x)));
  });
}
function patchAzProducts() {
  ['cats', 'dogs'].forEach(sp => (PRODUCTS[sp] || []).forEach(g => {
    fixAz(g.group, ['az']);
    (g.items || []).forEach(it => fixAz(it.az, ['cat', 'name', 'desc', 'tags']));
  }));
}

// Полный каталог: NP собираем из PRODUCTS (кошки+собаки), остальное — из BRANDS_EXTRA
let CATALOG_CACHE = null;
function buildCatalog() {
  if (CATALOG_CACHE) return CATALOG_CACHE;
  const extra = (typeof BRANDS_EXTRA !== 'undefined') ? BRANDS_EXTRA : {};
  patchAzProducts();
  CATALOG_CACHE = {
    np: stageSorted(sharedSupplements(prefixGroups(PRODUCTS.cats, '🐱 ', 'cats').concat(prefixGroups(PRODUCTS.dogs, '🐶 ', 'dogs')))),
    araton: stageSorted(extra.araton || []),
    tpl: extra.tpl || [],
    misoko: extra.misoko || []
  };
  mergeAdded(CATALOG_CACHE);
  return CATALOG_CACHE;
}

// Добавки NP: товары, у которых на упаковке и кошка, и собака (фото assets/products/supp-…), стоят не в рядах
// «Для собак» и «Для кошек», а одной группой «Для кошек и собак» (раздел «Добавки и витамины», вид both).
// keySp — вид, под которым товар записан в np-official.js / descriptions.js
function sharedSupplements(groups) {
  const shared = [], seen = new Set();
  const out = groups.map(g => {
    if (g.sectionId !== 'supplements') return g;
    const own = g.items.filter(it => {
      if (!/(^|\/)supp-[^/]*$/.test(it.img || '')) return true;
      if (!seen.has(it.img)) { seen.add(it.img); shared.push(Object.assign({}, it, { keySp: it.keySp || g.species })); }
      return false;
    });
    return own.length === g.items.length ? g : Object.assign({}, g, { items: own });
  }).filter(g => g.items.length);
  if (shared.length) {
    const src = groups.find(g => g.sectionId === 'supplements' && !/BOOST/.test(g.sub.en)) || groups.find(g => g.sectionId === 'supplements');
    out.push(Object.assign({}, src, { group: { az: '🐾 ' + src.sub.az, ru: '🐾 ' + src.sub.ru, en: '🐾 ' + src.sub.en }, species: 'both', items: shared }));
  }
  return out;
}

// Товары, добавленные через admin/ (js/catalog-added.js → window.NP_ADDED): каждый встаёт в свой раздел —
// в первую подходящую группу бренда (тот же раздел и вид), иначе в новую группу с названием раздела.
// Текст приходит из формы, поэтому экранируется; картинка — только путь assets/… или https-ссылка.
function mergeAdded(cat) {
  const list = Array.isArray(window.NP_ADDED) ? window.NP_ADDED : [];
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  const okImg = s => typeof s === 'string' && /^(assets\/[\w\-./]+|https:\/\/[^\s"'<>()]+)$/.test(s) ? s : '';
  list.forEach(p => {
    if (!p || !cat[p.brand] || !p.section || (p.brand === 'tpl' && p.section === 'systems')) return;
    const def = sectionDef(p.brand, p.section); if (!def) return;
    const species = p.species === 'cats' || p.species === 'dogs' ? p.species : 'both';
    const item = { img: okImg(p.img), baby: !!p.baby, added: true };
    ['az', 'ru', 'en'].forEach(l => {
      const t = p[l] || p.ru || {};
      item[l] = { cat: esc(t.cat), name: esc(t.name), desc: esc(t.desc), tags: (t.tags || []).map(esc) };
    });
    if (!item.img) item.emoji = species === 'cats' ? '🐱' : species === 'dogs' ? '🐶' : '🐾';
    if (!item.en.name && !item.img) return;
    let g = cat[p.brand].find(x => !x.coat && x.sectionId === p.section && (x.species || 'both') === species);
    if (!g) {
      const name = { az: def.az, ru: def.ru, en: def.en };
      g = { group: name, sub: name, species, sectionId: p.section, section: name, items: [] };
      cat[p.brand].push(g);
    }
    g.items.push(item);
  });
}

// Оставить группы для выбранного вида (кошки/собаки). species "both"/пусто — показываем всегда.
function filterBySpecies(groups, species) {
  if (species === 'all') return groups;
  return groups.filter(g => {
    const sp = g.species || 'both';
    return sp === 'both' || sp === species;
  });
}

// Группы бренда для фильтра «Все / Кошки / Собаки / Малыши»
const ALL_AGES_BRANDS = new Set(['misoko']);   // все товары бренда подходят и щенкам, и котятам
function groupsFor(brand, species) {
  const groups = buildCatalog()[brand] || [];
  if (species === 'baby') {
    // Малыши: только товары для щенков и котят из всех групп (у Misoko — все товары: игрушки и гигиена подходят и малышам)
    if (ALL_AGES_BRANDS.has(brand)) return groups;
    return groups
      .map(g => Object.assign({}, g, { items: g.items.filter(it => it.baby) }))
      .filter(g => g.items.length);
  }
  return filterBySpecies(groups, species);
}

// Товары, вошедшие в витрины-комплексы Tauro (Step-системы): карточками их не дублируем
let TPL_SHOWCASE = null;
function tplShowcaseSet() {
  if (!TPL_SHOWCASE) {
    TPL_SHOWCASE = new Set();
    if (typeof TPL_SYSTEMS !== 'undefined') TPL_SYSTEMS.forEach(sys => sys.steps.forEach(st => TPL_SHOWCASE.add(st.img)));
  }
  return TPL_SHOWCASE;
}
function tplBottleCount() {
  return (typeof TPL_SYSTEMS !== 'undefined') ? TPL_SYSTEMS.reduce((s, sys) => s + sys.steps.length, 0) : 0;
}

// Группы, которые реально выводятся карточками (без витринных товаров Tauro)
function visibleGroups(brand, species) {
  let groups = groupsFor(brand, species);
  if (brand === 'tpl' && typeof TPL_SYSTEMS !== 'undefined') {
    const skip = tplShowcaseSet();
    groups = groups
      .map(g => Object.assign({}, g, { items: g.items.filter(it => !skip.has(it.img)) }))
      .filter(g => g.items.length);
  }
  return groups;
}

// Сколько карточек покажет фильтр вида (без витрин Tauro)
function countFor(brand, species) {
  return visibleGroups(brand, species).reduce((sum, g) => sum + g.items.length, 0);
}

// Разделы бренда для вида: [{id, def:{az,ru,en}, groups, count}] в порядке чипов.
// Tauro: раздел «Комплексы Step» = витрины флаконов (count = число флаконов).
function sectionsFor(brand, species) {
  const out = sectionDefs(brand).map(d => ({ id: d.id, def: d, groups: [], count: 0 }));
  const byId = {};
  out.forEach(s => { byId[s.id] = s; });
  visibleGroups(brand, species).forEach(g => {
    let s = byId[g.sectionId];
    if (!s) {
      const id = g.sectionId || 'other';
      s = byId[id] = { id, def: g.section || g.group, groups: [], count: 0 };
      out.push(s);
    }
    s.groups.push(g);
    s.count += g.items.length;
  });
  if (byId.systems) byId.systems.count = (brand === 'tpl' && species !== 'baby') ? tplBottleCount() : 0;   // флаконы Step — не детские товары
  // Misoko у кошек: главный товар — спрей для кошачьего туалета, поэтому «Спреи» идут перед пелёнками
  if (brand === 'misoko' && species === 'cats' && byId.sprays && byId.sprays.count) {
    out.splice(out.indexOf(byId.sprays), 1);
    out.unshift(byId.sprays);
  }
  return out;
}

// Стабильный id товара: бренд + ':' + путь к фото
function productId(item, brand) {
  if (!item) return '';
  const k = item.img || (item.en && item.en.name) || (item.ru && item.ru.name) || '';
  return brand + ':' + k;
}

function findById(id) {
  id = String(id || '');
  const i = id.indexOf(':');
  if (i < 0) return null;
  const brand = id.slice(0, i);
  const cat = buildCatalog();
  if (!cat[brand]) return null;
  for (const g of cat[brand]) {
    for (const it of g.items) if (productId(it, brand) === id) return { item: it, brand, species: g.species || 'both' };
  }
  if (brand === 'tpl' && typeof TPL_SYSTEMS !== 'undefined') {
    for (const sys of TPL_SYSTEMS) for (const st of sys.steps) {
      if (productId(st.item, 'tpl') === id) return { item: st.item, brand, species: 'both' };
    }
  }
  return null;
}

// Определяем цвет шерсти товара по линейке Superior Care (White / Red / Dark).
// Токены берём из английского названия — они одинаковы во всех языках.
function coatOf(item) {
  const s = (item.en && ((item.en.cat || '') + ' ' + (item.en.name || ''))) || '';
  if (!/Superior Care/.test(s)) return null; // метка только для линейки Superior Care
  if (/Dark (Cats|Coat)/.test(s)) return 'dark';
  if (/Red (Cats|Coat)/.test(s)) return 'red';
  if (/White (Cats|Dogs|Coat)/.test(s)) return 'white';
  return null;
}

// Метка цвета шерсти на карточке и в окне товара. anyCoat — товар линейки для любого цвета шерсти (пауч Junior)
function coatRibbon(item, dict) {
  const coat = coatOf(item) || (item.anyCoat ? 'any' : null);
  if (!coat) return '';
  const label = coat === 'any' ? tr('coat.any.label') : (dict['coat.' + coat + '.label'] || '');
  return `<span class="coat-ribbon coat-ribbon--${coat}"><span class="coat-ribbon__dot"></span>${label}</span>`;
}

// Короткая подпись карточки для телефона: последняя часть «A · B · C»; пусто, если она повторяет название
function shortCat(cat, name) {
  const parts = String(cat || '').split(' · ').map(s => s.trim()).filter(Boolean);
  const last = parts[parts.length - 1] || '';
  const norm = s => String(s || '').toLowerCase().replace(/<[^>]*>/g, ' ').replace(/[^0-9a-zа-яёəğıöüşç]+/gi, ' ').trim();
  const n = ' ' + norm(name) + ' ', l = norm(last);
  if (!l) return '';
  return l.split(' ').every(w => w.length < 3 || n.includes(w)) ? '' : last;
}

function productCard(item, lang, id, uid, attrs) {
  const t = item[lang] || item.ru;
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.ru;
  const tags = (t.tags || []).map(x => `<span>${x}</span>`).join('');
  const fallback = item.emoji || '🐾';
  const coat = coatOf(item);
  const ribbon = coatRibbon(item, dict);
  // первые 8 карточек выдачи грузим сразу: они попадают в снимок View Transition (NP.swap ждёт их декодирования)
  const eager = typeof id === 'number' && id < 8;
  const media = item.img
    ? `<img src="${item.img}" alt="" ${eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"'} decoding="async" width="240" height="240" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'product__emoji',textContent:'${fallback}'}))">`
    : `<span class="product__emoji">${fallback}</span>`;
  // Карточка — не кнопка: открывает её кнопка-название, растянутая на всю карточку (::after);
  // сердечко — соседний элемент выше по z-index (без вложенных интерактивных элементов)
  const hasPid = !(id === undefined || id === null);
  const pid = hasPid ? ` data-pid="${id}"` : '';
  const did = uid ? ` data-id="${uid}"` : '';
  const catHtml = x => { const s = shortCat(x.cat, x.name); return `<span class="product__cat${s ? '' : ' product__cat--none'}"><span class="pc-full">${x.cat}</span>${s ? `<span class="pc-short">${s}</span>` : ''}</span>`; };
  const more = `<span class="product__more">${dict['products.more'] || 'Подробнее'}<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
  return `
    <article class="product${coat ? ' product--coat product--coat-' + coat : ''} is-clickable spr-glare"${pid}${did}${attrs || ''}>
      <div class="product__img">${ribbon}${media}${kibChip(item, lang)}${sizeChip(item)}<div class="product__actions"></div></div>
      <div class="product__body">
        ${catHtml(t)}
        <h4 class="product__name">${hasPid ? `<button class="product__open" type="button">${t.name}</button>` : t.name}</h4>
        <p class="product__desc">${t.desc}</p>
        <div class="product__tags">${tags}</div>
        ${more}
      </div>
    </article>`;
}

// ===== Таблица размеров (подгузники Misoko → item.sizeChart, js/catalog.js) =====
// Плашка на фото карточки — чтобы было видно, что у товара есть таблица; сама таблица — в окне товара
const RULER_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" aria-hidden="true"><path d="M3 15.5L15.5 3 21 8.5 8.5 21z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M7.5 11l2 2M10.5 8l2 2M13.5 5l2 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
function sizeChip(item) {
  if (!item || !item.sizeChart) return '';
  return `<span class="size-chip">${RULER_SVG}${tr('size.chart')}</span>`;
}
function sizeChartHtml(c, lang) {
  if (!c || !c.rows) return '';
  const U = { az: { kg: 'kq', cm: 'sm' }, ru: { kg: 'кг', cm: 'см' }, en: { kg: 'kg', cm: 'cm' } }[lang] || { kg: 'kg', cm: 'cm' };
  const num = v => (lang === 'en' ? String(v).replace(/,/g, '.') : String(v));
  const withKg = c.rows.some(r => r.kg);
  const has = new Set(c.has || []);
  const mark = has.size && has.size < c.rows.length;   // выделяем, только если в таблице есть и чужие размеры
  const rows = c.rows.map(r => `<tr${mark && has.has(r.size) ? ' class="is-has"' : ''}><th scope="row">${r.size}</th>` +
    (withKg ? `<td>${num(r.kg)} ${U.kg}</td>` : '') + `<td>${num(r.cm)} ${U.cm}</td></tr>`).join('');
  const note = (mark ? tr('size.has', { list: Array.from(has).join(', ') }) + ' ' : '') + tr(withKg ? 'size.hint' : 'size.hintWaist');
  const g = c.gender === 'male' ? `<span class="pm-size__g">♂ ${tr('size.male')}</span>`
    : c.gender === 'female' ? `<span class="pm-size__g pm-size__g--f">♀ ${tr('size.female')}</span>` : '';
  return `<div class="pmodal__section pm-size" id="pmSize" data-keep-open>
      <h4>${RULER_SVG}${tr('size.chart')}${g}</h4>
      <table class="pm-size__t"><thead><tr><th scope="col">${tr('size.size')}</th>${withKg ? `<th scope="col">${tr('size.weight')}</th>` : ''}<th scope="col">${tr('size.waist')}</th></tr></thead><tbody>${rows}</tbody></table>
      <p class="pm-size__note">${note}</p>
    </div>`;
}

// ===== Данные каталога Superior Care 2026 (js/np-sc.js → item.sc) =====
// Плашка на карточке сухого корма: фото гранулы и её диаметр
function kibChip(item, lang) {
  const sc = item && item.sc;
  if (!sc || !sc.kibble) return '';
  const mm = lang === 'ru' ? 'мм' : 'mm';
  return `<span class="kib-chip"><span class="kib-chip__pic"><img src="${sc.kibbleImg}" alt="" loading="lazy" decoding="async"></span>Ø ${sc.kibble} ${mm}</span>`;
}
// Блок в окне товара: линия, ключевые цифры, гранула со шкалой, три преимущества, фасовки, артикулы и EAN
function scHtml(sc, lang, dict) {
  const L = { az: 0, ru: 1, en: 2 }[lang] || 0;
  const tx = o => (o && (o[lang] || o.en)) || '';
  const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  // единицы и дробная запятая по языку: az — kq / q / mm, ru — кг / г / мм
  const U = { az: { kg: 'kq', g: 'q', mm: 'mm' }, ru: { kg: 'кг', g: 'г', mm: 'мм' }, en: { kg: 'kg', g: 'g', mm: 'mm' } }[lang] || { kg: 'kg', g: 'g', mm: 'mm' };
  const dec = v => (lang === 'en' ? String(v) : String(v).replace(/(\d)\.(\d)/g, '$1,$2'));
  const unit = v => dec(String(v).replace(/(\d)\s*kg\b/i, '$1 ' + U.kg).replace(/(\d)\s*g\b/i, '$1 ' + U.g));
  // возраст (Starter / Junior / Adult / Kitten) — первой и выделенной плашкой
  const AGES = ['Starter', 'Junior', 'Adult', 'Kitten'];
  const lineParts = (sc.line || []).slice().sort((a, b) => (AGES.includes(b[2]) ? 1 : 0) - (AGES.includes(a[2]) ? 1 : 0));
  const line = lineParts.map(x => `<span${AGES.includes(x[2]) ? ' class="is-age"' : ''}>${esc(x[L])}</span>`).join('');
  const facts = (sc.stats || []).map(([v, k]) => `<div class="pm-fact"><b>${esc(dec(v))}</b><span>${esc(dict['sc.' + k] || k)}</span></div>`);
  if (sc.badge) facts.push(`<div class="pm-fact pm-fact--wide"><b>${esc(dec(sc.badge[0]))}</b><span>${esc(dict['sc.badge.' + sc.badge[1]] || '')}</span></div>`);
  let kib = '';
  if (sc.kibble) {
    const nums = sc.kibble.split(/[–-]/).map(parseFloat);
    const lo = nums[0], hi = nums[1] || nums[0], mid = (lo + hi) / 2;
    const cls = mid <= 10 ? 's' : mid < 13 ? 'm' : 'l';
    const pct = v => (Math.min(22, Math.max(0, v)) / 22 * 100).toFixed(1) + '%';
    facts.push(`<div class="pm-fact pm-fact--kib"><b>Ø ${esc(sc.kibble)}</b><span>${esc(dict['sc.kibble'] || '')}, ${U.mm}</span></div>`);
    kib = `<div class="pm-kib" style="--kib-mm:${mid}">
      <div class="pm-kib__pic"><img src="${sc.kibbleImg}" alt="" loading="lazy" decoding="async"></div>
      <div class="pm-kib__info">
        <p class="pm-kib__t">${esc(dict['sc.kibbleSize'] || '')}: <b>Ø ${esc(sc.kibble)} ${U.mm}</b> <span class="pm-kib__cls pm-kib__cls--${cls}">${esc(dict['sc.size.' + cls] || '')}</span></p>
        <div class="pm-kib__scale" role="img" aria-label="${esc((dict['sc.kibbleSize'] || '') + ' ' + sc.kibble + ' ' + U.mm)}">
          <span class="pm-kib__band" style="left:${pct(lo)};width:calc(${pct(hi)} - ${pct(lo)})"></span>
          ${[0, 5, 10, 15, 20].map(v => `<span class="pm-kib__tick" style="left:${pct(v)}"><i>${v}</i></span>`).join('')}
        </div>
      </div>
    </div>`;
  }
  const ben = (sc.ben || []).map(([a, b]) => `<li><b>${esc(tx(a))}</b><span>${esc(tx(b))}</span></li>`).join('');
  const packs = Array.from(new Set((sc.codes || []).map(r => r[2]))).map(p => `<span>${esc(unit(p))}</span>`).join('');
  const codes = (sc.codes || []).filter(r => r[0] || r[1]);
  return `<div class="pm-sc">
    ${sc.tag ? `<p class="pm-sc__tag">${esc(tx(sc.tag))}</p>` : ''}
    ${line ? `<div class="pm-sc__line">${line}</div>` : ''}
    ${facts.length ? `<div class="pm-facts">${facts.join('')}</div>` : ''}
    ${kib}
    ${ben ? `<div class="pm-ben"><h4>${esc(dict['sc.benefits'] || '')}</h4><ul>${ben}</ul></div>` : ''}
    ${packs ? `<div class="pm-packs"><h4>${esc(dict['sc.packs'] || '')}</h4><div class="pm-packs__list">${packs}</div></div>` : ''}
    ${codes.length ? `<details class="pm-codes"><summary>${esc(dict['sc.codes'] || '')}</summary><table><thead><tr><th>${esc(dict['sc.code'] || '')}</th><th>EAN</th><th>${esc(dict['sc.pack'] || '')}</th></tr></thead><tbody>${codes.map(r => `<tr><td>${esc(r[0] || '—')}</td><td>${esc(r[1] || '—')}</td><td>${esc(unit(r[2]))}</td></tr>`).join('')}</tbody></table><p class="pm-codes__src">${esc(dict['sc.source'] || '')}</p></details>` : ''}
  </div>`;
}

// Построение модального окна товара
// opts: {id, brand, card, keyboard}
function openProductModal(item, lang, key, opts) {
  const modal = document.getElementById('productModal');
  const body = document.getElementById('pmodalBody');
  if (!modal || !body || !item) return;
  const t = item[lang] || item.ru;
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.ru;
  const fallback = item.emoji || '🐾';
  const ribbon = coatRibbon(item, dict);
  const media = item.img
    ? `<img src="${item.img}" alt="${t.name}" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'product__emoji',textContent:'${fallback}'}))">`
    : `<span class="product__emoji">${fallback}</span>`;
  const tags = (t.tags || []).map(x => `<span>${x}</span>`).join('');
  // Полное описание: из item, затем из FULL_DESC (js/descriptions.js), затем обычное desc
  const ext = (key && typeof FULL_DESC !== 'undefined' && FULL_DESC[key] && FULL_DESC[key][lang]) || null;
  // Официальные данные с naturesprotection.com (js/np-official.js): описание, состав, добавки, анализ, кормление
  const offAll = (typeof NP_OFFICIAL !== 'undefined' && ((key && NP_OFFICIAL[key]) || (opts && opts.id && NP_OFFICIAL[opts.id]))) || null;   // ключ NP или id товара (Araton)
  const off = offAll && (offAll[lang] || offAll.ru);
  const comp = (off && off.composition) || t.comp || (ext && ext.comp);
  const feeding = (off && off.feeding) || t.feeding || (ext && ext.feeding);
  const full = t.full || (off && off.full && off.full.length && off.full) || (ext && ext.full) || t.desc || '';
  const paras = (Array.isArray(full) ? full : String(full).split('\n')).filter(Boolean);
  const descHtml = paras.map(p => `<p>${p}</p>`).join('');
  const block = (labelKey, val) => {
    if (!val) return '';
    const rows = (Array.isArray(val) ? val : String(val).split('\n')).filter(Boolean).map(p => `<p>${p}</p>`).join('');
    return `<div class="pmodal__section"><h4>${dict[labelKey] || ''}</h4>${rows}</div>`;
  };
  // Структурированные секции (напр. шаги Tauro: кому подходит / тип шерсти / описание / применение)
  const sectionsHtml = (t.sections || []).map(s => {
    const inner = s.list
      ? `<ul class="pmodal__list">${s.list.map(x => `<li>${x}</li>`).join('')}</ul>`
      : `<p>${s.text || ''}</p>`;
    return `<div class="pmodal__section"><h4>${s.title}</h4>${inner}</div>`;
  }).join('');
  body.innerHTML = `
    <div class="pmodal__media">${ribbon}${media}</div>
    <div class="pmodal__info">
      <span class="product__cat">${t.cat}</span>
      <h3 class="pmodal__name" id="pmodalName">${t.name}</h3>
      <div class="pmodal__desc">${descHtml}</div>
      ${sizeChartHtml(item.sizeChart, lang)}
      ${item.sc ? scHtml(item.sc, lang, dict) : ''}
      ${sectionsHtml}
      ${off ? officialHtml(off, offAll, dict) : block('products.composition', comp)}
      ${block('products.feeding', feeding)}
      ${offAll && offAll.url && !/^https?:\/\/[^/]+\.ua(\/|$)/i.test(offAll.url) ? (/^https?:/.test(offAll.url)
        ? `<a class="pmodal__src" href="${offAll.url}" target="_blank" rel="noopener">${dict['products.source'] || ''}: ${offAll.url.replace(/^https?:\/\/(www\.)?/, '').split('/')[0]} <span aria-hidden="true">↗</span></a>`
        : `<a class="pmodal__src" href="https://www.naturesprotection.com${offAll.url}" target="_blank" rel="noopener">${dict['products.official'] || 'naturesprotection.com'} <span aria-hidden="true">↗</span></a>`) : ''}
      ${tags ? `<div class="product__tags">${tags}</div>` : ''}
      ${orderHtml(t)}
    </div>`;
  showModal(modal, body, opts || {}, item);
}

// Заказ в WhatsApp: кнопка внизу окна товара (на телефоне — под большим пальцем), сообщение уже с названием товара
function orderHtml(t) {
  const name = [t.cat, t.name].filter(Boolean).join(' — ').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&');
  const href = 'https://wa.me/994102200525?text=' + encodeURIComponent(tr('order.msg', { name }));
  return `<div class="pm-order"><a class="btn btn--primary pm-order__btn" href="${href}" target="_blank" rel="noopener">` +
    `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 19.5l1.2-3.6A8 8 0 1 1 8.4 18.6z"/><path class="f" d="M9.2 8.6c.2-.4.6-.4.9-.2l.8 1.6c.1.3 0 .5-.2.7l-.5.5c.5 1 1.3 1.9 2.4 2.4l.5-.5c.2-.2.5-.3.7-.2l1.6.8c.3.2.3.6 0 .9-.5.7-1.3 1-2.1.7a8 8 0 0 1-4.4-4.4c-.3-.8 0-1.6.3-2.3z"/></svg>` +
    `<span>${tr('order.wa')}</span></a></div>`;
}

// Состав по официальной странице: ингредиенты, добавки на 1 кг (свёрнуты — длинный список) и анализ таблицей
function officialHtml(o, all, dict) {
  const esc = v => String(v == null ? '' : v).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
  let html = '';
  if (o.composition) {
    html += `<div class="pmodal__section pmodal__section--comp"><h4>${dict['products.composition'] || ''}</h4><p>${esc(o.composition)}</p>` +
      (o.additives ? `<details class="pmodal__add"><summary>${dict['products.additives'] || ''}</summary><p>${esc(o.additives)}</p></details>` : '') + `</div>`;
  }
  if (o.analysis && o.analysis.length) {
    html += `<div class="pmodal__section pmodal__section--an"><h4>${dict['products.analysis'] || ''}</h4><table class="pmodal__an"><tbody>` +
      o.analysis.map(r => `<tr><th scope="row">${esc(r.name)}</th><td>${esc(r.value)}</td></tr>`).join('') + `</tbody></table></div>`;
  }
  return html;
}

// ===== Модальное окно: состояние, фокус, inert, анимация с поколениями =====
let modalGen = 0;
let modalState = 'closed';   // closed | open | closing
let modalOrigin = null;      // элемент, на который вернуть фокус
let modalId = null;

// Фон под модалкой — inert (помечаем только то, что заинертили сами)
function setBackgroundInert(on) {
  const modal = document.getElementById('productModal');
  Array.from(document.body.children).forEach(el => {
    if (el === modal || el.tagName === 'SCRIPT' || el.id === 'npLive') return;
    if (on) {
      if (!el.hasAttribute('inert')) { el.setAttribute('inert', ''); el.setAttribute('data-np-inert', ''); }
    } else if (el.hasAttribute('data-np-inert')) {
      el.removeAttribute('inert'); el.removeAttribute('data-np-inert');
    }
  });
}

function setModalLock(on) {
  document.documentElement.classList.toggle('modal-open', on);
  document.body.classList.toggle('modal-open', on);   // на body висит «скольжение» шапки и тулбара
}

const sheetMq = window.matchMedia('(max-width: 720px)');   // phones: the product is a bottom sheet
// Компьютер: длинный текст в окне товара (описание, состав) свёрнут до нескольких строк; стрелка раскрывает его
// полностью и сворачивает обратно. Телефон — свой «Читать полностью» (js/mobile.js).
const pmDeskMq = window.matchMedia('(min-width: 721px)');
function pmClampDesk(body) {
  if (!pmDeskMq.matches || !body) return;
  const chevron = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  body.querySelectorAll('.pmodal__desc, .pmodal__section--comp > p').forEach(el => {
    el.classList.add('pm-clamp');
    if (el.scrollHeight <= el.clientHeight + 4) { el.classList.remove('pm-clamp'); return; }   // короткий — как есть
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'pm-more'; btn.setAttribute('aria-expanded', 'false');
    btn.innerHTML = `<span>${tr('m.readAll')}</span>${chevron}`;
    btn.addEventListener('click', () => {
      const open = !el.classList.contains('is-open');
      const from = el.clientHeight;
      el.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.firstChild.textContent = tr(open ? 'm.less' : 'm.readAll');
      if (reduceMotion() || !el.animate) return;
      const to = open ? el.scrollHeight : el.clientHeight;
      el.animate([{ height: from + 'px' }, { height: to + 'px' }], { duration: 320, easing: 'cubic-bezier(.2,.8,.2,1)' });
    });
    el.after(btn);
  });
}
function showModal(modal, body, opts, item) {
  const dlg = modal.querySelector('.pmodal__dialog');
  const instant = !!opts.keyboard || reduceMotion();
  modalGen++;
  modalId = opts.id || null;
  document.querySelectorAll('[data-ghost="pmodal"]').forEach(g => g.remove());   // a closing copy gives way at once
  if (modalState === 'closed') {
    const active = document.activeElement;
    modalOrigin = opts.card || (active && active !== document.body ? active : null);
  } else if (opts.card) {
    modalOrigin = opts.card;
  }
  // Open from the point of invocation (Монтажка): the dialog starts over the clicked card — its centre, at roughly
  // the card's size — and springs to the middle of the screen (css: closed transform → open, on --pm-spring).
  // No card (deep link, search) — a small zoom from the centre. Phones: a bottom sheet, it rises from the edge.
  if (dlg) {
    const r = (!instant && opts.card && !sheetMq.matches) ? opts.card.getBoundingClientRect() : null;
    let x = 0, y = 0, sc = 0.96;
    if (r && r.width) {
      const w = dlg.offsetWidth || 1, h = dlg.offsetHeight || 1;
      x = r.left + r.width / 2 - window.innerWidth / 2;
      y = r.top + r.height / 2 - window.innerHeight / 2;
      sc = Math.max(0.3, Math.min(0.9, Math.sqrt((r.width * r.height) / (w * h))));
    }
    dlg.style.setProperty('--from-x', x.toFixed(1) + 'px');
    dlg.style.setProperty('--from-y', y.toFixed(1) + 'px');
    dlg.style.setProperty('--from-s', sc.toFixed(3));
    if (!dlg.hasAttribute('tabindex')) dlg.setAttribute('tabindex', '-1');
    void dlg.offsetWidth;   // зафиксировать стартовое состояние до .is-open
  }
  modal.classList.toggle('is-instant', instant);
  modal.classList.remove('is-closing');
  modal.inert = false;
  modal.setAttribute('aria-hidden', 'false');
  setModalLock(true);
  setBackgroundInert(true);
  modal.classList.add('is-open');
  modalState = 'open';
  if (dlg) { dlg.scrollTop = 0; const inf = body.querySelector('.pmodal__info'); if (inf) inf.scrollTop = 0; dlg.focus({ preventScroll: true }); }
  pmClampDesk(body);
  emit('np:modal-open', { id: modalId, item, brand: opts.brand || currentBrand, dialog: dlg });
  // the content follows the panel in a short spring staircase (after np:modal-open: phones have rebuilt the sections)
  if (!instant && sprOK()) {
    const info = body.querySelector('.pmodal__info');
    const parts = [body.querySelector('.pmodal__media')].concat(info ? Array.from(info.children) : []).filter(Boolean);
    NPSpring.stagger(parts.slice(0, 8), 35, { opacity: 0, transform: 'translateY(8px)' }, [0.9, 0.42]);
  }
}

// Close without waiting (Монтажка's ghost-out): a copy of the modal leaves — desktop: shrinks back into its card
// (360ms); phone sheet: slides down from wherever it is now (320ms, drawer curve) — while the real one is
// closed at once (focus, scroll lock and inert come back immediately; a new open is not blocked by the exit).
function modalGhostOut(modal) {
  if (!sprOK()) return false;
  const dlg = modal.querySelector('.pmodal__dialog'), bd = modal.querySelector('.pmodal__backdrop');
  const body = document.getElementById('pmodalBody');
  if (!dlg || !bd) return false;
  const phone = sheetMq.matches;
  // read first: where it is now (mid-zoom / mid-drag), how far it is scrolled
  const dcs = getComputedStyle(dlg), tr = dcs.transform, op = dcs.opacity, bop = getComputedStyle(bd).opacity;
  const info = body && body.querySelector('.pmodal__info');
  const st = dlg.scrollTop, bst = body ? body.scrollTop : 0, ist = info ? info.scrollTop : 0, h = dlg.offsetHeight;
  const g = modal.cloneNode(true);
  [g].concat(Array.from(g.querySelectorAll('[id]'))).forEach(x => x.removeAttribute('id'));
  g.classList.remove('is-closing'); g.classList.add('is-instant');
  g.inert = true; g.setAttribute('aria-hidden', 'true'); g.setAttribute('data-ghost', 'pmodal');
  g.style.pointerEvents = 'none';
  document.body.appendChild(g);
  const gd = g.querySelector('.pmodal__dialog'), gb = g.querySelector('.pmodal__backdrop'), gbody = g.querySelector('.pmodal__body');
  if (st) gd.scrollTop = st;
  if (gbody && bst) gbody.scrollTop = bst;
  const ginfo = gbody && gbody.querySelector('.pmodal__info');
  if (ginfo && ist) ginfo.scrollTop = ist;   // desktop: only the text column scrolls
  const t0 = tr === 'none' ? 'none' : tr;
  // Desktop: the mirror of the open — the panel shrinks back into the card it came from (its centre, roughly its
  // size) while the content fades first, so text is never seen squashed. No card on screen — settles back softly.
  let target = null;
  if (!phone) {
    const grid = document.getElementById('productsGrid');
    let card = (modalId && grid) ? grid.querySelector('[data-id="' + cssEsc(modalId) + '"]') : null;
    if (!card || !card.isConnected) card = modalOrigin && modalOrigin.isConnected ? modalOrigin : null;
    const r = card && card.getBoundingClientRect(), d = dlg.getBoundingClientRect();
    if (r && r.width && r.bottom > 0 && r.top < window.innerHeight) {
      target = {
        x: r.left + r.width / 2 - (d.left + d.width / 2), y: r.top + r.height / 2 - (d.top + d.height / 2),
        s: Math.max(0.25, Math.min(0.9, Math.sqrt((r.width * r.height) / (d.width * d.height))))
      };
    }
  }
  const ms = phone ? 320 : target ? 360 : 260;
  const frames = phone
    ? [{ transform: t0 }, { transform: 'translate3d(0, ' + (h + 24) + 'px, 0)' }]
    : target
      ? [{ transform: 'translate(0px, 0px) ' + (t0 === 'none' ? '' : t0 + ' ') + 'scale(1)', opacity: op }, { opacity: op, offset: 0.55 },
         { transform: 'translate(' + target.x.toFixed(1) + 'px, ' + target.y.toFixed(1) + 'px) ' + (t0 === 'none' ? '' : t0 + ' ') + 'scale(' + target.s.toFixed(3) + ')', opacity: 0 }]
      : [{ transform: t0, opacity: op }, { transform: (t0 === 'none' ? '' : t0 + ' ') + 'translateY(12px) scale(0.96)', opacity: 0 }];
  const a = gd.animate(frames, { duration: ms, easing: phone ? 'cubic-bezier(0.32, 0.72, 0, 1)' : 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' });
  if (target && gbody) gbody.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ms * 0.45, easing: 'ease-out', fill: 'forwards' });
  gb.animate([{ opacity: bop }, { opacity: 0 }], { duration: ms, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'forwards' });
  a.onfinish = a.oncancel = () => g.remove();
  return true;
}

// instant — keyboard (Esc / Enter on ×) or swiped away (the sheet has already left the screen): no exit motion
function closeProductModal(instant) {
  const modal = document.getElementById('productModal');
  if (!modal || modalState !== 'open') return;
  const dlg = modal.querySelector('.pmodal__dialog');
  const g = ++modalGen;
  const id = modalId;
  modalState = 'closing';
  let cleanup = () => {};
  let keepInstant = false;
  const finalize = () => {
    if (g !== modalGen || modalState !== 'closing') return;   // модалку успели открыть заново
    cleanup();
    modalState = 'closed';
    // an instant close stays .is-instant until the next open: the backdrop must not fade out under the ghost
    modal.classList.remove('is-open', 'is-closing');
    if (!keepInstant) modal.classList.remove('is-instant');
    modal.setAttribute('aria-hidden', 'true');
    modal.inert = true;
    setModalLock(false);
    setBackgroundInert(false);
    const grid = document.getElementById('productsGrid');
    let back = (id && grid) ? grid.querySelector('[data-id="' + cssEsc(id) + '"]') : null;
    if (!back || !back.isConnected) back = modalOrigin;
    if (back && back.isConnected) {
      const btn = back.querySelector && back.querySelector('.product__open');   // карточка открывается кнопкой-названием
      const f = btn || back;
      if (typeof f.focus === 'function') f.focus({ preventScroll: true });
    }
    modalOrigin = null;
    emit('np:modal-close', { id });
  };
  if (instant || reduceMotion() || modalGhostOut(modal)) { keepInstant = true; modal.classList.add('is-instant'); finalize(); return; }
  modal.classList.remove('is-instant');
  modal.classList.add('is-closing');
  // Шапка, тулбар и чипы возвращаются одновременно с растворением диалога (одним движением);
  // блокировка прокрутки (html.modal-open) и inert снимаются в finalize
  document.body.classList.remove('modal-open');
  // Стили на keyframes держат .is-open и играют .is-closing; стили на transitions — просто снимаем .is-open
  const keyframed = dlg && getComputedStyle(dlg).animationName !== 'none';
  if (!keyframed) modal.classList.remove('is-open');
  const onEnd = (e) => { if (e.target === dlg && (e.type === 'animationend' || e.propertyName === 'opacity')) finalize(); };
  if (dlg) { dlg.addEventListener('animationend', onEnd); dlg.addEventListener('transitionend', onEnd); }
  const timer = setTimeout(finalize, 320);   // запасной таймер
  cleanup = () => {
    clearTimeout(timer);
    if (dlg) { dlg.removeEventListener('animationend', onEnd); dlg.removeEventListener('transitionend', onEnd); }
  };
}

// Ловушка фокуса внутри модалки
function trapModalFocus(e) {
  if (modalState !== 'open' || e.key !== 'Tab') return;
  const modal = document.getElementById('productModal');
  const dlg = modal && modal.querySelector('.pmodal__dialog');
  if (!dlg) return;
  const f = Array.from(dlg.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))
    .filter(el => !el.disabled && el.getAttribute('aria-hidden') !== 'true' && el.getClientRects().length);
  if (!f.length) { e.preventDefault(); dlg.focus(); return; }
  const first = f[0], last = f[f.length - 1], a = document.activeElement;
  if (e.shiftKey && (a === first || a === dlg || !dlg.contains(a))) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && (a === last || !dlg.contains(a))) { e.preventDefault(); first.focus(); }
}

// ===== Switching the catalog without jump-cuts (Монтажка: survivors glide, newcomers rise, leavers ghost out) =====
// Only what is on screen takes part. Blocks are read top-down and the walk stops at the first one below the
// viewport, and a group is entered only when it is on screen — off-screen groups (content-visibility: auto) are
// never laid out for this. All reads happen before the update and right after it; the motion itself is springs
// (NPSpring: FLIP on `translate`, WAAPI enters) — nothing is measured per frame.
const sprOK = () => !!(window.NPSpring && NPSpring.ok() && NPSpring.ready);
const UNIT_IN_GROUP = '.product-group__title, .product-subgroup__title, .coat-insert, .coat-subline, .coat-block__head, .age-track, .coat-col__head, .products > .product';
function screenUnits(grid) {
  const vh = window.innerHeight, vw = window.innerWidth, out = [];
  const walk = (els, deep) => {
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (!r.height || r.bottom < 0 || r.right < 0 || r.left > vw) continue;   // also cards scrolled away in a row
      if (r.top > vh) return false;
      if (deep && el.classList.contains('cat-section')) { if (walk(el.children, true) === false) return false; }
      else if (deep && el.classList.contains('rail')) { walk(el.querySelector('.rail__track').children, false); }
      else if (deep && el.classList.contains('tpl-systems')) { if (walk(el.children, false) === false) return false; }
      else if (deep && (el.classList.contains('product-group') || el.classList.contains('coat-block'))) { if (walk(el.querySelectorAll(UNIT_IN_GROUP), false) === false) return false; }
      else out.push(el);
    }
    return true;
  };
  if (grid) walk(grid.children, true);
  return out;
}
// Stable identity of a block across renders: its section + product id (cards) or class + text (titles, inserts…)
function unitKey(el) {
  if (el._uk) return el._uk;
  const sec = el.closest('.cat-section'), id = el.getAttribute('data-id');   // section id: «dogs-dry» ≠ «cats-dry»
  return (el._uk = (sec ? sec.id : '') + '|' + (id || el.className.split(' ')[0] + ':' + el.textContent.trim().slice(0, 60)));
}
// Newcomers: a 40ms staircase on a spring (≤10 steps), rising 10px from .99 — no blur (cards are big, and many).
function enterUnits(els) {
  if (els.length && sprOK()) NPSpring.stagger(els, 40, { opacity: 0, transform: 'translateY(10px) scale(0.99)' }, [0.88, 0.42]);
}
// Survivors glide home on springs. While they fly, their own CSS transitions (hover lift on `translate`) are off,
// otherwise every spring frame would restart a 160ms transition and smear the glide.
let flipT = 0;
function flipUnits(before, els) {
  if (!els.length || !NPSpring.flipPlay(before, els, unitKey, { damping: 0.82, response: 0.38 })) return;
  els.forEach(el => el.classList.add('is-flip'));
  clearTimeout(flipT);
  flipT = setTimeout(() => document.querySelectorAll('.is-flip').forEach(el => el.classList.remove('is-flip')), NPSpring.ease(0.82, 0.38).duration);
}
// Leavers: they fade out where they were (≤6, 150ms) while the new content is already in place. The old nodes are
// reused as they are (the update has just detached them — no cloning, images already decoded), each wrapped in the
// containers the catalog CSS expects (.cat-section > .product-group > .products) so it looks exactly the same,
// and all of them sit in ONE overlay: a single layer fades, not one per block. The overlay is only as big as the
// ghosts and starts below the sticky toolbar / chip row — nothing fades under their backdrop blur, which would
// otherwise be re-rendered every frame of the fade. top — the bottom of the sticky stack (read with the other reads).
function ghostUnits(list, top) {
  const vh = window.innerHeight;
  list = list.slice(0, 6).filter(u => u.r.bottom > top && u.r.top < vh);
  if (!list.length) return;
  const box0 = { l: Math.min(...list.map(u => u.r.left)), t: Math.max(top, Math.min(...list.map(u => u.r.top))),
    r: Math.max(...list.map(u => u.r.right)), b: Math.min(vh, Math.max(...list.map(u => u.r.bottom))) };
  const layer = document.createElement('div');
  layer.className = 'cat-ghosts';
  layer.inert = true; layer.setAttribute('aria-hidden', 'true');
  layer.style.cssText = 'position:fixed;z-index:30;pointer-events:none;overflow:hidden;left:' + box0.l + 'px;top:' + box0.t + 'px;width:' + (box0.r - box0.l) + 'px;height:' + (box0.b - box0.t) + 'px;';
  // read where each one lived before any of them is moved (moving one changes its old siblings' :only-child)
  const metas = list.map(({ el, r }) => ({ el, r, grp: el.closest('.product-group'), inSec: !!el.closest('.cat-section'),
    isCard: el.matches('.products > .product'), lone: el.matches('.products > .product:only-child') }));
  metas.forEach(({ el, r, grp, inSec, isCard, lone }) => {
    if (el._sprT) { NPSpring.set(el._sprT.x, 0); NPSpring.set(el._sprT.y, 0); }   // a glide in flight: the rect has it already
    [el].concat(Array.from(el.querySelectorAll('[id], [data-id], [data-pid]'))).forEach(x => { x.removeAttribute('id'); x.removeAttribute('data-id'); x.removeAttribute('data-pid'); });
    el.style.margin = '0';
    let box = el;
    const wrap = cls => { const w = document.createElement('div'); w.className = cls; w.style.cssText = 'display:block;margin:0;padding:0;content-visibility:visible;contain:none;'; w.appendChild(box); box = w; };
    if (isCard) {
      wrap('products');
      if (!lone) box.appendChild(Object.assign(document.createElement('i'), { hidden: true }));   // keep :only-child rules off
    }
    if (grp && grp !== el) wrap(grp.className);
    if (inSec) wrap('cat-section');
    Object.assign(box.style, { position: 'absolute', left: (r.left - box0.l) + 'px', top: (r.top - box0.t) + 'px', width: r.width + 'px' });
    layer.appendChild(box);
  });
  document.body.appendChild(layer);
  const a = layer.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, easing: NPSpring.EASE, fill: 'forwards' });
  a.onfinish = a.oncancel = () => layer.remove();
}
// the bottom edge of what sticks at the top (header + toolbar + chip row) — ghosts stay below it
function stickyBottom() {
  const nav = document.getElementById('catNav'), bar = document.getElementById('catalogBar'), hdr = document.getElementById('header');
  const el = nav && !nav.hidden ? nav : bar || hdr;
  return el ? Math.max(0, el.getBoundingClientRect().bottom) : 0;
}
// What follows the grid (brand ranges + footer) glides to its new place instead of snapping when the page height
// changes (Монтажка's motionTabSwitch). Only when the page did not scroll and it is on screen before or after.
function tailEls() { return [document.querySelector('#products .ranges-block'), document.querySelector('.footer')].filter(Boolean); }
function tailRecord() {
  const t = tailEls();
  return t.length && sprOK() ? { top: t[0].getBoundingClientRect().top, sy: window.pageYOffset } : null;
}
// read the new place (call with the other reads after the update), then play — no read after a write
function tailMeasure(rec) {
  if (!rec || Math.abs(window.pageYOffset - rec.sy) > 1) return null;
  const vh = window.innerHeight, top1 = tailEls()[0].getBoundingClientRect().top;
  if ((rec.top > vh && top1 > vh) || Math.abs(rec.top - top1) < 2) return null;
  return Math.min(rec.top, vh + 24) - top1;   // from below the screen at most — it slides in, not flies in
}
function tailPlay(dy) {
  if (!dy) return;
  tailEls().forEach(el => { const T = NPSpring.tform(el); T.y.v += dy; NPSpring.to(T.y, 0, { damping: 0.92, response: 0.4 }); });
}
// Species / section switch: record what is on screen, update, then morph.
function morphGrid(update, animate) {
  const grid = document.getElementById('productsGrid');
  if (!animate || !grid || !sprOK()) { update(); return; }
  const units0 = screenUnits(grid);
  const rects0 = units0.map(el => ({ el, r: el.getBoundingClientRect() }));
  const before = NPSpring.flipRecord(units0, unitKey);
  const tail = tailRecord();
  update();
  // reads (one layout): what is on screen now, where the tail went, where the survivors are (inside flipPlay) …
  const units1 = screenUnits(grid);
  const keys1 = new Set(units1.map(unitKey));
  const dy = tailMeasure(tail), top = stickyBottom();
  flipUnits(before, units1.filter(el => before.has(unitKey(el))));
  // … then writes only
  ghostUnits(rects0.filter(u => !keys1.has(unitKey(u.el))), top);
  enterUnits(units1.filter(el => !before.has(unitKey(el))));
  tailPlay(dy);
}

// Tauro: вставка «зачем нужны степы» + витрины «левитирующих» флаконов (Step-системы)
function tplIntroHtml(brand, lang, dict) {
  // Вставка «зачем нужны степы» — в самом верху вкладки Tauro
  let tplWhy = '';
  if (brand === 'tpl') {
    // Три шага ухода на светлой панели: у каждого шага свой значок в своём цвете и номер; значки связаны
    // пунктиром и появляются по очереди, когда блок попадает на экран (.is-in, js/motion-catalog.js).
    // Понятные значки шагов: капля с пузырьками (очищение), искры (действие), щит с галочкой (закрепление) —
    // оранжевый, жёлтый, зелёный. Вокруг — цветы и травы из составов (ромашка, лаванда, листья, пузырьки).
    const icons = {
      1: '<path d="M12 3.2c2.9 3.9 5.4 6.8 5.4 9.9a5.4 5.4 0 0 1-10.8 0c0-3.1 2.5-6 5.4-9.9z"/><path d="M9.6 13.6a2.6 2.6 0 0 0 2.3 2.5"/><circle cx="19.2" cy="5.2" r="1.7"/><circle cx="4.8" cy="7.4" r="1.2"/><circle cx="20" cy="10.2" r=".9"/>',
      2: '<path d="M11 3.5l1.6 4.4 4.4 1.6-4.4 1.6L11 15.5l-1.6-4.4L5 9.5l4.4-1.6z"/><path d="M18 13.5l.8 2.1 2.2.9-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.9z"/><path d="M6 16.5l.6 1.4 1.4.6-1.4.6L6 20.5l-.6-1.4-1.4-.6 1.4-.6z"/>',
      3: '<path d="M12 3l7 2.7v5.4c0 4.5-3 7.9-7 9.2-4-1.3-7-4.7-7-9.2V5.7z"/><path d="M8.7 12l2.3 2.3 4.4-4.7"/>'
    };
    const bottle = n => `<span class="tpl-why__icon" aria-hidden="true"><svg viewBox="0 0 24 24">${icons[n]}</svg><span class="tpl-why__n">${n}</span></span>`;
    const daisy = (cls, petal, core) => `<svg class="tpl-why__fl ${cls}" viewBox="0 0 100 100" aria-hidden="true">
        ${[0, 40, 80, 120, 160, 200, 240, 280, 320].map(r => `<ellipse cx="50" cy="24" rx="9" ry="19" fill="${petal}" transform="rotate(${r} 50 50)"/>`).join('')}
        <circle cx="50" cy="50" r="13" fill="${core}"/></svg>`;
    const flora = `
      ${daisy('tpl-why__fl--daisy', '#ffffff', '#f2b93b')}
      ${daisy('tpl-why__fl--daisy2', '#fde3c8', '#e58a2f')}
      <svg class="tpl-why__fl tpl-why__fl--lavender" viewBox="0 0 60 140" aria-hidden="true">
        <path d="M30 138C28 104 32 76 30 42" fill="none" stroke="#8fae78" stroke-width="3" stroke-linecap="round"/>
        <path d="M30 100c-10-6-16-16-17-26M30 90c9-5 14-13 15-22" fill="none" stroke="#8fae78" stroke-width="2.4" stroke-linecap="round"/>
        ${[[30, 14], [22, 25], [38, 25], [24, 38], [36, 38], [27, 51], [33, 51], [30, 62]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="9.5" fill="#a58ad8" opacity=".9"/>`).join('')}
      </svg>
      <svg class="tpl-why__fl tpl-why__fl--leaf" viewBox="0 0 90 70" aria-hidden="true">
        <path d="M6 60C10 20 50 4 84 10 80 44 46 66 6 60Z" fill="#9ed3a8"/><path d="M10 58C34 44 58 28 80 13" fill="none" stroke="#6cb17d" stroke-width="2.5" stroke-linecap="round"/></svg>
      <svg class="tpl-why__fl tpl-why__fl--leaf2" viewBox="0 0 90 70" aria-hidden="true">
        <path d="M6 60C10 20 50 4 84 10 80 44 46 66 6 60Z" fill="#c9e5b4"/><path d="M10 58C34 44 58 28 80 13" fill="none" stroke="#93c27c" stroke-width="2.5" stroke-linecap="round"/></svg>
      <svg class="tpl-why__fl tpl-why__fl--bubbles" viewBox="0 0 80 80" aria-hidden="true" fill="none" stroke="#e9a35c" stroke-width="2">
        <circle cx="22" cy="54" r="14" fill="#fff" fill-opacity=".6"/><circle cx="52" cy="30" r="9" fill="#fff" fill-opacity=".6"/><circle cx="62" cy="58" r="6" fill="#fff" fill-opacity=".6"/>
        <path d="M15 48a8 8 0 0 1 6-5" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>`;
    tplWhy = `
      <section class="tpl-why" aria-labelledby="tplWhyTitle">
        ${flora}
        <div class="tpl-why__head">
          <h2 class="tpl-why__title" id="tplWhyTitle">${dict['tplWhy.title'] || ''}</h2>
          <p class="tpl-why__text">${dict['tplWhy.text'] || ''}</p>
        </div>
        <ol class="tpl-why__steps">
          ${[1, 2, 3].map(n => `
            <li class="tpl-why__step tpl-why__step--${n}" style="--i:${n - 1}">
              <div class="tpl-why__stage">${bottle(n)}</div>
              <div class="tpl-why__body">
                <h3 class="tpl-why__h">${dict['tplWhy.s' + n + '.title'] || ''}</h3>
                <p class="tpl-why__p">${dict['tplWhy.s' + n + '.text'] || ''}</p>
              </div>
            </li>`).join('')}
        </ol>
      </section>`;
  }
  // Витрины «стоящих» флаконов Tauro Pro Line (Step-системы) — только на вкладке Tauro
  let showcase = '';
  if (brand === 'tpl' && typeof TPL_SYSTEMS !== 'undefined') {
    showcase = TPL_SYSTEMS.map(sys => {
      const bottles = sys.steps.map((st, bi) => {
        const id = MODAL_ITEMS.length;
        MODAL_ITEMS.push(st.item);
        MODAL_KEYS.push(null);
        const nm = (st.item[lang] || st.item.ru).name;
        const short = (st.short && (st.short[lang] || st.short.ru)) || '';
        const smallLabel = st.label ? (st.label[lang] || st.label.ru) : ('STEP ' + st.step);
        return `
          <div class="tpl-bottle" data-pid="${id}" data-id="${productId(st.item, 'tpl')}" tabindex="0" role="button" style="--c:${st.color};--d:${(bi + 1) * 0.6}s" aria-label="${smallLabel} — ${nm}">
            <span class="tpl-bottle__num">${st.step}</span>
            <div class="tpl-bottle__img"><img src="${st.img}" alt="${nm}" loading="lazy" decoding="async" width="200" height="260" /></div>
            <div class="tpl-bottle__label">
              <span class="tpl-bottle__step">${smallLabel}</span>
              <span class="tpl-bottle__name">${nm}</span>
              <span class="tpl-bottle__short">${short}</span>
            </div>
          </div>`;
      }).join('');
      const badges = (sys.badges[lang] || sys.badges.ru).map(b => `<span>${b}</span>`).join('');
      return `
        <section class="tpl-system">
          <div class="tpl-system__head">
            <span class="section__tag">${(sys.tag[lang] || sys.tag.ru)}</span>
            <h2 class="tpl-system__title">${(sys.title[lang] || sys.title.ru)}</h2>
            <p class="tpl-system__intro">${(sys.intro[lang] || sys.intro.ru)}</p>
          </div>
          <div class="tpl-system__stage" style="--cols:${sys.steps.length}">${bottles}</div>
          <div class="tpl-system__badges">${badges}</div>
          <p class="tpl-system__note">${(sys.note[lang] || sys.note.ru)}</p>
        </section>`;
    }).join('');
    showcase = `<div class="tpl-systems">${showcase}</div>`;   // по 2 комбо в ряд на компьютере (css/catalog-v2.css)
  }
  return { tplWhy, showcase };
}

// Возраст корма для «собачек возраста»: из поля line (White Dogs) или из названия (Red/Dark Coat)
const AGE_ORDER = ['starter', 'junior', 'adult', 'all-life-stage'];
function ageOf(it) {
  if (it.line) return it.line === 'adult-small' ? 'adult' : it.line;
  const s = (it.en && ((it.en.cat || '') + ' ' + (it.en.name || ''))) || '';
  return /Starter/i.test(s) ? 'starter' : /Junior|Puppy/i.test(s) ? 'junior' : /All Life Stage/i.test(s) ? 'all-life-stage' : 'adult';
}
// Сколько товаров: «5 товаров» / «5 məhsul» / «5 products»
function itemsLabel(n, lang) {
  if (lang === 'az') return n + ' məhsul';
  if (lang === 'en') return n + (n === 1 ? ' product' : ' products');
  const m = n % 100, k = n % 10;
  return n + (m > 10 && m < 20 ? ' товаров' : k === 1 ? ' товар' : k >= 2 && k <= 4 ? ' товара' : ' товаров');
}
// Сухой корм NP: три линейки Superior Care по цвету шерсти стоят рядом колонками (белая · рыжая · тёмная), товары идут
// вниз. Остальные сухие корма вида (extra) встают в колонку своего цвета (coatCol в js/translations.js — по окрасу
// животного на упаковке) после кормов Superior Care; корм без цвета — под колонками («для любого цвета шерсти»). У собак над колонками — полоска
// с собачками возраста (js/age-dogs.js): нажатие оставляет корма этого возраста; колонка, где их нет, скрывается
// (и её кнопка в переключателе цвета на телефоне) — без надписи «нет корма».
function coatBlock(g, dict, mk, lang, head, extra) {
  extra = extra || [];
  const cols = { white: [], red: [], dark: [], none: [] };
  g.items.forEach(it => { cols[coatOf(it) || 'none'].push(it); });
  // обычные сухие корма (не Superior Care) — не в колонках цвета, а отдельным рядом под ними:
  // у собак они для любого цвета шерсти, у кошек — по возрасту и потребностям (стерилизованным, домашним…)
  extra.forEach(it => cols.none.push(it));
  const all = g.items.concat(extra);
  const used = ['white', 'red', 'dark'].filter(c => cols[c].length);
  const ages = g.species === 'dogs' ? AGE_ORDER.filter(a => all.some(it => ageOf(it) === a)) : [];
  let track = { cur: 'all', html: '' };
  if (ages.length > 1 && window.NPAge) {
    const counts = {}; all.forEach(it => { const a = ageOf(it); counts[a] = (counts[a] || 0) + 1; });
    track = NPAge.track(ages, counts, ages.includes('adult') ? 'adult' : ages[0]);
  }
  const age = track.html ? track.cur : '';
  const fits = c => cols[c].some(it => !age || ageOf(it) === age);   // есть корма выбранного возраста
  const shown = used.filter(fits);
  // телефон: колонки не стоят друг под другом — переключатель «Ağ / Kürən / Tünd» показывает одну
  const on = shown.includes(COAT_ON[g.species]) ? COAT_ON[g.species] : (shown[0] || '');
  const sw = used.length > 1 ? `<div class="coat-switch" role="group" aria-label="${tr('coat.pick')}"${shown.length < 2 ? ' hidden' : ''}>${used.map(c =>
    `<button type="button" class="coat-switch__b${c === on ? ' is-on' : ''}" data-coat-pick="${c}" aria-pressed="${c === on}"${fits(c) ? '' : ' hidden'}><span class="coat-switch__dot coat-switch__dot--${c}" aria-hidden="true"></span>${tr('coatsw.' + c)}</button>`).join('')}</div>` : '';
  const card = it => mk(it, g.species, track.html ? ` data-age="${ageOf(it)}"` : '');
  const colHtml = used.map(c => `
      <div class="coat-col coat-col--${c}">
        <div class="coat-col__head"><span class="coat-col__dot" aria-hidden="true"></span>
          <div><h4>${dict['coat.' + c + '.title'] || ''}</h4><p>${dict['coat.' + c + '.desc'] || ''}</p></div></div>
        <div class="products products--col">${cols[c].map(card).join('')}</div>
      </div>`).join('');
  const rest = cols.none.length ? `
      <div class="coat-any">
        <div class="coat-any__head"><span class="coat-any__dot" aria-hidden="true"></span><h4>${tr(g.species === 'cats' ? 'coat.any.cats' : 'coat.any.title')}</h4></div>
        <div class="products products--col products--rest">${cols.none.map(card).join('')}</div>
      </div>` : '';
  return `
    <div class="coat-block${track.html ? ' has-ages' : ''}" data-age="${track.cur}" data-sp="${g.species || ''}" data-coat-on="${on}">
      ${head || ''}${track.html}${sw}
      <div class="coat-cols" style="--n:${used.length}">${colHtml}</div>${rest}
    </div>`;
}
// Возраст сменили (js/age-dogs.js → событие np:age): на телефоне прячем кнопки цветов без кормов этого возраста;
// если выбранный цвет опустел — показываем первый цвет, где корма есть (выбор покупателя COAT_ON не трогаем).
function syncCoatBlock(block) {
  if (!block) return;
  const age = block.classList.contains('has-ages') ? block.getAttribute('data-age') : '';
  const fits = c => { const col = block.querySelector('.coat-col--' + c); return !!col && !!col.querySelector(age ? '.product[data-age="' + age + '"]' : '.product'); };
  const btns = Array.from(block.querySelectorAll('[data-coat-pick]'));
  btns.forEach(b => { b.hidden = !fits(b.getAttribute('data-coat-pick')); });
  const shown = btns.filter(b => !b.hidden).map(b => b.getAttribute('data-coat-pick'));
  const sw = block.querySelector('.coat-switch');
  if (sw) sw.hidden = shown.length < 2;
  const want = COAT_ON[block.getAttribute('data-sp')];
  const cur = block.getAttribute('data-coat-on');
  const on = shown.includes(want) ? want : shown.includes(cur) ? cur : (shown[0] || '');
  block.setAttribute('data-coat-on', on);
  btns.forEach(b => { const x = b.getAttribute('data-coat-pick') === on; b.classList.toggle('is-on', x); b.setAttribute('aria-pressed', x ? 'true' : 'false'); });
}
document.addEventListener('np:age', e => syncCoatBlock(e.detail && e.detail.block));

// Короткое название группы внутри раздела: «Prime · Влажный корм (паучи)» → «Prime»
function shortGroupLabel(g, lang) {
  const src = g.sub || g.group || {};
  const n = src[lang] || src.ru || '';
  return n.indexOf(' · ') > 0 ? n.split(' · ')[0] : n;
}
const SPECIES_HEAD = { cats: ['🐱', 'products.tabCats'], dogs: ['🐶', 'products.tabDogs'], both: ['🐾', 'sections.both'] };

// Раздел: заголовок + группы-подзаголовки. NP/Araton при «Все»/«Малыши» — подзаголовки «Для кошек» / «Для собак».
// NP «Лакомства»: подгруппы по цвету шерсти (White / Red) и функциональные NP; молодые — первыми
function treatsSubgroups(g, dict) {
  const b = { white: [], red: [], other: [] };
  g.items.forEach(it => { const c = coatOf(it); (b[c === 'white' || c === 'red' ? c : 'other']).push(it); });
  const filled = ['white', 'red', 'other'].filter(k => b[k].length);
  if (filled.length < 2) return null;
  const head = { white: dict['coat.white.title'], red: dict['coat.red.title'], other: dict['treats.general'] || tr('treats.general') };
  return filled.map(k => ({ title: head[k] || '', coat: k !== 'other' ? k : '', items: byStage(b[k]) }));
}

// Каталог NP / Araton идёт по видам: сначала все разделы «Для собак», потом «Для кошек», потом «Для кошек и собак».
// Раздел вида — один ряд карточек (.rail): не помещается — уходит вбок, листается стрелками и ползунком
// (js/rails.js). Линейки Superior Care — блок шерсти колонками (coatBlock), без ряда.
const SP_ORDER = ['dogs', 'cats', 'both'];
const spOf = g => g.species || 'both';
// Телефон: заголовок полки и кнопка «Hamısı» (раскрыть ряд сеткой) — на компьютере скрыты, там плитка группы
const SHELF_T = {
  az: { 'coat.any.cats': 'Yaşa və ehtiyaca görə', 'coat.any.label': 'Hər tük rəngi', 'coat.any.title': 'Hər tük rəngi üçün', 'sections.vet.dogs': 'İtlər üçün baytarlıq pəhrizi', 'sections.vet.cats': 'Pişiklər üçün baytarlıq pəhrizi',
    'shelf.all': 'Hamısı', 'shelf.less': 'Yığ', 'coat.pick': 'Tük rəngi', 'coatsw.white': 'Ağ', 'coatsw.red': 'Kürən', 'coatsw.dark': 'Tünd', 'order.wa': 'WhatsApp ilə sifariş et', 'order.msg': 'Salam! Bu məhsulu sifariş etmək istəyirəm: {name}' },
  ru: { 'coat.any.cats': 'По возрасту и потребностям', 'coat.any.label': 'Любой цвет шерсти', 'coat.any.title': 'Для любого цвета шерсти', 'sections.vet.dogs': 'Ветеринарная диета для собак', 'sections.vet.cats': 'Ветеринарная диета для кошек',
    'shelf.all': 'Все', 'shelf.less': 'Свернуть', 'coat.pick': 'Цвет шерсти', 'coatsw.white': 'Белая', 'coatsw.red': 'Рыжая', 'coatsw.dark': 'Тёмная', 'order.wa': 'Заказать в WhatsApp', 'order.msg': 'Здравствуйте! Хочу заказать: {name}' },
  en: { 'coat.any.cats': 'By age and needs', 'coat.any.label': 'Any coat colour', 'coat.any.title': 'For any coat colour', 'sections.vet.dogs': 'Veterinary diet for dogs', 'sections.vet.cats': 'Veterinary diet for cats',
    'shelf.all': 'See all', 'shelf.less': 'Show less', 'coat.pick': 'Coat colour', 'coatsw.white': 'White', 'coatsw.red': 'Red', 'coatsw.dark': 'Dark', 'order.wa': 'Order on WhatsApp', 'order.msg': 'Hello! I would like to order: {name}' }
};
Object.keys(SHELF_T).forEach(l => { if (TRANSLATIONS[l]) Object.assign(TRANSLATIONS[l], SHELF_T[l]); });
const COAT_ON = {};   // выбранный цвет шерсти в блоке Superior Care на телефоне — по виду (переживает перерисовку)
function shelfAllBtn() {
  return `<button class="shelf-all" type="button" aria-expanded="false"><span>${tr('shelf.all')}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
}
function shelfHead(title, n, solo) {
  return `
      <div class="shelf-head"><h4 class="shelf-head__t">${title}<span class="shelf-head__n">${n}</span></h4>${!solo && n > 2 ? shelfAllBtn() : ''}</div>`;
}
function toggleShelf(btn) {
  const head = btn.closest('.shelf-head, .cat-section__head');
  let rail = head && head.nextElementSibling;
  while (rail && !rail.classList.contains('rail')) rail = rail.nextElementSibling;
  if (!rail) return;
  const open = !rail.classList.contains('is-grid');
  rail.classList.toggle('is-grid', open);
  btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  btn.querySelector('span').textContent = tr(open ? 'shelf.less' : 'shelf.all');
  const track = rail.querySelector('.rail__track');
  if (track) track.scrollLeft = 0;
  if (!open && head.getBoundingClientRect().top < 0) head.scrollIntoView({ block: 'start' });   // свернули внизу длинной сетки
}
function pickCoat(btn) {
  const block = btn.closest('.coat-block');
  if (!block) return;
  const c = btn.getAttribute('data-coat-pick');
  block.setAttribute('data-coat-on', c);
  COAT_ON[block.getAttribute('data-sp')] = c;
  block.querySelectorAll('[data-coat-pick]').forEach(b => { const on = b === btn; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
}
// Ряд карточек: дорожка + стрелки + ползунок (он же линия-разделитель перед следующим разделом).
// lead — ряд начинается плиткой группы (раздел из нескольких групп: у каждой свой ряд).
function railHtml(inner, lead, grid) {
  const arrow = d => `<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  return `
      <div class="rail${lead ? ' rail--lead' : ''}${grid ? ' is-grid' : ''}">
        <div class="products rail__track">${inner}</div>
        <button class="rail__btn rail__btn--prev" type="button" aria-label="${tr('rail.prev')}">${arrow('M15 5l-7 7 7 7')}</button>
        <button class="rail__btn rail__btn--next" type="button" aria-label="${tr('rail.next')}">${arrow('M9 5l7 7-7 7')}</button>
        <div class="rail__bar" aria-hidden="true"><span class="rail__thumb"></span></div>
      </div>`;
}
// Блок небольших групп: у каждой заголовок «Название · N» над её карточками; группы плотно укладываются по строкам
// сетки (столько колонок, сколько карточек в ряду на этом экране; маленькая группа занимает дырку в строке выше) —
// premium.css, «Небольшие группы вместе»
const PACK_MAX = 4;
function packHtml(list) {
  return `
      <div class="rail rail--pack">
        <div class="products rail__track">${list.map(r => `
          <div class="pack__seg pack__seg--n${Math.min(r.n, PACK_MAX)}"><div class="pack__head"><h4 class="pack__t">${r.title}</h4><span class="pack__n">${r.n}</span></div><div class="pack__cards">${r.html}</div></div>`).join('')}
        </div>
      </div>`;
}
// Раздел (или раздел одного вида — o.sp): заголовок, заметки, блок шерсти и/или ряд карточек.
// blocks — куски раздела для порционной отрисовки. o.band — перед разделом заголовок вида («Для собак»).
function sectionParts(s, brand, lang, dict, mk, o) {
  o = o || {};
  const sp = o.sp || '';
  const groups = sp ? s.groups.filter(g => spOf(g) === sp) : s.groups;
  const count = sp ? groups.reduce((n, g) => n + g.items.length, 0) : s.count;
  // ветдиета NP — в заголовке вид: «для собак» / «для кошек» (на телефоне тоже)
  const vetSp = brand === 'np' && s.id === 'vet' && (sp === 'dogs' || sp === 'cats') ? tr('sections.vet.' + sp) : '';
  const title = vetSp || (s.def && (s.def[lang] || s.def.ru)) || '';
  const chipName = vetSp || (s.def && s.def.chip && (s.def.chip[lang] || s.def.chip.ru)) || '';
  // телефон: короткое имя раздела (как на чипе), полное остаётся для экранного диктора
  const titleHtml = chipName && chipName !== title ? `<span class="t-full">${title}</span><span class="t-short" aria-hidden="true">${chipName}</span>` : title;
  const blocks = [];
  if (brand === 'np' && s.id === 'dry' && groups.some(g => g.coat) && o.firstOfSec !== false) blocks.push(`<p class="coat-note">${dict['products.coatNote'] || ''}</p>`);
  const cards = (g, items) => items.map(it => mk(it, g.species)).join('');
  const spName = sp && (dict[SPECIES_HEAD[sp][1]] || tr(SPECIES_HEAD[sp][1]));
  const named = brand === 'np' || brand === 'araton';
  // полное название группы без значка вида в начале («🐶 Сухой корм» → «Сухой корм»)
  const fullName = g => { const src = g.sub || g.group || {}; return String(src[lang] || src.ru || '').replace(/^[^\p{L}\p{N}]+/u, ''); };
  const rows = [];   // группа (или подгруппа лакомств) — свой ряд с заголовком; плиток-коллажей перед рядом нет
  // Сухой корм NP: остальные сухие корма вида входят в блок шерсти (под колонками цветов), своего ряда у них нет
  const coatSp = new Set(brand === 'np' ? groups.filter(g => g.coat).map(spOf) : []);
  // Лакомства NP — всё в одном ряду на вид (порядок прежний: группа за группой)
  const oneRow = brand === 'np' && s.id === 'treats' ? { n: 0, html: '' } : null;
  // Паучи NP: Superior Care и Prime — каждый своим рядом, Superior Care первым; в нём сначала паучи по цвету шерсти
  // (White → Red → Dark), потом для любого цвета (Junior)
  const pouches = brand === 'np' && s.id === 'pouches';
  const ordered = pouches ? groups.slice().sort((a, b) => (/Superior/.test(b.sub && b.sub.en) ? 1 : 0) - (/Superior/.test(a.sub && a.sub.en) ? 1 : 0)) : groups;
  const COAT_RANK = { white: 0, red: 1, dark: 2 };
  const coatFirst = items => items.map((it, i) => [it, i]).sort((a, b) => {
    const ra = COAT_RANK[coatOf(a[0])], rb = COAT_RANK[coatOf(b[0])];
    return (ra == null ? 9 : ra) - (rb == null ? 9 : rb) || a[1] - b[1];
  }).map(x => x[0]);
  ordered.forEach(g => {
    if (g.coat) {
      const extra = groups.filter(x => !x.coat && spOf(x) === spOf(g)).reduce((a, x) => a.concat(x.items), []);
      blocks.push(coatBlock(g, dict, mk, lang, '', extra)); return;
    }
    if (coatSp.has(spOf(g))) return;
    const subs = brand === 'np' && s.id === 'treats' ? treatsSubgroups(g, dict) : null;
    if (oneRow) {
      const items = subs ? subs.reduce((a, sg) => a.concat(sg.items), []) : s.id === 'treats' ? byStage(g.items) : g.items;
      oneRow.n += items.length; oneRow.html += cards(g, items); return;
    }
    if (subs) { subs.forEach(sg => rows.push({ title: sg.title, n: sg.items.length, html: cards(g, sg.items) })); return; }
    const items = brand === 'np' && s.id === 'treats' ? byStage(g.items) : pouches ? coatFirst(g.items) : g.items;
    // NP / Araton — короткое имя: «Prime», «Superior Care» (раздел над рядом и так называется «Паучи», «Ветдиета»),
    // «Сухой корм»; Tauro / Misoko — полное имя группы
    const name = named ? shortGroupLabel(g, lang).replace(/^[^\p{L}\p{N}]+/u, '') : fullName(g);
    // g.note — короткий текст под заголовком группы (напр. подгузники Misoko: чем они лучше)
    const note = g.note ? (g.note[lang] || g.note.ru || '') : '';
    rows.push({ title: name, n: items.length, html: cards(g, items), note });
  });
  if (oneRow && oneRow.n) rows.push({ title: '', n: oneRow.n, html: oneRow.html });
  // Небольшие группы (1–4 товара) не стоят полупустыми рядами: если их в разделе две и больше, они идут одним
  // блоком (на месте первой из них), у каждой свой заголовок
  const small = rows.filter(r => r.title && r.n <= PACK_MAX && !r.note);
  if (small.length > 1) {
    const at = rows.indexOf(small[0]);
    const rest = rows.filter(r => small.indexOf(r) < 0);
    rest.splice(at, 0, { pack: small, n: small.reduce((a, r) => a + r.n, 0) });
    rows.length = 0; rows.push.apply(rows, rest);
  }
  // Заголовок полки «Название · N · Hamısı ›»; «Hamısı» раскрывает ряд сеткой. Один раздел на экране (выбран чип) —
  // ряды сразу сеткой. Ряд в разделе один — кнопка стоит в заголовке раздела.
  const solo = currentSection !== 'all';
  const single = rows.length === 1;
  rows.forEach(r => blocks.push(r.pack ? packHtml(r.pack) : (single ? '' : shelfHead(r.title, r.n, solo)) +
    (r.note ? `<p class="shelf-note">${r.note}</p>` : '') + railHtml(r.html, false, solo)));
  const secAll = single && !solo && !rows[0].pack && rows[0].n > 2 ? shelfAllBtn() : '';
  const pid = sp ? sp + '-' + s.id : s.id;
  const band = o.band ? `
      <div class="sp-band sp-band--${sp}">${window.NPAge ? `<span class="sp-band__ico">${NPAge.icon(sp)}</span>` : ''}
        <h2 class="sp-band__title">${spName}</h2><span class="sp-band__count">${itemsLabel(o.bandCount, lang)}</span></div>` : '';
  const h = o.banded ? 'h3' : 'h2';
  return {
    id: pid,
    open: `
    <section class="cat-section${sp ? ' cat-section--' + sp : ''}${o.band ? ' cat-section--band' : ''}" id="sec-${pid}" data-sec="${s.id}" aria-labelledby="sec-${pid}-t">${band}
      <div class="cat-section__head"><${h} class="cat-section__title" id="sec-${pid}-t"><span class="cat-section__name">${titleHtml}</span><span class="cat-section__count">${count}</span></${h}>${secAll}</div>`,
    blocks,
    close: `
    </section>`
  };
}
// Разделы к показу → куски разметки. NP / Araton: по видам (собаки → кошки → для обоих), иначе — по разделам.
function catalogParts(shown, brand, lang, dict, mk) {
  if (brand !== 'np' && brand !== 'araton') return shown.map(s => sectionParts(s, brand, lang, dict, mk));
  const present = SP_ORDER.filter(sp => shown.some(s => s.groups.some(g => spOf(g) === sp)));
  const banded = present.length > 1;
  const parts = [], seen = new Set();
  present.forEach(sp => {
    const list = shown.filter(s => s.groups.some(g => spOf(g) === sp));
    const bandCount = list.reduce((n, s) => n + s.groups.filter(g => spOf(g) === sp).reduce((m, g) => m + g.items.length, 0), 0);
    list.forEach((s, i) => {
      parts.push(sectionParts(s, brand, lang, dict, mk, { sp, banded, band: banded && i === 0, bandCount, firstOfSec: !seen.has(s.id) }));
      seen.add(s.id);
    });
  });
  return parts;
}

// Motion of a re-render (survivors / newcomers / leavers) is the caller's: morphGrid / activateBrand.
// The first render is covered by the page's own entrance — no second layer of motion.
let firstRenderDone = false;
let resultNote = '';   // пояснение к выдаче (раздел сброшен фильтром / Tauro: все товары для обоих видов)
function renderProducts(brand, lang, chunk) {
  const wrap = document.getElementById('productsGrid');
  if (!wrap) return;
  wrap.setAttribute('data-brand', brand);   // the grid's own brand tint — see styles.css «Тинт страницы по бренду»
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.ru;
  const finish = () => {
    updateSpeciesAvailability();
    updateResultLine();
    requestAnimationFrame(() => spySections());
    emit('np:render', { brand, lang, species: currentSpecies, section: currentSection });
  };

  const secs = sectionsFor(brand, currentSpecies);
  resultNote = '';
  if (currentSection !== 'all' && !secs.some(s => s.id === currentSection && s.count)) {
    const def = sectionDef(brand, currentSection);
    if (def && firstRenderDone) resultNote = tr('result.sectionEmpty', { sec: def[lang] || def.ru });
    currentSection = 'all';
  }
  if (!resultNote && brand === 'tpl' && (currentSpecies === 'cats' || currentSpecies === 'dogs') &&
      countFor(brand, 'cats') === countFor(brand, 'all') && countFor(brand, 'dogs') === countFor(brand, 'all')) {
    resultNote = tr('result.bothSpecies');
  }
  firstRenderDone = true;
  renderSectionNav(secs, lang);
  const total = secs.reduce((n, s) => n + s.count, 0);

  if (!total) {
    wrap.innerHTML = `<p class="catalog-empty">${dict['products.empty'] || ''}</p>`;
    MODAL_ITEMS = []; MODAL_KEYS = [];
    finish();
    return;
  }

  // Малыши: у брендов без кормов (Tauro, Misoko) — текст про уход, а не про стартовые корма
  const babyText = (brand === 'np' || brand === 'araton') ? dict['products.babiesText']
    : brand === 'misoko' ? tr('products.babiesTextMisoko')
    : (dict['products.babiesTextCare'] || tr('products.babiesTextCare'));
  const banner = currentSpecies === 'baby'
    ? `<div class="baby-banner"><span class="baby-banner__icon">🍼</span><div class="baby-banner__text"><h2>${dict['products.babiesTitle'] || ''}</h2><p>${babyText || ''}</p></div></div>`
    : '';
  // Реестр карточек для модального окна: id = индекс в MODAL_ITEMS.
  MODAL_ITEMS = []; MODAL_KEYS = [];
  const mk = (it, species, attrs) => {
    const id = MODAL_ITEMS.length;
    MODAL_ITEMS.push(it);
    MODAL_KEYS.push(descKeyFor(brand, species, it));
    return productCard(it, lang, id, productId(it, brand), attrs);
  };
  // Tauro: «зачем нужны степы» + витрины флаконов — при «Все» и в разделе «Комплексы Step»
  let intro = '';
  if (brand === 'tpl' && currentSpecies !== 'baby' && (currentSection === 'all' || currentSection === 'systems')) {
    const t = tplIntroHtml(brand, lang, dict);
    const label = (sectionDef('tpl', 'systems') || {})[lang] || '';
    intro = `<section class="cat-section cat-section--systems" id="sec-systems" data-sec="systems" aria-label="${label}">${t.tplWhy}${t.showcase}</section>`;
  }
  const shown = secs.filter(s => s.id !== 'systems' && s.count && (currentSection === 'all' || s.id === currentSection));
  const secParts = catalogParts(shown, brand, lang, dict, mk);
  const head = banner + intro;
  const ids = str => str.split(' data-id="').length - 1;
  RENDER_COUNT = ids(head) + secParts.reduce((n, p) => n + p.blocks.reduce((m, b) => m + ids(b), 0), 0);
  // An animated switch (chunk) renders in pieces: the first screen at once — product groups until about a screenful
  // of cards — and the rest one group per idle slot. One big innerHTML of 100+ cards froze phones mid-way through the
  // pill / fade springs.
  const units = [];   // {p: section parts, b: block html, first: opens its section}
  secParts.forEach(p => { if (!p.blocks.length) units.push({ p, b: '', first: true }); p.blocks.forEach((b, i) => units.push({ p, b, first: i === 0 })); });
  let k = units.length;
  if (chunk && renderedOnce) {
    const want = window.innerWidth <= 720 ? 6 : 12;
    k = 0; for (let n = ids(head); k < units.length && (k === 0 || n < want); k++) n += ids(units[k].b);
    while (k < units.length && !units[k].first && !units[k].b.includes(' data-id="')) k++;   // a section's notes stay with it
  }
  let html = head, openSec = null;
  units.slice(0, k).forEach(u => {
    if (u.first) { if (openSec) html += openSec.close; html += u.p.open; openSec = u.p; }
    html += u.b;
  });
  if (openSec) html += openSec.close;
  wrap.innerHTML = html;
  renderedOnce = true;
  renderRest(wrap, units.slice(k), { brand, lang, species: currentSpecies, section: currentSection });
  finish();
}

// The rest of a render, one product group per idle slot (into its section, or a new section). flushRender() appends
// it all at once (deep links, search).
let RENDER_COUNT = 0, renderedOnce = false, renderGen = 0, pendingRest = null;
function renderRest(wrap, rest, detail) {
  const gen = ++renderGen;
  pendingRest = null;
  if (!rest.length) return;
  const idle = window.requestIdleCallback ? f => requestIdleCallback(f, { timeout: 250 }) : f => setTimeout(f, 32);
  const put = u => {
    const sec = !u.first && document.getElementById('sec-' + u.p.id);
    if (sec && sec.parentNode === wrap) (sec.querySelector(':scope > .products--flow') || sec).insertAdjacentHTML('beforeend', u.b);
    else wrap.insertAdjacentHTML('beforeend', u.p.open + u.b + u.p.close);
  };
  const step = all => {
    if (gen !== renderGen) return;
    do put(rest.shift()); while (all && rest.length);
    if (rest.length) { idle(() => step(false)); return; }
    pendingRest = null;
    spySections();
    emit('np:render-more', detail);
  };
  pendingRest = () => step(true);
  // The rest is off screen: it waits until the entrance springs have played (≈650ms), so parsing it never drops their
  // frames — unless the user starts scrolling first, then it comes at once.
  let started = false;
  const go = () => { if (started || gen !== renderGen) return; started = true; window.removeEventListener('scroll', go); idle(() => step(false)); };
  requestAnimationFrame(() => requestAnimationFrame(() => { if (!started) window.addEventListener('scroll', go, { passive: true }); }));
  setTimeout(go, 650);
}
function flushRender() { if (pendingRest) pendingRest(); }

// ===== Парящие фото товаров в фоне (параллакс) =====
const FLOATIES = [
  { sel: '.brand', items: [
    { img: 'assets/float/np-mzg.webp',       css: 'top:14%;left:-46px;width:150px;',  speed: 0.08, delay: 0 },
    { img: 'assets/float/np-mobility.webp',  css: 'bottom:8%;right:-30px;width:128px;', speed: 0.15, delay: 1.2 }
  ]},
  { sel: '.catalog-cta', items: [
    { img: 'assets/float/np-salmonoil.webp', css: 'top:12%;right:1%;width:118px;',     speed: 0.12, delay: 0.4 },
    { img: 'assets/float/np-kitten.webp',    css: 'bottom:-24px;left:2%;width:150px;', speed: 0.07, delay: 1.6 }
  ]},
  { sel: '.about', items: [
    { img: 'assets/float/np-beauty.webp',    css: 'top:10%;right:-34px;width:138px;',  speed: 0.10, delay: 0.8 },
    { img: 'assets/float/np-whitecats.webp', css: 'bottom:8%;left:-26px;width:150px;', speed: 0.16, delay: 2.0 }
  ]},
  { sel: '.quality', items: [
    { img: 'assets/float/np-weight.webp',    css: 'top:14%;left:1%;width:150px;',      speed: 0.09, delay: 0.2 },
    { img: 'assets/float/np-sensitive.webp', css: 'bottom:10%;right:2%;width:138px;',   speed: 0.13, delay: 1.4 }
  ]},
  { sel: '#contact', items: [
    { img: 'assets/float/np-mobility.webp',  css: 'top:12%;left:1%;width:122px;',       speed: 0.11, delay: 0.6 }
  ]}
];

function initFloaties() {
  if (typeof window === 'undefined' || window.innerWidth <= 720) return;
  const created = [];
  FLOATIES.forEach(group => {
    const section = document.querySelector(group.sel);
    if (!section) return;
    section.classList.add('floaties-host');
    group.items.forEach(it => {
      const div = document.createElement('div');
      div.className = 'floatie';
      div.style.cssText = it.css;
      div.dataset.speed = it.speed;
      const img = document.createElement('img');
      img.src = it.img; img.alt = ''; img.setAttribute('aria-hidden', 'true');
      img.className = 'floatie__img'; img.style.animationDelay = (it.delay || 0) + 's';
      div.appendChild(img);
      section.appendChild(div);
      created.push(div);
    });
  });
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!created.length || reduce) return;

  let centers = [];
  function measure() {
    const sy = window.pageYOffset;
    centers = created.map(f => { f.style.transform = 'none'; const r = f.getBoundingClientRect(); return r.top + sy + r.height / 2; });
  }
  function update() {
    const mid = window.pageYOffset + window.innerHeight / 2;
    created.forEach((f, i) => {
      const speed = parseFloat(f.dataset.speed) || 0.1;
      const delta = (mid - centers[i]) * speed;
      f.style.transform = 'translate3d(0,' + delta.toFixed(1) + 'px,0)';
    });
  }
  let ticking = false;
  function onScroll() { if (!ticking) { requestAnimationFrame(() => { update(); ticking = false; }); ticking = true; } }
  measure(); update();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => { measure(); update(); });
}

// ===== Анимация перехода между страницами =====
// Каждая страница мягко проявляется (CSS, класс .page-enter). Здесь — плавное гашение
// при любом переходе на ДРУГУЮ внутреннюю страницу (главная ↔ каталог).
function initPageTransition() {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
    if (e.detail === 0) return;   // Enter с клавиатуры — переходим сразу, без затухания
    if (a.hasAttribute('download') || (a.target && a.target !== '_self')) return;
    let url;
    try { url = new URL(a.href, location.href); } catch (_) { return; }
    if (url.origin !== location.origin) return;       // внешняя ссылка
    if (url.pathname === location.pathname) return;    // та же страница (якорь) — без перехода
    e.preventDefault();
    document.body.classList.remove('page-enter');      // снять fill анимации входа
    document.body.classList.add('page-leaving');
    let navigated = false;
    const go = () => { if (navigated) return; navigated = true; window.location.href = a.href; };
    setTimeout(go, 210); // переход после короткого затухания
  });
}

// ===== Индикаторы вкладок (.tabs__indicator / .species__indicator / .cat-nav__indicator) =====
// The pill glides on a spring curve (pillFor below) and can be caught mid-flight. First placement, keyboard, resize,
// fonts and reduced motion — instant. Label colour hand-off: a label is "lit" (.is-lit → active colour) once the
// pill covers most of it.
// Boxes come from offsetLeft/Top/Width/Height: layout values, untouched by the press spring's scale.
function placeIndicator(list, cls, instant) {
  if (!list) return;
  let ind = list.querySelector(':scope > .' + cls);
  if (!ind) {
    ind = document.createElement('span');
    ind.className = cls;
    ind.setAttribute('aria-hidden', 'true');
    list.appendChild(ind);
    list.classList.add('has-indicator');
    instant = true;   // первое размещение — без анимации
  }
  const act = list.querySelector('.is-active');
  if (!act || !act.offsetWidth) return;
  const box = b => ({ x: b.offsetLeft, y: b.offsetTop, w: b.offsetWidth, h: b.offsetHeight });
  const to = box(act);
  if (!window.NPSpring || !NPSpring.indicator) {   // no spring core: plain placement through the CSS vars
    ind.style.setProperty('--ind-x', to.x + 'px'); ind.style.setProperty('--ind-y', to.y + 'px');
    ind.style.setProperty('--ind-w', to.w + 'px'); ind.style.setProperty('--ind-h', to.h + 'px');
    return;
  }
  const I = ind._pill || (ind._pill = pillFor(list, ind));
  I.items = Array.from(list.children).filter(b => b !== ind && b.tagName === 'BUTTON').map(b => Object.assign(box(b), { el: b }));
  I.move(to, instant);
}
// The pill moves on the COMPOSITOR: one WAAPI transform animation on the spring's own curve (NPSpring.ease → CSS
// linear(), slight overshoot), so it keeps gliding even while the main thread is busy building the new brand's cards —
// a JS-driven spring froze for exactly those frames. The final geometry is set at once (left/width/height) and the
// animation runs from the old box to it as translate + scale (FLIP). A new click mid-flight starts from where the pill
// is on screen. Labels flip to the active colour when the pill is halfway there (Монтажка's segOff hand-off).
const PILL_SPRING = [0.78, 0.42];
function pillFor(list, ind) {
  const I = { items: [], box: null, anim: null, timer: 0 };
  const sp = NPSpring.ease(PILL_SPRING[0], PILL_SPRING[1]);
  const pts = (sp.easing.match(/-?[\d.]+/g) || []).map(Number);
  const half = Math.max(0, pts.findIndex(v => v >= 0.5)) / Math.max(1, pts.length - 1) * sp.duration;
  ind.style.transformOrigin = '0 0';
  const light = b => {
    I.items.forEach(it => {
      const ox = Math.min(b.x + b.w, it.x + it.w) - Math.max(b.x, it.x), oy = Math.min(b.y + b.h, it.y + it.h) - Math.max(b.y, it.y);
      const on = ox > it.w * 0.5 && oy > it.h * 0.5;
      if (it.el._lit !== on) { it.el._lit = on; it.el.classList.toggle('is-lit', on); }
    });
  };
  const place = b => {
    ind.style.width = b.w + 'px'; ind.style.height = b.h + 'px';
    ind.style.transform = 'translate(' + b.x + 'px, ' + b.y + 'px)';
  };
  I.move = (to, instant) => {
    list.classList.add('spr-lit');
    let from = I.box;
    if (from && I.anim && I.anim.playState === 'running') {   // caught mid-flight: start from what is on screen
      const m = new DOMMatrixReadOnly(getComputedStyle(ind).transform);
      from = { x: m.e, y: m.f, w: from.w * m.a, h: from.h * m.d };
    }
    if (I.anim) { I.anim.cancel(); I.anim = null; }
    clearTimeout(I.timer);
    place(to); I.box = to;
    const same = from && Math.abs(from.x - to.x) < 0.5 && Math.abs(from.y - to.y) < 0.5 && Math.abs(from.w - to.w) < 0.5 && Math.abs(from.h - to.h) < 0.5;
    if (instant || !from || same || !NPSpring.ok() || !NPSpring.ready) { light(to); return; }
    I.anim = ind.animate([
      { transform: 'translate(' + from.x + 'px, ' + from.y + 'px) scale(' + (from.w / to.w) + ', ' + (from.h / to.h) + ')' },
      { transform: 'translate(' + to.x + 'px, ' + to.y + 'px) scale(1, 1)' }
    ], { duration: sp.duration, easing: sp.easing });
    I.timer = setTimeout(() => light(to), half);
  };
  return I;
}
function placeIndicators(instant) {
  placeIndicator(document.getElementById('tabs'), 'tabs__indicator', instant);
  placeIndicator(document.getElementById('species'), 'species__indicator', instant);
  placeIndicator(sectionChipsEl(), 'cat-nav__indicator', instant);
}

// ===== Чипы разделов: одна прокручиваемая строка, sticky под тулбаром, скользящий индикатор =====
let navSig = '';
function sectionChipsEl() {
  const nav = document.getElementById('catNav');
  return nav ? nav.querySelector('.cat-nav__scroller') : null;
}
function renderSectionNav(secs, lang) {
  const nav = document.getElementById('catNav');
  if (!nav) return;
  const total = secs.reduce((n, s) => n + s.count, 0);
  const sig = [currentBrand, lang, currentSpecies].concat(secs.map(s => s.id + ':' + s.count)).join('|');
  if (sig === navSig && sectionChipsEl()) { syncSectionNav(false); return; }
  navSig = sig;
  const hadFocus = nav.contains(document.activeElement);
  const reason = tr('sections.none');
  // Чип — короткое название (def.chip), полное — в title / заголовке раздела / строке результата
  const chip = (id, label, n, full) =>
    `<button class="cat-chip" type="button" data-sec="${id}" aria-pressed="false" tabindex="-1"` +
    (n ? (full && full !== label ? ` title="${full}" aria-label="${full} ${n}"` : '') : ` aria-disabled="true" title="${reason}"`) + `>` +
    `<span class="cat-chip__label">${label}</span><span class="cat-chip__n">${n}</span></button>`;
  const full = s => (s.def && (s.def[lang] || s.def.ru)) || s.id;
  const short = s => (s.def && s.def.chip && (s.def.chip[lang] || s.def.chip.ru)) || full(s);
  // Телефон: тулбар (бренд, поиск, вид) не липкий — кнопка «↑ бренд» возвращает к нему из глубины выдачи
  const brandShort = { np: 'NP', araton: 'Araton', tpl: 'Tauro', misoko: 'Misoko' }[currentBrand] || currentBrand;
  const up = `<button class="cat-nav__up" type="button" title="${tr('sections.toFilters')}">` +
    `<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>` +
    `<span>${brandShort}</span><span class="sr-only"> — ${tr('sections.toFilters')}</span></button>`;
  nav.innerHTML = up + `<div class="cat-nav__scroller" role="toolbar" aria-label="${tr('sections.label')}">` +
    chip('all', tr('sections.all'), total) +
    secs.map(s => chip(s.id, short(s), s.count, full(s))).join('') +
    `</div>`;
  nav.hidden = secs.length < 2;
  spyId = null;
  syncSectionNav(true);
  if (hadFocus) { const a = nav.querySelector('.cat-chip.is-active'); if (a) a.focus({ preventScroll: true }); }
}
function syncSectionNav(instant) {
  const sc = sectionChipsEl();
  if (!sc) return;
  let active = null;
  sc.querySelectorAll('.cat-chip').forEach(c => {
    const on = c.getAttribute('data-sec') === currentSection;
    c.classList.toggle('is-active', on);
    c.setAttribute('aria-pressed', on ? 'true' : 'false');
    c.tabIndex = on ? 0 : -1;
    if (on) active = c;
  });
  placeIndicator(sc, 'cat-nav__indicator', instant);
  if (active) revealChip(active, instant);
  updateNavFades();
}
// Держим чип в зоне видимости горизонтальной ленты (центрируем, если он за краем)
function revealChip(chip, instant) {
  const sc = chip && chip.parentElement;
  if (!sc || sc.scrollWidth <= sc.clientWidth + 1) return;
  const l = chip.offsetLeft, r = l + chip.offsetWidth;
  if (l >= sc.scrollLeft + 24 && r <= sc.scrollLeft + sc.clientWidth - 24) return;
  const left = Math.max(0, l - (sc.clientWidth - chip.offsetWidth) / 2);
  if (instant || reduceMotion() || typeof sc.scrollTo !== 'function') sc.scrollLeft = left;
  else sc.scrollTo({ left, behavior: 'smooth' });
}
// Маски-затухания по краям — только если ленту можно прокрутить в эту сторону
function updateNavFades() {
  const nav = document.getElementById('catNav');
  const sc = sectionChipsEl();
  if (!nav || !sc) return;
  const max = sc.scrollWidth - sc.clientWidth;
  nav.classList.toggle('is-fade-l', sc.scrollLeft > 2);
  nav.classList.toggle('is-fade-r', max > 2 && sc.scrollLeft < max - 2);
}

// Scroll-spy (только в режиме «Все»): подсвечиваем чип раздела, который сейчас под лентой
let spyId = null;
function spySections() {
  const nav = document.getElementById('catNav');
  const grid = document.getElementById('productsGrid');
  const sc = sectionChipsEl();
  if (!nav || !grid || !sc) return;
  let id = null;
  if (currentSection === 'all') {
    const line = nav.getBoundingClientRect().bottom + 24;
    grid.querySelectorAll(':scope > .cat-section').forEach(s => {
      if (s.getBoundingClientRect().top <= line) id = s.getAttribute('data-sec');
    });
  }
  if (id === spyId) return;
  spyId = id;
  let spied = null;
  sc.querySelectorAll('.cat-chip').forEach(c => {
    const on = !!id && c.getAttribute('data-sec') === id;
    c.classList.toggle('is-spy', on);
    if (on) spied = c;
  });
  revealChip(spied || sc.querySelector('.cat-chip.is-active'), false);
}

// Строка «Показано N товаров» над сеткой (Intl.PluralRules по языку)
function shownText(n) {
  let cat = 'other';
  try { cat = new Intl.PluralRules(getLang()).select(n); } catch (e) { /* old browser */ }
  return tr('result.shown.' + cat, { n }) || tr('result.shown.other', { n });
}
function updateResultLine() {
  const el = document.getElementById('catResult');
  const grid = document.getElementById('productsGrid');
  if (!el || !grid) return;
  const n = RENDER_COUNT || grid.querySelectorAll('[data-id]').length;
  // the count's digits pop in (NPSpring.num, keyed across re-renders by data-num): only the changed ones move —
  // up from below when the number grows, from above when it shrinks
  const count = shownText(n);
  let html = `<span class="cat-result__count" data-num="cat-count">${window.NPSpring ? '' : count}</span>`;
  if (currentSection !== 'all') {
    const def = sectionDef(currentBrand, currentSection);
    const name = def ? (def[getLang()] || def.ru) : '';
    html += `<span class="cat-result__sec">${name}</span>` +
      `<button class="cat-result__reset" type="button" data-sec="all">${tr('result.reset')}</button>`;
  }
  if (resultNote) html += `<span class="cat-result__note">${resultNote}</span>`;
  el.innerHTML = html;
  if (window.NPSpring) NPSpring.num(el.querySelector('.cat-result__count'), count);
}

// Прокрутить так, чтобы начало выдачи оказалось сразу под липкой лентой (только если ушли ниже)
function scrollToResults(smooth) {
  const nav = document.getElementById('catNav');
  const anchor = document.getElementById('catResult') || document.getElementById('productsGrid');
  if (!anchor) return;
  const stick = nav && !nav.hidden ? (parseFloat(getComputedStyle(nav).top) || 0) + nav.offsetHeight : 0;
  const y = Math.max(0, Math.round(window.pageYOffset + anchor.getBoundingClientRect().top - stick - 8));
  if (window.pageYOffset <= y + 1) return;
  if (smooth && !reduceMotion()) { window.scrollTo({ top: y, behavior: 'smooth' }); return; }
  const root = document.documentElement;
  const prev = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollTo(0, y);
  root.style.scrollBehavior = prev;
}

// ===== View Transitions: NP.swap(updateFn, type) — type: 'brand' | 'species' | 'section' =====
// MOTION стилизует ::view-transition-*(np-grid / np-sections); имена элементам даёт css/catalog.css по html[data-vt].
let vtCurrent = null;
// View Transitions отключены: снимок страницы замораживал ввод на 0.2–0.5s (особенно на телефонах).
// Лёгкий путь — индикатор скользит сразу (композитор), сетка гаснет 150ms, новая выдача поднимается каскадом.
const VT_ENABLED = false;
function vtAvailable() {
  return VT_ENABLED && typeof document.startViewTransition === 'function' && !reduceMotion() && !document.hidden;
}
// Первые карточки новой выдачи — декодированы до снимка (иначе пустые карточки «дозаполняются» после кроссфейда)
function firstImagesReady(grid) {
  const imgs = grid ? Array.from(grid.querySelectorAll('img')).slice(0, 8) : [];
  if (!imgs.length) return Promise.resolve();
  return Promise.race([
    Promise.all(imgs.map(i => (typeof i.decode === 'function' ? i.decode() : Promise.resolve()).catch(() => {}))),
    new Promise(r => setTimeout(r, 80))    // не больше 80ms (обычно 30–60ms) — ввод не должен «зависать»
  ]);
}
// opts: {keyboard, after} — after() выполняется последним (в т.ч. внутри перехода, когда снимок новой выдачи готов):
// там запускаем скольжение индикаторов, чтобы оно началось на первом видимом кадре, а не «проглатывалось» заморозкой
function swap(updateFn, type, opts) {
  const keyboard = !!(opts && opts.keyboard);
  const after = (opts && opts.after) || null;
  if (keyboard || !vtAvailable()) { updateFn(); if (after) after(); return null; }
  const root = document.documentElement;
  root.dataset.vt = type || 'brand';
  const grid = document.getElementById('productsGrid');
  const top0 = grid ? grid.getBoundingClientRect().top : 0;
  let t;
  try {
    t = document.startViewTransition(async () => {
      updateFn();
      // обновление могло прокрутить страницу к началу выдачи: сдвигаем старый снимок на ту же величину (styles.css)
      if (grid) root.style.setProperty('--vt-dy', (top0 - grid.getBoundingClientRect().top).toFixed(1) + 'px');
      await firstImagesReady(grid);
      if (after) after();
    });
  } catch (e) {
    delete root.dataset.vt;
    updateFn();
    if (after) after();
    return null;
  }
  vtCurrent = t;
  const clear = () => { if (vtCurrent === t) { vtCurrent = null; delete root.dataset.vt; root.style.removeProperty('--vt-dy'); } };
  t.finished.then(clear, clear);
  if (t.ready) t.ready.catch(() => {});
  if (t.updateCallbackDone) t.updateCallbackDone.catch(() => {});
  return t;
}

// Фильтр вида: варианты без товаров у бренда — aria-disabled + причина (никогда не скрываем)
function updateSpeciesAvailability() {
  const wrap = document.getElementById('species');
  if (!wrap) return;
  wrap.querySelectorAll('.species__btn').forEach(btn => {
    const sp = btn.getAttribute('data-species') || 'all';
    const empty = sp !== 'all' && countFor(currentBrand, sp) === 0;
    btn.classList.toggle('is-disabled', empty);
    if (empty) {
      const reason = tr('species.none.' + sp, { brand: BRAND_NAMES[currentBrand] || currentBrand });
      btn.setAttribute('aria-disabled', 'true');
      btn.setAttribute('title', reason);
      btn.setAttribute('aria-description', reason);
    } else {
      btn.removeAttribute('aria-disabled');
      btn.removeAttribute('title');
      btn.removeAttribute('aria-description');
    }
  });
}

// ===== Глубокие ссылки: #brand=np&sec=dry, #p=<id> (а также старые #tpl). #q= принадлежит поиску =====
function parseHash() {
  const raw = location.hash.slice(1);
  const out = {};
  if (!raw) return out;
  if (VALID_BRANDS.includes(raw)) { out.brand = raw; return out; }
  raw.split('&').forEach(part => {
    const i = part.indexOf('=');
    if (i < 0) return;
    let v = part.slice(i + 1);
    try { v = decodeURIComponent(v); } catch (e) { /* keep raw */ }
    const k = part.slice(0, i);
    if (k === 'brand' && VALID_BRANDS.includes(v)) out.brand = v;
    if (k === 'p' && v) out.p = v;
    if (k === 'sec' && /^[\w-]+$/.test(v)) out.sec = v === 'superior-care' ? 'dry' : v;   // раздела Superior Care больше нет — он в «Сухом корме»
  });
  return out;
}
function setHashState() {
  const raw = location.hash.slice(1);
  const parts = (raw && !VALID_BRANDS.includes(raw) ? raw.split('&') : [])
    .filter(p => p && !/^(brand|p|sec)=/.test(p) && p.indexOf('=') > 0);
  if (currentSection && currentSection !== 'all') parts.unshift('sec=' + encodeURIComponent(currentSection));
  parts.unshift('brand=' + currentBrand);
  try { history.replaceState(null, '', '#' + parts.join('&')); } catch (e) { /* file:// quirks */ }
}

// Контроллер каталога (заполняется при инициализации products.html)
const NPCtl = {};

function openProduct(id, opts) {
  const found = findById(id);
  if (!found) return false;
  const grid = document.getElementById('productsGrid');
  if (!grid) { window.location.href = 'products.html#p=' + encodeURIComponent(id); return true; }
  if (found.brand !== currentBrand && NPCtl.activateBrand) NPCtl.activateBrand(found.brand, { animate: false, updateHash: true, keepScroll: true });
  flushRender();
  const card = grid.querySelector('[data-id="' + cssEsc(id) + '"]');
  if (card && window.NPAge) NPAge.reveal(card);
  if (card && window.NPRails) NPRails.reveal(card);   // a card further along its row: scroll the row to it
  const o = { id, brand: found.brand, card, keyboard: !!(opts && opts.keyboard) };
  if (card) {
    const pid = +card.getAttribute('data-pid');
    openProductModal(MODAL_ITEMS[pid] || found.item, getLang(), MODAL_KEYS[pid], o);
  } else {
    openProductModal(found.item, getLang(), descKeyFor(found.brand, found.species, found.item), o);
  }
  return true;
}

// ===== Публичный API для остальных модулей =====
window.NP = {
  lang: () => getLang(),
  brand: () => currentBrand,
  species: () => currentSpecies,
  setBrand: (b) => {
    if (NPCtl.activateBrand) return NPCtl.activateBrand(b, { animate: true, updateHash: true });
    if (VALID_BRANDS.includes(b)) window.location.href = 'products.html#brand=' + b;
  },
  setSpecies: (sp) => { if (NPCtl.setSpecies) NPCtl.setSpecies(sp, { animate: true }); },
  section: () => currentSection,
  setSection: (id) => { if (NPCtl.setSection) NPCtl.setSection(id, { animate: true }); },
  sections: (brand, species) => sectionsFor(brand || currentBrand, species || currentSpecies)
    .map(s => ({ id: s.id, label: s.def, count: s.count })),
  swap: (updateFn, type, opts) => swap(updateFn, type, opts),
  catalog: () => buildCatalog(),
  productId,
  findById,
  openProduct,
  // instant: no exit motion — e.g. the bottom sheet was swiped away and has already left the screen
  closeModal: (instant) => closeProductModal(!!instant),
  t: (key) => tr(key)
};

// ===== Переключатель языка =====
function initLangMenu() {
  const langWrap = document.getElementById('lang');
  const langBtn = document.getElementById('langBtn');
  if (!langWrap || !langBtn) return;
  const items = () => Array.from(langWrap.querySelectorAll('#langMenu button'));
  const setOpen = (open, instant) => {
    langWrap.classList.toggle('is-instant', !!instant);
    langWrap.classList.toggle('is-open', open);
    langBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  };
  langBtn.addEventListener('click', e => {
    e.stopPropagation();
    const kb = e.detail === 0;
    const open = !langWrap.classList.contains('is-open');
    setOpen(open, kb);
    if (open && kb) {
      const cur = items().find(b => b.getAttribute('data-lang') === getLang()) || items()[0];
      if (cur) cur.focus();
    }
  });
  items().forEach(btn => {
    btn.addEventListener('click', e => {
      const kb = e.detail === 0;
      setLang(btn.getAttribute('data-lang'));
      setOpen(false, kb);
      if (kb) langBtn.focus();
    });
  });
  langWrap.addEventListener('keydown', e => {
    if (!langWrap.classList.contains('is-open')) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); setOpen(false, true); langBtn.focus(); return; }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      const list = items(), i = list.indexOf(document.activeElement);
      const n = e.key === 'ArrowDown' ? (i + 1) % list.length : (i - 1 + list.length) % list.length;
      list[n].focus();
    }
  });
  langWrap.addEventListener('focusout', e => {
    if (e.relatedTarget && !langWrap.contains(e.relatedTarget)) setOpen(false, true);
  });
  document.addEventListener('click', () => setOpen(false, false));
  const relabel = () => langBtn.setAttribute('aria-label', tr('a11y.lang') + ': ' + getLang().toUpperCase());
  relabel();
  LANG_HOOKS.push(relabel);
}

// ===== Каталог: вкладки брендов, фильтр вида, разделы, модалка =====
function initCatalog(initial) {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  const tabsWrap = document.getElementById('tabs');
  const tabs = Array.from(document.querySelectorAll('#tabs .tab'));
  const speciesWrap = document.getElementById('species');
  const spBtns = speciesWrap ? Array.from(speciesWrap.querySelectorAll('.species__btn')) : [];
  const nav = document.getElementById('catNav');
  const bar = document.getElementById('catalogBar');
  let brandGen = 0;
  let leaveAnims = [];

  const cardCount = () => RENDER_COUNT || grid.querySelectorAll('[data-id]').length;
  const announceCount = () => announce(tr('live.count', { n: cardCount() }) + (resultNote ? '. ' + resultNote : ''));

  function syncTabs() {
    tabs.forEach(t => {
      const on = t.getAttribute('data-brand') === currentBrand;
      t.classList.toggle('is-active', on);
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
    });
    const act = tabs.find(t => t.classList.contains('is-active'));
    if (act && act.id) grid.setAttribute('aria-labelledby', act.id);
  }
  function syncSpecies() {
    spBtns.forEach(b => {
      const on = (b.getAttribute('data-species') || 'all') === currentSpecies;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-checked', on ? 'true' : 'false');
      b.tabIndex = on ? 0 : -1;
    });
  }
  const cancelLeave = () => { leaveAnims.forEach(a => a.cancel()); leaveAnims = []; };

  // opts: {animate, updateHash, section, keyboard}
  function activateBrand(brand, opts) {
    opts = opts || {};
    if (!VALID_BRANDS.includes(brand)) return;
    const changed = currentBrand !== brand;
    if (!changed) {
      if (opts.section && opts.section !== currentSection) setSection(opts.section, { animate: opts.animate, updateHash: opts.updateHash });
      else if (opts.updateHash) setHashState();
      return;
    }
    currentBrand = brand;
    currentSection = opts.section || 'all';
    // выбранный вид пропал у нового бренда — возвращаемся к «Все»
    if (currentSpecies !== 'all' && countFor(brand, currentSpecies) === 0) currentSpecies = 'all';
    const g = ++brandGen;
    const useVT = !!opts.animate && vtAvailable();
    // Состояние вкладок + скольжение индикаторов. С View Transition — в конце обновления (swap → after),
    // иначе скольжение стартует во время «заморозки» кадров и выглядит прыжком.
    // The page tint glides from the tap (body[data-brand]); the grid keeps its own brand values until its new content
    // arrives (renderProducts sets #productsGrid[data-brand]), so this restyles the page around it, not the old grid.
    const paintTabs = () => {
      document.body.setAttribute('data-brand', currentBrand);
      syncTabs(); syncSpecies();
      placeIndicator(tabsWrap, 'tabs__indicator', !opts.animate);
      placeIndicator(speciesWrap, 'species__indicator', !opts.animate);
    };
    if (!useVT) paintTabs();
    let finished = false;
    const done = () => {
      if (g !== brandGen || finished) return;
      finished = true;
      const tail = opts.animate ? tailRecord() : null;
      renderProducts(currentBrand, getLang(), !!opts.animate);
      if (!useVT) placeIndicator(speciesWrap, 'species__indicator', !opts.animate);
      if (opts.updateHash) setHashState();
      if (!opts.keepScroll) scrollToResults(false);
      // a new brand shares no blocks with the old one: the old content has faded out, the new one rises in a
      // spring staircase, the chip row fades back in, ranges + footer glide to the new page height
      if (opts.animate && !useVT && sprOK()) {
        const units = screenUnits(grid), dy = tailMeasure(tail);
        enterUnits(units);
        if (nav && leaveAnims.length) NPSpring.enter(nav, { opacity: 0 }, [1, 0.3]);
        tailPlay(dy);
      }
      cancelLeave();
      announceCount();
    };
    if (useVT) {
      cancelLeave();
      swap(done, 'brand', { after: () => { if (g === brandGen) paintTabs(); } });
    } else if (opts.animate && typeof grid.animate === 'function' && !reduceMotion()) {
      // уход 150ms (только прозрачность), затем рендер и каскад; повторный клик перенацеливает — the fade that
      // is already running keeps going from where it is (no flash back to full opacity)
      if (!leaveAnims.length) {
        const els = [grid].concat(nav ? [nav] : []);
        els.forEach(el => leaveAnims.push(el.animate({ opacity: 0 }, { duration: 150, easing: EASE_OUT, fill: 'forwards' })));
      }
      leaveAnims[0].onfinish = done;
      if (leaveAnims[0].playState === 'finished') done();
      setTimeout(done, 400);   // запасной путь (фоновые вкладки не играют анимации)
    } else {
      cancelLeave();
      done();
    }
  }

  function setSpecies(sp, opts) {
    opts = opts || {};
    const btn = spBtns.find(b => (b.getAttribute('data-species') || 'all') === sp);
    if (!btn || btn.getAttribute('aria-disabled') === 'true' || sp === currentSpecies) return;
    currentSpecies = sp;
    const useVT = !!opts.animate && vtAvailable();
    const paintSpecies = () => { syncSpecies(); placeIndicator(speciesWrap, 'species__indicator', !opts.animate); };
    if (!useVT) paintSpecies();
    const update = () => { renderProducts(currentBrand, getLang(), !!opts.animate); setHashState(); announceCount(); };
    if (useVT) swap(update, 'species', { after: () => { if (currentSpecies === sp) paintSpecies(); } });
    else morphGrid(update, !!opts.animate);
  }

  // Раздел-фильтр: чип фильтрует выдачу (не якорь) и возвращает к началу сетки
  function setSection(id, opts) {
    opts = opts || {};
    const secs = sectionsFor(currentBrand, currentSpecies);
    const ok = id === 'all' || secs.some(s => s.id === id && s.count);
    if (!ok) return;
    if (id === currentSection) { scrollToResults(!!opts.animate); return; }
    const useVT = !!opts.animate && vtAvailable();
    const update = () => {
      currentSection = id;
      renderProducts(currentBrand, getLang(), !!opts.animate);
      if (opts.updateHash !== false) setHashState();
      // back to the start of the results at once: morphGrid compares screen positions before / after, so the
      // blocks on screen glide, rise or fade in place and the jump itself is never seen
      scrollToResults(false);
      announceCount();
    };
    if (useVT) swap(update, 'section');
    else morphGrid(update, !!opts.animate);
  }
  NPCtl.activateBrand = activateBrand;
  NPCtl.setSpecies = setSpecies;
  NPCtl.setSection = setSection;

  // Роуминг-табиндекс + стрелки/Home/End (с клавиатуры — мгновенно)
  function rovingKeys(items, isEnabled, onPick) {
    return (e) => {
      const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'];
      if (!keys.includes(e.key)) return;
      const list = (typeof items === 'function' ? items() : items).filter(isEnabled);
      if (!list.length) return;
      const i = list.indexOf(document.activeElement);
      let n;
      if (e.key === 'Home') n = 0;
      else if (e.key === 'End') n = list.length - 1;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + list.length) % list.length;
      else n = (i + 1) % list.length;
      e.preventDefault();
      list[n].focus();
      onPick(list[n]);
    };
  }

  if (tabsWrap) {
    tabsWrap.setAttribute('role', 'tablist');
    tabs.forEach(t => {
      t.setAttribute('role', 'tab');
      t.setAttribute('aria-controls', 'productsGrid');
      if (!t.id) t.id = 'tab-' + t.getAttribute('data-brand');
      t.addEventListener('click', e => activateBrand(t.getAttribute('data-brand'), { animate: e.detail !== 0, updateHash: true }));
    });
    tabsWrap.addEventListener('keydown', rovingKeys(tabs, () => true,
      t => activateBrand(t.getAttribute('data-brand'), { animate: false, updateHash: true, keepScroll: true })));
    grid.setAttribute('role', 'tabpanel');
  }
  if (speciesWrap) {
    speciesWrap.setAttribute('role', 'radiogroup');
    spBtns.forEach(b => {
      b.setAttribute('role', 'radio');
      b.addEventListener('click', e => {
        if (b.getAttribute('aria-disabled') === 'true') { e.preventDefault(); return; }
        setSpecies(b.getAttribute('data-species') || 'all', { animate: e.detail !== 0 });
      });
    });
    speciesWrap.addEventListener('keydown', rovingKeys(spBtns, b => b.getAttribute('aria-disabled') !== 'true',
      b => setSpecies(b.getAttribute('data-species') || 'all', { animate: false })));
  }
  // Чипы разделов: клик фильтрует; стрелки двигают фокус (Enter/Space — выбрать, мгновенно)
  if (nav) {
    nav.addEventListener('click', e => {
      if (e.target.closest('.cat-nav__up')) {
        if (bar) bar.scrollIntoView({ behavior: (reduceMotion() || e.detail === 0) ? 'auto' : 'smooth', block: 'start' });
        const t = tabsWrap && tabsWrap.querySelector('.tab.is-active');
        if (t) t.focus({ preventScroll: true });
        return;
      }
      const chip = e.target.closest('.cat-chip');
      if (!chip || !nav.contains(chip)) return;
      if (chip.getAttribute('aria-disabled') === 'true') { e.preventDefault(); return; }
      setSection(chip.getAttribute('data-sec'), { animate: e.detail !== 0 });
    });
    nav.addEventListener('keydown', rovingKeys(() => Array.from(nav.querySelectorAll('.cat-chip')),
      c => c.getAttribute('aria-disabled') !== 'true',
      c => {
        nav.querySelectorAll('.cat-chip').forEach(x => { x.tabIndex = x === c ? 0 : -1; });
        revealChip(c, true);
      }));
    nav.addEventListener('scroll', () => updateNavFades(), { capture: true, passive: true });
  }
  const result = document.getElementById('catResult');
  if (result) {
    result.addEventListener('click', e => {
      const b = e.target.closest('.cat-result__reset');
      if (b) setSection('all', { animate: e.detail !== 0 });
    });
  }

  // Scroll-spy для режима «Все» (rAF-троттлинг)
  let spyRaf = 0;
  window.addEventListener('scroll', () => {
    if (spyRaf) return;
    spyRaf = requestAnimationFrame(() => { spyRaf = 0; spySections(); });
  }, { passive: true });

  const relabel = () => {
    if (tabsWrap) tabsWrap.setAttribute('aria-label', tr('a11y.brands'));
    if (speciesWrap) speciesWrap.setAttribute('aria-label', tr('a11y.species'));
    const close = document.querySelector('#productModal .pmodal__close');
    if (close) close.setAttribute('aria-label', tr('a11y.close'));
    placeIndicators(true);
  };
  syncTabs(); syncSpecies(); relabel();
  LANG_HOOKS.push(relabel);

  // Высота липкого тулбара → --bar-h (лента разделов прилипает сразу под ним)
  // Пишем 0, если тулбар не липкий (≤720px он static) — иначе scroll-padding и лента съезжают вниз.
  // --chips-h: высота липкой ленты разделов (0, если скрыта) → входит в --sticky-offset (tokens.css).
  const setBarH = () => {
    const rs = document.documentElement.style;
    if (bar) rs.setProperty('--bar-h', (getComputedStyle(bar).position === 'sticky' ? bar.offsetHeight : 0) + 'px');
    if (nav) rs.setProperty('--chips-h', (!nav.hidden && getComputedStyle(nav).position === 'sticky' ? nav.offsetHeight : 0) + 'px');
  };
  setBarH();

  // Индикаторы: при ресайзе и после загрузки шрифтов — без анимации
  if ('ResizeObserver' in window) {
    let raf = 0;
    const ro = new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => { setBarH(); placeIndicators(true); updateNavFades(); });
    });
    if (tabsWrap) ro.observe(tabsWrap);
    if (speciesWrap) ro.observe(speciesWrap);
    if (nav) ro.observe(nav);
    if (bar) ro.observe(bar);
  } else {
    window.addEventListener('resize', () => { setBarH(); placeIndicators(true); updateNavFades(); });
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { setBarH(); placeIndicators(true); });

  // Открытие карточки товара (мышь / Enter / Space); кнопки внутри карточки (избранное) не открывают модалку
  const openFromCard = (card, keyboard) => {
    const pid = +card.getAttribute('data-pid');
    const item = MODAL_ITEMS[pid];
    if (!item) return;
    openProductModal(item, getLang(), MODAL_KEYS[pid], { id: card.getAttribute('data-id'), brand: currentBrand, card, keyboard });
  };
  grid.addEventListener('click', e => {
    const sa = e.target.closest('.shelf-all');
    if (sa) { toggleShelf(sa); return; }
    const cp = e.target.closest('[data-coat-pick]');
    if (cp) { pickCoat(cp); return; }
    const x = e.target.closest('.cat-xlink');
    if (x) { setSection(x.getAttribute('data-sec'), { animate: e.detail !== 0 }); return; }
    const card = e.target.closest('[data-pid]');
    if (!card) return;
    const ctl = e.target.closest('button, a, input, select, textarea, .product__actions');
    if (ctl && card.contains(ctl) && ctl !== card && !ctl.classList.contains('product__open')) return;
    openFromCard(card, e.detail === 0);
  });
  grid.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('[data-pid]');
    if (!card || e.target !== card) return;
    e.preventDefault();
    openFromCard(card, true);
  });

  // Desktop: product cards do NOT lean toward the cursor (client: no tilt on mouse move). Only Tauro bottles lean their
  // image — not .tpl-bottle__img, which floats (4.6s) on its own transform. NPSpring.tilt listens to fine pointers only
  // and goes flat while the page scrolls. Bottles also get the spring press (rows on phones, columns on desktop).
  if (window.NPSpring) {
    NPSpring.press.add('.tpl-bottle');
    NPSpring.tilt(grid, '.tpl-bottle__img img', 8);   // ±4° at the edges
  }

  // Прямые ссылки после первого рендера
  window.addEventListener('hashchange', () => {
    const h = parseHash();
    if (h.brand && h.brand !== currentBrand) activateBrand(h.brand, { animate: true, updateHash: false, section: h.sec });
    else if (h.sec && h.sec !== currentSection) setSection(h.sec, { animate: true, updateHash: false });
    if (h.p) openProduct(h.p);
  });
  if (initial.p) openProduct(initial.p);
}

function initModal() {
  const modal = document.getElementById('productModal');
  if (!modal) return;
  modal.inert = true;
  // the zoom from the card: a slightly underdamped spring (a big surface — no visible bounce, but alive)
  if (window.NPSpring && NPSpring.ok()) {
    const sp = NPSpring.ease(0.86, 0.44);
    modal.style.setProperty('--pm-spring', sp.easing);
    modal.style.setProperty('--pm-spring-dur', sp.duration + 'ms');
  }
  modal.addEventListener('click', e => { if (e.target.closest('[data-close]')) closeProductModal(e.detail === 0); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && modalState === 'open') { e.preventDefault(); closeProductModal(true); return; }
    trapModalFocus(e);
  });
}

// ===== Фоновый слайдер на главной (мягкое «стирание», стрелки, пауза) =====
function initHeroSlider() {
  const heroBg = document.getElementById('heroBg');
  if (!heroBg) return;
  const slides = Array.from(heroBg.querySelectorAll('.hero-bg__slide'));
  if (!slides.length) return;
  const hero = heroBg.closest('section') || heroBg.parentElement;
  const reduce = reduceMotion();
  let cur = 0, timer = null, gen = 0;
  let paused = reduce;          // без автопрокрутки при prefers-reduced-motion
  let hovered = false, offscreen = false;
  slides.forEach((s, i) => { s.style.zIndex = i === 0 ? '1' : '0'; });

  function settle() {
    slides.forEach((s, i) => {
      s.style.transition = 'none';
      if (i === cur) s.style.clipPath = 'inset(0 0 0 0)';
      s.style.zIndex = i === cur ? '1' : '0';
    });
  }
  // Главная (.hero--home): мягкий кроссфейд 1.04→1 через WAAPI — прерываемый: новый слайд проявляется
  // поверх текущей картинки (незавершённый слайд фиксирует свою прозрачность, а не «прыгает» до 1)
  const fadeMode = !!(hero && hero.classList.contains('hero--home'));
  let fadeAnim = null;
  function fadeTo(n, instant) {
    const g = ++gen;
    const incoming = slides[n];
    if (fadeAnim) {
      if (fadeAnim.playState === 'running') { try { fadeAnim.commitStyles(); } catch (e) { /* not rendered */ } }
      fadeAnim.cancel();
      fadeAnim = null;
    }
    cur = n;
    const clear = () => slides.forEach((s, i) => {
      s.style.transition = 'none';
      s.style.zIndex = i === cur ? '1' : '0';
      s.style.opacity = ''; s.style.transform = '';
    });
    if (instant || reduce || typeof incoming.animate !== 'function') { clear(); return; }
    const top = Math.max.apply(null, slides.map(s => +s.style.zIndex || 0));
    const from = parseFloat(incoming.style.opacity);
    incoming.style.opacity = ''; incoming.style.transform = '';
    incoming.style.zIndex = String(top + 1);
    fadeAnim = incoming.animate(
      [{ opacity: isNaN(from) ? 0 : from, transform: 'scale(1.04)' }, { opacity: 1, transform: 'none' }],
      { duration: 600, easing: EASE_OUT, fill: 'both' });
    const a = fadeAnim;
    a.onfinish = () => { if (g !== gen || a !== fadeAnim) return; clear(); a.cancel(); fadeAnim = null; };
  }
  function wipeTo(n, dir, instant) {
    if (n === cur || !slides[n]) return;
    if (fadeMode) { fadeTo(n, instant); return; }
    settle();   // прерываем незавершённое стирание
    const g = ++gen;
    const incoming = slides[n], prev = cur;
    cur = n;
    if (instant || reduce) { settle(); return; }
    incoming.style.zIndex = '2';
    incoming.style.clipPath = dir === 'prev' ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)';
    void incoming.offsetWidth; // reflow, чтобы переход сработал
    incoming.style.transition = 'clip-path 1.4s var(--ease-in-out, ease-in-out)';
    incoming.style.clipPath = 'inset(0 0 0 0)';
    setTimeout(() => { if (g !== gen) return; slides[prev].style.zIndex = '0'; incoming.style.zIndex = '1'; }, 1450);
  }
  const next = (instant) => wipeTo((cur + 1) % slides.length, 'next', instant);
  const prev = (instant) => wipeTo((cur - 1 + slides.length) % slides.length, 'prev', instant);

  const running = () => slides.length > 1 && !paused && !hovered && !offscreen && !document.hidden;
  function sync() {
    clearInterval(timer);
    timer = running() ? setInterval(() => next(false), 7000) : null;
  }

  // Доступность: карусель + кнопка паузы (создаём здесь, index.html не меняем)
  if (hero) {
    hero.setAttribute('aria-roledescription', tr('hero.carousel'));
    hero.setAttribute('aria-label', tr('hero.label'));
    if (!hero.getAttribute('role')) hero.setAttribute('role', 'region');
  }
  let toggle = null;
  const ICON_PAUSE = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><rect x="3.5" y="2.5" width="3" height="11" rx="1" fill="currentColor"/><rect x="9.5" y="2.5" width="3" height="11" rx="1" fill="currentColor"/></svg>';
  const ICON_PLAY = '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M4.5 2.8v10.4a.6.6 0 0 0 .9.5l8.2-5.2a.6.6 0 0 0 0-1L5.4 2.3a.6.6 0 0 0-.9.5z" fill="currentColor"/></svg>';
  const relabel = () => {
    if (hero) {
      hero.setAttribute('aria-roledescription', tr('hero.carousel'));
      hero.setAttribute('aria-label', tr('hero.label'));
    }
    if (!toggle) return;
    toggle.innerHTML = paused ? ICON_PLAY : ICON_PAUSE;
    toggle.setAttribute('aria-label', tr(paused ? 'hero.play' : 'hero.pause'));
    toggle.classList.toggle('is-paused', paused);
  };
  if (slides.length > 1 && hero) {
    toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'hero-bg__toggle';
    toggle.id = 'heroToggle';
    const nextBtnEl = document.getElementById('heroNext');
    if (nextBtnEl && nextBtnEl.parentNode) nextBtnEl.parentNode.insertBefore(toggle, nextBtnEl.nextSibling);
    else hero.appendChild(toggle);
    toggle.addEventListener('click', () => { paused = !paused; relabel(); sync(); });
  }
  relabel();
  LANG_HOOKS.push(relabel);

  const prevBtn = document.getElementById('heroPrev');
  const nextBtn = document.getElementById('heroNext');
  if (prevBtn) prevBtn.addEventListener('click', e => { prev(e.detail === 0); sync(); });
  if (nextBtn) nextBtn.addEventListener('click', e => { next(e.detail === 0); sync(); });
  if (hero) {
    hero.addEventListener('keydown', e => {
      if (e.target.closest('input, textarea, select')) return;
      if (e.key === 'ArrowLeft') { e.preventDefault(); prev(true); sync(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); next(true); sync(); }
    });
    heroBg.addEventListener('mouseenter', () => { hovered = true; sync(); });
    heroBg.addEventListener('mouseleave', () => { hovered = false; sync(); });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(entries => { offscreen = !entries[0].isIntersecting; sync(); }, { threshold: 0.05 }).observe(hero);
    }
  }
  document.addEventListener('visibilitychange', sync);
  sync();
}

// ===== Инициализация =====
document.addEventListener('DOMContentLoaded', () => {
  const lang = getLang();
  // Бренд из адреса выбираем ДО первого рендера (#brand=tpl, #tpl, #p=<id>)
  const initial = parseHash();
  if (initial.brand) currentBrand = initial.brand;
  else if (initial.p) { const f = findById(initial.p); if (f) currentBrand = f.brand; }
  if (initial.sec && initial.brand) currentSection = initial.sec;   // проверяется при рендере
  if (document.getElementById('productsGrid')) document.body.setAttribute('data-brand', currentBrand);

  applyTranslations(lang);

  initLangMenu();

  // --- Бургер-меню ---
  const burger = document.getElementById('burger');
  const nav = document.getElementById('nav');
  if (burger && nav) {
    burger.addEventListener('click', () => {
      burger.classList.toggle('is-open');
      nav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', nav.classList.contains('is-open') ? 'true' : 'false');
    });
    nav.querySelectorAll('.nav__link').forEach(link => {
      link.addEventListener('click', () => {
        burger.classList.remove('is-open');
        nav.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  initModal();
  initCatalog(initial);

  // --- Форма обратной связи (демо, без отправки на сервер) ---
  const form = document.getElementById('contactForm');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const ok = document.getElementById('formOk');
      if (ok) ok.hidden = false;
      form.reset();
    });
  }

  initHeroSlider();

  // --- Вкладки «О бренде» на главной ---
  const brandTabs = Array.from(document.querySelectorAll('.brand-tab'));
  if (brandTabs.length) {
    const panels = document.querySelectorAll('.brand-panel');
    brandTabs.forEach(t => t.addEventListener('click', () => {
      brandTabs.forEach(x => x.classList.remove('is-active'));
      panels.forEach(p => p.classList.remove('is-active'));
      t.classList.add('is-active');
      const name = t.getAttribute('data-tab');
      const panel = document.querySelector('.brand-panel[data-panel="' + name + '"]');
      if (panel) panel.classList.add('is-active');
    }));
  }

  // --- Парящие фото товаров в фоне ---
  initFloaties();

  // --- Анимация перехода между страницами (шторка) ---
  initPageTransition();

  // --- Год в подвале ---
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  emit('np:ready', {});

  // Первый кадр отрисован без переходов (html.is-booting) — дальше включаем их
  const booted = () => document.documentElement.classList.remove('is-booting');
  requestAnimationFrame(() => requestAnimationFrame(booted));
  setTimeout(booted, 600);   // фоновая вкладка: rAF не идёт
});
