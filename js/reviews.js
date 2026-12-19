// ===== Страница «Отзывы» (reviews.html): истории владельцев, фото до/после, фильтры, просмотр фото =====
// Подключается после translations.js и ДО main.js: тексты страницы добавляются в TRANSLATIONS, и main.js сам
// переводит всё с data-i18n (и заголовок вкладки — meta.title). Отзывы рисуются здесь и перерисовываются при смене языка.
// Тексты отзывов — как их написали владельцы (orig); на другом языке показываем перевод и даём открыть оригинал.
(function () {
  'use strict';

  const UI = {
    az: {
      'meta.title': "Rəylər — Nature's Protection Azərbaycan: sahiblərin real nəticələri",
      'meta.description': "Nature's Protection ilə qidalanan pişik və itlərin sahiblərinin rəyləri: göz yaşı izləri, tük, dəri və iştah — əvvəl və sonra fotoları.",
      'rv.back': '← Ana səhifə',
      'rv.eyebrow': 'Real nəticələr',
      'rv.title': 'Sahiblər nə deyir',
      'rv.lead': 'Bu fotoları və sözləri bizə müştərilərimiz özləri göndəriblər — Instagram-da və mesajlarda. Ən çox yazırlar ki, göz altındakı izlər yox olur, tük ağappaq olur, heyvan iştahla yeyir.',
      'rv.pets': 'Sahiblərin öz fotoları',
      'rv.toBa': 'Əvvəl və sonra',
      'rv.toWall': 'Rəyləri oxuyun',
      'rv.baTag': 'Əvvəl → Sonra',
      'rv.baTitle': 'Fərq fotolarda görünür',
      'rv.baLead': 'Sahiblərin göndərdiyi fotolardan hazırlanmış kollajlar. Böyütmək üçün fotoya toxunun.',
      'rv.before': 'Əvvəl', 'rv.after': 'Sonra',
      'rv.spotTag': 'Milky-nin hekayəsi',
      'rv.spotProduct': 'Rəydəki qida',
      'rv.spotLink': 'Kataloqda baxın',
      'rv.wallTag': 'Rəylər',
      'rv.wallTitle': 'Müştərilərimizin sözləri',
      'rv.f.all': 'Hamısı', 'rv.f.tears': 'Göz yaşı izləri', 'rv.f.coat': 'Dəri və tük', 'rv.f.appetite': 'İştah', 'rv.f.allergy': 'Allergiya',
      'rv.src.post': 'Instagram paylaşımı', 'rv.src.comment': 'Instagram şərhi', 'rv.src.dm': 'Instagram Direct',
      'rv.dm': 'Direct-də mesaj',
      'rv.translated': 'Tərcümə', 'rv.showOrig': 'Orijinalı göstər', 'rv.showTr': 'Tərcüməni göstər',
      'rv.tlTag': 'Nə vaxt',
      'rv.tlTitle': 'Nəticə nə vaxt görünür',
      'rv.tlNote': 'Sahiblərin öz sözlərinə görə. Hər heyvan fərdidir — nəticənin vaxtı fərqli ola bilər.',
      'rv.tlRead': 'Rəyi oxuyun',
      'rv.ctaTitle': 'Sizin heyvanınız üçün də uyğun qidanı seçək',
      'rv.ctaText': 'Qida seçimində bir neçə suala cavab verin və ya bizə WhatsApp-da yazın — məsləhət verək.',
      'rv.ctaFinder': 'Qidanı seçin', 'rv.ctaCatalog': 'Kataloqa baxın', 'rv.ctaWa': 'WhatsApp-da yazın',
      'rv.shareTitle': 'Sizdə də nəticə var?',
      'rv.shareText': 'Əvvəl və sonra fotolarını Instagram-da @natures_protection_az ilə paylaşın — ən yaxşı hekayələri burada dərc edəcəyik.',
      'rv.shareBtn': 'Instagram-da paylaşın',
      'rv.close': 'Bağla', 'rv.prev': 'Əvvəlki foto', 'rv.next': 'Növbəti foto', 'rv.zoom': 'Fotonu böyüt'
    },
    ru: {
      'meta.title': "Отзывы — Nature's Protection Азербайджан: реальные результаты владельцев",
      'meta.description': "Отзывы владельцев кошек и собак, которые едят Nature's Protection: слёзные дорожки, шерсть, кожа и аппетит — фото до и после.",
      'rv.back': '← Главная',
      'rv.eyebrow': 'Реальные результаты',
      'rv.title': 'Что говорят владельцы',
      'rv.lead': 'Эти фото и слова нам прислали сами клиенты — в Instagram и в сообщениях. Чаще всего пишут, что уходят пятна под глазами, шерсть становится белоснежной, а питомец ест с аппетитом.',
      'rv.pets': 'Фото самих владельцев',
      'rv.toBa': 'До и после',
      'rv.toWall': 'Читать отзывы',
      'rv.baTag': 'До → После',
      'rv.baTitle': 'Разница видна на фото',
      'rv.baLead': 'Коллажи из фото, которые прислали владельцы. Нажмите на фото, чтобы увеличить.',
      'rv.before': 'До', 'rv.after': 'После',
      'rv.spotTag': 'История Milky',
      'rv.spotProduct': 'Корм из отзыва',
      'rv.spotLink': 'Смотреть в каталоге',
      'rv.wallTag': 'Отзывы',
      'rv.wallTitle': 'Слова наших клиентов',
      'rv.f.all': 'Все', 'rv.f.tears': 'Слёзные дорожки', 'rv.f.coat': 'Кожа и шерсть', 'rv.f.appetite': 'Аппетит', 'rv.f.allergy': 'Аллергия',
      'rv.src.post': 'Пост в Instagram', 'rv.src.comment': 'Комментарий в Instagram', 'rv.src.dm': 'Instagram Direct',
      'rv.dm': 'Сообщение в Direct',
      'rv.translated': 'Перевод', 'rv.showOrig': 'Показать оригинал', 'rv.showTr': 'Показать перевод',
      'rv.tlTag': 'Сроки',
      'rv.tlTitle': 'Через сколько виден результат',
      'rv.tlNote': 'По словам самих владельцев. Каждый питомец индивидуален — сроки могут отличаться.',
      'rv.tlRead': 'Читать отзыв',
      'rv.ctaTitle': 'Подберём корм и для вашего питомца',
      'rv.ctaText': 'Ответьте на несколько вопросов в подборе корма или напишите нам в WhatsApp — подскажем.',
      'rv.ctaFinder': 'Подобрать корм', 'rv.ctaCatalog': 'Смотреть каталог', 'rv.ctaWa': 'Написать в WhatsApp',
      'rv.shareTitle': 'У вас тоже есть результат?',
      'rv.shareText': 'Выложите фото до и после в Instagram с отметкой @natures_protection_az — лучшие истории опубликуем здесь.',
      'rv.shareBtn': 'Поделиться в Instagram',
      'rv.close': 'Закрыть', 'rv.prev': 'Предыдущее фото', 'rv.next': 'Следующее фото', 'rv.zoom': 'Увеличить фото'
    },
    en: {
      'meta.title': "Reviews — Nature's Protection Azerbaijan: real results from pet owners",
      'meta.description': "Reviews from owners of cats and dogs fed Nature's Protection: tear stains, coat, skin and appetite — before and after photos.",
      'rv.back': '← Home',
      'rv.eyebrow': 'Real results',
      'rv.title': 'What owners say',
      'rv.lead': 'These photos and words were sent to us by our customers themselves — on Instagram and in messages. What they mention most: the stains under the eyes fade, the coat turns snow-white and pets eat with appetite.',
      'rv.pets': 'Photos from the owners themselves',
      'rv.toBa': 'Before and after',
      'rv.toWall': 'Read the reviews',
      'rv.baTag': 'Before → After',
      'rv.baTitle': 'You can see the difference',
      'rv.baLead': 'Collages made from photos the owners sent us. Tap a photo to enlarge it.',
      'rv.before': 'Before', 'rv.after': 'After',
      'rv.spotTag': "Milky's story",
      'rv.spotProduct': 'The food in this review',
      'rv.spotLink': 'See it in the catalog',
      'rv.wallTag': 'Reviews',
      'rv.wallTitle': 'In our customers’ words',
      'rv.f.all': 'All', 'rv.f.tears': 'Tear stains', 'rv.f.coat': 'Skin & coat', 'rv.f.appetite': 'Appetite', 'rv.f.allergy': 'Allergy',
      'rv.src.post': 'Instagram post', 'rv.src.comment': 'Instagram comment', 'rv.src.dm': 'Instagram Direct',
      'rv.dm': 'Direct message',
      'rv.translated': 'Translation', 'rv.showOrig': 'Show original', 'rv.showTr': 'Show translation',
      'rv.tlTag': 'Timing',
      'rv.tlTitle': 'How soon owners see results',
      'rv.tlNote': 'In the owners’ own words. Every pet is different — timing may vary.',
      'rv.tlRead': 'Read the review',
      'rv.ctaTitle': "Let's find the right food for your pet too",
      'rv.ctaText': 'Answer a few questions in the food finder or message us on WhatsApp — we will help you choose.',
      'rv.ctaFinder': 'Find the food', 'rv.ctaCatalog': 'Browse the catalog', 'rv.ctaWa': 'Message on WhatsApp',
      'rv.shareTitle': 'Seen a result too?',
      'rv.shareText': 'Share your before and after photos on Instagram and tag @natures_protection_az — we will publish the best stories here.',
      'rv.shareBtn': 'Share on Instagram',
      'rv.close': 'Close', 'rv.prev': 'Previous photo', 'rv.next': 'Next photo', 'rv.zoom': 'Enlarge photo'
    }
  };
  if (typeof TRANSLATIONS !== 'undefined') Object.keys(UI).forEach(l => { if (TRANSLATIONS[l]) Object.assign(TRANSLATIONS[l], UI[l]); });

  const IMG = 'assets/reviews/';
  // Коллажи до/после (фото владельцев, оформленные с логотипом)
  const BA = [
    { img: 'ba-spitz-face.webp', w: 1100, h: 976, tags: ['tears'],
      cap: { az: 'Göz altındakı qəhvəyi izlər getdi', ru: 'Ушли коричневые пятна под глазами', en: 'The brown stains under the eyes are gone' } },
    { img: 'ba-maltese-profile.webp', w: 1100, h: 1085, tags: ['tears'],
      cap: { az: 'Göz yaşı izləri yox oldu', ru: 'Слёзные дорожки исчезли', en: 'The tear stains have disappeared' } },
    { img: 'ba-maltese-face.webp', w: 1100, h: 1056, tags: ['coat'],
      cap: { az: 'Tük yenidən ağappaqdır', ru: 'Шерсть снова белоснежная', en: 'The coat is snow-white again' } }
  ];
  // Отзывы. orig — язык, на котором написал владелец; text — оригинал и переводы
  const REVIEWS = [
    { id: 'milky', spot: true, src: 'comment', author: '@milky__maltese', pet: 'Milky', tags: ['tears', 'appetite'], orig: 'ru',
      img: { src: 'ba-milky.webp', w: 1100, h: 880, ba: true },
      text: {
        ru: 'Лучший корм 😍 Мы так рады, что нашли вас. С Nature’s Protection мы обрели белоснежные глазки, крепкое здоровье и хороший аппетит. Любим вас ❤️💘',
        az: 'Ən yaxşı yem 😍 Sizi tapdığımıza çox şadıq. Nature’s Protection ilə ağappaq gözlərə, möhkəm sağlamlığa və yaxşı iştahaya qovuşduq. Sizi sevirik ❤️💘',
        en: 'The best food 😍 We are so happy we found you. With Nature’s Protection we got snow-white eyes, strong health and a good appetite. We love you ❤️💘'
      } },
    { id: 'oddie', src: 'comment', author: '@marshmallow_oddie', tags: ['tears', 'allergy'], orig: 'ru',
      text: {
        ru: 'Aww, да, спасибо вам, что завезли такой шикарный корм в Азербайджан. Ну очень долго мучалась со слёзными дорожками 🥺 Я очень рада, что с вашей помощью мы смогли избавиться от пищевой аллергии 😍❤️🙏 ЛЮБИМ',
        az: 'Aww, belə əla yemi Azərbaycana gətirdiyiniz üçün çox sağ olun. Göz yaşı izləri ilə çox uzun müddət əziyyət çəkdim 🥺 Sizin köməyinizlə qida allergiyasından xilas ola bildiyimiz üçün çox şadam 😍❤️🙏 SEVİRİK',
        en: 'Aww, thank you so much for bringing such amazing food to Azerbaijan. I struggled with tear stains for a very long time 🥺 I am so happy that with your help we got rid of the food allergy 😍❤️🙏 LOVE IT'
      } },
    { id: 'leo', src: 'post', author: '@prince_leo___', pet: 'Leo', tags: ['tears'], orig: 'az', time: '2m',
      img: { src: 'leo-after.webp', w: 1320, h: 356 },   // на фото уже написано «After»
      text: {
        az: 'Eziz dostlarimiz, uzun zaman idi shekil paylashmaq bele istemirdim. Leomun gozunun altinda ele kolge yoxsa leke deyim bilmirem cox meyus edirdi meni. Baxmayaraq Leom ilk gunden @natures_protection_az ile qidalanirdi. Amma gizlin nelerse yeyirdi ushaqlar ezizleyirdi 😜. Artiq 2 aydir ancaq @natures_protection_az, bashga hec bir yem. Bu da netice. Cox xosbextem. Teshekkur edirik @natures_protection_az 🙏 Cox sag olun keyfiyyete gore 🙏',
        ru: 'Дорогие друзья, мне давно даже не хотелось выкладывать фото. Под глазами у Лео было то ли тень, то ли пятна — не знаю, как назвать, но меня это очень расстраивало. Хотя Лео с первого дня ел @natures_protection_az, дети тайком подкармливали его чем-то ещё 😜. Уже 2 месяца — только @natures_protection_az и никакого другого корма. И вот результат. Какое счастье! Спасибо, @natures_protection_az 🙏 Большое спасибо за качество 🙏',
        en: 'Dear friends, for a long time I did not even want to share photos. Leo had something under his eyes — a shadow or stains, I am not sure what to call it — and it really upset me. Leo had been eating @natures_protection_az from day one, but the kids secretly treated him to other things 😜. For 2 months now it has been only @natures_protection_az, no other food. And this is the result. So happy! Thank you, @natures_protection_az 🙏 Thank you so much for the quality 🙏'
      } },
    { id: 'spitz', src: 'dm', tags: ['tears', 'coat'], orig: 'ru', time: '3m',
      img: { src: 'dm-spitz.webp', w: 536, h: 570, ba: true },
      text: {
        ru: 'Здравствуйте, хотела бы вам сказать большое спасибо 😍 Всего за 3 месяца такой клёвый результат!!',
        az: 'Salam, sizə böyük təşəkkür etmək istəyirdim 😍 Cəmi 3 ayda belə əla nəticə!!',
        en: 'Hello, I wanted to say a big thank you 😍 Such a great result in just 3 months!!'
      } },
    { id: 'appetite', src: 'dm', tags: ['appetite'], orig: 'ru',
      text: {
        ru: 'Ваш метод просто бомба, сработал 😍😍😍 Я так рада. Он в миске вообще не видит еду, а как только я даю ему корм — как обжорка, кушает всё до последнего, ему так нравится и просит добавку, но я не даю 😄 Так к корму он никогда не бегал. Отличный продукт ❤️ Я обязательно поделюсь в сторис',
        az: 'Metodunuz sadəcə bomba kimi işlədi 😍😍😍 Çox şadam. Qabındakı yeməyi heç görmür, amma yemi verən kimi acgöz kimi sonuna qədər yeyir, çox xoşuna gəlir, əlavə istəyir, amma vermirəm 😄 Yemə heç vaxt belə qaçmırdı. Əla məhsuldur ❤️ Mütləq storisdə paylaşacağam',
        en: 'Your method worked like a bomb 😍😍😍 I am so happy. He ignores the food in his bowl, but as soon as I give him this food he eats every last bit like a little glutton — he loves it and asks for more, but I do not give in 😄 He never ran to his food like this. Great product ❤️ I will definitely share it in my stories'
      } },
    { id: 'terrier', src: 'dm', tags: ['coat'], orig: 'ru', time: '45d',
      img: { src: 'dm-terrier.webp', w: 500, h: 305 },
      text: {
        ru: 'Здравствуйте! Мы продолжаем нашу эстафету 😱 На 45-й день всё чисто!! У него никогда так не было! Спасибо вам большое! Супер корм! Пожалуйста, не переставайте доставлять его в Баку',
        az: 'Salam! Estafetimizi davam etdiririk 😱 45-ci gün hər şey təmizdir!! Onda heç vaxt belə olmamışdı! Çox sağ olun! Super yem! Xahiş edirik, onu Bakıya gətirməyi dayandırmayın',
        en: 'Hello! We are continuing our relay 😱 On day 45 everything is clear!! He has never been like this! Thank you so much! Super food! Please do not stop bringing it to Baku'
      } }
  ];
  // Сроки из самих отзывов
  const TIMELINE = [
    { id: 'terrier', n: '45', unit: { az: 'gün', ru: 'дней', en: 'days' },
      q: { az: '«45-ci gün hər şey təmizdir!»', ru: '«На 45-й день всё чисто!»', en: '“On day 45 everything is clear!”' } },
    { id: 'leo', n: '2', unit: { az: 'ay', ru: 'месяца', en: 'months' },
      q: { az: '«2 aydır yalnız Nature’s Protection. Bu da nəticə»', ru: '«2 месяца только Nature’s Protection. И вот результат»', en: '“2 months of only Nature’s Protection. And this is the result”' } },
    { id: 'spitz', n: '3', unit: { az: 'ay', ru: 'месяца', en: 'months' },
      q: { az: '«Cəmi 3 ayda belə əla nəticə!»', ru: '«Всего за 3 месяца такой клёвый результат!»', en: '“Such a great result in just 3 months!”' } }
  ];
  const FILTERS = ['all', 'tears', 'coat', 'appetite'];

  const lang = () => (window.NP && NP.lang ? NP.lang() : (document.documentElement.lang || 'az'));
  const t = k => { const l = lang(); return (UI[l] && UI[l][k]) || UI.ru[k] || ''; };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const hl = s => esc(s).replace(/@natures_protection_az/g, '<b class="rv-at">@natures_protection_az</b>');
  const showOrig = new Set();   // карточки, где открыт оригинал
  let filter = 'all';
  const ICON = {
    ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" class="f"/></svg>',
    dm: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 3 10.2 13.8M21 3l-6.8 18-4-7.2L3 9.8z"/></svg>',
    quote: '<svg viewBox="0 0 48 36" aria-hidden="true"><path d="M0 36V22.6C0 9.9 6.6 2.4 19.7 0l2 5.1C14.8 7 11.3 11.2 11 17.6h9.2V36zm27.6 0V22.6C27.6 9.9 34.2 2.4 47.3 0l2 5.1c-6.9 1.9-10.4 6.1-10.7 12.5h9.2V36z"/></svg>',
    zoom: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
  };

  // ---------- Фото для просмотра (лайтбокс): все снимки страницы по порядку ----------
  function gallery() {
    const l = lang();
    return BA.map(b => ({ src: IMG + b.img, cap: b.cap[l] || b.cap.ru }))
      .concat(REVIEWS.filter(r => r.img).map(r => ({ src: IMG + r.img.src, cap: r.author || t('rv.dm') })));
  }
  const zoomBtn = (src, alt, w, h, extra) =>
    `<button type="button" class="rv-zoom${extra ? ' ' + extra : ''}" data-zoom="${IMG + src}" aria-label="${esc(t('rv.zoom'))}: ${esc(alt)}">` +
    `<img src="${IMG + src}" alt="${esc(alt)}" width="${w}" height="${h}" loading="lazy" decoding="async"><span class="rv-zoom__ico">${ICON.zoom}</span></button>`;

  // ---------- Карточка отзыва ----------
  function textBlock(r) {
    const l = lang();
    const own = l === r.orig;
    const o = !own && showOrig.has(r.id);
    const body = o ? r.text[r.orig] : (r.text[l] || r.text[r.orig]);
    return `<blockquote class="rv-quote__text"${o ? ` lang="${r.orig}"` : ''}><p>${hl(body)}</p></blockquote>` +
      (own ? '' : `<div class="rv-tr"><span class="rv-tr__lbl">${esc(o ? '' : t('rv.translated'))}</span>` +
        `<button type="button" class="rv-tr__btn" data-orig="${r.id}" aria-pressed="${o}">${esc(t(o ? 'rv.showTr' : 'rv.showOrig'))}</button></div>`);
  }
  function meta(r) {
    const ico = r.src === 'dm' ? ICON.dm : ICON.ig;
    const who = r.author ? esc(r.author) : esc(t('rv.dm'));
    const initial = r.pet ? r.pet[0] : (r.author ? r.author.replace(/[^a-z]/gi, '')[0].toUpperCase() : '');
    return `<div class="rv-meta"><span class="rv-meta__av${initial ? '' : ' rv-meta__av--ico'}" aria-hidden="true">${initial || ico}</span>` +
      `<span class="rv-meta__who"><b>${who}</b><span class="rv-meta__src">${initial ? ico : ''}${esc(t('rv.src.' + r.src))}</span></span></div>`;
  }
  const tagsHtml = r => `<ul class="rv-tags">${r.tags.map(k => `<li class="rv-tag rv-tag--${k}">${esc(t('rv.f.' + k))}</li>`).join('')}</ul>`;
  function card(r) {
    const media = r.img ? `<div class="rv-card__media${r.img.label ? ' rv-card__media--label' : ''}">${zoomBtn(r.img.src, r.author || t('rv.dm'), r.img.w, r.img.h)}` +
      (r.img.label ? `<span class="rv-badge rv-badge--after">${esc(t('rv.after'))}</span>` : '') + `</div>` : '';
    return `<article class="rv-card${r.img ? ' rv-card--photo' : ''}" id="rv-${r.id}" data-tags="${r.tags.join(' ')}">` +
      media + `<div class="rv-card__body"><span class="rv-card__q" aria-hidden="true">${ICON.quote}</span>` +
      textBlock(r) + `<div class="rv-card__foot">${meta(r)}${tagsHtml(r)}</div></div></article>`;
  }

  // ---------- Разделы ----------
  function renderBA() {
    const box = document.getElementById('rvBa'); if (!box) return;
    const l = lang();
    box.innerHTML = BA.map((b, i) => `<figure class="rv-ba rv-reveal" style="--i:${i}">` +
      `<div class="rv-ba__img">${zoomBtn(b.img, b.cap[l] || b.cap.ru, b.w, b.h)}` +
      `<span class="rv-badge rv-badge--before">${esc(t('rv.before'))}</span><span class="rv-badge rv-badge--after">${esc(t('rv.after'))}</span></div>` +
      `<figcaption class="rv-ba__cap">${tagsHtml(b)}<span>${esc(b.cap[l] || b.cap.ru)}</span></figcaption></figure>`).join('');
  }
  function renderSpot() {
    const box = document.getElementById('rvSpot'); if (!box) return;
    const r = REVIEWS.find(x => x.spot);
    // на коллаже Milky уже написано «before / after» — свои метки не ставим
    box.innerHTML = `<div class="rv-spot__media rv-reveal">${zoomBtn(r.img.src, 'Milky', r.img.w, r.img.h)}</div>` +
      `<div class="rv-spot__body rv-reveal" id="rv-${r.id}" data-tags="${r.tags.join(' ')}"><span class="section__tag">${esc(t('rv.spotTag'))}</span>` +
      `<span class="rv-card__q rv-card__q--big" aria-hidden="true">${ICON.quote}</span>${textBlock(r)}` +
      `<div class="rv-card__foot">${meta(r)}${tagsHtml(r)}</div>` +
      `<a class="rv-prod" href="products.html#brand=np"><img src="assets/products/dog-wd-adult-whitefish.webp" alt="" width="495" height="700" loading="lazy">` +
      `<span><small>${esc(t('rv.spotProduct'))}</small><b>Superior Care White Dogs</b><em>${esc(t('rv.spotLink'))} ${ICON.arrow}</em></span></a></div>`;
  }
  function renderWall() {
    const chips = document.getElementById('rvFilters');
    const wall = document.getElementById('rvWall'); if (!wall) return;
    const list = REVIEWS.filter(r => !r.spot);
    if (chips) chips.innerHTML = FILTERS.map(f => {
      const n = f === 'all' ? list.length : list.filter(r => r.tags.includes(f)).length;
      return `<button type="button" class="rv-chip${filter === f ? ' is-on' : ''}" data-filter="${f}" aria-pressed="${filter === f}">${esc(t('rv.f.' + f))}<span>${n}</span></button>`;
    }).join('');
    wall.innerHTML = list.map(card).join('');
    applyFilter();
  }
  function applyFilter() {
    document.querySelectorAll('#rvWall .rv-card').forEach(c => {
      c.hidden = filter !== 'all' && !c.getAttribute('data-tags').split(' ').includes(filter);
    });
  }
  function renderTimeline() {
    const box = document.getElementById('rvTimeline'); if (!box) return;
    const l = lang();
    box.innerHTML = TIMELINE.map((s, i) => `<li class="rv-step rv-reveal" style="--i:${i}"><span class="rv-step__dot" aria-hidden="true"></span>` +
      `<p class="rv-step__n"><b>${s.n}</b> ${esc(s.unit[l] || s.unit.ru)}</p><p class="rv-step__q">${esc(s.q[l] || s.q.ru)}</p>` +
      `<a class="rv-step__link" href="#rv-${s.id}">${esc(t('rv.tlRead'))} ${ICON.arrow}</a></li>`).join('');
  }
  function render() {
    renderBA(); renderSpot(); renderWall(); renderTimeline();
    const d = document.querySelector('meta[name="description"]');
    if (d && t('meta.description')) d.setAttribute('content', t('meta.description'));
    reveal();
  }

  // ---------- Плавное появление при прокрутке ----------
  let io = null;
  function reveal() {
    const els = document.querySelectorAll('.rv-reveal:not(.is-in)');
    if (!('IntersectionObserver' in window) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      els.forEach(e => e.classList.add('is-in')); return;
    }
    if (!io) io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(e => io.observe(e));
  }

  // ---------- Просмотр фото ----------
  let lb = null, lbList = [], lbAt = 0, lbFrom = null;
  function lbEnsure() {
    if (lb) return lb;
    lb = document.createElement('dialog');
    lb.className = 'rv-lb';
    lb.innerHTML = '<figure class="rv-lb__fig"><img class="rv-lb__img" alt=""><figcaption class="rv-lb__cap"></figcaption></figure>' +
      '<button type="button" class="rv-lb__btn rv-lb__close" data-lb="close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
      '<button type="button" class="rv-lb__btn rv-lb__prev" data-lb="prev"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>' +
      '<button type="button" class="rv-lb__btn rv-lb__next" data-lb="next"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>';
    document.body.appendChild(lb);
    lb.addEventListener('click', e => {
      const a = e.target.closest('[data-lb]');
      if (a) { const k = a.getAttribute('data-lb'); if (k === 'close') lb.close(); else lbShow(lbAt + (k === 'next' ? 1 : -1)); return; }
      if (e.target === lb) lb.close();
    });
    lb.addEventListener('keydown', e => { if (e.key === 'ArrowRight') lbShow(lbAt + 1); if (e.key === 'ArrowLeft') lbShow(lbAt - 1); });
    lb.addEventListener('close', () => { document.documentElement.classList.remove('rv-lb-open'); if (lbFrom) lbFrom.focus({ preventScroll: true }); });
    let x0 = null;
    lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) lbShow(lbAt + (dx < 0 ? 1 : -1)); x0 = null; });
    return lb;
  }
  function lbShow(i) {
    const n = lbList.length; lbAt = (i + n) % n;
    const it = lbList[lbAt];
    const img = lb.querySelector('.rv-lb__img');
    img.src = it.src; img.alt = it.cap;
    lb.querySelector('.rv-lb__cap').textContent = it.cap + '  ·  ' + (lbAt + 1) + ' / ' + n;
  }
  function lbOpen(src, from) {
    lbEnsure();
    lbList = gallery(); lbFrom = from;
    lb.querySelector('.rv-lb__close').setAttribute('aria-label', t('rv.close'));
    lb.querySelector('.rv-lb__prev').setAttribute('aria-label', t('rv.prev'));
    lb.querySelector('.rv-lb__next').setAttribute('aria-label', t('rv.next'));
    lbShow(Math.max(0, lbList.findIndex(x => x.src === src)));
    document.documentElement.classList.add('rv-lb-open');
    if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
  }

  // ---------- События ----------
  document.addEventListener('click', e => {
    const z = e.target.closest('[data-zoom]');
    if (z) { e.preventDefault(); lbOpen(z.getAttribute('data-zoom'), z); return; }
    const f = e.target.closest('[data-filter]');
    if (f) { filter = f.getAttribute('data-filter'); renderWall(); return; }
    const o = e.target.closest('[data-orig]');
    if (o) {
      const id = o.getAttribute('data-orig');
      if (showOrig.has(id)) showOrig.delete(id); else showOrig.add(id);
      const r = REVIEWS.find(x => x.id === id);
      const host = o.closest('.rv-card__body, .rv-spot__body');
      const q = host && host.querySelector('.rv-quote__text');
      const tr = host && host.querySelector('.rv-tr');
      if (q && tr) {
        const tmp = document.createElement('div'); tmp.innerHTML = textBlock(r);
        q.replaceWith(tmp.firstElementChild); tr.replaceWith(tmp.lastElementChild);
        const b = host.querySelector('[data-orig]'); if (b) b.focus({ preventScroll: true });
      }
    }
  });
  document.addEventListener('np:lang', render);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', render); else render();
})();
