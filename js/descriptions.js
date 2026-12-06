// Полные описания товаров Nature's Protection (3 языка), стиль и факты — с naturesprotection.com.
// Ключ: "<species>||<en.cat>||<en.name>". Подхватывается модальным окном товара (js/main.js).
const FULL_DESC = {
 "cats||Superior Care · White Cats||White Cats — Herring": {
  "az": {
   "full": [
    "Ağ və açıq rəngli tükə malik yetkin pişiklər üçün hazırlanmış bu reseptdə qızılbalıq və kril dənizin ən qiymətli zülal mənbələrini bir araya gətirir. Açıq rəngli tükün gözəlliyini qorumaq üçün xüsusi düşünülmüş formula, göz ətrafında yaranan qəhvəyi göz yaşı izlərini azaltmağa kömək edir və tükün təmiz, parlaq görünüşünü dəstəkləyir.",
    "Yüksək heyvani zülal tərkibi ilə zəngin olan qida, sağlam dəri və parlaq tük üçün Omega-3 və Omega-6 yağ turşuları ilə möhkəmləndirilmişdir. Süni rəngləndirici, dad gücləndirici və konservantlardan azad olan bu resept Avropa İttifaqında, premium keyfiyyət standartları ilə istehsal olunur."
   ],
   "feeding": "Gündəlik miqdarı qablaşdırmadakı yemləmə cədvəlinə uyğun verin və pişiyin yaşına, çəkisinə və aktivliyinə görə tənzimləyin; təmiz içməli su həmişə əlçatan olmalıdır.",
   "comp": "Qızılbalıq və kril kimi keyfiyyətli dəniz zülalları ilə hazırlanmış, süni əlavələrdən azad resept."
  },
  "ru": {
   "full": [
    "Этот рецепт создан для взрослых кошек со светлой и белой шерстью и объединяет лосось и криль — два ценнейших источника морского белка. Специально продуманная формула помогает уменьшить коричневые слёзные дорожки вокруг глаз и поддерживает чистый, сияющий вид светлой шубки.",
    "Богатый высоким содержанием животного белка корм обогащён жирными кислотами Омега-3 и Омега-6 для здоровой кожи и блестящей шерсти. Рецепт не содержит искусственных красителей, усилителей вкуса и консервантов и произведён в Европейском Союзе по премиальным стандартам качества."
   ],
   "feeding": "Давайте суточную норму согласно таблице кормления на упаковке, корректируя её с учётом возраста, веса и активности кошки; чистая питьевая вода должна быть доступна всегда.",
   "comp": "Рецепт на основе качественных морских белков — лосося и криля, без искусственных добавок."
  },
  "en": {
   "full": [
    "Crafted for adult cats with white and light-coloured coats, this recipe brings together salmon and krill — two of the sea's most prized sources of protein. The specially balanced formula helps reduce the brown tear stains that can form around the eyes, keeping a pale coat looking clean, bright and beautifully cared for.",
    "Rich in animal protein, the food is fortified with Omega-3 and Omega-6 fatty acids to support healthy skin and a glossy coat. Free from artificial colours, flavours and preservatives, it is made in the EU to premium quality standards."
   ],
   "feeding": "Feed the daily amount according to the feeding table on the pack, adjusting for your cat's age, weight and activity level; always keep fresh drinking water available.",
   "comp": "Built around quality marine proteins such as salmon and krill, with no artificial additives."
  }
 },
 "cats||Superior Care · Red Cats||Red Cats — Herring (RCE)": {
  "az": {
   "full": [
    "Qəhvəyi və qırmızımtıl tükə malik yetkin pişiklər üçün nəzərdə tutulmuş bu resept ləzzətli qızılbalıqla zəngindir. Tərkibindəki RCE kompleksi tükün təbii qırmızı və qəhvəyi çalarlarını gücləndirərək rəngin canlı və dərin görünməsinə kömək edir, beləliklə pişiyinizin tükü bütün zənginliyi ilə parlayır.",
    "Yüksək heyvani zülal məzmunu sağlam əzələ və enerji üçün dəstək verir, Omega-3 və Omega-6 yağ turşuları isə dəri sağlamlığını və tükün parlaqlığını qoruyur. 1 yaşdan etibarən uyğun olan bu premium qida süni rəngləndirici, dad gücləndirici və konservantlar olmadan Avropa İttifaqında istehsal edilir."
   ],
   "feeding": "Gündəlik miqdarı qablaşdırmadakı yemləmə cədvəlinə uyğun verin və pişiyin yaşına, çəkisinə və aktivliyinə görə tənzimləyin; təmiz içməli su həmişə əlçatan olmalıdır.",
   "comp": "Keyfiyyətli qızılbalıq zülalı və rəngi gücləndirən RCE kompleksi ilə hazırlanıb."
  },
  "ru": {
   "full": [
    "Этот рецепт предназначен для взрослых кошек с коричневой и рыжей шерстью и насыщен вкусным лососем. Входящий в состав комплекс RCE подчёркивает естественные красные и коричневые оттенки, помогая окрасу выглядеть ярким и глубоким, чтобы шерсть вашего питомца сияла во всём своём богатстве.",
    "Высокое содержание животного белка поддерживает крепкие мышцы и энергию, а жирные кислоты Омега-3 и Омега-6 заботятся о здоровье кожи и блеске шерсти. Подходящий с 1 года, этот премиальный корм произведён в Европейском Союзе без искусственных красителей, усилителей вкуса и консервантов."
   ],
   "feeding": "Давайте суточную норму согласно таблице кормления на упаковке, корректируя её с учётом возраста, веса и активности кошки; чистая питьевая вода должна быть доступна всегда.",
   "comp": "Создан на основе качественного лососевого белка и комплекса RCE, усиливающего окрас."
  },
  "en": {
   "full": [
    "Designed for adult cats with brown and red coats, this recipe is rich in flavourful salmon. The RCE complex within the formula enhances the natural red and brown tones of the coat, helping the colour appear vivid and deep so your cat's fur shines in all its richness.",
    "A high level of animal protein supports strong muscles and lasting energy, while Omega-3 and Omega-6 fatty acids care for healthy skin and a glossy coat. Suitable from 1 year of age, this premium food is made in the EU without artificial colours, flavours or preservatives."
   ],
   "feeding": "Feed the daily amount according to the feeding table on the pack, adjusting for your cat's age, weight and activity level; always keep fresh drinking water available.",
   "comp": "Made with quality salmon protein and the colour-enhancing RCE complex."
  }
 },
 "cats||Superior Care · Dark Cats||Dark Cats — Herring (DCE)": {
  "az": {
   "full": [
    "Qara və tünd rəngli tükə malik yetkin pişiklər üçün yaradılmış bu resept dadlı qızılbalıqla zəngindir. Tərkibindəki DCE kompleksi tükün dərin tünd və qara rəngini qorumağa kömək edərək, pişiyinizin xəz örtüyünün zəngin, doymuş və parlaq görünməsini təmin edir.",
    "Yüksək heyvani zülal məzmunu sağlam əzələ tonusunu və enerjini dəstəkləyir, Omega-3 və Omega-6 yağ turşuları isə dəri sağlamlığı və tükün təbii parıltısı üçün qayğı göstərir. 1 yaşdan etibarən uyğun olan bu premium qida Avropa İttifaqında, süni rəngləndirici, dad gücləndirici və konservantlar olmadan istehsal olunur."
   ],
   "feeding": "Gündəlik miqdarı qablaşdırmadakı yemləmə cədvəlinə uyğun verin və pişiyin yaşına, çəkisinə və aktivliyinə görə tənzimləyin; təmiz içməli su həmişə əlçatan olmalıdır.",
   "comp": "Keyfiyyətli qızılbalıq zülalı və tünd rəngi qoruyan DCE kompleksi ilə hazırlanıb."
  },
  "ru": {
   "full": [
    "Этот рецепт создан для взрослых кошек с чёрной и тёмной шерстью и насыщен вкусным лососем. Входящий в состав комплекс DCE помогает сохранить глубокий тёмный и чёрный окрас, чтобы шубка вашего питомца выглядела насыщенной, богатой и блестящей.",
    "Высокое содержание животного белка поддерживает крепкий мышечный тонус и энергию, а жирные кислоты Омега-3 и Омега-6 заботятся о здоровье кожи и естественном блеске шерсти. Подходящий с 1 года, этот премиальный корм произведён в Европейском Союзе без искусственных красителей, усилителей вкуса и консервантов."
   ],
   "feeding": "Давайте суточную норму согласно таблице кормления на упаковке, корректируя её с учётом возраста, веса и активности кошки; чистая питьевая вода должна быть доступна всегда.",
   "comp": "Создан на основе качественного лососевого белка и комплекса DCE, сохраняющего тёмный окрас."
  },
  "en": {
   "full": [
    "Created for adult cats with black and dark coats, this recipe is rich in flavourful salmon. The DCE complex within the formula helps preserve the deep dark and black colour, keeping your cat's coat looking saturated, rich and beautifully glossy.",
    "A high level of animal protein supports strong muscle tone and energy, while Omega-3 and Omega-6 fatty acids care for healthy skin and the natural shine of the coat. Suitable from 1 year of age, this premium food is made in the EU without artificial colours, flavours or preservatives."
   ],
   "feeding": "Feed the daily amount according to the feeding table on the pack, adjusting for your cat's age, weight and activity level; always keep fresh drinking water available.",
   "comp": "Made with quality salmon protein and the colour-preserving DCE complex."
  }
 },
 "cats||Kitten||Kitten — Poultry": {
  "az": {
   "full": [
    "Bu quş əti reseptiı bütün cinslərdən olan, 1 yaşına qədər balacaların böyüməsinin ən vacib mərhələsi üçün hazırlanmışdır. 63% heyvani zülal məzmunu sürətli inkişaf, güclü əzələ və sağlam böyümə üçün lazımi tikinti materialını təmin edir, buğdasız tərkib isə həzm sistemini yüngül saxlayır.",
    "Resept eyni zamanda südverən pişiklər üçün də uyğundur, çünki bu dövrdə artan enerji ehtiyacını dəstəkləyir. Omega-3 və Omega-6 yağ turşuları ilə zənginləşdirilmiş qida sağlam dəri və yumşaq tük üçün qayğı göstərir, süni rəngləndirici, dad gücləndirici və konservantlar olmadan Avropa İttifaqında istehsal edilir."
   ],
   "feeding": "Gündəlik miqdarı qablaşdırmadakı yemləmə cədvəlinə uyğun verin və balacanın yaşına, çəkisinə və aktivliyinə görə tənzimləyin; təmiz içməli su həmişə əlçatan olmalıdır.",
   "comp": "Yüksək heyvani zülal məzmunu və buğdasız tərkib ilə hazırlanmış keyfiyyətli resept."
  },
  "ru": {
   "full": [
    "Этот рецепт с птицей создан для самого важного этапа роста котят всех пород в возрасте до 1 года. Содержание животного белка 63% обеспечивает строительный материал для быстрого развития, крепких мышц и здорового роста, а состав без пшеницы бережно относится к пищеварению малыша.",
    "Корм также подходит кормящим кошкам, поддерживая повышенную потребность в энергии в этот период. Обогащённый жирными кислотами Омега-3 и Омега-6, он заботится о здоровой коже и мягкой шёрстке, и произведён в Европейском Союзе без искусственных красителей, усилителей вкуса и консервантов."
   ],
   "feeding": "Давайте суточную норму согласно таблице кормления на упаковке, корректируя её с учётом возраста, веса и активности котёнка; чистая питьевая вода должна быть доступна всегда.",
   "comp": "Рецепт с высоким содержанием животного белка и составом без пшеницы."
  },
  "en": {
   "full": [
    "This poultry recipe is made for the most important stage of growth in kittens of all breeds under 1 year of age. With 63% animal protein, it provides the building blocks for rapid development, strong muscles and healthy growth, while the wheat-free composition stays gentle on a young digestion.",
    "The recipe is also suitable for lactating cats, supporting their increased energy needs during this demanding period. Fortified with Omega-3 and Omega-6 fatty acids, it cares for healthy skin and a soft coat, and is made in the EU without artificial colours, flavours or preservatives."
   ],
   "feeding": "Feed the daily amount according to the feeding table on the pack, adjusting for the kitten's age, weight and activity level; always keep fresh drinking water available.",
   "comp": "A quality recipe with a high level of animal protein and a wheat-free composition."
  }
 },
 "cats||Indoor||Indoor — Poultry": {
  "az": {
   "full": [
    "Bu yüngül quş əti formulu evdə yaşayan, az hərəkətli pişiklərin gündəlik ehtiyaclarına uyğunlaşdırılmışdır. 65% heyvani zülal məzmunu ilə zəngin olan qida, az aktiv həyat tərzi sürən pişiklərdə artıq çəkinin yığılmasının qarşısını almağa kömək edir və ideal forma saxlamağı dəstəkləyir.",
    "Buğdasız tərkib həzmi yüngül saxlayır, Omega-3 və Omega-6 yağ turşuları isə sağlam dəri və parlaq tük üçün qayğı göstərir. Premium keyfiyyət standartları ilə Avropa İttifaqında istehsal olunan resept süni rəngləndirici, dad gücləndirici və konservantlardan azaddır."
   ],
   "feeding": "Gündəlik miqdarı qablaşdırmadakı yemləmə cədvəlinə uyğun verin və pişiyin yaşına, çəkisinə və aktivliyinə görə tənzimləyin; təmiz içməli su həmişə əlçatan olmalıdır.",
   "comp": "Yüksək heyvani zülal və buğdasız tərkib ilə hazırlanmış yüngül resept."
  },
  "ru": {
   "full": [
    "Эта лёгкая формула с птицей адаптирована под повседневные потребности домашних малоподвижных кошек. Богатый содержанием животного белка 65%, корм помогает избежать накопления лишнего веса при малоактивном образе жизни и поддерживает идеальную форму питомца.",
    "Состав без пшеницы бережно относится к пищеварению, а жирные кислоты Омега-3 и Омега-6 заботятся о здоровой коже и блестящей шерсти. Произведённый в Европейском Союзе по премиальным стандартам качества, рецепт не содержит искусственных красителей, усилителей вкуса и консервантов."
   ],
   "feeding": "Давайте суточную норму согласно таблице кормления на упаковке, корректируя её с учётом возраста, веса и активности кошки; чистая питьевая вода должна быть доступна всегда.",
   "comp": "Лёгкий рецепт с высоким содержанием животного белка и составом без пшеницы."
  },
  "en": {
   "full": [
    "This light poultry formula is tailored to the everyday needs of low-activity indoor cats. Rich in animal protein at 65%, it helps prevent the build-up of excess weight that can come with a less active lifestyle and supports your cat in staying in ideal shape.",
    "The wheat-free composition keeps digestion light, while Omega-3 and Omega-6 fatty acids care for healthy skin and a glossy coat. Made in the EU to premium quality standards, the recipe is free from artificial colours, flavours and preservatives."
   ],
   "feeding": "Feed the daily amount according to the feeding table on the pack, adjusting for your cat's age, weight and activity level; always keep fresh drinking water available.",
   "comp": "A light recipe with a high level of animal protein and a wheat-free composition."
  }
 },
 "cats||Sensitive Digestion||Sensitive Digestion — Poultry": {
  "az": {
   "full": [
    "Həssas həzm sisteminə malik yetkin pişiklər üçün hazırlanmış bu resept asan mənimsənilən quş ətini əsas alır. Təəccüblü dərəcədə yüksək olan 92% heyvani zülal məzmunu mədə-bağırsaq sistemini yüngül saxlayır və həzm problemləri yaşayan pişiklərə daha rahat həzm üçün dəstək verir.",
    "Buğdasız tərkib həssas mədəni qıcıqlandıra biləcək komponentlərdən qaçmağa imkan verir, Omega-3 və Omega-6 yağ turşuları isə sağlam dəri və parlaq tük üçün qayğı göstərir. Premium resept Avropa İttifaqında, süni rəngləndirici, dad gücləndirici və konservantlar olmadan istehsal olunur."
   ],
   "feeding": "Gündəlik miqdarı qablaşdırmadakı yemləmə cədvəlinə uyğun verin və pişiyin yaşına, çəkisinə və aktivliyinə görə tənzimləyin; təmiz içməli su həmişə əlçatan olmalıdır.",
   "comp": "Asan mənimsənilən quş əti və yüksək heyvani zülal məzmunu ilə hazırlanmış buğdasız resept."
  },
  "ru": {
   "full": [
    "Этот рецепт создан для взрослых кошек с чувствительным пищеварением и основан на легкоусвояемой птице. Впечатляюще высокое содержание животного белка 92% бережно относится к желудочно-кишечному тракту и поддерживает более комфортное пищеварение у кошек, склонных к проблемам кишечника.",
    "Состав без пшеницы позволяет избегать компонентов, способных раздражать чувствительный желудок, а жирные кислоты Омега-3 и Омега-6 заботятся о здоровой коже и блестящей шерсти. Премиальный рецепт произведён в Европейском Союзе без искусственных красителей, усилителей вкуса и консервантов."
   ],
   "feeding": "Давайте суточную норму согласно таблице кормления на упаковке, корректируя её с учётом возраста, веса и активности кошки; чистая питьевая вода должна быть доступна всегда.",
   "comp": "Рецепт без пшеницы на основе легкоусвояемой птицы с высоким содержанием животного белка."
  },
  "en": {
   "full": [
    "This recipe is made for adult cats with sensitive digestion and is built around easily digestible poultry. An impressively high 92% animal protein content stays gentle on the gastrointestinal tract and supports more comfortable digestion in cats prone to intestinal problems.",
    "The wheat-free composition helps avoid ingredients that can irritate a sensitive stomach, while Omega-3 and Omega-6 fatty acids care for healthy skin and a glossy coat. This premium recipe is made in the EU without artificial colours, flavours or preservatives."
   ],
   "feeding": "Feed the daily amount according to the feeding table on the pack, adjusting for your cat's age, weight and activity level; always keep fresh drinking water available.",
   "comp": "A wheat-free recipe built on easily digestible poultry with a high level of animal protein."
  }
 },
 "cats||Urinary · VET||Urinary Formula-S — Poultry": {
  "az": {
   "full": [
    "Bu xüsusi quş əti formulu yetkin pişiklərdə sağlam sidik yollarını dəstəkləmək üçün hazırlanmışdır. Düşünülmüş tərkib struvit daşlarının əmələ gəlmə riskini azaltmağa kömək edir və sidik sisteminin tarazlığını qorumaqda dəstək olur, bu da onu həssas pişiklər üçün etibarlı gündəlik seçim edir.",
    "66% heyvani zülal məzmunu sağlam əzələ tonusu və enerji üçün qida verir, buğdasız tərkib isə həzmi yüngül saxlayır. Omega-3 və Omega-6 yağ turşuları ilə zənginləşdirilmiş resept dəri və tük sağlamlığına qayğı göstərir və Avropa İttifaqında süni əlavələr olmadan istehsal olunur."
   ],
   "feeding": "Gündəlik miqdarı qablaşdırmadakı yemləmə cədvəlinə uyğun verin və pişiyin yaşına, çəkisinə və aktivliyinə görə tənzimləyin; təmiz içməli su həmişə əlçatan olmalıdır.",
   "comp": "Keyfiyyətli quş əti və yüksək heyvani zülal məzmunu ilə hazırlanmış buğdasız resept."
  },
  "ru": {
   "full": [
    "Эта специальная формула с птицей создана для поддержания здоровья мочевыводящих путей у взрослых кошек. Продуманный состав помогает снизить риск образования струвитных камней и поддерживает баланс мочевыделительной системы, что делает корм надёжным ежедневным выбором для чувствительных питомцев.",
    "Содержание животного белка 66% обеспечивает питание для крепкого мышечного тонуса и энергии, а состав без пшеницы сохраняет лёгкость пищеварения. Обогащённый жирными кислотами Омега-3 и Омега-6, рецепт заботится о здоровье кожи и шерсти и произведён в Европейском Союзе без искусственных добавок."
   ],
   "feeding": "Давайте суточную норму согласно таблице кормления на упаковке, корректируя её с учётом возраста, веса и активности кошки; чистая питьевая вода должна быть доступна всегда.",
   "comp": "Рецепт без пшеницы с качественной птицей и высоким содержанием животного белка."
  },
  "en": {
   "full": [
    "This specialised poultry formula is created to support healthy urinary tract function in adult cats. The thoughtfully balanced composition helps reduce the risk of struvite stone formation and supports balance in the urinary system, making it a dependable everyday choice for sensitive cats.",
    "With 66% animal protein, it provides nourishment for strong muscle tone and energy, while the wheat-free composition keeps digestion light. Fortified with Omega-3 and Omega-6 fatty acids, the recipe cares for skin and coat health and is made in the EU without artificial additives."
   ],
   "feeding": "Feed the daily amount according to the feeding table on the pack, adjusting for your cat's age, weight and activity level; always keep fresh drinking water available.",
   "comp": "A wheat-free recipe with quality poultry and a high level of animal protein."
  }
 },
 "cats||Sterilised||Sterilised — Poultry": {
  "az": {
   "full": [
    "Sterilised — Quş əti steril edilmiş yetkin pişiklərin xüsusi ehtiyaclarını nəzərə alaraq hazırlanmış quru qidadır. Yüksək heyvan zülalı tərkibi formanı qoruyur, dadlı quş əti isə pişiyinizin könüllü iştahla yeməsini təmin edir. Buğdasız resept həssas həzmi olan pişiklər üçün incə seçimdir.",
    "Tərkibə əlavə edilmiş Omeqa-3 və Omeqa-6 yağ turşuları sağlam dəri və parlaq tük örtüyünü dəstəkləyir. Süni rəngləndiricilər, dad gücləndiriciləri və konservantlar olmadan, soya və GMO-suz, Aİ-də istehsal olunan bu qida steril edilmiş pişiyinizə hər gün etibarlı qayğı bəxş edir."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı pişiyin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su olsun.",
   "comp": "Yüksək faizli heyvan zülalı və keyfiyyətli quş əti əsasında, buğdasız formul ilə hazırlanıb."
  },
  "ru": {
   "full": [
    "Sterilised — Птица — это сухой корм, созданный с учётом особых потребностей стерилизованных взрослых кошек. Высокое содержание животного белка помогает сохранять форму, а вкусное мясо птицы делает каждый приём пищи желанным. Рецепт без пшеницы станет деликатным выбором для кошек с чувствительным пищеварением.",
    "Добавленные жирные кислоты Омега-3 и Омега-6 поддерживают здоровье кожи и блеск шерсти. Без искусственных красителей, усилителей вкуса и консервантов, без сои и ГМО, произведённый в ЕС, этот корм дарит вашей стерилизованной кошке надёжную заботу каждый день."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности кошки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Создан на основе высокого процента животного белка и качественного мяса птицы по рецептуре без пшеницы."
  },
  "en": {
   "full": [
    "Sterilised — Poultry is a dry food crafted around the specific needs of sterilised adult cats. Its high animal-protein content helps keep your cat in shape, while the tasty poultry makes every meal something to look forward to. The wheat-free recipe is a gentle choice for cats with a more sensitive digestion.",
    "Added Omega-3 and Omega-6 fatty acids support healthy skin and a glossy coat. With no artificial colours, flavour enhancers or preservatives, no soy and no GMO, and made in the EU, this food brings dependable everyday care to your sterilised companion."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the portion to your cat's age, weight and activity; always keep fresh water available.",
   "comp": "Built around a high percentage of animal protein and quality poultry in a wheat-free formula."
  }
 },
 "cats||Starter Mousse||Starter Mousse — Chicken": {
  "az": {
   "full": [
    "Starter Mousse — Toyuq balaca pişik balaları üçün hazırlanmış incə və mülayim toyuq mussudur. İlk yumşaq qida (Best Start) kimi, ana südündən bərk qidaya yumşaq keçidi asanlaşdırır və körpə damağa uyğun zərif teksturaya malikdir. Hər tikəsi həm dadlı, həm də həzm üçün rahatdır.",
    "Bu konserv qida balaların təbii müdafiəsini dəstəkləməyə kömək edir və böyümə dövründə lazım olan qayğını təmin edir. Süni rəngləndiricilər və konservantlar olmadan hazırlanmış muss körpə pişiyinizin sağlam başlanğıcına etibarlı dəstək olur."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı balanın yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su olsun.",
   "comp": "Körpələrin həssas damağına uyğun incə toyuq əti əsasında hazırlanıb."
  },
  "ru": {
   "full": [
    "Starter Mousse — Курица — это нежный и деликатный куриный мусс для маленьких котят. В роли первого мягкого прикорма (Best Start) он облегчает плавный переход от материнского молока к твёрдой пище и обладает текстурой, подходящей для нежного животика. Каждый кусочек одновременно вкусный и лёгкий для усвоения.",
    "Этот консервированный корм помогает поддерживать естественную защиту котёнка и обеспечивает заботу, необходимую в период роста. Приготовленный без искусственных красителей и консервантов, мусс становится надёжной поддержкой для здорового старта вашего малыша."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности котёнка; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Создан на основе нежного куриного мяса, подходящего для деликатного животика котят."
  },
  "en": {
   "full": [
    "Starter Mousse — Chicken is a tender, gentle chicken mousse made for tiny kittens. As a first soft food (Best Start), it eases the smooth transition from mother's milk to solid food, with a delicate texture suited to little tummies. Every spoonful is both tasty and easy to digest.",
    "This canned food helps support a kitten's natural defences and provides the care needed during the growing months. Prepared without artificial colours or preservatives, the mousse is a reassuring partner for your little one's healthy start."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the portion to your kitten's age, weight and activity; always keep fresh water available.",
   "comp": "Made around tender chicken suited to the delicate appetite of young kittens."
  }
 },
 "cats||Wet food||Beef & Lamb — Adult cat": {
  "az": {
   "full": [
    "Beef & Lamb — Yetkin pişik yetkin pişiklər üçün mal əti və quzu ətindən hazırlanmış dadlı yaş qidadır. Şirəli ətli tikələr zəngin dad və yüksək nəmlik təqdim edir, dənsiz və qlütensiz resept isə həssas pişiklər üçün incə seçim olur. Hər porsiya iştahaçan və qidalandırıcıdır.",
    "Tərkibə əlavə edilmiş vitaminlər və minerallar sağlam ürək və gözlərin saxlanmasına dəstək olur. Süni rəngləndiricilər və konservantlar olmadan, Aİ-də istehsal olunan bu qida pişiyinizin gündəlik menyusuna keyfiyyət və ləzzət qatır."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı pişiyin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su olsun.",
   "comp": "Mal əti və quzu ətindən hazırlanmış, dənsiz və qlütensiz, vitamin və minerallarla zənginləşdirilmiş resept."
  },
  "ru": {
   "full": [
    "Beef & Lamb — Взрослые кошки — это вкусный влажный корм из говядины и ягнёнка для взрослых кошек. Сочные мясные кусочки дарят насыщенный вкус и высокую влажность, а беззерновой и не содержащий глютена рецепт становится деликатным выбором для чувствительных питомцев. Каждая порция аппетитна и питательна.",
    "Добавленные витамины и минералы поддерживают здоровье сердца и глаз. Без искусственных красителей и консервантов, произведённый в ЕС, этот корм добавляет качество и вкус в ежедневное меню вашей кошки."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности кошки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Рецептура из говядины и ягнёнка, беззерновая и без глютена, обогащённая витаминами и минералами."
  },
  "en": {
   "full": [
    "Beef & Lamb — Adult cat is a tasty wet food made with beef and lamb for adult cats. Juicy meaty chunks deliver rich flavour and high moisture, while the grain-free and gluten-free recipe makes a gentle choice for sensitive companions. Every serving is appetising and nourishing.",
    "Added vitamins and minerals help support a healthy heart and eyes. With no artificial colours or preservatives and made in the EU, this food brings quality and great taste to your cat's daily menu."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the portion to your cat's age, weight and activity; always keep fresh water available.",
   "comp": "A beef-and-lamb recipe, grain-free and gluten-free, fortified with vitamins and minerals."
  }
 },
 "cats||Wet food (can)||Chicken & Cheese": {
  "az": {
   "full": [
    "Toyuq və pendir yetkin pişiklər üçün toyuq və pendirlə hazırlanmış dadlı konserv qidadır. Şirəli ətli tikələr və pendirin zəngin aroması ən seçici pişiklərin belə iştahını oyadır, yüksək nəmlik isə gündəlik maye balansına töhfə verir. Dadlı və qane edən bir təcrübədir.",
    "Dənsiz və qlütensiz resept həssas pişiklər üçün incə seçim olur. Süni rəngləndiricilər və konservantlar olmadan, Aİ-də istehsal olunan bu qida pişiyinizin menyusuna ləzzətli müxtəliflik gətirir."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı pişiyin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su olsun.",
   "comp": "Toyuq və pendirlə, dənsiz və qlütensiz resept əsasında hazırlanıb."
  },
  "ru": {
   "full": [
    "Курица и сыр — это вкусные консервы с курицей и сыром для взрослых кошек. Сочные мясные кусочки и насыщенный аромат сыра пробуждают аппетит даже у самых привередливых питомцев, а высокая влажность поддерживает ежедневный водный баланс. Это вкусное и сытное угощение.",
    "Беззерновой и не содержащий глютена рецепт становится деликатным выбором для чувствительных кошек. Без искусственных красителей и консервантов, произведённые в ЕС, эти консервы добавляют аппетитное разнообразие в меню вашей кошки."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности кошки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Приготовлены с курицей и сыром по беззерновой рецептуре без глютена."
  },
  "en": {
   "full": [
    "Chicken & Cheese is a tasty canned food made with chicken and cheese for adult cats. Juicy meaty chunks and the rich aroma of cheese awaken the appetite of even the fussiest companions, while the high moisture content supports daily hydration. It is a flavourful and satisfying treat.",
    "The grain-free and gluten-free recipe makes a gentle choice for sensitive cats. With no artificial colours or preservatives and made in the EU, this canned food brings appetising variety to your cat's menu."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the portion to your cat's age, weight and activity; always keep fresh water available.",
   "comp": "Made with chicken and cheese in a grain-free, gluten-free recipe."
  }
 },
 "cats||Wet food (can)||White Fish": {
  "az": {
   "full": [
    "Ağ balıq həssas həzmi olan yetkin pişiklər üçün ağ balıqla hazırlanmış zərif konserv qidadır. Yüngül və yaxşı həzm olunan ağ balıq mədəyə yumşaq təsir göstərir, şirəli teksturası isə iştahaçan və dadlı bir təcrübə yaradır. Həssas pişiklər üçün düşünülmüş incə seçimdir.",
    "Dənsiz resept gündəlik qidalanmaya yüngüllük qatır və yüksək nəmlik maye balansını dəstəkləyir. Süni rəngləndiricilər və konservantlar olmadan, Aİ-də istehsal olunan bu qida həssas pişiyinizə qayğıkeş bir menyu təqdim edir."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı pişiyin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su olsun.",
   "comp": "Yüngül və yaxşı həzm olunan ağ balıq əsasında, dənsiz resept ilə hazırlanıb."
  },
  "ru": {
   "full": [
    "Белая рыба — это деликатные консервы с белой рыбой для взрослых кошек с чувствительным пищеварением. Лёгкая и хорошо усваиваемая белая рыба мягко воздействует на желудок, а сочная текстура создаёт аппетитное и вкусное угощение. Это продуманный деликатный выбор для чувствительных питомцев.",
    "Беззерновой рецепт добавляет лёгкости в ежедневное питание, а высокая влажность поддерживает водный баланс. Без искусственных красителей и консервантов, произведённые в ЕС, эти консервы дарят вашей чувствительной кошке заботливое меню."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности кошки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Приготовлены на основе лёгкой и хорошо усваиваемой белой рыбы по беззерновой рецептуре."
  },
  "en": {
   "full": [
    "White Fish is a delicate canned food made with white fish for adult cats with a sensitive digestion. The light, easily digestible white fish is gentle on the stomach, while its juicy texture creates an appetising and tasty experience. It is a thoughtful, gentle choice for sensitive companions.",
    "The grain-free recipe adds lightness to everyday feeding, and the high moisture content supports hydration. With no artificial colours or preservatives and made in the EU, this canned food offers your sensitive cat a caring menu."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the portion to your cat's age, weight and activity; always keep fresh water available.",
   "comp": "Made around light, easily digestible white fish in a grain-free recipe."
  }
 },
 "cats||Wet food (can)||Beef & Turkey Hearts (Kitten)": {
  "az": {
   "full": [
    "Mal əti və hinduşka ürəkləri (Kitten) böyüməkdə olan pişik balaları üçün mal əti və hinduşka ürəkləri ilə hazırlanmış zəngin konserv qidadır. Şirəli ətli tikələr körpə iştahını oyadır, yüksək nəmlik isə inkişaf dövründə vacib olan maye balansını dəstəkləyir. Hər porsiya dadlı və qidalandırıcıdır.",
    "Dənsiz resept körpələrin həssas həzminə uyğun incə seçimdir. Süni rəngləndiricilər və konservantlar olmadan, Aİ-də istehsal olunan bu qida balalarınızın sağlam böyüməsinə etibarlı dəstək olur."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı balanın yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su olsun.",
   "comp": "Mal əti və hinduşka ürəkləri ilə, dənsiz resept əsasında hazırlanıb."
  },
  "ru": {
   "full": [
    "Говядина и индюшиные сердечки (Kitten) — это насыщенные консервы из говядины и индюшиных сердечек для растущих котят. Сочные мясные кусочки пробуждают детский аппетит, а высокая влажность поддерживает водный баланс, важный в период развития. Каждая порция вкусна и питательна.",
    "Беззерновой рецепт — деликатный выбор, подходящий для чувствительного пищеварения малышей. Без искусственных красителей и консервантов, произведённые в ЕС, эти консервы становятся надёжной поддержкой здорового роста ваших котят."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности котёнка; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Приготовлены из говядины и индюшиных сердечек по беззерновой рецептуре."
  },
  "en": {
   "full": [
    "Beef & Turkey Hearts (Kitten) is a rich canned food made with beef and turkey hearts for growing kittens. Juicy meaty chunks awaken a little one's appetite, while the high moisture content supports the hydration that matters during development. Every serving is tasty and nourishing.",
    "The grain-free recipe is a gentle choice suited to a kitten's sensitive digestion. With no artificial colours or preservatives and made in the EU, this canned food is a dependable support for your kittens' healthy growth."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the portion to your kitten's age, weight and activity; always keep fresh water available.",
   "comp": "Made with beef and turkey hearts in a grain-free recipe."
  }
 },
 "cats||Wet food (can)||Chicken & Duck": {
  "az": {
   "full": [
    "Toyuq və ördək steril edilmiş yetkin pişiklər üçün toyuq və ördəklə hazırlanmış dadlı konserv qidadır. Şirəli ətli tikələr zəngin dad təqdim edir, yüksək nəmlik isə steril edilmiş pişiklərin maye balansına töhfə verir. Hər porsiya iştahaçan və qane edicidir.",
    "Dənsiz resept həssas pişiklər üçün incə seçim olur və gündəlik qidalanmaya yüngüllük qatır. Süni rəngləndiricilər və konservantlar olmadan, Aİ-də istehsal olunan bu qida steril edilmiş pişiyinizə ləzzətli və qayğıkeş bir menyu bəxş edir."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı pişiyin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su olsun.",
   "comp": "Toyuq və ördəklə, dənsiz resept əsasında hazırlanıb."
  },
  "ru": {
   "full": [
    "Курица и утка — это вкусные консервы с курицей и уткой для взрослых кошек после стерилизации. Сочные мясные кусочки дарят насыщенный вкус, а высокая влажность поддерживает водный баланс стерилизованных питомцев. Каждая порция аппетитна и приносит удовольствие.",
    "Беззерновой рецепт становится деликатным выбором для чувствительных кошек и добавляет лёгкости в ежедневное питание. Без искусственных красителей и консервантов, произведённые в ЕС, эти консервы дарят вашей стерилизованной кошке вкусное и заботливое меню."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности кошки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Приготовлены с курицей и уткой по беззерновой рецептуре."
  },
  "en": {
   "full": [
    "Chicken & Duck is a tasty canned food made with chicken and duck for adult cats after sterilisation. Juicy meaty chunks deliver rich flavour, while the high moisture content supports the hydration of sterilised companions. Every serving is appetising and satisfying.",
    "The grain-free recipe makes a gentle choice for sensitive cats and adds lightness to everyday feeding. With no artificial colours or preservatives and made in the EU, this canned food gives your sterilised cat a flavourful and caring menu."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the portion to your cat's age, weight and activity; always keep fresh water available.",
   "comp": "Made with chicken and duck in a grain-free recipe."
  }
 },
 "cats||Vitamins||Beauty Formula": {
  "az": {
   "full": [
    "Beauty Formula, pişiyinizin gözəlliyinin içəridən başladığına inananlar üçün düşünülmüş vitamin və mineral kompleksidir. Sağlam dəri və parlaq, ipək kimi tük üçün hazırlanmış bu formula gündəlik qulluğa zərif, lakin nəzərəçarpan dəstək verir.",
    "Hər gün asanlıqla verilən tabletlər şəklində təqdim olunan Beauty Formula sevimlinizin tükünün canlılığını və dərisinin sağlamlığını qorumağa kömək edir. Premium tərkib pişiyinizin özünü ən yaxşı şəkildə hiss etməsi və göstərməsi üçün qayğı ilə düşünülüb."
   ],
   "feeding": "Bağlamadakı qidalandırma cədvəlinə uyğun verin və pişiyin yaşına, çəkisinə və aktivliyinə görə tənzimləyin; daim təmiz, təzə su təmin edin.",
   "comp": "Sağlam dəri və parlaq tük üçün diqqətlə seçilmiş vitamin və minerallardan ibarətdir."
  },
  "ru": {
   "full": [
    "Beauty Formula — это комплекс витаминов и минералов для тех, кто уверен, что красота кошки начинается изнутри. Созданная для здоровой кожи и блестящей, шелковистой шерсти, эта формула обеспечивает мягкую, но заметную поддержку ежедневному уходу.",
    "В удобной форме таблеток Beauty Formula помогает сохранить жизненную силу шерсти и здоровье кожи вашего любимца. Премиальный состав продуман с заботой, чтобы кошка чувствовала и выглядела наилучшим образом каждый день."
   ],
   "feeding": "Давайте согласно таблице кормления на упаковке, корректируя порцию под возраст, вес и активность кошки; всегда обеспечивайте доступ к чистой свежей воде.",
   "comp": "Содержит тщательно подобранные витамины и минералы для здоровой кожи и блестящей шерсти."
  },
  "en": {
   "full": [
    "Beauty Formula is a vitamin and mineral complex for those who believe a cat's beauty begins from within. Crafted for healthy skin and a glossy, silky coat, this formula offers gentle yet visible support to your daily care routine.",
    "Presented as easy-to-give tablets, Beauty Formula helps preserve the vitality of your companion's coat and the health of their skin. The premium blend is thoughtfully designed so your cat looks and feels its very best every day."
   ],
   "feeding": "Give according to the feeding table on the pack, adjusting to your cat's age, weight and activity; always provide access to clean, fresh water.",
   "comp": "Contains carefully selected vitamins and minerals for healthy skin and a shiny coat."
  }
 },
 "cats||Paste||Malt Paste": {
  "az": {
   "full": [
    "Malt Paste, pişiklər üçün dadlı və faydalı əlavə qida olub, həzm sistemini dəstəkləmək və tük yumaqlarının yaranmasının qarşısını almaq üçün hazırlanıb. Prebiotiklərlə zənginləşdirilmiş bu pasta sağlam bağırsaq florasını qoruyaraq sevimlinizin daxili rahatlığına qayğı göstərir.",
    "Özünə qulluq edən pişiklər tez-tez tük udurlar, ona görə də Malt Paste gündəlik rutinə xoş bir kömək olur. Zərif dadı sayəsində əksər pişiklər onu həvəslə qəbul edir və o, mütəmadi istifadədə daha rahat həzmə dəstək verir."
   ],
   "feeding": "Bağlamadakı qidalandırma cədvəlinə uyğun verin və pişiyin yaşına, çəkisinə və ehtiyacına görə tənzimləyin; daim təmiz, təzə su təmin edin.",
   "comp": "Sağlam həzm üçün prebiotiklərlə zənginləşdirilmişdir."
  },
  "ru": {
   "full": [
    "Malt Paste — вкусное и полезное дополнительное питание для кошек, созданное для поддержки пищеварения и профилактики образования комков шерсти. Обогащённая пребиотиками, эта паста заботится о внутреннем комфорте любимца, поддерживая здоровую микрофлору кишечника.",
    "Ухаживая за собой, кошки часто заглатывают шерсть, поэтому Malt Paste становится приятным помощником в ежедневном уходе. Благодаря мягкому вкусу большинство кошек охотно её принимают, а при регулярном использовании она поддерживает более лёгкое пищеварение."
   ],
   "feeding": "Давайте согласно таблице кормления на упаковке, корректируя порцию под возраст, вес и потребности кошки; всегда обеспечивайте доступ к чистой свежей воде.",
   "comp": "Обогащена пребиотиками для здорового пищеварения."
  },
  "en": {
   "full": [
    "Malt Paste is a tasty and beneficial complementary feed for cats, created to support digestion and help prevent the formation of hairballs. Enriched with prebiotics, this paste cares for your companion's inner comfort by supporting a healthy gut flora.",
    "Cats that groom themselves often swallow loose hair, which is why Malt Paste makes a welcome addition to the daily routine. Thanks to its mild flavour, most cats take it readily, and with regular use it supports smoother, easier digestion."
   ],
   "feeding": "Give according to the feeding table on the pack, adjusting to your cat's age, weight and needs; always provide access to clean, fresh water.",
   "comp": "Enriched with prebiotics to support healthy digestion."
  }
 },
 "cats||Paste||Anti-Hairball Malt Paste": {
  "az": {
   "full": [
    "Anti-Hairball Malt Paste xüsusilə sterilizə olunmuş pişiklər üçün düşünülüb — onların dəyişən ehtiyaclarını nəzərə alaraq həm tük yumaqları ilə mübarizə aparır, həm də sağlam çəki tarazlığına dəstək verir. Taurin və L-karnitin ilə zənginləşdirilmiş bu formula yağ mübadiləsini dəstəkləyərək sevimlinizin formada qalmasına kömək edir.",
    "Sterilizə olunmuş pişiklər tək-tək qulluq zamanı udduqları tükdən narahatlıq yaşaya bilər; bu pasta onların həzm sistemini yumşaq şəkildə dəstəkləyir. Dadlı və qəbul edilməsi asan olan Anti-Hairball Malt Paste gündəlik qayğının xoş bir hissəsinə çevrilir."
   ],
   "feeding": "Bağlamadakı qidalandırma cədvəlinə uyğun verin və pişiyin yaşına, çəkisinə və aktivliyinə görə tənzimləyin; daim təmiz, təzə su təmin edin.",
   "comp": "Tərkibində yağ mübadiləsini dəstəkləyən taurin və L-karnitin var."
  },
  "ru": {
   "full": [
    "Anti-Hairball Malt Paste разработана специально для стерилизованных кошек — с учётом их меняющихся потребностей она помогает бороться с комками шерсти и поддерживать здоровый баланс веса. Обогащённая таурином и L-карнитином, эта формула поддерживает жировой обмен, помогая любимцу оставаться в форме.",
    "Стерилизованные кошки могут испытывать дискомфорт от шерсти, заглатываемой во время вылизывания; эта паста мягко поддерживает их пищеварение. Вкусная и легко принимаемая, Anti-Hairball Malt Paste становится приятной частью ежедневного ухода."
   ],
   "feeding": "Давайте согласно таблице кормления на упаковке, корректируя порцию под возраст, вес и активность кошки; всегда обеспечивайте доступ к чистой свежей воде.",
   "comp": "Содержит таурин и L-карнитин, поддерживающие жировой обмен."
  },
  "en": {
   "full": [
    "Anti-Hairball Malt Paste is designed especially for sterilised cats — mindful of their changing needs, it helps combat hairballs while supporting a healthy weight balance. Enriched with taurine and L-carnitine, this formula supports fat metabolism to help your companion stay in good shape.",
    "Sterilised cats can experience discomfort from the hair they swallow while grooming; this paste gently supports their digestion. Tasty and easy to give, Anti-Hairball Malt Paste becomes a welcome part of the daily care routine."
   ],
   "feeding": "Give according to the feeding table on the pack, adjusting to your cat's age, weight and activity; always provide access to clean, fresh water.",
   "comp": "Contains taurine and L-carnitine to support fat metabolism."
  }
 },
 "cats||Milk replacer||Milk Replacer for Kittens": {
  "az": {
   "full": [
    "Milk Replacer for Kittens yenicə doğulmuş balalar üçün qayğı ilə hazırlanmış süd əvəzedicisidir və həyatlarının ən həssas dövründə onlara möhkəm bir başlanğıc bəxş edir. Optimal böyümə və immun müdafiəsini dəstəkləməklə, ana südünün olmadığı və ya kifayət etmədiyi hallarda etibarlı dəstək təmin edir.",
    "Toz şəklində təqdim olunan bu formula asanlıqla hazırlanır və kiçik balaların incə ehtiyaclarına uyğunlaşdırılıb. Hər qida ilə balalarınız sağlam inkişaf üçün lazım olan dəstəyi alır ki, güclü və canlı böyüsünlər."
   ],
   "feeding": "Bağlamadakı hazırlanma və qidalandırma təlimatına uyğun verin və balanın yaşına və ehtiyacına görə tənzimləyin; daim təmiz, təzə su təmin edin.",
   "comp": "Balaların optimal böyüməsi və immun müdafiəsini dəstəkləmək üçün hazırlanmışdır."
  },
  "ru": {
   "full": [
    "Milk Replacer for Kittens — это заботливо разработанный заменитель молока для новорождённых котят, дарящий им крепкий старт в самый уязвимый период жизни. Поддерживая оптимальный рост и иммунную защиту, он становится надёжной опорой, когда материнского молока нет или недостаточно.",
    "В удобной форме порошка эта формула легко готовится и адаптирована к нежным потребностям самых маленьких. С каждым кормлением котята получают поддержку, необходимую для здорового развития, чтобы расти сильными и полными жизни."
   ],
   "feeding": "Готовьте и давайте согласно инструкции на упаковке, корректируя под возраст и потребности котёнка; всегда обеспечивайте доступ к чистой свежей воде.",
   "comp": "Создан для поддержки оптимального роста и иммунной защиты котят."
  },
  "en": {
   "full": [
    "Milk Replacer for Kittens is a thoughtfully crafted milk substitute for newborn kittens, giving them a strong start during the most delicate period of their lives. By supporting optimal growth and immune protection, it becomes a reliable source of nourishment when a mother's milk is absent or insufficient.",
    "Presented as a convenient powder, this formula is easy to prepare and tailored to the gentle needs of the very young. With every feeding, kittens receive the support they need for healthy development, so they can grow strong and full of life."
   ],
   "feeding": "Prepare and give according to the instructions on the pack, adjusting to the kitten's age and needs; always provide access to clean, fresh water.",
   "comp": "Formulated to support optimal growth and immune protection in kittens."
  }
 },
 "cats||Vitamins||Daily Vitamin Formula": {
  "az": {
   "full": [
    "Daily Vitamin Formula pişiyinizin gündəlik sağlamlığına hərtərəfli dəstək vermək üçün hazırlanmış vitamin və mineral kompleksidir. İmmunitet, həzm və sümük və qığırdaq sağlamlığını eyni anda qoruyaraq, o, sevimlinizin gündən-günə öz forması ilə parlamasına kömək edir.",
    "Asanlıqla verilən tabletlər şəklində təqdim olunan bu formula pişiyinizin gündəlik rutininə təbii şəkildə uyğunlaşır. Müntəzəm istifadə ilə Daily Vitamin Formula balanslı və canlı bir həyat üçün etibarlı gündəlik dayaq olur."
   ],
   "feeding": "Bağlamadakı qidalandırma cədvəlinə uyğun verin və pişiyin yaşına, çəkisinə və aktivliyinə görə tənzimləyin; daim təmiz, təzə su təmin edin.",
   "comp": "İmmunitet, həzm və sümüklərin sağlamlığı üçün diqqətlə seçilmiş vitamin və minerallardan ibarətdir."
  },
  "ru": {
   "full": [
    "Daily Vitamin Formula — это комплекс витаминов и минералов, созданный для всесторонней поддержки ежедневного здоровья вашей кошки. Одновременно заботясь об иммунитете, пищеварении и здоровье костей и хрящей, он помогает любимцу день за днём оставаться в отличной форме.",
    "В удобной форме легко принимаемых таблеток эта формула естественно вписывается в ежедневный распорядок кошки. При регулярном использовании Daily Vitamin Formula становится надёжной ежедневной опорой для сбалансированной и активной жизни."
   ],
   "feeding": "Давайте согласно таблице кормления на упаковке, корректируя порцию под возраст, вес и активность кошки; всегда обеспечивайте доступ к чистой свежей воде.",
   "comp": "Содержит тщательно подобранные витамины и минералы для иммунитета, пищеварения и здоровья костей."
  },
  "en": {
   "full": [
    "Daily Vitamin Formula is a vitamin and mineral complex created to give your cat well-rounded support for everyday health. By caring for immunity, digestion and bone and cartilage health all at once, it helps your companion stay in great form day after day.",
    "Presented as easy-to-give tablets, this formula fits naturally into your cat's daily routine. With regular use, Daily Vitamin Formula becomes a dependable everyday foundation for a balanced and active life."
   ],
   "feeding": "Give according to the feeding table on the pack, adjusting to your cat's age, weight and activity; always provide access to clean, fresh water.",
   "comp": "Contains carefully selected vitamins and minerals for immunity, digestion and bone health."
  }
 },
 "cats||Vitamins||Healthy Pregnancy": {
  "az": {
   "full": [
    "Healthy Pregnancy, vulkanik mənşəli təbii MicroZeoGen əsasında hazırlanmış MZG sistemidir və həm pişiklər, həm də itlər üçün uyğundur. Bu xüsusi formula dişiləri hamiləlikdən əvvəl, hamiləlik dövründə və ondan sonra dəstəkləyərək həyatın bu mühüm mərhələsində onların sağlamlığına qayğı göstərir.",
    "Sağlam inkişafı, doğuşdan sonra bərpanı və süd istehsalını dəstəkləyən Healthy Pregnancy ana və balaları üçün etibarlı bir dayaqdır. Asanlıqla verilən tabletlər şəklində təqdim olunan bu məhsul həssas bir dövrdə zərif və düşünülmüş qayğı təmin edir."
   ],
   "feeding": "Bağlamadakı cədvələ uyğun verin və heyvanın növünə, çəkisinə və hamiləlik mərhələsinə görə tənzimləyin; daim təmiz, təzə su təmin edin.",
   "comp": "Təbii vulkanik klinoptilolit (MicroZeoGen) detoks və antioksidant dəstəyi üçün əsas tərkibdir."
  },
  "ru": {
   "full": [
    "Healthy Pregnancy — это система MZG на основе природного MicroZeoGen вулканического происхождения, подходящая и для кошек, и для собак. Эта особая формула поддерживает самок до, во время и после беременности, заботясь об их здоровье на этом важном этапе жизни.",
    "Поддерживая здоровое развитие, восстановление после родов и выработку молока, Healthy Pregnancy становится надёжной опорой для матери и её потомства. В удобной форме легко принимаемых таблеток продукт обеспечивает мягкую и продуманную заботу в чувствительный период."
   ],
   "feeding": "Давайте согласно таблице на упаковке, корректируя под вид животного, вес и стадию беременности; всегда обеспечивайте доступ к чистой свежей воде.",
   "comp": "Природный вулканический клиноптилолит (MicroZeoGen) служит основой для детокса и антиоксидантной поддержки."
  },
  "en": {
   "full": [
    "Healthy Pregnancy is an MZG system based on natural MicroZeoGen of volcanic origin, suitable for both cats and dogs. This special formula supports females before, during and after pregnancy, caring for their wellbeing through this important stage of life.",
    "By supporting healthy development, post-birth recovery and milk production, Healthy Pregnancy becomes a dependable foundation for mother and offspring alike. Presented as easy-to-give tablets, it offers gentle, thoughtful care during a sensitive period."
   ],
   "feeding": "Give according to the table on the pack, adjusting to the animal's species, weight and stage of pregnancy; always provide access to clean, fresh water.",
   "comp": "Natural volcanic clinoptilolite (MicroZeoGen) forms the basis for detox and antioxidant support."
  }
 },
 "cats||Vitamins||Faugis — Wellness Formula 5in1": {
  "az": {
   "full": [
    "Faugis — Wellness Formula 5in1, pişiklər və itlər üçün silisium əsaslı damcılardır və gündəlik sağlamlığa kompleks dəstək verir. Vahid formula oynaqların, vətər və bağların, ürəyin, sümüklərin, eləcə də sağlam dəri və parlaq tükün qayğısına eyni anda xidmət edir.",
    "Heyvanınızın hərəkətliyini və ümumi formasını qoruyaraq, Faugis aktiv və enerjili həyat tərzini dəstəkləyir. Rahat damcı formatı sayəsində onu gündəlik yeməyə asanlıqla əlavə etmək mümkündür."
   ],
   "feeding": "Qablaşdırma üzərindəki istifadə cədvəlinə əməl edin və dozanı heyvanın yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz suyun olmasını təmin edin.",
   "comp": "Silisium əsaslı keyfiyyətli formula ilə hazırlanmışdır."
  },
  "ru": {
   "full": [
    "Faugis — Wellness Formula 5in1 — это капли на основе кремния для кошек и собак, обеспечивающие комплексную поддержку повседневного здоровья. Единая формула одновременно заботится о суставах, сухожилиях и связках, сердце, костях, а также о здоровой коже и блестящей шерсти.",
    "Поддерживая подвижность и общую форму вашего питомца, Faugis способствует активному и энергичному образу жизни. Удобный формат капель позволяет легко добавлять средство в ежедневный рацион."
   ],
   "feeding": "Следуйте таблице применения на упаковке и корректируйте дозировку с учётом возраста, веса и активности питомца; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено по качественной формуле на основе кремния."
  },
  "en": {
   "full": [
    "Faugis — Wellness Formula 5in1 is a silicon-based liquid supplement for cats and dogs that delivers comprehensive support for everyday wellbeing. A single formula cares at once for joints, tendons and ligaments, the heart, the bones, and healthy skin and a glossy coat.",
    "By supporting your pet's mobility and overall condition, Faugis encourages an active, energetic way of life. The convenient drop format makes it easy to add to the daily meal."
   ],
   "feeding": "Follow the usage table on the pack and adjust the dose to your pet's age, weight and activity; always provide access to fresh water.",
   "comp": "Made with a quality silicon-based formula."
  }
 },
 "cats||Superior Care · Snacks||Oral Care — Functional snacks": {
  "az": {
   "full": [
    "Oral Care — Funksional snacklər yetkin pişiklərin ağız sağlamlığının qayğısına qalmaq üçün düşünülüşdür. Quş əti ilə hazırlanan xüsusilə xırtıldayan dənələr çeynəmə zamanı diş ərpinin azaldılmasına kömək edir.",
    "Hər gün dadlı və faydalı bir mükafat kimi verilə bilən bu snacklər həm sevincə, həm də ağız boşluğunun təmizliyinə xidmət edir. Premium tərkib pişiyiniz üçün gündəlik qayğını ləzzətli ana çevirir."
   ],
   "feeding": "Qablaşdırma üzərindəki tövsiyələrə əməl edərək gündəlik miqdarı pişiyin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz suyun olmasını təmin edin.",
   "comp": "Quş əti ilə hazırlanan keyfiyyətli funksional snacklər."
  },
  "ru": {
   "full": [
    "Oral Care — Функциональные снеки созданы для заботы о здоровье полости рта взрослых кошек. Особенно хрустящие кусочки с птицей помогают снижать зубной налёт во время жевания.",
    "Эти снеки можно давать каждый день как вкусное и полезное лакомство, которое радует питомца и поддерживает чистоту полости рта. Премиальный состав превращает ежедневный уход в приятный момент."
   ],
   "feeding": "Следуйте рекомендациям на упаковке и корректируйте суточное количество с учётом возраста, веса и активности кошки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Качественные функциональные снеки с птицей."
  },
  "en": {
   "full": [
    "Oral Care — Functional snacks are designed to look after the oral health of adult cats. The extra-crunchy poultry pieces help reduce plaque as your cat chews.",
    "Given as a tasty, purposeful daily reward, these snacks delight your pet while supporting a cleaner mouth. The premium recipe turns everyday care into a moment your cat looks forward to."
   ],
   "feeding": "Follow the guidance on the pack and adjust the daily amount to your cat's age, weight and activity; always provide access to fresh water.",
   "comp": "Quality functional snacks made with poultry."
  }
 },
 "cats||Superior Care · Snacks||Sterilised — Functional snacks": {
  "az": {
   "full": [
    "Sterilised — Funksional snacklər steril edilmiş yetkin pişiklərin xüsusi ehtiyaclarına uyğunlaşdırılmışdır. Quş əti ilə hazırlanan xırtıldayan dənələr daha az kalorili tərkibi sayəsində sağlam çəkinin qorunmasına dəstək olur.",
    "Steril edilmiş pişiklər çəki artımına meylli olduğundan, bu snacklər onları korlamaq və eyni zamanda formada saxlamaq üçün ideal seçimdir. Premium resept gündəlik mükafatı həm dadlı, həm də qayğılı edir."
   ],
   "feeding": "Qablaşdırma üzərindəki tövsiyələrə əməl edərək gündəlik miqdarı pişiyin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz suyun olmasını təmin edin.",
   "comp": "Quş əti ilə hazırlanan, kalorisi azaldılmış keyfiyyətli snacklər."
  },
  "ru": {
   "full": [
    "Sterilised — Функциональные снеки адаптированы под особые потребности стерилизованных взрослых кошек. Хрустящие кусочки с птицей с пониженной калорийностью помогают поддерживать здоровый вес.",
    "Поскольку стерилизованные кошки склонны к набору веса, эти снеки — идеальный способ побаловать питомца, сохраняя его в форме. Премиальный рецепт делает ежедневное лакомство и вкусным, и заботливым."
   ],
   "feeding": "Следуйте рекомендациям на упаковке и корректируйте суточное количество с учётом возраста, веса и активности кошки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Качественные снеки с птицей и пониженной калорийностью."
  },
  "en": {
   "full": [
    "Sterilised — Functional snacks are tailored to the particular needs of sterilised adult cats. The crunchy poultry pieces are lower in calories, helping to support a healthy weight.",
    "Because sterilised cats are prone to weight gain, these snacks are the perfect way to treat your pet while keeping them in shape. The premium recipe makes the daily reward both delicious and caring."
   ],
   "feeding": "Follow the guidance on the pack and adjust the daily amount to your cat's age, weight and activity; always provide access to fresh water.",
   "comp": "Quality lower-calorie snacks made with poultry."
  }
 },
 "cats||Superior Care · Snacks||Urinary — Functional snacks": {
  "az": {
   "full": [
    "Urinary — Funksional snacklər yetkin pişiklərdə sidik yollarının sağlamlığını dəstəkləmək üçün hazırlanmışdır. Quş əti ilə zəngin xırtıldayan dənələr gündəlik qayğının dadlı bir hissəsinə çevrilir.",
    "Bu funksional snacklər pişiyinizi mükafatlandırmaqla yanaşı, onun rifahına məqsədyönlü dəstək verir. Premium tərkib hər tikəni həm ləzzətli, həm də faydalı edir."
   ],
   "feeding": "Qablaşdırma üzərindəki tövsiyələrə əməl edərək gündəlik miqdarı pişiyin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz suyun olmasını təmin edin.",
   "comp": "Quş əti ilə hazırlanan keyfiyyətli funksional snacklər."
  },
  "ru": {
   "full": [
    "Urinary — Функциональные снеки разработаны для поддержки здоровья мочевыводящих путей взрослых кошек. Хрустящие кусочки с птицей становятся вкусной частью ежедневной заботы.",
    "Эти функциональные снеки не только радуют питомца, но и оказывают целенаправленную поддержку его благополучию. Премиальный состав делает каждый кусочек одновременно лакомым и полезным."
   ],
   "feeding": "Следуйте рекомендациям на упаковке и корректируйте суточное количество с учётом возраста, веса и активности кошки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Качественные функциональные снеки с птицей."
  },
  "en": {
   "full": [
    "Urinary — Functional snacks are formulated to support urinary tract health in adult cats. The extra-crunchy poultry pieces make everyday care a tasty pleasure.",
    "Beyond rewarding your cat, these functional snacks offer purposeful support for their wellbeing. The premium recipe makes every bite both flavourful and beneficial."
   ],
   "feeding": "Follow the guidance on the pack and adjust the daily amount to your cat's age, weight and activity; always provide access to fresh water.",
   "comp": "Quality functional snacks made with poultry."
  }
 },
 "cats||Prime · Kitten||Prime Kitten — Chicken & Turkey": {
  "az": {
   "full": [
    "Prime Kitten — Toyuq və hinduşka, böyüyən balacalarınız üçün hazırlanmış premium yaş yeməkdir. 98% heyvan mənşəli zülal ilə zəngin tərkib, körpə pişiklərin sürətli inkişafı və enerji ehtiyacları üçün dadlı və qidalı bir seçim təqdim edir.",
    "Tam və balanslaşdırılmış bu formula süni boyalardan azaddır, beləliklə kiçik dostunuz yalnız ən yaxşısını alır. Yumşaq və sulu tikələr həm iştahaaçan, həm də həzmi rahat olub gündəlik qidalanmanı sevincə çevirir."
   ],
   "feeding": "Qablaşdırma üzərindəki qidalanma cədvəlinə əməl edin və miqdarı balanın yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz suyun olmasını təmin edin.",
   "comp": "Toyuq və hinduşka ilə hazırlanmış, 98% heyvan mənşəli zülaldan ibarət keyfiyyətli tərkib."
  },
  "ru": {
   "full": [
    "Prime Kitten — Курица и индейка — это премиальный влажный корм, созданный для ваших растущих малышей. Богатый состав с 98% животного белка обеспечивает вкусное и питательное решение для быстрого развития и энергетических потребностей котят.",
    "Эта полнорационная и сбалансированная формула не содержит искусственных красителей, поэтому ваш маленький друг получает только лучшее. Нежные и сочные кусочки аппетитны и легко усваиваются, превращая каждое кормление в радость."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте количество с учётом возраста, веса и активности котёнка; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Качественный состав с курицей и индейкой и 98% животного белка."
  },
  "en": {
   "full": [
    "Prime Kitten — Chicken & Turkey is a premium wet food crafted for your growing little ones. Rich in 98% animal protein, it offers a tasty, nourishing choice that meets the fast development and energy needs of kittens.",
    "This complete and balanced recipe is free from artificial colours, so your small companion receives only the best. The tender, juicy chunks are both appetising and easy to digest, turning every mealtime into a joy."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your kitten's age, weight and activity; always provide access to fresh water.",
   "comp": "A quality recipe with chicken and turkey and 98% animal protein."
  }
 },
 "cats||Prime · Adult||Prime Skin & Coat — Chicken & White Fish": {
  "az": {
   "full": [
    "Prime Skin & Coat — Toyuq və ağ balıq, yetkin pişiklərin sağlam dərisi və parlaq tükü üçün hazırlanmış premium yaş yeməkdir. Toyuq və ağ balığın incə birləşməsi 98% heyvan mənşəli zülal ilə zənginləşərək həm dadlı, həm də qidalı bir təcrübə təqdim edir.",
    "Bu qulluqyönümlü resept pişiyinizin xarici görünüşünü içəridən dəstəkləyir, tükü yumşaq və parlaq saxlayır. Sulu, ətli tikələr gündəlik qidalanmanı zövqlü bir mərasimə çevirir."
   ],
   "feeding": "Qablaşdırma üzərindəki qidalanma cədvəlinə əməl edin və miqdarı pişiyin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz suyun olmasını təmin edin.",
   "comp": "Toyuq və ağ balıq ilə hazırlanmış, 98% heyvan mənşəli zülaldan ibarət keyfiyyətli tərkib."
  },
  "ru": {
   "full": [
    "Prime Skin & Coat — Курица и белая рыба — это премиальный влажный корм, созданный для здоровой кожи и блестящей шерсти взрослых кошек. Изысканное сочетание курицы и белой рыбы, обогащённое 98% животного белка, дарит и вкусное, и питательное угощение.",
    "Этот заботливый рецепт поддерживает внешний вид вашего питомца изнутри, сохраняя шерсть мягкой и сияющей. Сочные мясные кусочки превращают ежедневное кормление в приятный ритуал."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте количество с учётом возраста, веса и активности кошки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Качественный состав с курицей и белой рыбой и 98% животного белка."
  },
  "en": {
   "full": [
    "Prime Skin & Coat — Chicken & White Fish is a premium wet food created for the healthy skin and shiny coat of adult cats. The refined pairing of chicken and white fish, enriched with 98% animal protein, delivers a treat that is both delicious and nourishing.",
    "This care-focused recipe supports your cat's appearance from within, keeping the coat soft and lustrous. The juicy, meaty chunks turn everyday feeding into a pleasurable ritual."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your cat's age, weight and activity; always provide access to fresh water.",
   "comp": "A quality recipe with chicken and white fish and 98% animal protein."
  }
 },
 "cats||Prime · Sterilised||Prime Sterilised — Salmon & Trout": {
  "az": {
   "full": [
    "Prime Sterilised — Qızılbalıq və alabalıq, steril edilmiş pişiklərin ehtiyaclarına uyğunlaşdırılmış premium yaş yeməkdir. Qızılbalıq və alabalığın zərif birləşməsi 98% heyvan mənşəli zülal ilə zənginləşərək tam və ləzzətli bir rasion təqdim edir.",
    "Steril edilmiş pişiklərin xüsusi qayğıya ehtiyacı olduğunu nəzərə alan bu resept onların formada və məmnun qalmasına dəstək olur. Sulu, ətli tikələr gündəlik qidalanmanı həm dadlı, həm də qayğılı edir."
   ],
   "feeding": "Qablaşdırma üzərindəki qidalanma cədvəlinə əməl edin və miqdarı pişiyin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz suyun olmasını təmin edin.",
   "comp": "Qızılbalıq və alabalıq ilə hazırlanmış, 98% heyvan mənşəli zülaldan ibarət keyfiyyətli tərkib."
  },
  "ru": {
   "full": [
    "Prime Sterilised — Лосось и форель — это премиальный влажный корм, адаптированный под потребности стерилизованных кошек. Нежное сочетание лосося и форели, обогащённое 98% животного белка, обеспечивает полноценный и аппетитный рацион.",
    "Учитывая, что стерилизованным кошкам нужна особая забота, этот рецепт помогает им оставаться в форме и довольными. Сочные мясные кусочки делают ежедневное кормление и вкусным, и заботливым."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте количество с учётом возраста, веса и активности кошки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Качественный состав с лососем и форелью и 98% животного белка."
  },
  "en": {
   "full": [
    "Prime Sterilised — Salmon & Trout is a premium wet food tailored to the needs of sterilised cats. The delicate pairing of salmon and trout, enriched with 98% animal protein, makes for a complete and appetising diet.",
    "Recognising that sterilised cats need special care, this recipe helps them stay in shape and contented. The juicy, meaty chunks make everyday feeding both tasty and caring."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your cat's age, weight and activity; always provide access to fresh water.",
   "comp": "A quality recipe with salmon and trout and 98% animal protein."
  }
 },
 "cats||Prime · Sterilised||Prime Sterilised — Turkey, Pheasant & Cranberries": {
  "az": {
   "full": [
    "Sterilizə olunmuş pişiyiniz üçün düşünülmüş Prime Sterilised, zərif hinduşka və qırqovul ətinin lətafətini mərcangilənin təravəti ilə birləşdirir. Yüksək heyvani zülal payı dolğun pəhriz təmin edərək sterilizədən sonra ideal forma və canlılığı qorumağa kömək edir.",
    "Şirəli, ətli tikələr pişiyinizi hər yeməkdə sevindirir, mərcangilə isə təbii təravət qatır. Süni rəngləndirici, dadlandırıcı və konservant olmadan hazırlanan bu reseptura premium qulluğu gündəlik məməyə çevirir."
   ],
   "feeding": "Bələdçi kimi qablaşdırma üzərindəki yemləmə cədvəlinə əməl edin və miqdarı pişiyin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz su əlçatan olsun.",
   "comp": "Keyfiyyətli heyvani zülal mənbələri və təbii tərkib hissələri ilə hazırlanır."
  },
  "ru": {
   "full": [
    "Создан специально для стерилизованных кошек: Prime Sterilised сочетает нежное мясо индейки и фазана с освежающей клюквой. Высокая доля животного белка обеспечивает насыщенное питание и помогает сохранять идеальную форму и жизненный тонус после стерилизации.",
    "Сочные мясные кусочки радуют питомца при каждом кормлении, а клюква добавляет естественной свежести. Рецептура без искусственных красителей, ароматизаторов и консервантов превращает премиальный уход в ежедневное удовольствие."
   ],
   "feeding": "Ориентируйтесь на таблицу кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности кошки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлен из качественных источников животного белка и натуральных ингредиентов."
  },
  "en": {
   "full": [
    "Crafted especially for sterilised cats, Prime Sterilised brings together tender turkey and pheasant with refreshing cranberries. A high share of animal protein delivers rich, satisfying nourishment and helps keep your cat in ideal shape and full of vitality after sterilisation.",
    "Juicy, meaty pieces delight your companion at every meal, while cranberries add a touch of natural freshness. Made without artificial colours, flavours or preservatives, this recipe turns premium care into an everyday pleasure."
   ],
   "feeding": "Follow the feeding table on the pack as a guide and adjust the portion to your cat's age, weight and activity; always keep fresh water available.",
   "comp": "Made with quality animal protein sources and natural ingredients."
  }
 },
 "cats||Prime · Urinary||Prime Urinary — White Fish, Anchovies & Cranberries": {
  "az": {
   "full": [
    "Prime Urinary pişiyinizin sidik yollarının sağlamlığını dəstəkləmək üçün ağ balıq, ançous və mərcangilənin uyğun birləşməsini təklif edir. Yüksək heyvani zülal payı ilə zəngin bu reseptura gündəlik balansı qorumağa diqqətlə yanaşır.",
    "Dəniz dadının zənginliyi şirəli, ətli tikələrdə açılır, mərcangilə isə təbii təravət qatır. Süni rəngləndirici, dadlandırıcı və konservant olmadan hazırlanaraq pişiyinizə həm dadlı, həm də qayğılı qida bəxş edir."
   ],
   "feeding": "Bələdçi kimi qablaşdırma üzərindəki yemləmə cədvəlinə əməl edin və miqdarı pişiyin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz su əlçatan olsun.",
   "comp": "Keyfiyyətli balıq və heyvani mənşəli tərkib hissələri ilə hazırlanır."
  },
  "ru": {
   "full": [
    "Prime Urinary создан для поддержки здоровья мочевыводящих путей и сочетает белую рыбу, анчоусы и клюкву в гармоничной формуле. Высокая доля животного белка обеспечивает полноценное питание с заботой о ежедневном балансе организма.",
    "Богатство морского вкуса раскрывается в сочных мясных кусочках, а клюква добавляет естественной свежести. Рецептура без искусственных красителей, ароматизаторов и консервантов дарит питомцу одновременно вкусную и заботливую еду."
   ],
   "feeding": "Ориентируйтесь на таблицу кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности кошки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлен из качественной рыбы и ингредиентов животного происхождения."
  },
  "en": {
   "full": [
    "Prime Urinary is designed to support your cat's urinary tract health, blending white fish, anchovies and cranberries into a balanced recipe. Rich in animal protein, it offers complete nourishment while caring for everyday wellbeing.",
    "The richness of the sea unfolds in juicy, meaty pieces, while cranberries add a touch of natural freshness. Made without artificial colours, flavours or preservatives, it gives your cat food that is both delicious and caring."
   ],
   "feeding": "Follow the feeding table on the pack as a guide and adjust the portion to your cat's age, weight and activity; always keep fresh water available.",
   "comp": "Made with quality fish and animal-based ingredients."
  }
 },
 "cats||Prime · Weight Control||Prime Weight Control — Chicken, Salmon & Tuna": {
  "az": {
   "full": [
    "Prime Weight Control aktiv formanı qorumaq istəyən pişiklər üçün toyuq, qızılbalıq və tunesin yüngül, lakin dolğun birləşməsini təqdim edir. Yüksək heyvani zülal payı sağlam çəki nəzarətini dəstəkləyərkən pişiyinizi tox və enerjili saxlamağa kömək edir.",
    "Şirəli, ətli tikələr hər yeməyi həzz dolu edir və balıq ləzzəti iştahı çəkir. Süni rəngləndirici, dadlandırıcı və konservant olmadan hazırlanan reseptura zərif qayğını gündəlik vərdişə çevirir."
   ],
   "feeding": "Bələdçi kimi qablaşdırma üzərindəki yemləmə cədvəlinə əməl edin və miqdarı pişiyin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz su əlçatan olsun.",
   "comp": "Keyfiyyətli heyvani zülal və balıq mənbələri ilə hazırlanır."
  },
  "ru": {
   "full": [
    "Prime Weight Control предлагает лёгкое, но полноценное сочетание курицы, лосося и тунца для кошек, которым важно сохранять форму. Высокая доля животного белка поддерживает здоровый контроль веса, помогая питомцу оставаться сытым и энергичным.",
    "Сочные мясные кусочки делают каждый приём пищи удовольствием, а рыбный вкус пробуждает аппетит. Рецептура без искусственных красителей, ароматизаторов и консервантов превращает деликатную заботу в ежедневную привычку."
   ],
   "feeding": "Ориентируйтесь на таблицу кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности кошки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлен из качественных источников животного белка и рыбы."
  },
  "en": {
   "full": [
    "Prime Weight Control offers a light yet satisfying blend of chicken, salmon and tuna for cats who need to stay in shape. A high share of animal protein supports healthy weight management while helping your cat feel full and energetic.",
    "Juicy, meaty pieces make every meal a pleasure, and the fishy flavour tempts the appetite. Made without artificial colours, flavours or preservatives, this recipe turns gentle care into a daily habit."
   ],
   "feeding": "Follow the feeding table on the pack as a guide and adjust the portion to your cat's age, weight and activity; always keep fresh water available.",
   "comp": "Made with quality animal protein and fish sources."
  }
 },
 "cats||Superior Care · Sterilised||Sterilised — Rabbit, Chicken breast": {
  "az": {
   "full": [
    "Superior Care Sterilised sterilizə olunmuş pişiklər üçün zərif dovşan ətini lətafətli toyuq döşü ilə birləşdirən, soss içində təqdim olunan incə filedir. Buğdasız reseptura və yüksək heyvani zülal payı sterilizədən sonra ideal formanın qorunmasına diqqətlə yanaşır.",
    "İştahaçan soss içində üzən yumşaq filelər pişiyinizin hər yeməyini həzzə çevirir. Süni rəngləndirici, dadlandırıcı və konservant olmadan hazırlanaraq gündəlik qida üçün premium seçim təqdim edir."
   ],
   "feeding": "Bələdçi kimi qablaşdırma üzərindəki yemləmə cədvəlinə əməl edin və miqdarı pişiyin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz su əlçatan olsun.",
   "comp": "Keyfiyyətli heyvani zülal mənbələri ilə, buğdasız hazırlanır."
  },
  "ru": {
   "full": [
    "Superior Care Sterilised — это нежное филе в соусе, сочетающее деликатное мясо кролика с лёгкой куриной грудкой для стерилизованных кошек. Рецептура без пшеницы и высокая доля животного белка бережно помогают сохранять идеальную форму после стерилизации.",
    "Мягкие кусочки филе в аппетитном соусе превращают каждый приём пищи в удовольствие. Без искусственных красителей, ароматизаторов и консервантов — это премиальный выбор для ежедневного питания."
   ],
   "feeding": "Ориентируйтесь на таблицу кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности кошки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлен из качественных источников животного белка, без пшеницы."
  },
  "en": {
   "full": [
    "Superior Care Sterilised is a tender fillet in gravy that pairs delicate rabbit with light chicken breast for sterilised cats. A wheat-free recipe with a high share of animal protein gently helps maintain ideal shape after sterilisation.",
    "Soft fillet pieces bathed in an appetising gravy turn every meal into a pleasure for your cat. Made without artificial colours, flavours or preservatives, it is a premium choice for everyday feeding."
   ],
   "feeding": "Follow the feeding table on the pack as a guide and adjust the portion to your cat's age, weight and activity; always keep fresh water available.",
   "comp": "Made with quality animal protein sources and wheat-free."
  }
 },
 "cats||Superior Care · Urinary||Urinary — Duck, Chicken breast": {
  "az": {
   "full": [
    "Superior Care Urinary sidik yollarının sağlamlığına qayğı göstərərək zərif ördək ətini incə toyuq döşü ilə birləşdirən, soss içində təqdim olunan filedir. Mineral səviyyəsinə nəzarət edilən reseptura pişiyinizin gündəlik balansını dəstəkləmək üçün düşünülüb.",
    "İştahaçan soss içində üzən yumşaq filelər hər yeməyə təravət və ləzzət qatır. Süni rəngləndirici, dadlandırıcı və konservant olmadan hazırlanaraq həm dadlı, həm də qayğılı qulluq təqdim edir."
   ],
   "feeding": "Bələdçi kimi qablaşdırma üzərindəki yemləmə cədvəlinə əməl edin və miqdarı pişiyin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz su əlçatan olsun.",
   "comp": "Keyfiyyətli heyvani mənşəli tərkib hissələri ilə, nəzarət olunan mineral səviyyəsi ilə hazırlanır."
  },
  "ru": {
   "full": [
    "Superior Care Urinary — это филе в соусе, заботящееся о здоровье мочевыводящих путей и сочетающее нежное мясо утки с лёгкой куриной грудкой. Рецептура с контролируемым уровнем минералов создана для поддержки ежедневного баланса организма вашей кошки.",
    "Мягкие кусочки филе в аппетитном соусе добавляют свежести и вкуса каждому приёму пищи. Без искусственных красителей, ароматизаторов и консервантов — это одновременно вкусный и заботливый уход."
   ],
   "feeding": "Ориентируйтесь на таблицу кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности кошки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлен из качественных ингредиентов животного происхождения с контролируемым уровнем минералов."
  },
  "en": {
   "full": [
    "Superior Care Urinary is a fillet in gravy that cares for urinary tract health, combining tender duck with light chicken breast. A recipe with controlled mineral levels is designed to support your cat's everyday balance.",
    "Soft fillet pieces bathed in an appetising gravy bring freshness and flavour to every meal. Made without artificial colours, flavours or preservatives, it delivers care that is both delicious and thoughtful."
   ],
   "feeding": "Follow the feeding table on the pack as a guide and adjust the portion to your cat's age, weight and activity; always keep fresh water available.",
   "comp": "Made with quality animal-based ingredients and controlled mineral levels."
  }
 },
 "cats||Superior Care · Kitten||Kitten — Turkey, Chicken breast": {
  "az": {
   "full": [
    "Superior Care Kitten balaca pişiklərin sağlam böyüməsi üçün zərif hinduşka ətini incə toyuq döşü ilə birləşdirən, soss içində təqdim olunan yumşaq filedir. Yüngül və qidalı reseptura həssas körpə orqanizmi üçün xüsusi düşünülüb.",
    "İştahaçan soss içində üzən yumşaq tikələr körpənizin ilk ləzzət təcrübələrini həzzlə doldurur. Süni rəngləndirici, dadlandırıcı və konservant olmadan hazırlanaraq böyümə dövrü üçün premium qulluq təqdim edir."
   ],
   "feeding": "Bələdçi kimi qablaşdırma üzərindəki yemləmə cədvəlinə əməl edin və miqdarı balaca pişiyin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz su əlçatan olsun.",
   "comp": "Keyfiyyətli heyvani zülal mənbələri ilə, böyüyən orqanizm üçün hazırlanır."
  },
  "ru": {
   "full": [
    "Superior Care Kitten — это мягкое филе в соусе, сочетающее нежное мясо индейки с лёгкой куриной грудкой для здорового роста котят. Лёгкая и питательная рецептура специально создана для чувствительного организма малыша.",
    "Мягкие кусочки в аппетитном соусе наполняют первые вкусовые впечатления котёнка удовольствием. Без искусственных красителей, ароматизаторов и консервантов — это премиальный уход в период роста."
   ],
   "feeding": "Ориентируйтесь на таблицу кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности котёнка; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлен из качественных источников животного белка для растущего организма."
  },
  "en": {
   "full": [
    "Superior Care Kitten is a soft fillet in gravy that combines tender turkey with light chicken breast for the healthy growth of kittens. A light, nourishing recipe is specially designed for a young one's sensitive system.",
    "Soft pieces bathed in an appetising gravy fill your kitten's first taste experiences with delight. Made without artificial colours, flavours or preservatives, it offers premium care during the growing stage."
   ],
   "feeding": "Follow the feeding table on the pack as a guide and adjust the portion to your kitten's age, weight and activity; always keep fresh water available.",
   "comp": "Made with quality animal protein sources for a growing body."
  }
 },
 "cats||Superior Care · Weight Control||Weight Control — Herring, Chicken breast": {
  "az": {
   "full": [
    "Superior Care Weight Control formanı qorumaq istəyən pişiklər üçün dəniz balığı siyənəyi incə toyuq döşü ilə birləşdirən, soss içində təqdim olunan yüngül filedir. Reseptura maddələr mübadiləsini yaxşılaşdırmağa yönəlmişdir.",
    "İştahaçan soss içində üzən yumşaq filelər dəniz ləzzətini hər yeməyə daşıyır və iştahı çəkir. Süni rəngləndirici, dadlandırıcı və konservant olmadan hazırlanaraq sağlam çəki nəzarətini ləzzətlə birləşdirir."
   ],
   "feeding": "Bələdçi kimi qablaşdırma üzərindəki yemləmə cədvəlinə əməl edin və miqdarı pişiyin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz su əlçatan olsun.",
   "comp": "Keyfiyyətli balıq və heyvani mənşəli tərkib hissələri ilə hazırlanır."
  },
  "ru": {
   "full": [
    "Superior Care Weight Control — это лёгкое филе в соусе, сочетающее морскую сельдь с нежной куриной грудкой для кошек, которым важно сохранять форму. Рецептура направлена на улучшение обмена веществ.",
    "Мягкие кусочки филе в аппетитном соусе несут морской вкус в каждый приём пищи и пробуждают аппетит. Без искусственных красителей, ароматизаторов и консервантов — здоровый контроль веса в сочетании с удовольствием."
   ],
   "feeding": "Ориентируйтесь на таблицу кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности кошки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлен из качественной рыбы и ингредиентов животного происхождения."
  },
  "en": {
   "full": [
    "Superior Care Weight Control is a light fillet in gravy that combines sea herring with tender chicken breast for cats who need to stay in shape. The recipe is designed to help improve metabolism.",
    "Soft fillet pieces bathed in an appetising gravy carry a taste of the sea into every meal and tempt the appetite. Made without artificial colours, flavours or preservatives, it brings healthy weight control together with pure enjoyment."
   ],
   "feeding": "Follow the feeding table on the pack as a guide and adjust the portion to your cat's age, weight and activity; always keep fresh water available.",
   "comp": "Made with quality fish and animal-based ingredients."
  }
 },
 "dogs||Superior Care · White Dogs||White Dogs — White Fish": {
  "az": {
   "full": [
    "Ağ və açıq tüklü kiçik və mini cinsli yetkin itlər (1–10 kq) üçün xüsusi hazırlanmış bu reseptdə əsas zülal mənbəyi kimi ağ balıq seçilib. Superior Care seriyası tük rənginə görə uyğunlaşdırılır və bu məhsul ağ tükün təmizliyini və parlaqlığını qorumağa kömək edir.",
    "Tərkibə daxil edilən dəyərli komponentlər göz altındakı qonur dəmgözü ləkələrini azaltmağa yönəlib, dərini və tükü isə Omega-3 və Omega-6 yağ turşuları sağlam saxlayır. Beləliklə, balaca dostunuzun zərif xarici görünüşü hər gün qulluq görür."
   ],
   "feeding": "Gündəlik miqdarı qablaşdırmadakı qidalanma cədvəlinə uyğun seçin və itin yaşına, çəkisinə və aktivliyinə görə tənzimləyin; daim təmiz və təzə su əlçatan olsun.",
   "comp": "Yüksək faizli heyvan zülalı və ağ balıqdan ibarət, keyfiyyətli komponentlərlə hazırlanıb."
  },
  "ru": {
   "full": [
    "Этот рецепт с белой рыбой создан специально для взрослых собак малых и мини-пород (1–10 кг) со светлой и белой шерстью. Линия Superior Care подбирается по цвету шерсти, и данный корм помогает сохранить чистоту и сияние белого окраса.",
    "Тщательно подобранные ингредиенты направлены на уменьшение коричневых слёзных дорожек под глазами, а жирные кислоты Омега-3 и Омега-6 поддерживают здоровье кожи и шерсти. Так ваш маленький друг каждый день получает заботу о своём изящном внешнем виде."
   ],
   "feeding": "Подбирайте суточную норму по таблице кормления на упаковке и корректируйте её с учётом возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Высокий процент животного белка и белая рыба в составе из качественных ингредиентов."
  },
  "en": {
   "full": [
    "Crafted especially for adult small and mini breed dogs (1–10 kg) with white and light coats, this recipe puts white fish at the heart of the bowl. As part of the coat-matched Superior Care line, it is designed to keep a pale coat clean, bright and beautifully kept.",
    "Carefully chosen ingredients work to help reduce the brown tear stains beneath the eyes, while Omega-3 and Omega-6 fatty acids nourish healthy skin and coat. Day after day, your little companion enjoys real care for that delicate, elegant look."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the daily amount to your dog's age, weight and activity level; always keep fresh water available.",
   "comp": "Made with quality ingredients and a high percentage of animal protein from white fish."
  }
 },
 "dogs||Superior Care · Red Coat||Red Coat Junior — Small breeds": {
  "az": {
   "full": [
    "Qonur və qızılı tükü olan kiçik cinsli balalar üçün nəzərdə tutulmuş bu Red Coat Junior resepti böyüməyin ən vacib dövründə güclü dəstək verir. RCE kompleksinin köməyi ilə bənövşəyi-qırmızı və qonur çalarlar daha canlı və zəngin görünür.",
    "Omega-3 və Omega-6 yağ turşuları ilə zənginləşdirilmiş formula sağlam inkişafa, möhkəm dəriyə və parlaq tükə zəmin yaradır. Beləliklə, yetişməkdə olan dostunuz hər gün enerjili və gözəl tükə malik böyüyür."
   ],
   "feeding": "Gündəlik miqdarı qablaşdırmadakı qidalanma cədvəlinə uyğun verin və balanın yaşına, çəkisinə və aktivliyinə görə tənzimləyin; daim təmiz və təzə su əlçatan olsun.",
   "comp": "Yüksək faizli heyvan zülalı və faydalı Omega yağ turşuları ilə zənginləşdirilib."
  },
  "ru": {
   "full": [
    "Этот корм Red Coat Junior разработан для щенков малых пород с коричневой и рыжей шерстью и поддерживает их в самый важный период роста. Благодаря комплексу RCE красно-коричневые оттенки выглядят более насыщенными и живыми.",
    "Формула, обогащённая жирными кислотами Омега-3 и Омега-6, закладывает основу для здорового развития, крепкой кожи и блестящей шерсти. Так ваш растущий друг каждый день становится энергичнее и обзаводится красивой шерстью."
   ],
   "feeding": "Давайте суточную норму по таблице кормления на упаковке и корректируйте её с учётом возраста, веса и активности щенка; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Обогащён жирными кислотами Омега и содержит высокий процент животного белка."
  },
  "en": {
   "full": [
    "Red Coat Junior is created for small-breed puppies with brown and red coats, supporting them through the most important stage of growth. With the help of the RCE complex, warm red and brown tones look richer and more vivid.",
    "Rich in Omega-3 and Omega-6 fatty acids, the formula lays the foundation for healthy development, resilient skin and a glossy coat. Each day your growing friend gains energy and a beautifully coloured coat to match."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the daily amount to your puppy's age, weight and activity level; always keep fresh water available.",
   "comp": "Enriched with Omega fatty acids and made with a high percentage of animal protein."
  }
 },
 "dogs||Superior Care · Red Coat||Red Coat Adult — Small breeds": {
  "az": {
   "full": [
    "Qonur və qızılı tükü olan yetkin kiçik cinsli itlər üçün hazırlanmış bu beztaxıl tam rasion gündəlik qidalanmanı zərif xarici görünüşlə birləşdirir. RCE kompleksi tükün qırmızı və qonur çalarlarını qabardaraq rəngin dolğunluğunu və parıltısını dəstəkləyir.",
    "Beztaxıl formula və yüksək faizli heyvan zülalı həzm rahatlığına və ümumi sağlamlığa zəmin yaradır, Omega yağ turşuları isə dərini və tükü qoruyur. Beləliklə, balaca dostunuz həm enerjili, həm də gözoxşayan tüklə qalır."
   ],
   "feeding": "Gündəlik miqdarı qablaşdırmadakı qidalanma cədvəlinə uyğun verin və itin yaşına, çəkisinə və aktivliyinə görə tənzimləyin; daim təmiz və təzə su əlçatan olsun.",
   "comp": "Beztaxıl tərkib və yüksək faizli heyvan zülalı, keyfiyyətli komponentlərlə."
  },
  "ru": {
   "full": [
    "Этот беззерновой полнорацион для взрослых собак малых пород с коричневой и рыжей шерстью объединяет ежедневное питание и заботу о красивом внешнем виде. Комплекс RCE подчёркивает красные и коричневые оттенки шерсти, поддерживая насыщенность цвета и блеск.",
    "Беззерновая формула и высокий процент животного белка создают основу для комфортного пищеварения и общего здоровья, а жирные кислоты Омега берегут кожу и шерсть. Так ваш маленький друг остаётся энергичным и радует ухоженной шубкой."
   ],
   "feeding": "Давайте суточную норму по таблице кормления на упаковке и корректируйте её с учётом возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Беззерновой состав с высоким процентом животного белка из качественных ингредиентов."
  },
  "en": {
   "full": [
    "This grain-free complete diet for adult small-breed dogs with brown and red coats brings together everyday nutrition and care for a beautiful appearance. The RCE complex highlights the red and brown tones of the coat, supporting depth of colour and shine.",
    "A grain-free formula with a high percentage of animal protein lays the groundwork for comfortable digestion and overall wellbeing, while Omega fatty acids protect skin and coat. Your little companion stays lively and proudly shows off a well-kept coat."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the daily amount to your dog's age, weight and activity level; always keep fresh water available.",
   "comp": "A grain-free recipe with a high percentage of animal protein and quality ingredients."
  }
 },
 "dogs||Superior Care · Dark Coat||Dark Coat — Poultry": {
  "az": {
   "full": [
    "Qara və tünd tükü olan bütün cins yetkin itlər üçün hazırlanmış bu Dark Coat resepti tükün dərinliyini və zənginliyini qorumağa yönəlib. DCE kompleksinin köməyi ilə tünd və qara çalarlar uzun müddət dolğun və parlaq qalır.",
    "Omega-3 və Omega-6 yağ turşuları ilə zənginləşdirilmiş formula dərini sağlam saxlayır və tükü ipək kimi parıldadır. Beləliklə, dostunuzun zərif tünd örtüyü hər gün canlı və gözəl görünür."
   ],
   "feeding": "Gündəlik miqdarı qablaşdırmadakı qidalanma cədvəlinə uyğun verin və itin yaşına, çəkisinə və aktivliyinə görə tənzimləyin; daim təmiz və təzə su əlçatan olsun.",
   "comp": "Yüksək faizli heyvan zülalı və faydalı Omega yağ turşuları ilə zənginləşdirilib."
  },
  "ru": {
   "full": [
    "Этот корм Dark Coat для взрослых собак всех пород с чёрной и тёмной шерстью создан, чтобы сохранять глубину и насыщенность окраса. Благодаря комплексу DCE тёмные и чёрные оттенки надолго остаются полными и сияющими.",
    "Формула, обогащённая жирными кислотами Омега-3 и Омега-6, поддерживает здоровье кожи и придаёт шерсти шелковистый блеск. Так благородная тёмная шубка вашего друга каждый день выглядит живой и красивой."
   ],
   "feeding": "Давайте суточную норму по таблице кормления на упаковке и корректируйте её с учётом возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Обогащён жирными кислотами Омега и содержит высокий процент животного белка."
  },
  "en": {
   "full": [
    "Dark Coat is made for adult dogs of all breeds with black and dark coats, designed to preserve the depth and richness of their colour. With the help of the DCE complex, dark and black tones stay full and lustrous for longer.",
    "Rich in Omega-3 and Omega-6 fatty acids, the formula keeps skin healthy and gives the coat a silky shine. Day after day, your dog's elegant dark coat looks vibrant and beautifully kept."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the daily amount to your dog's age, weight and activity level; always keep fresh water available.",
   "comp": "Enriched with Omega fatty acids and made with a high percentage of animal protein."
  }
 },
 "dogs||Weight Control||Weight Control Sterilised — Poultry": {
  "az": {
   "full": [
    "Steril edilmiş bütün cins yetkin itlər üçün hazırlanmış bu Weight Control resepti sağlam çəkini saxlamaq düşünülərək yaradılıb. 68% heyvan zülalı dolğunluq və əzələ tonusunu dəstəkləyir, buğdasız tərkib isə yüngül və balanslı qidalanma təmin edir.",
    "Quş ətinin yumşaq dadı çoxseçimli itlər üçün belə cəlbedicidir, formula isə steril dostunuzun enerji tələbatına uyğunlaşdırılıb. Beləliklə, gündəlik qidalanma həm ləzzətli, həm də formada qalmağa kömək edən olur."
   ],
   "feeding": "Gündəlik miqdarı qablaşdırmadakı qidalanma cədvəlinə uyğun verin və itin yaşına, çəkisinə və aktivliyinə görə tənzimləyin; daim təmiz və təzə su əlçatan olsun.",
   "comp": "68% heyvan zülalı və buğdasız tərkiblə, keyfiyyətli komponentlərdən ibarətdir."
  },
  "ru": {
   "full": [
    "Этот корм Weight Control для стерилизованных взрослых собак всех пород создан с заботой о поддержании здорового веса. 68% животного белка поддерживают чувство сытости и мышечный тонус, а состав без пшеницы обеспечивает лёгкое и сбалансированное питание.",
    "Нежный вкус птицы привлекателен даже для разборчивых собак, а формула учитывает сниженные энергетические потребности стерилизованных питомцев. Так ежедневное кормление становится и вкусным, и помогающим оставаться в форме."
   ],
   "feeding": "Давайте суточную норму по таблице кормления на упаковке и корректируйте её с учётом возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "68% животного белка и состав без пшеницы из качественных ингредиентов."
  },
  "en": {
   "full": [
    "This Weight Control recipe for sterilised adult dogs of all breeds is created with a healthy weight in mind. With 68% animal protein, it supports satiety and muscle tone, while a wheat-free composition keeps meals light and balanced.",
    "The gentle taste of poultry appeals even to fussy dogs, and the formula is tuned to the calmer energy needs of a sterilised pet. Everyday feeding becomes both flavourful and supportive of staying in shape."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the daily amount to your dog's age, weight and activity level; always keep fresh water available.",
   "comp": "Made with 68% animal protein and a wheat-free composition from quality ingredients."
  }
 },
 "dogs||Mini Adult||Mini Adult — Lamb": {
  "az": {
   "full": [
    "Kiçik cinsli yetkin itlər (1–10 kq) üçün hazırlanmış bu Mini Adult resepti dadlı quzu ətini balaca ağıza uyğun kiçik dənəciklərlə birləşdirir. 58% heyvan zülalı gündəlik enerji və əzələ tonusunu dəstəkləyir, buğdasız tərkib isə yüngül qidalanma təmin edir.",
    "Quzu ətinin yumşaq dadı seçici itləri belə razı salır, kiçik qranul forması isə dişləmə və həzmi rahatlaşdırır. Beləliklə, balaca dostunuz hər gün ona görə düşünülmüş ləzzətli yeməkdən həzz alır."
   ],
   "feeding": "Gündəlik miqdarı qablaşdırmadakı qidalanma cədvəlinə uyğun verin və itin yaşına, çəkisinə və aktivliyinə görə tənzimləyin; daim təmiz və təzə su əlçatan olsun.",
   "comp": "58% heyvan zülalı və buğdasız tərkiblə, keyfiyyətli quzu ətindən ibarətdir."
  },
  "ru": {
   "full": [
    "Этот корм Mini Adult для взрослых собак малых пород (1–10 кг) сочетает вкусную ягнятину с мелкими гранулами, удобными для маленькой пасти. 58% животного белка поддерживают ежедневную энергию и мышечный тонус, а состав без пшеницы делает питание лёгким.",
    "Нежный вкус ягнёнка нравится даже привередливым собакам, а мелкая гранула облегчает захват и пищеварение. Так ваш маленький друг каждый день наслаждается едой, продуманной именно для него."
   ],
   "feeding": "Давайте суточную норму по таблице кормления на упаковке и корректируйте её с учётом возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "58% животного белка и состав без пшеницы с качественной ягнятиной."
  },
  "en": {
   "full": [
    "This Mini Adult recipe for adult small-breed dogs (1–10 kg) pairs tasty lamb with small kibble shaped for little mouths. With 58% animal protein, it supports everyday energy and muscle tone, while a wheat-free composition keeps meals light.",
    "The gentle flavour of lamb pleases even fussy dogs, and the small kibble makes picking up and digesting food easier. Each day your little companion enjoys a meal thoughtfully made just for them."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the daily amount to your dog's age, weight and activity level; always keep fresh water available.",
   "comp": "Made with 58% animal protein and quality lamb in a wheat-free composition."
  }
 },
 "dogs||Maxi Adult||Maxi Adult — Poultry": {
  "az": {
   "full": [
    "Böyük cinsli yetkin itlər (25 kq-dan) üçün hazırlanmış bu Maxi Adult resepti güclü bədənin tələblərini ödəmək üçün düşünülüb. Tam 80% heyvan zülalı əzələ kütləsini və gündəlik enerjini güclü şəkildə dəstəkləyir, buğdasız tərkib isə həzmi yüngül saxlayır.",
    "Quş ətinin zəngin dadı iri dostunuzun iştahını açır, formula isə böyük cinslərin aktiv həyat tərzinə uyğunlaşdırılıb. Beləliklə, güclü dostunuz hər gün ona güc və forma verən dolğun qidalanma alır."
   ],
   "feeding": "Gündəlik miqdarı qablaşdırmadakı qidalanma cədvəlinə uyğun verin və itin yaşına, çəkisinə və aktivliyinə görə tənzimləyin; daim təmiz və təzə su əlçatan olsun.",
   "comp": "80% heyvan zülalı və buğdasız tərkiblə, keyfiyyətli komponentlərdən ibarətdir."
  },
  "ru": {
   "full": [
    "Этот корм Maxi Adult для взрослых собак крупных пород (от 25 кг) создан, чтобы отвечать запросам сильного тела. Целых 80% животного белка мощно поддерживают мышечную массу и ежедневную энергию, а состав без пшеницы сохраняет лёгкость пищеварения.",
    "Богатый вкус птицы пробуждает аппетит вашего крупного друга, а формула учитывает активный образ жизни больших пород. Так ваш сильный питомец каждый день получает полноценное питание, дающее силу и форму."
   ],
   "feeding": "Давайте суточную норму по таблице кормления на упаковке и корректируйте её с учётом возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "80% животного белка и состав без пшеницы из качественных ингредиентов."
  },
  "en": {
   "full": [
    "This Maxi Adult recipe for adult large-breed dogs (from 25 kg) is built to meet the demands of a powerful body. A full 80% animal protein strongly supports muscle mass and everyday energy, while a wheat-free composition keeps digestion light.",
    "The rich taste of poultry awakens your big dog's appetite, and the formula is tuned to the active lifestyle of large breeds. Each day your strong companion receives complete nutrition that fuels both power and condition."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the daily amount to your dog's age, weight and activity level; always keep fresh water available.",
   "comp": "Made with 80% animal protein and a wheat-free composition from quality ingredients."
  }
 },
 "dogs||Junior||Junior Lamb — Lamb": {
  "az": {
   "full": [
    "Böyüməkdə olan balalar üçün hazırlanmış bu quzu əti ilə zəngin yem, 2-18 aylıq bütün cins küçüklərin sağlam inkişafını dəstəkləyir. Yüksək heyvan zülalı tərkibi möhkəm əzələlərin və enerjili böyümənin əsasını qoyur, buğda isə tərkibinə daxil edilməyib və həssas mədə üçün daha yüngül seçim təklif edir.",
    "Omega-3 və Omega-6 yağ turşuları ilə zənginləşdirilmiş resept dərinin sağlamlığına və parlaq tükə qayğı göstərir. Süni rəng, dad və konservantlardan azad olan bu premium yem, balanızın həyatının ən vacib dövründə ona etibarlı qidalanma bəxş edir."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı küçüyün yaşına, çəkisinə və aktivliyinə uyğun tənzimləyin; təmiz su həmişə əlçatan olmalıdır.",
   "comp": "Yüksək faizli heyvan zülalı ilə hazırlanır, soya, GMO və süni əlavələr olmadan, Aİ-də istehsal olunur."
  },
  "ru": {
   "full": [
    "Этот насыщенный ягнёнком корм создан для растущих малышей и поддерживает здоровое развитие щенков всех пород в возрасте от 2 до 18 месяцев. Высокое содержание животного белка закладывает основу для крепких мышц и энергичного роста, а отсутствие пшеницы делает его более лёгким выбором для чувствительного пищеварения.",
    "Рецептура, обогащённая жирными кислотами Омега-3 и Омега-6, заботится о здоровье кожи и блеске шёрстки. Без искусственных красителей, ароматизаторов и консервантов этот премиальный корм дарит вашему малышу надёжное питание в самый важный период его жизни."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и регулируйте порцию в зависимости от возраста, веса и активности щенка; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлен с высоким процентом животного белка, без сои, ГМО и искусственных добавок, произведён в ЕС."
  },
  "en": {
   "full": [
    "Crafted for growing little ones, this lamb-rich food supports the healthy development of puppies of all breeds from 2 to 18 months of age. Its high animal protein content lays the foundation for strong muscles and energetic growth, while the wheat-free recipe offers a gentler choice for sensitive young tummies.",
    "Enriched with Omega-3 and Omega-6 fatty acids, the formula nurtures healthy skin and a glossy coat. Free from artificial colours, flavours and preservatives, this premium food gives your puppy dependable nutrition during the most important stage of life."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your puppy's age, weight and activity level; always keep fresh water available.",
   "comp": "Made with a high percentage of animal protein, without soy, GMO or artificial additives, produced in the EU."
  }
 },
 "dogs||Adult||Adult Lamb — Lamb": {
  "az": {
   "full": [
    "Bu quru yem yetkin itlərin gündəlik enerji və sağlamlıq ehtiyaclarını ödəmək üçün dadlı quzu əti əsasında hazırlanıb və bütün cinslər üçün uyğundur. Yüksək heyvan zülalı möhkəm əzələləri və canlı həyat tərzini dəstəkləyir, buğdasız resept isə həssas həzm sistemli itlər üçün yüngül və rahat seçimdir.",
    "Omega-3 və Omega-6 yağ turşuları ilə zənginləşdirilmiş tərkib dərinin sağlamlığına və tükün təbii parlaqlığına qayğı göstərir. Süni rəng, dad və konservantlar olmadan bu premium yem hər gün dolğun və balanslı qidalanma təklif edir."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı itin yaşına, çəkisinə və aktivliyinə uyğun tənzimləyin; təmiz su həmişə əlçatan olmalıdır.",
   "comp": "Yüksək faizli heyvan zülalı ilə hazırlanır, soya, GMO və süni əlavələr olmadan, Aİ-də istehsal olunur."
  },
  "ru": {
   "full": [
    "Этот сухой корм создан на основе вкусного ягнёнка, чтобы удовлетворить ежедневные потребности взрослых собак в энергии и здоровье, и подходит для всех пород. Высокое содержание животного белка поддерживает крепкие мышцы и активный образ жизни, а рецептура без пшеницы становится лёгким и комфортным выбором для собак с чувствительным пищеварением.",
    "Обогащённый жирными кислотами Омега-3 и Омега-6 состав заботится о здоровье кожи и естественном блеске шерсти. Без искусственных красителей, ароматизаторов и консервантов этот премиальный корм обеспечивает полноценное и сбалансированное питание каждый день."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и регулируйте порцию в зависимости от возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлен с высоким процентом животного белка, без сои, ГМО и искусственных добавок, произведён в ЕС."
  },
  "en": {
   "full": [
    "This dry food is built around tasty lamb to meet the everyday energy and wellness needs of adult dogs, and it suits all breeds. A high animal protein content supports strong muscles and an active lifestyle, while the wheat-free recipe makes a light, comfortable choice for dogs with sensitive digestion.",
    "Enriched with Omega-3 and Omega-6 fatty acids, the formula cares for healthy skin and the natural shine of the coat. Free from artificial colours, flavours and preservatives, this premium food delivers complete, balanced nutrition every day."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your dog's age, weight and activity level; always keep fresh water available.",
   "comp": "Made with a high percentage of animal protein, without soy, GMO or artificial additives, produced in the EU."
  }
 },
 "dogs||Wet food||Lamb — Adult dog": {
  "az": {
   "full": [
    "Şirəli ət parçaları ilə zəngin bu yaş yem, yetkin itlərə həm dadlı, həm də qidalı bir təam təqdim edir. Quzu əti həssas damaqlar üçün ləzzətli bir seçimdir, yüksək nəmlik isə hər gün su balansının qorunmasına kömək edir.",
    "Resept dərinin sağlamlığını və tükün təbii parlaqlığını dəstəkləmək üçün düşünülüb. Süni rəng, dad və konservantlardan azad olan bu premium konserv, sevimlinizin gündəlik qidalanmasına dəyər qatır."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı itin yaşına, çəkisinə və aktivliyinə uyğun tənzimləyin; təmiz su həmişə əlçatan olmalıdır.",
   "comp": "Keyfiyyətli tərkib hissələri ilə, süni rəng, dad və konservantlar olmadan, Aİ-də istehsal olunur."
  },
  "ru": {
   "full": [
    "Этот влажный корм с сочными мясными кусочками предлагает взрослым собакам одновременно вкусное и питательное блюдо. Ягнёнок становится аппетитным выбором даже для разборчивых питомцев, а высокое содержание влаги помогает поддерживать водный баланс каждый день.",
    "Рецептура продумана для поддержания здоровья кожи и естественного блеска шерсти. Без искусственных красителей, ароматизаторов и консервантов эти премиальные консервы добавляют ценности ежедневному рациону вашего любимца."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и регулируйте порцию в зависимости от возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлен из качественных ингредиентов, без искусственных красителей, ароматизаторов и консервантов, произведён в ЕС."
  },
  "en": {
   "full": [
    "With juicy meaty chunks, this wet food gives adult dogs a meal that is both tasty and nourishing. Lamb makes an appetising choice even for fussy eaters, while the high moisture content helps support healthy hydration every day.",
    "The recipe is designed to support healthy skin and the natural shine of the coat. Free from artificial colours, flavours and preservatives, this premium can adds real value to your companion's daily diet."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your dog's age, weight and activity level; always keep fresh water available.",
   "comp": "Made with quality ingredients, without artificial colours, flavours or preservatives, produced in the EU."
  }
 },
 "dogs||Wet food||Veal — Adult dog": {
  "az": {
   "full": [
    "Bu yaş yem incə dana əti ilə hazırlanıb və yetkin itlərə asanlıqla həzm olunan, ləzzətli bir təam təqdim edir. Şirəli ət parçaları həssas mədəli itlər üçün belə yüngül və rahat seçimdir, yüksək nəmlik isə gündəlik su balansını dəstəkləyir.",
    "Resept dərinin sağlamlığına və tükün canlı görünüşünə qayğı göstərmək üçün nəzərdə tutulub. Süni rəng, dad və konservantlardan azad olan bu premium konserv, sevimlinizə hər gün etibarlı qidalanma bəxş edir."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı itin yaşına, çəkisinə və aktivliyinə uyğun tənzimləyin; təmiz su həmişə əlçatan olmalıdır.",
   "comp": "Keyfiyyətli tərkib hissələri ilə, süni rəng, dad və konservantlar olmadan, Aİ-də istehsal olunur."
  },
  "ru": {
   "full": [
    "Этот влажный корм приготовлен из нежной телятины и предлагает взрослым собакам легкоусвояемое и аппетитное блюдо. Сочные мясные кусочки становятся лёгким и комфортным выбором даже для собак с чувствительным желудком, а высокое содержание влаги поддерживает ежедневный водный баланс.",
    "Рецептура создана, чтобы заботиться о здоровье кожи и живом виде шерсти. Без искусственных красителей, ароматизаторов и консервантов эти премиальные консервы дарят вашему любимцу надёжное питание каждый день."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и регулируйте порцию в зависимости от возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлен из качественных ингредиентов, без искусственных красителей, ароматизаторов и консервантов, произведён в ЕС."
  },
  "en": {
   "full": [
    "Made with tender veal, this wet food offers adult dogs an easily digestible and appetising meal. The juicy meaty chunks make a light, comfortable choice even for dogs with a sensitive stomach, while the high moisture content supports daily hydration.",
    "The recipe is created to care for healthy skin and a lively-looking coat. Free from artificial colours, flavours and preservatives, this premium can gives your companion dependable nourishment every day."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your dog's age, weight and activity level; always keep fresh water available.",
   "comp": "Made with quality ingredients, without artificial colours, flavours or preservatives, produced in the EU."
  }
 },
 "dogs||Wet food (can)||Turkey & Lamb (Light)": {
  "az": {
   "full": [
    "Hinduşka və quzunun incə birləşməsi ilə hazırlanmış bu yüngül konserv, yetkin itlərə yüngüllük və ləzzəti bir araya gətirən bir təam təqdim edir. Şirəli ət parçaları gündəlik enerjini dəstəkləyərkən, yüngül resept ölçülü qidalanmaya üstünlük verən itlər üçün uyğun seçimdir.",
    "Tərkib dərinin sağlamlığına və tükün təbii parlaqlığına qayğı göstərmək üçün düşünülüb. Süni rəng, dad və konservantlardan azad olan bu premium konserv, sevimlinizin balanslı qidalanmasına dəyər qatır."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı itin yaşına, çəkisinə və aktivliyinə uyğun tənzimləyin; təmiz su həmişə əlçatan olmalıdır.",
   "comp": "Keyfiyyətli tərkib hissələri ilə, süni rəng, dad və konservantlar olmadan, Aİ-də istehsal olunur."
  },
  "ru": {
   "full": [
    "Эти лёгкие консервы с нежным сочетанием индейки и ягнёнка предлагают взрослым собакам блюдо, объединяющее лёгкость и вкус. Сочные мясные кусочки поддерживают ежедневную энергию, а облегчённая рецептура становится подходящим выбором для собак, которым нужно умеренное питание.",
    "Состав продуман, чтобы заботиться о здоровье кожи и естественном блеске шерсти. Без искусственных красителей, ароматизаторов и консервантов эти премиальные консервы добавляют ценности сбалансированному рациону вашего любимца."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и регулируйте порцию в зависимости от возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлен из качественных ингредиентов, без искусственных красителей, ароматизаторов и консервантов, произведён в ЕС."
  },
  "en": {
   "full": [
    "With a delicate pairing of turkey and lamb, this light canned food gives adult dogs a meal that brings together lightness and flavour. The juicy meaty chunks support everyday energy, while the lighter recipe makes a fitting choice for dogs that benefit from more measured feeding.",
    "The formula is designed to care for healthy skin and the natural shine of the coat. Free from artificial colours, flavours and preservatives, this premium can adds value to your companion's balanced diet."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your dog's age, weight and activity level; always keep fresh water available.",
   "comp": "Made with quality ingredients, without artificial colours, flavours or preservatives, produced in the EU."
  }
 },
 "dogs||Wet food (can)||Turkey & Apples (Small Breeds)": {
  "az": {
   "full": [
    "Hinduşka və almanın təravətli birləşməsi ilə hazırlanmış bu konserv, kiçik cinsli yetkin itlərin xüsusi ehtiyaclarına uyğunlaşdırılıb. Şirəli ət parçaları kiçik damaqları məmnun edən ləzzət təqdim edir, bezərzəz resept isə həssas həzm sistemi üçün yüngül seçimdir.",
    "Kiçik dostlar üçün düşünülmüş bu premium konserv, gündəlik qidalanmaya təravət və dəyər qatır. Süni rəng, dad və konservantlardan azad olan tərkib, sevimlinizə etibarlı və balanslı bir təam bəxş edir."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı itin yaşına, çəkisinə və aktivliyinə uyğun tənzimləyin; təmiz su həmişə əlçatan olmalıdır.",
   "comp": "Keyfiyyətli tərkib hissələri ilə, bezərzəz, süni rəng, dad və konservantlar olmadan, Aİ-də istehsal olunur."
  },
  "ru": {
   "full": [
    "Эти консервы со свежим сочетанием индейки и яблок адаптированы под особые потребности взрослых собак мелких пород. Сочные мясные кусочки дарят вкус, который радует маленьких гурманов, а беззерновая рецептура становится лёгким выбором для чувствительного пищеварения.",
    "Продуманные для маленьких друзей, эти премиальные консервы добавляют свежести и ценности ежедневному рациону. Без искусственных красителей, ароматизаторов и консервантов состав дарит вашему любимцу надёжное и сбалансированное блюдо."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и регулируйте порцию в зависимости от возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлен из качественных ингредиентов, беззерновой, без искусственных красителей, ароматизаторов и консервантов, произведён в ЕС."
  },
  "en": {
   "full": [
    "With a fresh combination of turkey and apples, this canned food is tailored to the special needs of adult small-breed dogs. The juicy meaty chunks deliver a flavour that delights little gourmets, while the grain-free recipe makes a light choice for sensitive digestion.",
    "Thoughtfully designed for small companions, this premium can adds freshness and value to the daily diet. Free from artificial colours, flavours and preservatives, the formula gives your pet a dependable, balanced meal."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your dog's age, weight and activity level; always keep fresh water available.",
   "comp": "Made with quality ingredients, grain-free, without artificial colours, flavours or preservatives, produced in the EU."
  }
 },
 "dogs||Wet food (can)||Lamb (Puppy)": {
  "az": {
   "full": [
    "Quzu əti ilə hazırlanmış bu konserv, böyüməkdə olan küçüklərin həssas ehtiyaclarına uyğun yumşaq və ləzzətli bir təam təqdim edir. Şirəli ət parçaları balanın inkişafını dəstəkləyərkən, yüksək nəmlik kiçik bədənin su balansını qorumağa kömək edir.",
    "Resept dərinin sağlamlığına və tükün təbii parlaqlığına qayğı göstərmək üçün düşünülüb. Süni rəng, dad və konservantlardan azad olan bu premium konserv, balanıza həyatının ilk dövründə etibarlı qidalanma bəxş edir."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı küçüyün yaşına, çəkisinə və aktivliyinə uyğun tənzimləyin; təmiz su həmişə əlçatan olmalıdır.",
   "comp": "Keyfiyyətli tərkib hissələri ilə, süni rəng, dad və konservantlar olmadan, Aİ-də istehsal olunur."
  },
  "ru": {
   "full": [
    "Эти консервы с ягнёнком предлагают растущим щенкам нежное и аппетитное блюдо, подходящее их деликатным потребностям. Сочные мясные кусочки поддерживают развитие малыша, а высокое содержание влаги помогает сохранять водный баланс маленького организма.",
    "Рецептура продумана, чтобы заботиться о здоровье кожи и естественном блеске шёрстки. Без искусственных красителей, ароматизаторов и консервантов эти премиальные консервы дарят вашему малышу надёжное питание в самый первый период жизни."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и регулируйте порцию в зависимости от возраста, веса и активности щенка; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлен из качественных ингредиентов, без искусственных красителей, ароматизаторов и консервантов, произведён в ЕС."
  },
  "en": {
   "full": [
    "Made with lamb, this canned food offers growing puppies a tender, appetising meal suited to their delicate needs. The juicy meaty chunks support a youngster's development, while the high moisture content helps keep a small body well hydrated.",
    "The recipe is designed to care for healthy skin and the natural shine of the coat. Free from artificial colours, flavours and preservatives, this premium can gives your little one dependable nourishment in the very first stage of life."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your puppy's age, weight and activity level; always keep fresh water available.",
   "comp": "Made with quality ingredients, without artificial colours, flavours or preservatives, produced in the EU."
  }
 },
 "dogs||Wet food (can)||Beef & Turkey": {
  "az": {
   "full": [
    "Yetkin itinizi dilim-dilim mal əti və hinduşkanın faydalı dadı ilə sevindirin — şirəli, ətli parçalar hər yeməkdə həvəslə gözləniləcək. Bu taxılsız konserv resepti iki keyfiyyətli heyvani zülalı birləşdirərək təbii zəngin dad bəxş edir.",
    "Omega-3 və Omega-6 yağ turşuları ilə zənginləşdirilmiş yem sağlam dəri və parlaq tükü qoruyur. Soyasız, GMO-suz, süni boya, dad və konservantsız — Aİ-də istehsal olunmuş təmiz, premium seçimdir."
   ],
   "feeding": "Qablaşdırmadakı yemləmə cədvəlinə əməl edin və gündəlik miqdarı itinizin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın, daima təmiz suya çıxış təmin edin.",
   "comp": "Keyfiyyətli heyvani zülallardan hazırlanıb, soyasız, GMO-suz və süni əlavələrsizdir."
  },
  "ru": {
   "full": [
    "Порадуйте взрослую собаку нежным мясом говядины и индейки, томлёным до сочных мясных кусочков, которые она будет ждать с удовольствием. Этот беззерновой рецепт в консервах сочетает два качественных животных белка ради насыщенного, естественно богатого вкуса.",
    "Обогащённый жирными кислотами Омега-3 и Омега-6, корм помогает поддерживать здоровье кожи и блеск шерсти. Без сои, без ГМО и без искусственных красителей, ароматизаторов и консервантов — это чистый премиальный выбор, произведённый в ЕС."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте суточную норму с учётом возраста, веса и активности собаки, всегда обеспечивая доступ к свежей воде.",
   "comp": "Изготовлено из качественных животных белков, без сои, ГМО и искусственных добавок."
  },
  "en": {
   "full": [
    "Treat your adult dog to the wholesome goodness of tender beef and turkey, slow-cooked into juicy, meaty chunks they will look forward to at every meal. This grain-free canned recipe pairs two quality animal proteins for a satisfying, naturally rich taste.",
    "Fortified with Omega-3 and Omega-6 fatty acids, it helps nourish healthy skin and a glossy coat from the inside out. With no soy, no GMO, and no artificial colours, flavours or preservatives, it is a clean, premium choice made in the EU."
   ],
   "feeding": "Follow the feeding guide on the pack and adjust the daily amount to your dog's age, weight and activity level, always keeping fresh water available.",
   "comp": "Made with quality animal proteins and free from soy, GMO and artificial additives."
  }
 },
 "dogs||Wet food (can)||Veal (Puppy)": {
  "az": {
   "full": [
    "Böyüyən balanıza zərif dana əti ilə yumşaq, qidalı bir başlanğıc verin — şirəli, yumşaq parçalar asanlıqla yeyilir. Bu taxılsız konserv resepti xüsusilə balalar üçün hazırlanıb və sağlam inkişaf üçün keyfiyyətli heyvani zülal təqdim edir.",
    "Omega-3 və Omega-6 yağ turşuları ilə zənginləşdirilmiş yem balanın həssas dərisinə və yumşaq, parlaq tükünə qayğı göstərir. Soyasız, GMO-suz və süni boya, dad, konservantsız, etibarlı keyfiyyət üçün Aİ-də istehsal olunub."
   ],
   "feeding": "Qablaşdırmadakı yemləmə cədvəlinə əməl edin və porsiyaları balanızın yaşına, çəkisinə və aktivliyinə uyğunlaşdırın, daima təmiz su təmin edin.",
   "comp": "Keyfiyyətli dana zülalından hazırlanıb, soyasız, GMO-suz və süni əlavələrsizdir."
  },
  "ru": {
   "full": [
    "Подарите растущему щенку мягкий и питательный старт с нежной телятиной в виде сочных кусочков, которые легко есть. Этот беззерновой рецепт в консервах создан специально для щенков и обеспечивает качественный животный белок для здорового развития.",
    "Обогащённый жирными кислотами Омега-3 и Омега-6, корм бережно заботится о нежной коже щенка и мягкой блестящей шерсти. Без сои, ГМО и искусственных красителей, ароматизаторов и консервантов, произведено в ЕС."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порции с учётом возраста, веса и активности щенка, всегда обеспечивая доступ к свежей воде.",
   "comp": "Изготовлено из качественного белка телятины, без сои, ГМО и искусственных добавок."
  },
  "en": {
   "full": [
    "Give your growing puppy a gentle, nourishing start with tender veal, served as soft, juicy chunks that are easy to enjoy. This grain-free canned recipe is crafted especially for puppies, delivering quality animal protein to support healthy development.",
    "Enriched with Omega-3 and Omega-6 fatty acids, it helps care for delicate puppy skin and a soft, shiny coat. Free from soy, GMO and artificial colours, flavours and preservatives, and made in the EU for trusted quality."
   ],
   "feeding": "Follow the feeding guide on the pack and adjust portions to your puppy's age, weight and activity, always keeping fresh water within reach.",
   "comp": "Made with quality veal protein and free from soy, GMO and artificial additives."
  }
 },
 "dogs||Wet food (can)||Game": {
  "az": {
   "full": [
    "Yetkin itinizin qabına şirəli ov əti ilə vəhşi təbiətin dadını gətirin — zərif, şirəli parçalar təbii zəngin bir yemək təşkil edir. Bu taxılsız konserv resepti seçici iştahları belə cəlb edən keyfiyyətli heyvani zülal mənbəyi təqdim edir.",
    "Omega-3 və Omega-6 yağ turşuları ilə zənginləşdirilmiş yem sağlam dərini və gözəl, parlaq tükü dəstəkləyir. Soyasız, GMO-suz və süni boya, dad, konservantsız — Aİ-də istehsal olunmuş etibarlı, faydalı qidadır."
   ],
   "feeding": "Qablaşdırmadakı yemləmə cədvəlinə əməl edin və gündəlik miqdarı itinizin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın, daima təmiz suya çıxış təmin edin.",
   "comp": "Keyfiyyətli ov əti zülalından hazırlanıb, soyasız, GMO-suz və süni əlavələrsizdir."
  },
  "ru": {
   "full": [
    "Привнесите вкус дикой природы в миску взрослой собаки с сочной дичью, приготовленной в виде нежных мясных кусочков для естественно насыщенного блюда. Этот беззерновой рецепт в консервах предлагает качественный источник животного белка, привлекательный даже для разборчивых питомцев.",
    "Обогащённый жирными кислотами Омега-3 и Омега-6, корм поддерживает здоровье кожи и красивую блестящую шерсть. Без сои, ГМО и искусственных красителей, ароматизаторов и консервантов — это полезное питание, произведённое в ЕС."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте суточную норму с учётом возраста, веса и активности собаки, всегда обеспечивая доступ к свежей воде.",
   "comp": "Изготовлено из качественного белка дичи, без сои, ГМО и искусственных добавок."
  },
  "en": {
   "full": [
    "Bring a taste of the wild to your adult dog's bowl with succulent game, prepared as tender, juicy chunks for a naturally flavourful meal. This grain-free canned recipe offers a quality animal protein source that appeals to even discerning appetites.",
    "Enriched with Omega-3 and Omega-6 fatty acids, it supports healthy skin and a beautiful, shiny coat. With no soy, no GMO and no artificial colours, flavours or preservatives, it delivers wholesome, EU-made nutrition you can trust."
   ],
   "feeding": "Follow the feeding guide on the pack and adjust the daily amount to your dog's age, weight and activity, always keeping fresh water available.",
   "comp": "Made with quality game protein and free from soy, GMO and artificial additives."
  }
 },
 "dogs||Wet food (can)||Veal & Duck (Small Breed)": {
  "az": {
   "full": [
    "Kiçik cinsli dostlar üçün mükəmməl porsiyalanmış bu konserv resepti zərif dana əti və zəngin ördəyi kiçik itlərin çox sevdiyi şirəli, ətli parçalarda birləşdirir. Taxılsız və keyfiyyətli heyvani zülallardan hazırlanmış bu yem hər tikədə zəngin dad bəxş edir.",
    "Bir-birini tamamlayan iki zülal mənbəyi hər yeməyi həm doyurucu, həm də faydalı edir. Soyasız, GMO-suz və süni boya, dad, konservantsız, Aİ-də istehsal olunub — əzizlənən kiçik cinsli itlər üçün premium seçimdir."
   ],
   "feeding": "Qablaşdırmadakı yemləmə cədvəlinə əməl edin və gündəlik miqdarı kiçik itinizin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın, daima təmiz su təmin edin.",
   "comp": "Keyfiyyətli dana və ördək zülallarından hazırlanıb, soyasız, GMO-suz və süni əlavələrsizdir."
  },
  "ru": {
   "full": [
    "Идеально порционированный для питомцев малых пород, этот рецепт в консервах сочетает нежную телятину и насыщенную утку в сочных мясных кусочках, которые так нравятся маленьким собакам. Беззерновой и приготовленный из качественных животных белков, он дарит яркий вкус в каждом кусочке.",
    "Два дополняющих друг друга источника белка делают каждый приём пищи сытным и полезным. Без сои, ГМО и искусственных красителей, ароматизаторов и консервантов, произведено в ЕС — премиальный выбор для любимых собак малых пород."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте суточную норму с учётом возраста, веса и активности маленькой собаки, всегда обеспечивая доступ к свежей воде.",
   "comp": "Изготовлено из качественных белков телятины и утки, без сои, ГМО и искусственных добавок."
  },
  "en": {
   "full": [
    "Perfectly portioned for small-breed companions, this canned recipe combines tender veal and rich duck into juicy, meaty chunks that smaller dogs adore. Grain-free and made with quality animal proteins, it delivers big flavour in every bite for your little one.",
    "Two complementary protein sources make every meal both satisfying and wholesome. Free from soy, GMO and artificial colours, flavours and preservatives, and made in the EU, it is a premium choice for pampered small-breed dogs."
   ],
   "feeding": "Follow the feeding guide on the pack and adjust the daily amount to your small dog's age, weight and activity, always keeping fresh water available.",
   "comp": "Made with quality veal and duck proteins, free from soy, GMO and artificial additives."
  }
 },
 "dogs||Wet food (can)||Turkey": {
  "az": {
   "full": [
    "Mədəyə zərif və dadı zəngin olan bu hinduşka resepti həssas həzm sisteminə malik yetkin itlər üçün diqqətlə hazırlanıb. Yağsız, asan həzm olunan hinduşka şirəli, ətli parçalar şəklində təqdim olunur və yemək vaxtını həm rahat, həm də dadlı edir.",
    "Taxılsız və qlütensiz olan yem ümumi qıcıqlandırıcılardan qaçır və eyni zamanda keyfiyyətli heyvani zülal təqdim edir. Soyasız, GMO-suz və süni boya, dad, konservantsız — Aİ-də istehsal olunmuş bu resept həssas itlər üçün mehriban, faydalı seçimdir."
   ],
   "feeding": "Qablaşdırmadakı yemləmə cədvəlinə əməl edin və gündəlik miqdarı itinizin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın, daima təmiz suya çıxış təmin edin.",
   "comp": "Asan həzm olunan hinduşkadan hazırlanıb, taxılsız və qlütensizdir, soyasız, GMO-suz və süni əlavələrsizdir."
  },
  "ru": {
   "full": [
    "Бережный для животика и насыщенный по вкусу, этот рецепт с индейкой заботливо создан для взрослых собак с чувствительным пищеварением. Постная, легко усваиваемая индейка подаётся в виде сочных мясных кусочков, делая приём пищи приятным и вкусным.",
    "Беззерновой и без глютена, корм исключает распространённые раздражители, обеспечивая при этом качественный животный белок. Без сои, ГМО и искусственных красителей, ароматизаторов и консервантов — этот произведённый в ЕС рецепт станет деликатным выбором для чувствительных собак."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте суточную норму с учётом возраста, веса и активности собаки, всегда обеспечивая доступ к свежей воде.",
   "comp": "Изготовлено из легко усваиваемой индейки, без зерна и глютена, без сои, ГМО и искусственных добавок."
  },
  "en": {
   "full": [
    "Gentle on tummies and rich in flavour, this turkey recipe is thoughtfully crafted for adult dogs with sensitive digestion. Lean, easily digestible turkey is served as juicy, meaty chunks that make mealtime both comforting and delicious.",
    "Grain-free and gluten-free, it avoids common irritants while delivering quality animal protein. With no soy, no GMO and no artificial colours, flavours or preservatives, this EU-made recipe is a kind, wholesome choice for sensitive dogs."
   ],
   "feeding": "Follow the feeding guide on the pack and adjust the daily amount to your dog's age, weight and activity, always keeping fresh water available.",
   "comp": "Made with easily digestible turkey, grain-free and gluten-free, with no soy, GMO or artificial additives."
  }
 },
 "dogs||Superior Care · Soup||White Dogs Wellness Soup — Tuna & Salmon": {
  "az": {
   "full": [
    "Açıq rəngli tüklü dostunuzu bu zərif velnes şorbası ilə əzizləyin — dadlı, nəm zəngin bulyonda tunes və qızılbalığın incə qarışığı. Tük rənginə uyğunlaşdırılmış Superior Care xəttinin bir hissəsi olan bu şorba xüsusilə ağ və açıq rəngli tüklü itlər üçün yaradılıb.",
    "Balıq əsaslı resept təbii olaraq sağlam dəriyə və yumşaq, parlaq tükə qayğı göstərən qida maddələri ilə zəngindir. İtinizin görünüşünə və rifahına qayğı göstərərkən yemək vaxtına müxtəliflik qatmağın isti, nəmləndirici yoludur."
   ],
   "feeding": "Qablaşdırmadakı yemləmə cədvəlinə əməl edin və porsiyaları itinizin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın, daima təmiz su təmin edin.",
   "comp": "Tunes və qızılbalıqdan hazırlanıb, dəri və tük qayğısını təbii şəkildə dəstəkləyir."
  },
  "ru": {
   "full": [
    "Побалуйте питомца со светлой шерстью этим нежным велнес-супом — деликатным сочетанием тунца и лосося в ароматном, насыщенном влагой бульоне. Входящий в линию Superior Care, подобранную по цвету шерсти, он создан специально для собак с белой и светлой шерстью.",
    "Рецепт на основе рыбы естественно богат питательными веществами, которые помогают поддерживать здоровье кожи и мягкую, сияющую шерсть. Согревающий и увлажняющий способ разнообразить рацион, заботясь о внешнем виде и самочувствии вашей собаки."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порции с учётом возраста, веса и активности собаки, всегда обеспечивая доступ к свежей воде.",
   "comp": "Приготовлено с тунцом и лососем, естественно поддерживает здоровье кожи и шерсти."
  },
  "en": {
   "full": [
    "Pamper your light-coated companion with this gentle wellness soup, a delicate blend of tuna and salmon in a flavourful, moisture-rich broth. Part of the Superior Care line tailored to coat colour, it is created especially for dogs with white and light coats.",
    "The fish-based recipe is naturally rich in nutrients that help nourish healthy skin and a soft, radiant coat. A warming, hydrating way to add variety to mealtime while caring for your dog's appearance and wellbeing."
   ],
   "feeding": "Follow the feeding guide on the pack and adjust servings to your dog's age, weight and activity, always keeping fresh water available.",
   "comp": "Crafted with tuna and salmon, naturally supporting skin and coat care."
  }
 },
 "dogs||Vitamins||Mobility Formula": {
  "az": {
   "full": [
    "İtinizin aktiv və çevik qalmasına Mobility Formula ilə kömək edin — diqqətlə seçilmiş vitamin və minerallardan ibarət tablet əlavəsi. O, oynaqların hərəkətliliyini və ümumi oynaq sağlamlığını dəstəkləmək üçün hazırlanıb ki, dostunuz həyatın hər mərhələsində rahat hərəkət edə bilsin.",
    "Bu formula itinizin gündəlik rejiminə əlavə kimi asanlıqla verilir. O, aktiv həyat tərzi keçirən və ya sadəcə oynaqlarına bir az əlavə qayğıya ehtiyacı olan hər yaşdan itlər üçün məqsədyönlü dəstək təklif edir."
   ],
   "feeding": "Qablaşdırmadakı doza təlimatına əməl edin və itinizin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın, daima təmiz su təmin edin.",
   "comp": "Oynaq sağlamlığını dəstəkləmək üçün seçilmiş vitamin və mineralların məqsədyönlü qarışığı."
  },
  "ru": {
   "full": [
    "Помогите своей собаке оставаться активной и подвижной с Mobility Formula — таблетированной добавкой из тщательно подобранных витаминов и минералов. Она разработана для поддержки подвижности и здоровья суставов, чтобы ваш питомец комфортно двигался на каждом этапе жизни.",
    "Эту формулу легко давать как ежедневное дополнение к рациону собаки. Она обеспечивает целенаправленную поддержку для собак любого возраста, ведущих активный образ жизни или просто нуждающихся в дополнительной заботе о суставах."
   ],
   "feeding": "Следуйте рекомендациям по дозировке на упаковке и корректируйте с учётом возраста, веса и активности собаки, всегда обеспечивая доступ к свежей воде.",
   "comp": "Целенаправленное сочетание витаминов и минералов, подобранное для поддержки здоровья суставов."
  },
  "en": {
   "full": [
    "Help your dog stay active and agile with Mobility Formula, a tablet supplement of carefully selected vitamins and minerals. It is designed to support joint mobility and overall joint health, so your companion can keep moving comfortably through every stage of life.",
    "Easy to give as a daily addition to your dog's routine, this formula offers targeted support for dogs of all ages who lead an active life or simply need a little extra care for their joints."
   ],
   "feeding": "Follow the dosage guidance on the pack and adjust to your dog's age, weight and activity, always keeping fresh water available.",
   "comp": "A targeted blend of vitamins and minerals chosen to support joint health."
  }
 },
 "dogs||Oils||Salmon Oil": {
  "az": {
   "full": [
    "Pişməmiş qızılbalıqdan alınan bu təbii yağ, sevimli pişiyiniz və itiniz üçün təmiz Omega-3 yağ turşuları mənbəyidir. Hər gün yeməyə əlavə edildikdə dəriyə qulluq edir, qaşınmanı azaldır və tükü içəridən qidalandırır.",
    "Müntəzəm istifadə nəticəsində tük parlaq, sıx və sağlam görünüş alır. Omega-3 həmçinin ümumi sağlamlığı və canlılığı dəstəkləyir, heyvanınızın hər mövsümdə öz ən yaxşı formasında qalmasına kömək edir."
   ],
   "feeding": "Yeməyə gündəlik əlavə olaraq qabın üzərindəki cədvələ uyğun verin; heyvanın yaşına, çəkisinə və aktivliyinə görə tənzimləyin və daim təmiz su təmin edin.",
   "comp": "Tərkibində süni əlavələr olmadan, dəri və tükün sağlamlığı üçün dəyərli Omega-3 mənbəyi olan qızılbalıq yağı vardır."
  },
  "ru": {
   "full": [
    "Это натуральное масло из лосося — чистый источник жирных кислот Омега-3 для вашей кошки и собаки. Добавленное в ежедневный рацион, оно ухаживает за кожей, уменьшает зуд и питает шерсть изнутри.",
    "При регулярном применении шерсть становится блестящей, густой и здоровой на вид. Омега-3 также поддерживает общее здоровье и жизненный тонус, помогая питомцу оставаться в наилучшей форме в любое время года."
   ],
   "feeding": "Добавляйте к корму ежедневно согласно таблице на упаковке; корректируйте дозу с учётом возраста, веса и активности животного и всегда обеспечивайте свежую воду.",
   "comp": "Содержит лососёвое масло — ценный источник Омега-3 для здоровья кожи и шерсти, без искусственных добавок."
  },
  "en": {
   "full": [
    "This natural salmon oil is a pure source of Omega-3 fatty acids for your cat and dog. Added to the daily meal, it nourishes the skin from within, helps soothe itching and feeds the coat for a healthy shine.",
    "With regular use the coat becomes glossy, dense and beautifully conditioned. Omega-3 also supports overall wellbeing and vitality, helping your pet look and feel its best in every season."
   ],
   "feeding": "Add to food daily following the feeding table on the pack; adjust the amount to your pet's age, weight and activity, and always provide fresh water.",
   "comp": "Contains salmon oil, a valued source of Omega-3 for skin and coat health, with no artificial additives."
  }
 },
 "dogs||Vitamins||Active Detox": {
  "az": {
   "full": [
    "Active Detox, pişik və itlər üçün MZG sistemidir və təbii volkanik mənşəli klinoptilolit olan MicroZeoGen-in gücündən faydalanır. O, sağlam bağırsaq və düzgün həzm prosesini dəstəkləyərək orqanizmin tam detoksuna kömək edir.",
    "MicroZeoGen təbii şəkildə toksinlərin və ağır metalların bədəndən xaric olunmasına yardım edir, eyni zamanda antioksidant müdafiə təmin edir. Müntəzəm istifadə bağırsaq və immun sisteminin sağlamlığını dəstəkləyərək heyvanınızın daxili tarazlığını qoruyur."
   ],
   "feeding": "Toz formanı qabın üzərindəki cədvələ uyğun olaraq yeməyə əlavə edin; heyvanın yaşına, çəkisinə və aktivliyinə görə tənzimləyin və daim təmiz su təmin edin.",
   "comp": "Tərkibində təbii volkanik mənşəli MicroZeoGen (klinoptilolit) vardır."
  },
  "ru": {
   "full": [
    "Active Detox — это система MZG для кошек и собак, использующая силу MicroZeoGen, природного клиноптилолита вулканического происхождения. Она поддерживает здоровый кишечник и правильное пищеварение, способствуя полному детоксу организма.",
    "MicroZeoGen естественным образом помогает выводить токсины и тяжёлые металлы, обеспечивая при этом антиоксидантную защиту. Регулярное применение поддерживает здоровье кишечника и иммунитета, сохраняя внутренний баланс вашего питомца."
   ],
   "feeding": "Добавляйте порошок к корму согласно таблице на упаковке; корректируйте с учётом возраста, веса и активности животного и всегда обеспечивайте свежую воду.",
   "comp": "Содержит MicroZeoGen (клиноптилолит) природного вулканического происхождения."
  },
  "en": {
   "full": [
    "Active Detox is an MZG system for cats and dogs that harnesses the power of MicroZeoGen, a natural clinoptilolite of volcanic origin. It supports a healthy gut and smooth digestion while encouraging a full-body detox.",
    "MicroZeoGen naturally helps remove toxins and heavy metals from the body while providing antioxidant defence. Regular use supports gut and immune health, keeping your pet's internal balance in great shape."
   ],
   "feeding": "Add the powder to food following the feeding table on the pack; adjust to your pet's age, weight and activity, and always provide fresh water.",
   "comp": "Contains MicroZeoGen (clinoptilolite) of natural volcanic origin."
  }
 },
 "dogs||Vitamins||Puppy Minerals": {
  "az": {
   "full": [
    "Puppy Minerals, böyüməkdə olan balaların incə tələbatlarına uyğun hazırlanmış vitamin və mineral kompleksidir. O, optimal böyüməni dəstəkləyir, gənc immun sistemi gücləndirir və beyin inkişafına töhfə verir.",
    "Bu tabletlər körpə dövründə möhkəm sümük və sağlam inkişaf üçün lazım olan dəyərli mineralları təmin edir. Hər gün asanlıqla verilə bilən bu kompleks balanıza güclü və enerjili bir başlanğıc bəxş edir."
   ],
   "feeding": "Tabletləri qabın üzərindəki cədvələ uyğun olaraq verin; balanın yaşına, çəkisinə və aktivliyinə görə tənzimləyin və daim təmiz su təmin edin.",
   "comp": "Böyümə dövründə dəstək üçün vacib vitamin və minerallarla zənginləşdirilmişdir."
  },
  "ru": {
   "full": [
    "Puppy Minerals — это комплекс витаминов и минералов, разработанный с учётом особых потребностей растущих щенков. Он поддерживает оптимальный рост, укрепляет молодой иммунитет и способствует развитию мозга.",
    "Эти таблетки обеспечивают ценные минералы, необходимые для крепких костей и здорового развития в раннем возрасте. Удобный для ежедневного приёма комплекс даёт вашему щенку сильный и энергичный старт в жизни."
   ],
   "feeding": "Давайте таблетки согласно таблице на упаковке; корректируйте с учётом возраста, веса и активности щенка и всегда обеспечивайте свежую воду.",
   "comp": "Обогащён важными витаминами и минералами для поддержки в период роста."
  },
  "en": {
   "full": [
    "Puppy Minerals is a vitamin and mineral complex tailored to the delicate needs of growing puppies. It supports optimal growth, strengthens the young immune system and aids healthy brain development.",
    "These tablets deliver the valuable minerals needed for strong bones and sound development in the earliest months. Easy to give every day, the complex gives your puppy a strong, energetic start in life."
   ],
   "feeding": "Give the tablets following the feeding table on the pack; adjust to your puppy's age, weight and activity, and always provide fresh water.",
   "comp": "Fortified with essential vitamins and minerals to support the growth phase."
  }
 },
 "dogs||Vitamins||Multivitamins": {
  "az": {
   "full": [
    "Multivitamins, itiniz üçün gündəlik geniş spektrli sağlamlıq dəstəyi təmin edən vitamin tabletləridir. O, immun sistemi gücləndirir, sinir sisteminin balanslı işinə dəstək olur və güclü oynaq və sümüklərin qorunmasına töhfə verir.",
    "Bu mükəmməl tarazlaşdırılmış kompleks, aktiv və sağlam bir həyat üçün lazım olan vacib qida maddələrini bir yerdə toplayır. Müntəzəm istifadə itinizin hər yaşda canlı və formada qalmasına kömək edir."
   ],
   "feeding": "Tabletləri qabın üzərindəki cədvələ uyğun olaraq verin; itin yaşına, çəkisinə və aktivliyinə görə tənzimləyin və daim təmiz su təmin edin.",
   "comp": "Ümumi sağlamlığı dəstəkləmək üçün vacib vitamin və minerallarla zənginləşdirilmişdir."
  },
  "ru": {
   "full": [
    "Multivitamins — это витаминные таблетки, обеспечивающие вашей собаке ежедневную всестороннюю поддержку здоровья. Они укрепляют иммунитет, поддерживают сбалансированную работу нервной системы и способствуют крепости суставов и костей.",
    "Этот тщательно сбалансированный комплекс объединяет важные питательные вещества, необходимые для активной и здоровой жизни. Регулярное применение помогает вашей собаке оставаться бодрой и в хорошей форме в любом возрасте."
   ],
   "feeding": "Давайте таблетки согласно таблице на упаковке; корректируйте с учётом возраста, веса и активности собаки и всегда обеспечивайте свежую воду.",
   "comp": "Обогащён важными витаминами и минералами для поддержки общего здоровья."
  },
  "en": {
   "full": [
    "Multivitamins are vitamin tablets that give your dog all-round daily health support. They strengthen immunity, support the balanced function of the nervous system and help keep joints and bones strong.",
    "This carefully balanced complex brings together the essential nutrients needed for an active, healthy life. Regular use helps your dog stay lively and in great shape at every stage of life."
   ],
   "feeding": "Give the tablets following the feeding table on the pack; adjust to your dog's age, weight and activity, and always provide fresh water.",
   "comp": "Fortified with essential vitamins and minerals to support overall health."
  }
 },
 "dogs||Vitamins||Beauty Formula": {
  "az": {
   "full": [
    "Beauty Formula, itinizin gözəlliyini içəridən bəsləyən vitamin və mineral kompleksidir. Bu xüsusi bəstə sağlam dəri, möhkəm dırnaqlar və parlaq, baxımlı tük üçün hazırlanmışdır.",
    "Hər gün asanlıqla verilə bilən bu tabletlər tükün təbii canlılığını və yumşaqlığını qoruyur. Müntəzəm istifadə nəticəsində itiniz həm sağlam, həm də göz oxşayan bir görünüş əldə edir."
   ],
   "feeding": "Tabletləri qabın üzərindəki cədvələ uyğun olaraq verin; itin yaşına, çəkisinə və aktivliyinə görə tənzimləyin və daim təmiz su təmin edin.",
   "comp": "Dəri və tükün sağlamlığını dəstəkləyən vitamin və minerallarla zənginləşdirilmişdir."
  },
  "ru": {
   "full": [
    "Beauty Formula — это комплекс витаминов и минералов, питающий красоту вашей собаки изнутри. Эта особая формула создана для здоровой кожи, крепких когтей и блестящей, ухоженной шерсти.",
    "Удобные для ежедневного приёма таблетки помогают сохранить природную живость и мягкость шерсти. При регулярном применении ваша собака обретает здоровый и эффектный внешний вид."
   ],
   "feeding": "Давайте таблетки согласно таблице на упаковке; корректируйте с учётом возраста, веса и активности собаки и всегда обеспечивайте свежую воду.",
   "comp": "Обогащён витаминами и минералами для поддержки здоровья кожи и шерсти."
  },
  "en": {
   "full": [
    "Beauty Formula is a vitamin and mineral complex that nourishes your dog's beauty from the inside out. This dedicated blend is crafted for healthy skin, strong nails and a shiny, well-groomed coat.",
    "Easy to give every day, these tablets help preserve the natural softness and vitality of the coat. With regular use your dog gains a look that is both healthy and eye-catching."
   ],
   "feeding": "Give the tablets following the feeding table on the pack; adjust to your dog's age, weight and activity, and always provide fresh water.",
   "comp": "Fortified with vitamins and minerals to support skin and coat health."
  }
 },
 "dogs||Milk replacer||Milk Replacer for Puppies": {
  "az": {
   "full": [
    "Milk Replacer for Puppies, yenicə doğulmuş balaların həssas mədəsi üçün hazırlanmış laktozsuz süd əvəzedicisidir. O, ananın südü əlçatan olmadıqda optimal böyümə üçün lazım olan qidalanmanı təmin edir və həyatın ilk günlərində möhkəm bir başlanğıc verir.",
    "Bu incə bəstə immun müdafiəni dəstəkləyərək kiçik körpələrin sağlam inkişafına kömək edir. Asanlıqla hazırlanan toz, ən kövrək dövrdə balanıza ehtiyac duyduğu qayğı və qidanı bəxş edir."
   ],
   "feeding": "Tozu qabın üzərindəki təlimata uyğun hazırlayın və verin; balanın yaşına və ehtiyacına görə tənzimləyin və daim təmiz su təmin edin.",
   "comp": "Yenicə doğulmuş balaların həssas həzmi üçün laktozsuz hazırlanmışdır."
  },
  "ru": {
   "full": [
    "Milk Replacer for Puppies — это безлактозный заменитель молока, разработанный для чувствительного желудка новорождённых щенков. Он обеспечивает питание, необходимое для оптимального роста, когда материнское молоко недоступно, и даёт малышам крепкий старт в первые дни жизни.",
    "Эта бережная формула поддерживает иммунную защиту и способствует здоровому развитию крошечных щенков. Легко приготавливаемый порошок дарит вашему малышу заботу и питание, в которых он нуждается в самый хрупкий период."
   ],
   "feeding": "Готовьте и давайте порошок согласно инструкции на упаковке; корректируйте с учётом возраста и потребностей щенка и всегда обеспечивайте свежую воду.",
   "comp": "Создан без лактозы для чувствительного пищеварения новорождённых щенков."
  },
  "en": {
   "full": [
    "Milk Replacer for Puppies is a lactose-free milk substitute created for the sensitive stomachs of newborn puppies. It provides the nourishment needed for optimal growth when the mother's milk is unavailable, giving the little ones a strong start in their first days.",
    "This gentle formula supports immune protection and encourages the healthy development of tiny puppies. Easy to prepare, the powder gives your newborn the care and nutrition it needs during its most fragile period."
   ],
   "feeding": "Prepare and give the powder following the instructions on the pack; adjust to the puppy's age and needs, and always provide fresh water.",
   "comp": "Made lactose-free for the sensitive digestion of newborn puppies."
  }
 },
 "dogs||Vitamins||D-Worm Formula": {
  "az": {
   "full": [
    "D-Worm Formula itlər üçün 100% təbii tozdur və sağlam bağırsaq mühitinin saxlanmasına, eləcə də qurdların qarşısının alınmasına dəstək olmaq üçün hazırlanmışdır. Süni əlavələrdən azad olan bu yumşaq formula gündəlik qayğının təbii bir hissəsi kimi düşünülmüşdür.",
    "Müntəzəm istifadə həzm sisteminin balansını dəstəkləyir və itinizin daxili rahatlığına qayğı göstərir. Etibarlı, təbii həll axtaran sahibləri üçün sadə və düşünülmüş seçimdir."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı itinizin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; həmişə təmiz içməli su təmin edin.",
   "comp": "Süni rəng, dad və qoruyucu maddələr olmadan, diqqətlə seçilmiş təbii tərkib hissələri ilə hazırlanmışdır."
  },
  "ru": {
   "full": [
    "D-Worm Formula — это 100% натуральный порошок для собак, созданный для поддержания здоровой среды кишечника и естественной профилактики глистов. Мягкая формула без искусственных добавок задумана как часть повседневного бережного ухода.",
    "Регулярное применение помогает поддерживать баланс пищеварения и заботится о внутреннем комфорте вашей собаки. Это простой и продуманный выбор для владельцев, ищущих надёжное натуральное решение."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте количество в зависимости от возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено из тщательно отобранных натуральных ингредиентов, без искусственных красителей, ароматизаторов и консервантов."
  },
  "en": {
   "full": [
    "D-Worm Formula is a 100% natural powder for dogs, created to maintain a healthy gut environment and support the natural prevention of worms. This gentle, additive-free formula is designed to be part of your everyday routine of caring for your companion.",
    "Used regularly, it helps keep digestion in balance and looks after your dog's inner comfort from within. A simple, thoughtful choice for owners seeking a dependable, natural solution."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your dog's age, weight and activity level; always provide fresh drinking water.",
   "comp": "Made with carefully selected natural ingredients, free from artificial colours, flavours and preservatives."
  }
 },
 "dogs||Vitamins||Stop Stool Eating Formula": {
  "az": {
   "full": [
    "Stop Stool Eating Formula itlərdə koprofagiyanın (nəcis yeməsinin) qarşısını almaq üçün hazırlanmış bitki mənşəli tozdur. Baytarlarla birgə işlənib hazırlanmış bu formula bu narahatedici vərdişi təbii və qayğıkeş şəkildə həll etməyə kömək edir.",
    "Eyni zamanda bağırsaq mikroflorasını dəstəkləyərək həzmin daha balanslı işləməsinə yardım edir. Sahibləri üçün etibarlı, mütəxəssis dəstəkli və gündəlik istifadəyə uyğun bir köməkçidir."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı itinizin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; həmişə təmiz içməli su təmin edin.",
   "comp": "Diqqətlə seçilmiş bitki mənşəli tərkib hissələri ilə, süni əlavələr olmadan hazırlanmışdır."
  },
  "ru": {
   "full": [
    "Stop Stool Eating Formula — растительный порошок для собак, разработанный для предотвращения копрофагии (поедания фекалий). Созданная совместно с ветеринарами, эта формула помогает мягко и заботливо справиться с этой неприятной привычкой.",
    "Одновременно она поддерживает микрофлору кишечника, способствуя более сбалансированной работе пищеварения. Это надёжный помощник для владельцев, созданный при участии специалистов и подходящий для ежедневного применения."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте количество в зависимости от возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено из тщательно отобранных растительных ингредиентов, без искусственных добавок."
  },
  "en": {
   "full": [
    "Stop Stool Eating Formula is a herbal powder for dogs, developed to help prevent coprophagia (stool eating). Created together with vets, this formula offers a gentle, caring way to address this troubling habit.",
    "At the same time it supports the intestinal microflora, helping digestion work in a more balanced way. A reliable, expert-backed helper for owners, suited to everyday use."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your dog's age, weight and activity level; always provide fresh drinking water.",
   "comp": "Made with carefully selected herbal ingredients, free from artificial additives."
  }
 },
 "dogs||Vitamins||Healthy Growth": {
  "az": {
   "full": [
    "Healthy Growth, böyüməkdə olan pişiklər və itlər üçün hazırlanmış MZG sistemidir və sağlam dişlər, oynaqlar və sümüklər, sərbəst hərəkət, eləcə də optimal inkişaf üçün düşünülüb. Təbii vulkanik mənşəli MicroZeoGen daxili tarazlığı dəstəkləyərək gənc orqanizmin güclü təməl qurmasına kömək edir.",
    "Müntəzəm istifadə ən aktiv böyümə dövründə həyati əhəmiyyət daşıyan möhkəm sümük və oynaq sağlamlığına qayğı göstərir. Sevimli dostunuzun enerjili və canlı böyüməsi üçün etibarlı gündəlik dəstəkdir."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı heyvanın yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; həmişə təmiz içməli su təmin edin.",
   "comp": "Təbii vulkanik mənşəli MicroZeoGen (klinoptilolit) əsasında, antioksidant xüsusiyyətləri ilə hazırlanmışdır."
  },
  "ru": {
   "full": [
    "Healthy Growth — это система MZG для растущих кошек и собак, созданная для здоровья зубов, суставов и костей, свободы движений и оптимального развития. Натуральный MicroZeoGen вулканического происхождения поддерживает внутренний баланс, помогая юному организму заложить крепкий фундамент.",
    "Регулярное применение заботится о прочности костей и суставов, что особенно важно в период активного роста. Это надёжная ежедневная поддержка для энергичного и здорового взросления вашего любимца."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте количество в зависимости от возраста, веса и активности животного; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Создано на основе натурального MicroZeoGen (клиноптилолита) вулканического происхождения с антиоксидантными свойствами."
  },
  "en": {
   "full": [
    "Healthy Growth is an MZG system for growing cats and dogs, designed to support healthy teeth, joints and bones, free movement and optimal development. Natural MicroZeoGen of volcanic origin supports inner balance, helping a young body build strong foundations.",
    "Used regularly, it looks after the bone and joint health that matters most during the active growing years. A dependable daily support for an energetic, thriving start in life."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your pet's age, weight and activity level; always provide fresh drinking water.",
   "comp": "Built around natural MicroZeoGen (clinoptilolite) of volcanic origin, with antioxidant properties."
  }
 },
 "dogs||Vitamins||Healthy Ageing": {
  "az": {
   "full": [
    "Healthy Ageing, yaşlı pişiklər və itlər üçün hazırlanmış MZG sistemidir və dişlər, oynaqlar və sümüklər, sərbəst hərəkət, qida maddələrinin udulması və immunitet üçün düşünülüb. Təbii vulkanik mənşəli MicroZeoGen toksinlərin təbii şəkildə təmizlənməsinə kömək edərək yaşlanan orqanizmi içəridən dəstəkləyir.",
    "Müntəzəm istifadə hərəkət rahatlığına və ümumi həyat keyfiyyətinə qayğı göstərərək sevimli dostunuzun illər boyu canlı qalmasına yardım edir. Qayğıkeş sahibləri üçün yaşlılıq dövründə düşünülmüş gündəlik dəstəkdir."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı heyvanın yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; həmişə təmiz içməli su təmin edin.",
   "comp": "Təbii vulkanik mənşəli MicroZeoGen (klinoptilolit) əsasında, detoks və antioksidant xüsusiyyətləri ilə hazırlanmışdır."
  },
  "ru": {
   "full": [
    "Healthy Ageing — это система MZG для пожилых кошек и собак, созданная для здоровья зубов, суставов и костей, свободы движений, усвоения питательных веществ и иммунитета. Натуральный MicroZeoGen вулканического происхождения помогает естественному выведению токсинов, поддерживая стареющий организм изнутри.",
    "Регулярное применение заботится о комфорте движений и общем качестве жизни, помогая вашему любимцу оставаться бодрым с годами. Это продуманная ежедневная поддержка для заботливых владельцев в зрелом возрасте питомца."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте количество в зависимости от возраста, веса и активности животного; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Создано на основе натурального MicroZeoGen (клиноптилолита) вулканического происхождения с детокс- и антиоксидантными свойствами."
  },
  "en": {
   "full": [
    "Healthy Ageing is an MZG system for senior cats and dogs, designed to support teeth, joints and bones, free movement, nutrient absorption and immunity. Natural MicroZeoGen of volcanic origin helps the natural removal of toxins, supporting an ageing body from within.",
    "Used regularly, it cares for comfortable movement and overall quality of life, helping your companion stay lively through the years. A thoughtful daily support for caring owners during the senior chapter."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your pet's age, weight and activity level; always provide fresh drinking water.",
   "comp": "Built around natural MicroZeoGen (clinoptilolite) of volcanic origin, with detox and antioxidant properties."
  }
 },
 "dogs||Superior Care · Snacks||White Dogs Junior — Healthy Growth": {
  "az": {
   "full": [
    "White Dogs Junior — Healthy Growth, açıq və ağ tüklü balalar üçün hazırlanmış dənsiz yumşaq snəklərdir. Həşərat zülalı ilə zənginləşdirilmiş bu dadlı tikələr sağlam böyümə və inkişafı dəstəkləyərkən həssas həzm sistemi üçün də yumşaqdır.",
    "Superior Care xəttinin bir parçası olaraq açıq tüklü balaların xüsusi ehtiyaclarına uyğunlaşdırılıb. Təlim mükafatı və ya gün ərzində qayğıkeş bir ləzzət kimi mükəmməl seçimdir."
   ],
   "feeding": "Qablaşdırmadakı tövsiyələrə əməl edin və snəkləri balanızın yaşına, çəkisinə və aktivliyinə uyğun məhdud miqdarda əlavə yem kimi verin; həmişə təmiz içməli su təmin edin.",
   "comp": "Dənsiz resept və həşərat zülalı ilə, süni rəng, dad və qoruyucu maddələr olmadan hazırlanmışdır."
  },
  "ru": {
   "full": [
    "White Dogs Junior — Healthy Growth — это беззерновые мягкие снеки для щенков со светлой и белой шерстью. Обогащённые белком насекомых, эти аппетитные кусочки поддерживают здоровый рост и развитие, оставаясь мягкими для чувствительного пищеварения.",
    "Как часть линейки Superior Care, они адаптированы под особые потребности щенков со светлой шерстью. Прекрасный выбор в качестве награды за обучение или заботливого лакомства в течение дня."
   ],
   "feeding": "Следуйте рекомендациям на упаковке и давайте снеки как дополнительное лакомство в умеренном количестве с учётом возраста, веса и активности щенка; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено по беззерновому рецепту с белком насекомых, без искусственных красителей, ароматизаторов и консервантов."
  },
  "en": {
   "full": [
    "White Dogs Junior — Healthy Growth are grain-free soft snacks crafted for puppies with light and white coats. Enriched with insect protein, these tasty morsels support healthy growth and development while staying gentle on a sensitive tummy.",
    "As part of the Superior Care line, they are matched to the special needs of light-coated youngsters. A wonderful choice as a training reward or a caring treat throughout the day."
   ],
   "feeding": "Follow the guidance on the pack and offer the snacks as a supplementary treat in moderate amounts, adjusted to your puppy's age, weight and activity; always provide fresh drinking water.",
   "comp": "Made to a grain-free recipe with insect protein, free from artificial colours, flavours and preservatives."
  }
 },
 "dogs||Superior Care · Snacks||White Dogs — Daily Oral Care": {
  "az": {
   "full": [
    "White Dogs — Daily Oral Care, açıq və ağ tüklü yetkin itlər üçün hazırlanmış dənsiz yumşaq snəklərdir və hər gün ağız sağlamlığına qayğı göstərmək üçün düşünülüb. Həşərat zülalı ilə zənginləşdirilmiş bu yumşaq tikələr ləzzətli bir mükafatı gündəlik diş qayğısı ilə birləşdirir.",
    "Superior Care xəttinin bir parçası olaraq açıq tüklü itlərin xüsusi ehtiyaclarına uyğunlaşdırılıb. Hər gün təbii və xoş bir anla ağız təravətini dəstəkləməyin asan yoludur."
   ],
   "feeding": "Qablaşdırmadakı tövsiyələrə əməl edin və snəkləri itinizin yaşına, çəkisinə və aktivliyinə uyğun məhdud miqdarda əlavə yem kimi verin; həmişə təmiz içməli su təmin edin.",
   "comp": "Dənsiz resept və həşərat zülalı ilə, süni rəng, dad və qoruyucu maddələr olmadan hazırlanmışdır."
  },
  "ru": {
   "full": [
    "White Dogs — Daily Oral Care — это беззерновые мягкие снеки для взрослых собак со светлой и белой шерстью, созданные для ежедневной заботы о здоровье полости рта. Обогащённые белком насекомых, эти мягкие кусочки сочетают вкусную награду с повседневным уходом за зубами.",
    "Как часть линейки Superior Care, они адаптированы под особые потребности собак со светлой шерстью. Это лёгкий способ поддерживать свежесть полости рта каждый день естественным и приятным образом."
   ],
   "feeding": "Следуйте рекомендациям на упаковке и давайте снеки как дополнительное лакомство в умеренном количестве с учётом возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено по беззерновому рецепту с белком насекомых, без искусственных красителей, ароматизаторов и консервантов."
  },
  "en": {
   "full": [
    "White Dogs — Daily Oral Care are grain-free soft snacks for adult dogs with light and white coats, created for everyday oral care. Enriched with insect protein, these tender morsels combine a tasty reward with daily attention to clean teeth.",
    "As part of the Superior Care line, they are matched to the special needs of light-coated dogs. An easy way to support fresh, healthy oral hygiene each day in a natural, enjoyable moment."
   ],
   "feeding": "Follow the guidance on the pack and offer the snacks as a supplementary treat in moderate amounts, adjusted to your dog's age, weight and activity; always provide fresh drinking water.",
   "comp": "Made to a grain-free recipe with insect protein, free from artificial colours, flavours and preservatives."
  }
 },
 "dogs||Superior Care · Snacks||White Dogs — Immune Health": {
  "az": {
   "full": [
    "White Dogs — Immune Health, açıq və ağ tüklü yetkin itlər üçün hazırlanmış dənsiz yumşaq snəklərdir. Dadlı siyənək balığı ilə hazırlanan bu yumşaq tikələr təbii müdafiə sisteminin dəstəklənməsinə kömək edərkən damaq dadına xoş gəlir.",
    "Superior Care xəttinin bir parçası olaraq açıq tüklü itlərin xüsusi ehtiyaclarına uyğunlaşdırılıb. İtinizin gündəlik sağlamlığına qayğı göstərmək üçün ləzzətli və qayğıkeş bir mükafatdır."
   ],
   "feeding": "Qablaşdırmadakı tövsiyələrə əməl edin və snəkləri itinizin yaşına, çəkisinə və aktivliyinə uyğun məhdud miqdarda əlavə yem kimi verin; həmişə təmiz içməli su təmin edin.",
   "comp": "Dənsiz resept və siyənək balığı ilə, süni rəng, dad və qoruyucu maddələr olmadan hazırlanmışdır."
  },
  "ru": {
   "full": [
    "White Dogs — Immune Health — это беззерновые мягкие снеки для взрослых собак со светлой и белой шерстью. Приготовленные с аппетитной сельдью, эти мягкие кусочки помогают поддерживать естественные защитные силы организма и радуют вкусом.",
    "Как часть линейки Superior Care, они адаптированы под особые потребности собак со светлой шерстью. Это вкусная и заботливая награда для поддержания ежедневного здоровья вашей собаки."
   ],
   "feeding": "Следуйте рекомендациям на упаковке и давайте снеки как дополнительное лакомство в умеренном количестве с учётом возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено по беззерновому рецепту с сельдью, без искусственных красителей, ароматизаторов и консервантов."
  },
  "en": {
   "full": [
    "White Dogs — Immune Health are grain-free soft snacks for adult dogs with light and white coats. Made with tasty herring, these tender morsels help support the body's natural defences while delighting the palate.",
    "As part of the Superior Care line, they are matched to the special needs of light-coated dogs. A flavourful, caring reward to look after your dog's everyday wellbeing."
   ],
   "feeding": "Follow the guidance on the pack and offer the snacks as a supplementary treat in moderate amounts, adjusted to your dog's age, weight and activity; always provide fresh drinking water.",
   "comp": "Made to a grain-free recipe with herring, free from artificial colours, flavours and preservatives."
  }
 },
 "dogs||Superior Care · Snacks||White Dogs — Healthy Hips & Joints": {
  "az": {
   "full": [
    "Açıq və ağ tüklü yetkin itlər üçün hazırlanmış bu dənsiz yumşaq tıxaclar gündəlik mükafatlandırmanı həqiqi qulluqla birləşdirir. Tərkibindəki ağ balıq dadlı və yüngül zülal mənbəyidir, qlükozamin və xondroitin isə sümük-oynaq sisteminin sağlamlığını dəstəkləyir.",
    "Hər tıxac aktiv həyat tərzi sürən, oynaqlarının çevikliyinə ehtiyac duyan dostunuz üçün düşünülmüşdür. Yumşaq tekstura asanlıqla çeynənilir və hər yaşda mükafat və ya təlim anı üçün idealdır."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı itin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz su təmin edin.",
   "comp": "Keyfiyyətli heyvani zülal mənbələri ilə hazırlanır, süni rəng, dad və konservant əlavə edilmir."
  },
  "ru": {
   "full": [
    "Эти беззерновые мягкие лакомства созданы для взрослых собак со светлой и белой шерстью и сочетают вкусное угощение с настоящей заботой. Белая рыба служит лёгким и аппетитным источником белка, а глюкозамин и хондроитин поддерживают здоровье суставов и связок.",
    "Каждое лакомство продумано для активного питомца, которому важна подвижность и крепость суставов. Нежная текстура легко разжёвывается и делает их идеальными для поощрения или дрессировки в любом возрасте."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте количество с учётом возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено из качественных источников животного белка, без искусственных красителей, ароматизаторов и консервантов."
  },
  "en": {
   "full": [
    "Created for adult dogs with light and white coats, these grain-free soft snacks combine a tasty reward with genuine care. White fish provides a light, appetising source of protein, while glucosamine and chondroitin help support healthy hips and joints.",
    "Every snack is designed for an active companion who relies on supple, strong joints. The soft texture is easy to chew, making these treats perfect for rewarding or training at any age."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your dog's age, weight and activity level; always provide fresh water.",
   "comp": "Made with quality animal protein sources, with no artificial colours, flavours or preservatives."
  }
 },
 "dogs||Superior Care · Snacks||White Dogs — Intestinal Care": {
  "az": {
   "full": [
    "Açıq və ağ tüklü yetkin itlər üçün nəzərdə tutulmuş bu dənsiz yumşaq tıxaclar həssas həzm sistemini nəzərə alaraq hazırlanıb. Ağ balıq və düyünün uyğunlaşdırılmış birləşməsi yüngül və asan həzm olunan zövqlü mükafat təqdim edir.",
    "Mədə-bağırsaq rahatlığına diqqət yetirən sahiblər üçün ideal seçimdir. Yumşaq və dadlı struktur gündəlik mükafatlandırmanı zərif həzm dəstəyi ilə birləşdirir."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı itin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz su təmin edin.",
   "comp": "Keyfiyyətli heyvani zülal mənbələri ilə hazırlanır, süni rəng, dad və konservant əlavə edilmir."
  },
  "ru": {
   "full": [
    "Эти беззерновые мягкие лакомства предназначены для взрослых собак со светлой и белой шерстью и созданы с заботой о чувствительном пищеварении. Продуманное сочетание белой рыбы и риса даёт лёгкое, легко усваиваемое и аппетитное угощение.",
    "Это идеальный выбор для владельцев, которые уделяют внимание комфорту желудочно-кишечного тракта питомца. Мягкая и вкусная текстура соединяет ежедневное поощрение с деликатной поддержкой пищеварения."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте количество с учётом возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено из качественных источников животного белка, без искусственных красителей, ароматизаторов и консервантов."
  },
  "en": {
   "full": [
    "These grain-free soft snacks are made for adult dogs with light and white coats, crafted with sensitive digestion in mind. A thoughtful blend of white fish and rice delivers a light, easily digestible and appetising reward.",
    "They are an ideal choice for owners who care about their pet's digestive comfort. The soft, tasty texture pairs everyday rewarding with gentle support for the gut."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your dog's age, weight and activity level; always provide fresh water.",
   "comp": "Made with quality animal protein sources, with no artificial colours, flavours or preservatives."
  }
 },
 "dogs||Superior Care · Snacks||White Dogs — Endurance": {
  "az": {
   "full": [
    "Açıq və ağ tüklü, enerjili yetkin itlər üçün hazırlanan bu dənsiz yumşaq tıxaclar gücə və dözümlülüyə dəstək olur. Həşərat zülalı və düyünün birləşməsi davamlı enerji üçün yüngül və müasir zülal mənbəyi təqdim edir.",
    "Hərəkətli və oynaq dostunuzun günü boyu formada qalmasına kömək edir. Yumşaq tekstura həm aktivlik anlarında, həm də gündəlik mükafat üçün mükəmməl seçimdir."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı itin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz su təmin edin.",
   "comp": "Keyfiyyətli zülal mənbələri ilə hazırlanır, süni rəng, dad və konservant əlavə edilmir."
  },
  "ru": {
   "full": [
    "Созданные для энергичных взрослых собак со светлой и белой шерстью, эти беззерновые мягкие лакомства поддерживают силу и выносливость. Сочетание белка насекомых и риса даёт лёгкий и современный источник белка для устойчивой энергии.",
    "Они помогают подвижному и игривому питомцу оставаться в форме на протяжении всего дня. Мягкая текстура идеальна как для активных моментов, так и для ежедневного поощрения."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте количество с учётом возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено из качественных источников белка, без искусственных красителей, ароматизаторов и консервантов."
  },
  "en": {
   "full": [
    "Created for energetic adult dogs with light and white coats, these grain-free soft snacks support strength and endurance. A blend of insect protein and rice offers a light, modern source of protein for sustained energy.",
    "They help your active, playful companion stay in top form throughout the day. The soft texture is perfect both for moments of activity and for everyday rewarding."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your dog's age, weight and activity level; always provide fresh water.",
   "comp": "Made with quality protein sources, with no artificial colours, flavours or preservatives."
  }
 },
 "dogs||Superior Care · Snacks||Red Coat — Hypoallergenic & Intestinal Care": {
  "az": {
   "full": [
    "Qırmızı və tünd tüklü yetkin itlər üçün hazırlanan bu dənsiz yumşaq tıxaclar həssas dostlar üçün düşünülmüş hipoallergen mükafatdır. Lososun zərif dadı asan həzm olunan, dadlı və qayğılı bir təcrübə təqdim edir.",
    "Həzm rahatlığına və həssas qidalanmaya diqqət yetirən sahiblər üçün ideal seçimdir. Yumşaq struktur gündəlik mükafatlandırmanı mədə-bağırsaq dəstəyi ilə birləşdirir."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı itin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz su təmin edin.",
   "comp": "Keyfiyyətli heyvani zülal mənbələri ilə hazırlanır, süni rəng, dad və konservant əlavə edilmir."
  },
  "ru": {
   "full": [
    "Эти беззерновые мягкие лакомства созданы для взрослых собак с рыжей и тёмной шерстью и представляют собой гипоаллергенное угощение, продуманное для чувствительных питомцев. Нежный вкус лосося дарит легко усваиваемое, аппетитное и заботливое лакомство.",
    "Это идеальный выбор для владельцев, которые уделяют внимание комфорту пищеварения и чувствительному питанию. Мягкая структура соединяет ежедневное поощрение с поддержкой желудочно-кишечного тракта."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте количество с учётом возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено из качественных источников животного белка, без искусственных красителей, ароматизаторов и консервантов."
  },
  "en": {
   "full": [
    "Created for adult dogs with red and dark coats, these grain-free soft snacks are a hypoallergenic reward designed for sensitive companions. The gentle taste of salmon delivers an easily digestible, appetising and caring treat.",
    "They are an ideal choice for owners who focus on digestive comfort and sensitive feeding. The soft structure brings together everyday rewarding with support for the gut."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your dog's age, weight and activity level; always provide fresh water.",
   "comp": "Made with quality animal protein sources, with no artificial colours, flavours or preservatives."
  }
 },
 "dogs||Superior Care · Snacks||Red Coat — Healthy Skin & Coat": {
  "az": {
   "full": [
    "Qırmızı və tünd tüklü yetkin itlər üçün nəzərdə tutulmuş bu dənsiz yumşaq tıxaclar parlaq görünüş üçün düşünülüb. Losos yağı və sink dəri sağlamlığını və tüklərin təbii parıltısını dəstəkləyir, qırmızı və tünd tüklərin gözəlliyini ön plana çıxarır.",
    "Hər mükafat dostunuzun zahiri gözəlliyinə qulluq edərkən zövqlü bir an bəxş edir. Yumşaq tekstura asanlıqla çeynənilir və gündəlik istifadə üçün idealdır."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı itin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz su təmin edin.",
   "comp": "Losos yağı kimi keyfiyyətli tərkib hissələri ilə zənginləşdirilib, süni rəng, dad və konservant əlavə edilmir."
  },
  "ru": {
   "full": [
    "Эти беззерновые мягкие лакомства предназначены для взрослых собак с рыжей и тёмной шерстью и созданы для сияющего внешнего вида. Лососёвое масло и цинк поддерживают здоровье кожи и естественный блеск шерсти, подчёркивая красоту рыжего и тёмного окраса.",
    "Каждое угощение дарит вкусный момент, одновременно заботясь о внешней красоте питомца. Мягкая текстура легко разжёвывается и идеально подходит для ежедневного использования."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте количество с учётом возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Обогащено качественными ингредиентами, такими как лососёвое масло, без искусственных красителей, ароматизаторов и консервантов."
  },
  "en": {
   "full": [
    "These grain-free soft snacks are made for adult dogs with red and dark coats and crafted for a radiant appearance. Salmon oil and zinc support healthy skin and a natural shine, bringing out the beauty of red and dark coats.",
    "Each reward offers a tasty moment while caring for your companion's outward beauty. The soft texture is easy to chew and ideal for everyday use."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your dog's age, weight and activity level; always provide fresh water.",
   "comp": "Enriched with quality ingredients such as salmon oil, with no artificial colours, flavours or preservatives."
  }
 },
 "dogs||Superior Care · Snacks||Red Coat — Healthy Body & Endurance": {
  "az": {
   "full": [
    "Qırmızı və tünd tüklü, aktiv yetkin itlər üçün hazırlanan bu dənsiz yumşaq tıxaclar güclü bədən və dözümlülük üçün düşünülüb. Quzu əti dadlı və keyfiyyətli zülal mənbəyi təqdim edir, L-karnitin isə enerji və forma saxlanmasına dəstək olur.",
    "Hərəkətli və enerjili dostunuzun gün boyu formada qalmasına kömək edir. Yumşaq tekstura həm təlim, həm də gündəlik mükafat anları üçün mükəmməldir."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı itin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz su təmin edin.",
   "comp": "Keyfiyyətli heyvani zülal mənbələri ilə hazırlanır, süni rəng, dad və konservant əlavə edilmir."
  },
  "ru": {
   "full": [
    "Созданные для активных взрослых собак с рыжей и тёмной шерстью, эти беззерновые мягкие лакомства продуманы для крепкого тела и выносливости. Ягнёнок служит вкусным и качественным источником белка, а L-карнитин поддерживает энергию и хорошую форму.",
    "Они помогают подвижному и энергичному питомцу оставаться в форме в течение всего дня. Мягкая текстура отлично подходит как для дрессировки, так и для ежедневного поощрения."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте количество с учётом возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено из качественных источников животного белка, без искусственных красителей, ароматизаторов и консервантов."
  },
  "en": {
   "full": [
    "Created for active adult dogs with red and dark coats, these grain-free soft snacks are designed for a strong body and lasting endurance. Lamb provides a tasty, quality source of protein, while L-carnitine supports energy and good condition.",
    "They help your lively, energetic companion stay in form throughout the day. The soft texture is perfect both for training and for everyday rewarding."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your dog's age, weight and activity level; always provide fresh water.",
   "comp": "Made with quality animal protein sources, with no artificial colours, flavours or preservatives."
  }
 },
 "dogs||Superior Care · Snacks||Red Coat Junior — Gums & Oral Care": {
  "az": {
   "full": [
    "Qırmızı və tünd tüklü balaca küçüklər üçün hazırlanan bu dənsiz yumşaq tıxaclar böyümə dövründəki dostlarınız üçün düşünülmüş zərif mükafatdır. Həşərat zülalı yüngül və müasir zülal mənbəyi təqdim edir, struktur isə diş əti sağlamlığını və ağız boşluğuna qulluğu dəstəkləyir.",
    "Hər tıxac təlim və mükafat anlarını balaca dostunuzun ehtiyaclarına uyğunlaşdırır. Yumşaq tekstura həssas dişlər üçün asan çeynənilir və gündəlik istifadə üçün idealdır."
   ],
   "feeding": "Qablaşdırmadakı qidalanma cədvəlinə əməl edin və miqdarı küçüyün yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz su təmin edin.",
   "comp": "Keyfiyyətli zülal mənbələri ilə hazırlanır, süni rəng, dad və konservant əlavə edilmir."
  },
  "ru": {
   "full": [
    "Эти беззерновые мягкие лакомства созданы для щенков с рыжей и тёмной шерстью и представляют собой деликатное угощение, продуманное для питомцев в период роста. Белок насекомых даёт лёгкий и современный источник белка, а структура лакомства поддерживает здоровье дёсен и уход за полостью рта.",
    "Каждое лакомство адаптирует моменты дрессировки и поощрения к потребностям вашего малыша. Мягкая текстура легко разжёвывается чувствительными зубами и идеально подходит для ежедневного использования."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте количество с учётом возраста, веса и активности щенка; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено из качественных источников белка, без искусственных красителей, ароматизаторов и консервантов."
  },
  "en": {
   "full": [
    "Created for puppies with red and dark coats, these grain-free soft snacks are a gentle reward designed for companions in their growing stage. Insect protein offers a light, modern source of protein, while the treat's structure supports healthy gums and oral care.",
    "Each snack tailors training and reward moments to your little one's needs. The soft texture is easy on sensitive teeth and ideal for everyday use."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the amount to your puppy's age, weight and activity level; always provide fresh water.",
   "comp": "Made with quality protein sources, with no artificial colours, flavours or preservatives."
  }
 },
 "dogs||Superior Care · Snacks||Red Coat — Weight Control": {
  "az": {
   "full": [
    "Qırmızı və tünd tüklü yetkin itlər üçün hazırlanmış bu yumşaq, dənsiz snacklər siqlət nəzarətini dadlı bir mükafata çevirir. Siyənək balığı ilə zəngin və azaldılmış kalorili formula gündəlik təlim və ünsiyyət anlarını günahkar hiss etdirmədən ləzzətli edir.",
    "Superior Care seriyası tük rənginə uyğunlaşdırılıb: qırmızı və tünd tüklü dostlarınız üçün bu snacklər balıqdan gələn faydalı yağlarla zəngindir və sağlam dəri ilə parlaq tük örtüyünü dəstəkləyir. Heyvan zülalına əsaslanan tərkib istənilən gün üçün etibarlı, premium seçimdir."
   ],
   "feeding": "Paketin üzərindəki yemləmə cədvəlinə əməl edin və miqdarı itin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su təmin edin.",
   "comp": "Keyfiyyətli heyvan zülalı ilə hazırlanıb, soya, GMO və süni rəngləndiricilərsiz."
  },
  "ru": {
   "full": [
    "Эти мягкие беззерновые лакомства для взрослых собак с рыжей и тёмной шерстью превращают контроль веса во вкусную награду. Богатая сельдью формула с пониженной калорийностью делает дрессировку и моменты общения приятными без чувства вины.",
    "Линия Superior Care подобрана по цвету шерсти: для ваших рыжих и тёмных питомцев эти снеки богаты полезными жирами из рыбы и поддерживают здоровую кожу и блестящий шерстный покров. Состав на основе животного белка — надёжный премиальный выбор на каждый день."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено из качественного животного белка, без сои, ГМО и искусственных красителей."
  },
  "en": {
   "full": [
    "These soft, grain-free treats for adult dogs with red and dark coats turn weight management into a tasty reward. The herring-rich, lower-calorie recipe keeps training and bonding moments delicious without the guilt.",
    "The Superior Care line is matched to coat colour: for your red- and dark-coated companions, these snacks are rich in beneficial fish-derived nutrients and help support healthy skin and a glossy coat. A high-animal-protein base makes them a dependable, premium choice every day."
   ],
   "feeding": "Follow the feeding table on the pack and adjust to your dog's age, weight and activity; always provide access to fresh water.",
   "comp": "Made with quality animal protein, with no soy, no GMO and no artificial colours."
  }
 },
 "dogs||Nature's Protection · Snacks||Junior — Healthy Growth": {
  "az": {
   "full": [
    "Balaca dostunuzun böyüməsi xüsusi qayğı tələb edir, və bu yumşaq funksional snacklər məhz bunun üçün yaradılıb. Quş əti ilə zəngin və 87% heyvan zülalı təşkil edən tərkib küçüklərin sağlam inkişafını dadlı şəkildə dəstəkləyir.",
    "Yüksək heyvan zülalı küçüklərin böyüyən bədəni və əzələləri üçün güclü bünövrə qoyur. Premium tərkib və təbii yanaşma bu snackləri təlim mükafatları və ya gün ərzində xırda ləzzətlər üçün ideal seçim edir."
   ],
   "feeding": "Paketin üzərindəki yemləmə cədvəlinə əməl edin və miqdarı küçüyün yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su təmin edin.",
   "comp": "Yüksək faizli heyvan zülalı ilə, soya, GMO və süni qatqılarsız hazırlanıb."
  },
  "ru": {
   "full": [
    "Рост вашего малыша требует особой заботы, и эти мягкие функциональные снеки созданы именно для этого. Богатый птицей состав с 87% животного белка вкусно поддерживает здоровое развитие щенков.",
    "Высокое содержание животного белка закладывает прочный фундамент для растущего тела и мышц щенка. Премиальный состав и натуральный подход делают эти снеки идеальными для поощрения на дрессировке или маленьких удовольствий в течение дня."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности щенка; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено с высоким содержанием животного белка, без сои, ГМО и искусственных добавок."
  },
  "en": {
   "full": [
    "Your little one's growth deserves special care, and these soft functional snacks are made for exactly that. Rich in poultry and built around 87% animal protein, they deliciously support the healthy development of puppies.",
    "A high level of animal protein lays a strong foundation for a puppy's growing body and muscles. The premium recipe and natural approach make these snacks an ideal choice for training rewards or small everyday treats."
   ],
   "feeding": "Follow the feeding table on the pack and adjust to your puppy's age, weight and activity; always provide access to fresh water.",
   "comp": "Made with a high percentage of animal protein, with no soy, no GMO and no artificial additives."
  }
 },
 "dogs||Superior Care · Snacks||White Dogs Junior — Brain Development": {
  "az": {
   "full": [
    "Açıq və ağ tüklü küçüklər üçün hazırlanmış bu porsiyalı funksional snack hər ləzzətli tikəni dəyərli inkişaf anına çevirir. Qızılbalıqla zəngin formula gənc beynin sağlam inkişafını dəstəkləmək üçün düşünülüb.",
    "Superior Care White seriyası açıq tüklü dostlar üçün xüsusi seçilib: qızılbalıqdan gələn faydalı Omega yağları parlaq, sağlam tük örtüyünü qoruyur. Rahat birdəfəlik paket təmizliyi və təzəliyi saxlayaraq snacki gündəlik mükafat üçün ideal edir."
   ],
   "feeding": "Paketin üzərindəki yemləmə cədvəlinə əməl edin və miqdarı küçüyün yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su təmin edin.",
   "comp": "Keyfiyyətli qızılbalıq və Omega yağları ilə, süni rəngləndirici və qatqılarsız hazırlanıb."
  },
  "ru": {
   "full": [
    "Этот порционный функциональный снек для щенков со светлой и белой шерстью превращает каждый вкусный кусочек в ценный момент развития. Богатая лососем формула продумана для поддержки здорового развития юного мозга.",
    "Линия Superior Care White подобрана специально для питомцев со светлой шерстью: полезные жиры Омега из лосося помогают сохранять блестящий, здоровый шерстный покров. Удобная одноразовая упаковка сохраняет чистоту и свежесть, делая снек идеальным для ежедневного поощрения."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности щенка; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено с качественным лососем и жирами Омега, без искусственных красителей и добавок."
  },
  "en": {
   "full": [
    "This single-serve functional snack for light- and white-coated puppies turns every tasty bite into a meaningful moment of development. The salmon-rich recipe is designed to support the healthy development of the young brain.",
    "The Superior Care White line is matched specially to light-coated companions: the beneficial Omega oils from salmon help maintain a bright, healthy coat. The convenient single-serve pack keeps things clean and fresh, making it an ideal everyday reward."
   ],
   "feeding": "Follow the feeding table on the pack and adjust to your puppy's age, weight and activity; always provide access to fresh water.",
   "comp": "Made with quality salmon and Omega oils, with no artificial colours or additives."
  }
 },
 "dogs||Superior Care · Snacks||White Dogs — Clear Vision": {
  "az": {
   "full": [
    "Açıq və ağ tüklü yetkin itlər üçün bu porsiyalı funksional snack gündəlik qayğını dadlı bir anla birləşdirir. Qızılbalıqla zəngin formula sağlam görmə qabiliyyətini dəstəkləmək üçün düşünülmüş, hər tikəyə həm ləzzət, həm də fayda qatır.",
    "Superior Care White seriyası açıq tüklü dostlar üçün uyğunlaşdırılıb: qızılbalıqdan gələn faydalı yağlar parlaq tük örtüyünü və sağlam dərini dəstəkləyir. Rahat birdəfəlik paket təzəliyi qoruyaraq onu istənilən gün üçün etibarlı premium mükafat edir."
   ],
   "feeding": "Paketin üzərindəki yemləmə cədvəlinə əməl edin və miqdarı itin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su təmin edin.",
   "comp": "Keyfiyyətli qızılbalıq ilə, soya, GMO və süni rəngləndiricilərsiz hazırlanıb."
  },
  "ru": {
   "full": [
    "Этот порционный функциональный снек для взрослых собак со светлой и белой шерстью объединяет ежедневную заботу со вкусным моментом. Богатая лососем формула продумана для поддержки здорового зрения, добавляя каждому кусочку и вкус, и пользу.",
    "Линия Superior Care White подобрана для питомцев со светлой шерстью: полезные жиры из лосося поддерживают блестящий шерстный покров и здоровую кожу. Удобная одноразовая упаковка сохраняет свежесть, делая снек надёжным премиальным поощрением на каждый день."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено с качественным лососем, без сои, ГМО и искусственных красителей."
  },
  "en": {
   "full": [
    "This single-serve functional snack for adult dogs with light and white coats combines everyday care with a tasty moment. The salmon-rich recipe is designed to support healthy vision, adding both flavour and benefit to every bite.",
    "The Superior Care White line is matched to light-coated companions: the beneficial salmon-derived oils support a glossy coat and healthy skin. The convenient single-serve pack keeps things fresh, making it a dependable, premium reward for any day."
   ],
   "feeding": "Follow the feeding table on the pack and adjust to your dog's age, weight and activity; always provide access to fresh water.",
   "comp": "Made with quality salmon, with no soy, no GMO and no artificial colours."
  }
 },
 "dogs||Superior Care · Snacks||White Dogs Junior — Cognitive & Vision Support": {
  "az": {
   "full": [
    "Açıq və ağ tüklü küçüklər üçün bu porsiyalı funksional snack böyümənin ən vacib anlarına qayğı göstərir. Qızılbalıqla zəngin formula həm idrak qabiliyyətini, həm də sağlam görməni dəstəkləmək üçün düşünülüb, hər ləzzətli tikəni faydalı edir.",
    "Superior Care White seriyası açıq tüklü dostlar üçün xüsusi uyğunlaşdırılıb: qızılbalıqdan gələn faydalı Omega yağları parlaq tük örtüyünü qoruyur. Rahat birdəfəlik paket təmizliyi və təzəliyi saxlayaraq onu gündəlik təlim mükafatı üçün ideal edir."
   ],
   "feeding": "Paketin üzərindəki yemləmə cədvəlinə əməl edin və miqdarı küçüyün yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su təmin edin.",
   "comp": "Keyfiyyətli qızılbalıq və Omega yağları ilə, süni rəngləndirici və qatqılarsız hazırlanıb."
  },
  "ru": {
   "full": [
    "Этот порционный функциональный снек для щенков со светлой и белой шерстью заботится о самых важных моментах роста. Богатая лососем формула продумана для поддержки и когнитивных функций, и здорового зрения, делая каждый вкусный кусочек полезным.",
    "Линия Superior Care White подобрана специально для питомцев со светлой шерстью: полезные жиры Омега из лосося помогают сохранять блестящий шерстный покров. Удобная одноразовая упаковка сохраняет чистоту и свежесть, делая снек идеальным для ежедневного поощрения на дрессировке."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности щенка; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено с качественным лососем и жирами Омега, без искусственных красителей и добавок."
  },
  "en": {
   "full": [
    "This single-serve functional snack for light- and white-coated puppies cares for the most important moments of growth. The salmon-rich recipe is designed to support both cognitive function and healthy vision, making every tasty bite a beneficial one.",
    "The Superior Care White line is matched specially to light-coated companions: the beneficial Omega oils from salmon help maintain a glossy coat. The convenient single-serve pack keeps things clean and fresh, making it an ideal everyday training reward."
   ],
   "feeding": "Follow the feeding table on the pack and adjust to your puppy's age, weight and activity; always provide access to fresh water.",
   "comp": "Made with quality salmon and Omega oils, with no artificial colours or additives."
  }
 },
 "dogs||Superior Care · Snacks||White Dogs — Hypoallergenic Dental": {
  "az": {
   "full": [
    "Açıq və ağ tüklü yetkin itlər üçün bu porsiyalı funksional snack gündəlik diş qayğısını həssas həzm sistemlərinə uyğun şəkildə təqdim edir. Ağ balıqla hazırlanmış hipoallergen formula ləzzətli çeynəmə anını sağlam dişlər və ağız üçün faydaya çevirir.",
    "Superior Care White seriyası açıq tüklü dostlar üçün uyğunlaşdırılıb: ağ balıqdan gələn yüngül və faydalı tərkib parlaq tük örtüyünü dəstəkləyir. Rahat birdəfəlik paket təzəliyi qoruyaraq onu həssas itlər üçün etibarlı premium seçim edir."
   ],
   "feeding": "Paketin üzərindəki yemləmə cədvəlinə əməl edin və miqdarı itin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su təmin edin.",
   "comp": "Keyfiyyətli ağ balıq ilə, soya, GMO və süni rəngləndiricilərsiz hazırlanıb."
  },
  "ru": {
   "full": [
    "Этот порционный функциональный снек для взрослых собак со светлой и белой шерстью обеспечивает ежедневный уход за зубами с учётом чувствительного пищеварения. Гипоаллергенная формула с белой рыбой превращает вкусный момент жевания в пользу для здоровых зубов и полости рта.",
    "Линия Superior Care White подобрана для питомцев со светлой шерстью: лёгкий и полезный состав на основе белой рыбы поддерживает блестящий шерстный покров. Удобная одноразовая упаковка сохраняет свежесть, делая снек надёжным премиальным выбором для чувствительных собак."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено с качественной белой рыбой, без сои, ГМО и искусственных красителей."
  },
  "en": {
   "full": [
    "This single-serve functional snack for adult dogs with light and white coats delivers daily dental care suited to sensitive digestion. The hypoallergenic recipe with white fish turns a tasty moment of chewing into a benefit for healthy teeth and mouth.",
    "The Superior Care White line is matched to light-coated companions: the light, beneficial white-fish base supports a glossy coat. The convenient single-serve pack keeps things fresh, making it a dependable, premium choice for sensitive dogs."
   ],
   "feeding": "Follow the feeding table on the pack and adjust to your dog's age, weight and activity; always provide access to fresh water.",
   "comp": "Made with quality white fish, with no soy, no GMO and no artificial colours."
  }
 },
 "dogs||Superior Care · Snacks||White Dogs — Mobility & Joint Health": {
  "az": {
   "full": [
    "Açıq və ağ tüklü yetkin itlər üçün bu porsiyalı funksional snack hərəkət sevincini qoruyur. Quzu əti ilə hazırlanmış formula oynaqların sağlamlığını və rahat hərəkətliyi dəstəkləmək üçün düşünülüb, hər tikəyə həm ləzzət, həm də fayda qatır.",
    "Superior Care White seriyası açıq tüklü dostlar üçün uyğunlaşdırılıb: zəngin və dadlı quzu əti parlaq tük örtüyünü və ümumi rifahı dəstəkləyir. Rahat birdəfəlik paket təzəliyi qoruyaraq onu aktiv itlər üçün etibarlı premium mükafat edir."
   ],
   "feeding": "Paketin üzərindəki yemləmə cədvəlinə əməl edin və miqdarı itin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su təmin edin.",
   "comp": "Keyfiyyətli quzu əti ilə, soya, GMO və süni rəngləndiricilərsiz hazırlanıb."
  },
  "ru": {
   "full": [
    "Этот порционный функциональный снек для взрослых собак со светлой и белой шерстью бережёт радость движения. Формула с ягнёнком продумана для поддержки здоровья суставов и комфортной подвижности, добавляя каждому кусочку и вкус, и пользу.",
    "Линия Superior Care White подобрана для питомцев со светлой шерстью: богатый и вкусный ягнёнок поддерживает блестящий шерстный покров и общее благополучие. Удобная одноразовая упаковка сохраняет свежесть, делая снек надёжным премиальным поощрением для активных собак."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию с учётом возраста, веса и активности собаки; всегда обеспечивайте доступ к свежей воде.",
   "comp": "Изготовлено с качественным ягнёнком, без сои, ГМО и искусственных красителей."
  },
  "en": {
   "full": [
    "This single-serve functional snack for adult dogs with light and white coats protects the joy of movement. The recipe with lamb is designed to support joint health and comfortable mobility, adding both flavour and benefit to every bite.",
    "The Superior Care White line is matched to light-coated companions: the rich, tasty lamb supports a glossy coat and overall wellbeing. The convenient single-serve pack keeps things fresh, making it a dependable, premium reward for active dogs."
   ],
   "feeding": "Follow the feeding table on the pack and adjust to your dog's age, weight and activity; always provide access to fresh water.",
   "comp": "Made with quality lamb, with no soy, no GMO and no artificial colours."
  }
 },
 "dogs||Nature's Protection · Flowpack||Comfort Calm": {
  "az": {
   "full": [
    "Comfort Calm, böyük itlər üçün xüsusi hazırlanmış, hər porsiyası ayrıca qablaşdırılan funksional snəkdir. Quş əti ilə zənginləşdirilmiş bu dadlı tikə 88% heyvan mənşəli zülaldan ibarətdir və itinizə həm ləzzətli, həm də faydalı bir an bəxş edir.",
    "Gərginlik anlarında, səyahət zamanı və ya gündəlik rutinin dəyişdiyi vəziyyətlərdə bu snək sakitləşdirici dəstək kimi düşünülmüşdür. Süni rəngləndiricilər və artıq əlavələr olmadan hazırlanan Comfort Calm, sevimlinizin rahat və balanslı qalmasına kömək edir."
   ],
   "feeding": "Bağlamadakı qidalandırma cədvəlinə əməl edin və porsiyanı itinizin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su təmin edin.",
   "comp": "Keyfiyyətli heyvan mənşəli zülalla zəngin, yüksək faiz quş əti əsasında hazırlanmışdır."
  },
  "ru": {
   "full": [
    "Comfort Calm — это порционный функциональный снек для взрослых собак, где каждая порция упакована отдельно для удобства и свежести. С птицей и 88% животного белка это лакомство дарит вашему питомцу не только приятный вкус, но и заботу в каждом кусочке.",
    "Снек создан как мягкая успокаивающая поддержка в моменты стресса, путешествий или перемен в привычном распорядке. Без искусственных красителей и лишних добавок Comfort Calm помогает вашему любимцу оставаться спокойным и уравновешенным."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию в зависимости от возраста, веса и активности собаки; всегда обеспечивайте свободный доступ к свежей воде.",
   "comp": "Изготовлен на основе высокого процента птицы и богат качественным животным белком."
  },
  "en": {
   "full": [
    "Comfort Calm is a single-serve functional snack for adult dogs, with each portion individually wrapped for freshness and convenience. Made with poultry and 88% animal protein, this tasty bite gives your dog a moment that is as wholesome as it is delicious.",
    "Thoughtfully created to offer gentle calming support, it is ideal for moments of stress, travel, or changes in the daily routine. Free from artificial colours and unnecessary additives, Comfort Calm helps your companion stay relaxed and balanced."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the portion to your dog's age, weight and activity level; always provide fresh water.",
   "comp": "Crafted around a high proportion of poultry and rich in quality animal protein."
  }
 },
 "dogs||Nature's Protection · Flowpack||Healthy Digestion": {
  "az": {
   "full": [
    "Healthy Digestion, böyük itlər üçün hər porsiyası ayrıca qablaşdırılan funksional snəkdir və sağlam həzm sisteminə dəstək məqsədilə hazırlanmışdır. Quş əti ilə zəngin, 88% heyvan mənşəli zülaldan ibarət bu tikə həm dadlı, həm də sevimlinizin daxili rahatlığına xidmət edir.",
    "Gündəlik mükafat və ya öyrətmə anları üçün ideal olan bu snək, mədə-bağırsaq rahatlığını dəstəkləyərək itinizin özünü yüngül və enerjili hiss etməsinə kömək edir. Süni əlavələr olmadan hazırlanaraq hər gün etibarla verilə bilər."
   ],
   "feeding": "Bağlamadakı qidalandırma cədvəlinə əməl edin və porsiyanı itinizin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su təmin edin.",
   "comp": "Yüksək faiz quş əti ilə hazırlanmış, keyfiyyətli heyvan mənşəli zülalla zəngindir."
  },
  "ru": {
   "full": [
    "Healthy Digestion — порционный функциональный снек для взрослых собак, упакованный по отдельности и созданный для поддержки здорового пищеварения. С птицей и 88% животного белка это лакомство сочетает приятный вкус с заботой о внутреннем комфорте вашего питомца.",
    "Идеальный выбор для ежедневного поощрения или моментов обучения, этот снек помогает поддерживать работу желудочно-кишечного тракта, чтобы собака чувствовала себя легко и бодро. Без искусственных добавок, его можно с уверенностью давать каждый день."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию в зависимости от возраста, веса и активности собаки; всегда обеспечивайте свободный доступ к свежей воде.",
   "comp": "Изготовлен с высоким процентом птицы и богат качественным животным белком."
  },
  "en": {
   "full": [
    "Healthy Digestion is a single-serve functional snack for adult dogs, individually wrapped and created to support a healthy digestive system. With poultry and 88% animal protein, this bite pairs great taste with genuine care for your dog's inner comfort.",
    "Perfect for daily rewarding or training moments, this snack helps support the gut so your dog feels light and energetic. Made without artificial additives, it can be offered with confidence every day."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the portion to your dog's age, weight and activity level; always provide fresh water.",
   "comp": "Made with a high proportion of poultry and rich in quality animal protein."
  }
 },
 "dogs||Prime · Puppy||Prime Puppy — Chicken & Turkey": {
  "az": {
   "full": [
    "Prime Puppy — Toyuq və hinduşka, böyüməkdə olan balalar üçün premium yaş qida pauçudur. 98% heyvan mənşəli zülaldan ibarət, dadlı toyuq və hinduşka ilə hazırlanan bu reseptura kiçik dostunuzun sağlam inkişafı üçün lazım olan zəngin qidalanmanı təqdim edir.",
    "Tam rasionlu formula süni rəngləndiricilər olmadan hazırlanır və 85 q rahat porsiyada təqdim olunur. Yumşaq, sulu tikələri ilə bu pauç ən tələbkar balaların belə iştahını açır və hər yeməyi həm ləzzətli, həm də qidalı edir."
   ],
   "feeding": "Bağlamadakı qidalandırma cədvəlinə əməl edin və porsiyanı balanın yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su təmin edin.",
   "comp": "Yüksək faiz heyvan mənşəli zülal və keyfiyyətli toyuq və hinduşka əti ilə hazırlanmışdır."
  },
  "ru": {
   "full": [
    "Prime Puppy — Курица и индейка — это премиальный влажный пауч для растущих щенков. С 98% животного белка, вкусной курицей и индейкой эта рецептура обеспечивает богатое питание, необходимое для здорового развития вашего малыша.",
    "Полнорационная формула приготовлена без искусственных красителей и предлагается в удобной порции 85 г. Нежные сочные кусочки пробуждают аппетит даже у самых привередливых щенков, делая каждый приём пищи и вкусным, и питательным."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию в зависимости от возраста, веса и активности щенка; всегда обеспечивайте свободный доступ к свежей воде.",
   "comp": "Изготовлен с высоким процентом животного белка из качественной курицы и индейки."
  },
  "en": {
   "full": [
    "Prime Puppy — Chicken & Turkey is a premium wet pouch crafted for growing puppies. With 98% animal protein and tasty chicken and turkey, this recipe delivers the rich nourishment your little one needs for healthy development.",
    "The complete diet is made without artificial colours and comes in a convenient 85 g portion. Its tender, juicy chunks awaken the appetite of even the fussiest puppies, making every meal both delicious and nutritious."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the portion to your puppy's age, weight and activity level; always provide fresh water.",
   "comp": "Made with a high proportion of animal protein from quality chicken and turkey."
  }
 },
 "dogs||Prime · Adult||Prime Skin & Coat — Chicken & Salmon": {
  "az": {
   "full": [
    "Prime Skin & Coat — Toyuq və qızılbalıq, böyük itlər üçün sağlam dəri və parlaq tük məqsədilə hazırlanmış premium yaş qida pauçudur. Dadlı toyuq və qiymətli qızılbalığın birləşməsi 98% heyvan mənşəli zülalla zənginləşdirilərək sevimlinizin gözəlliyinə içəridən qayğı göstərir.",
    "Qızılbalıq dərinin sağlamlığını və tükün təbii parıltısını dəstəkləməyə kömək edir. 85 q rahat porsiyada təqdim olunan bu sulu və ləzzətli reseptura hər yeməyi həm zövqlü, həm də faydalı edir."
   ],
   "feeding": "Bağlamadakı qidalandırma cədvəlinə əməl edin və porsiyanı itinizin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su təmin edin.",
   "comp": "Yüksək faiz heyvan mənşəli zülal, toyuq və qızılbalıqla zəngin şəkildə hazırlanmışdır."
  },
  "ru": {
   "full": [
    "Prime Skin & Coat — Курица и лосось — это премиальный влажный пауч для взрослых собак, созданный для здоровья кожи и блеска шерсти. Сочетание вкусной курицы и ценного лосося с 98% животного белка заботится о красоте вашего питомца изнутри.",
    "Лосось помогает поддерживать здоровье кожи и естественное сияние шерсти. В удобной порции 85 г эта сочная и аппетитная рецептура делает каждый приём пищи и приятным, и полезным."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию в зависимости от возраста, веса и активности собаки; всегда обеспечивайте свободный доступ к свежей воде.",
   "comp": "Изготовлен с высоким процентом животного белка из качественной курицы и лосося."
  },
  "en": {
   "full": [
    "Prime Skin & Coat — Chicken & Salmon is a premium wet pouch for adult dogs, created for healthy skin and a shiny coat. The pairing of tasty chicken and prized salmon, with 98% animal protein, cares for your companion's beauty from the inside out.",
    "Salmon helps support skin health and the natural shine of the coat. Served in a convenient 85 g portion, this juicy and appetising recipe makes every meal both enjoyable and beneficial."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the portion to your dog's age, weight and activity level; always provide fresh water.",
   "comp": "Made with a high proportion of animal protein, rich in chicken and salmon."
  }
 },
 "dogs||Prime · Weight Control||Prime Weight Control — Chicken & White Fish": {
  "az": {
   "full": [
    "Prime Weight Control — Toyuq və ağ balıq, sağlam çəkisini qoruması üçün dəstəyə ehtiyacı olan itlər üçün hazırlanmış premium yaş qida pauçudur. Yüngül toyuq və ağ balığın incə birləşməsi 98% heyvan mənşəli zülalla zənginləşdirilərək doyumlu, lakin balanslı yemək təqdim edir.",
    "85 q ölçülmüş porsiyada təqdim olunan bu reseptura sevimlinizin formada qalmasına kömək edərkən dadlı tikələrindən həzz almasına imkan verir. Hər yemək həm ləzzətli, həm də diqqətlə düşünülmüşdür."
   ],
   "feeding": "Bağlamadakı qidalandırma cədvəlinə əməl edin və porsiyanı itinizin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su təmin edin.",
   "comp": "Yüksək faiz heyvan mənşəli zülal, yüngül toyuq və ağ balıqla hazırlanmışdır."
  },
  "ru": {
   "full": [
    "Prime Weight Control — Курица и белая рыба — это премиальный влажный пауч для собак, которым нужна поддержка в сохранении здорового веса. Лёгкое сочетание курицы и белой рыбы с 98% животного белка обеспечивает сытное, но сбалансированное питание.",
    "В отмеренной порции 85 г эта рецептура помогает вашему питомцу оставаться в форме, наслаждаясь вкусными кусочками. Каждый приём пищи и аппетитный, и продуманный."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию в зависимости от возраста, веса и активности собаки; всегда обеспечивайте свободный доступ к свежей воде.",
   "comp": "Изготовлен с высоким процентом животного белка из лёгкой курицы и белой рыбы."
  },
  "en": {
   "full": [
    "Prime Weight Control — Chicken & White Fish is a premium wet pouch for dogs who need support in maintaining a healthy weight. The light combination of chicken and white fish, with 98% animal protein, provides a satisfying yet balanced meal.",
    "Served in a measured 85 g portion, this recipe helps your companion stay in shape while enjoying delicious chunks. Every meal is both appetising and thoughtfully considered."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the portion to your dog's age, weight and activity level; always provide fresh water.",
   "comp": "Made with a high proportion of animal protein from light chicken and white fish."
  }
 },
 "dogs||Prime · Active||Prime Active — Chicken & Beef": {
  "az": {
   "full": [
    "Prime Active — Toyuq və mal əti, enerjili və hərəkətli itlər üçün hazırlanmış premium yaş qida pauçudur. Dadlı toyuq və qidalı mal ətinin birləşməsi 98% heyvan mənşəli zülalla zənginləşdirilərək aktiv günlərə lazım olan gücü təmin edir.",
    "85 q rahat porsiyada təqdim olunan bu doyumlu reseptura sulu tikələri ilə sevimlinizin iştahını açır. Hər yemək həm ləzzətli, həm də fəal həyat tərzini dəstəkləyəcək şəkildə düşünülmüşdür."
   ],
   "feeding": "Bağlamadakı qidalandırma cədvəlinə əməl edin və porsiyanı itinizin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su təmin edin.",
   "comp": "Yüksək faiz heyvan mənşəli zülal, toyuq və mal əti ilə hazırlanmışdır."
  },
  "ru": {
   "full": [
    "Prime Active — Курица и говядина — это премиальный влажный пауч для энергичных и подвижных собак. Сочетание вкусной курицы и питательной говядины с 98% животного белка обеспечивает силы, необходимые для активных дней.",
    "В удобной порции 85 г эта сытная рецептура с сочными кусочками пробуждает аппетит вашего питомца. Каждый приём пищи и вкусный, и продуман так, чтобы поддерживать активный образ жизни."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию в зависимости от возраста, веса и активности собаки; всегда обеспечивайте свободный доступ к свежей воде.",
   "comp": "Изготовлен с высоким процентом животного белка из курицы и говядины."
  },
  "en": {
   "full": [
    "Prime Active — Chicken & Beef is a premium wet pouch crafted for energetic, on-the-go dogs. The combination of tasty chicken and nourishing beef, with 98% animal protein, provides the strength needed for active days.",
    "Served in a convenient 85 g portion, this satisfying recipe with juicy chunks awakens your companion's appetite. Every meal is both delicious and designed to support an active lifestyle."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the portion to your dog's age, weight and activity level; always provide fresh water.",
   "comp": "Made with a high proportion of animal protein from chicken and beef."
  }
 },
 "dogs||Prime · Immune Support||Prime Immune Support — Chicken & Lamb": {
  "az": {
   "full": [
    "Prime Immune Support — Toyuq və quzu, immunitetin təbii dəstəyi üçün hazırlanmış premium yaş qidadır. Dadlı toyuq və zərif quzu ətinin birləşməsi 98% heyvan mənşəli zülalla zənginləşdirilərək sevimlinizin sağlamlığına içəridən qayğı göstərir.",
    "85 q və 500 q variantlarında təqdim olunan bu doyumlu reseptura həm gündəlik qidalanma, həm də rahatlıq üçün idealdır. Sulu və ləzzətli tikələri ilə hər yemək həm zövqlü, həm də faydalıdır."
   ],
   "feeding": "Bağlamadakı qidalandırma cədvəlinə əməl edin və porsiyanı itinizin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; daim təmiz içməli su təmin edin.",
   "comp": "Yüksək faiz heyvan mənşəli zülal, toyuq və quzu əti ilə hazırlanmışdır."
  },
  "ru": {
   "full": [
    "Prime Immune Support — Курица и ягнёнок — это премиальный влажный корм, созданный для естественной поддержки иммунитета. Сочетание вкусной курицы и нежного ягнёнка с 98% животного белка заботится о здоровье вашего питомца изнутри.",
    "Доступная в вариантах 85 г и 500 г, эта сытная рецептура идеальна как для ежедневного кормления, так и для удобства. С сочными и аппетитными кусочками каждый приём пищи и приятен, и полезен."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию в зависимости от возраста, веса и активности собаки; всегда обеспечивайте свободный доступ к свежей воде.",
   "comp": "Изготовлен с высоким процентом животного белка из курицы и ягнёнка."
  },
  "en": {
   "full": [
    "Prime Immune Support — Chicken & Lamb is a premium wet food created for natural immune support. The combination of tasty chicken and tender lamb, with 98% animal protein, cares for your companion's wellbeing from the inside out.",
    "Available in 85 g and 500 g formats, this satisfying recipe is ideal for both everyday feeding and convenience. With juicy, appetising chunks, every meal is both enjoyable and beneficial."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the portion to your dog's age, weight and activity level; always provide fresh water.",
   "comp": "Made with a high proportion of animal protein from chicken and lamb."
  }
 },
 "dogs||Superior Care · Junior||Junior — Rabbit & Krill": {
  "az": {
   "full": [
    "Böyüyən balalar üçün hazırlanmış bu zərif sousda filelər həssas mədə-bağırsaq sisteminə qayğı ilə yanaşır. Dovşan əti hipoallergen zülal mənbəyi kimi seçilib, kril isə dadlı və qida dəyəri ilə zəngin əlavə olaraq sağlam böyüməyə dəstək verir.",
    "Sulu, ətyana tikələr körpə dostunuzu həm doydurur, həm də nəmlənmə səviyyəsini qoruyur. Balaca bədənin bütün inkişaf mərhələlərində ona lazım olan zərif, ləzzətli qidalanmanı təmin edir."
   ],
   "feeding": "Qablaşdırmanın üzərindəki qidalanma cədvəlinə əməl edin və miqdarı balanın yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; təmiz su həmişə əlçatan olmalıdır.",
   "comp": "Keyfiyyətli, diqqətlə seçilmiş tərkib hissələri ilə hazırlanıb."
  },
  "ru": {
   "full": [
    "Эти филе в нежном соусе созданы для растущих щенков и бережно заботятся о чувствительном пищеварении. Кролик выбран как гипоаллергенный источник белка, а криль добавляет вкус и питательную ценность, поддерживая здоровый рост малыша.",
    "Сочные мясные кусочки не только насыщают вашего питомца, но и поддерживают необходимый уровень влаги. Это нежное и аппетитное питание сопровождает щенка на всех этапах его развития."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию в зависимости от возраста, веса и активности щенка; свежая вода всегда должна быть в свободном доступе.",
   "comp": "Изготовлено из качественных, тщательно отобранных ингредиентов."
  },
  "en": {
   "full": [
    "These fillets in a delicate gravy are crafted for growing puppies and gently care for a sensitive digestive system. Rabbit is chosen as a hypoallergenic protein source, while krill adds flavour and nutritional value to support healthy growth.",
    "The juicy, meaty pieces both satisfy your little companion and help maintain proper hydration. It is tender, appetising nourishment that accompanies a puppy through every stage of development."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the portion to your puppy's age, weight and activity; fresh water should always be available.",
   "comp": "Made with quality, carefully selected ingredients."
  }
 },
 "dogs||Superior Care · White Coat||White Coat — White Fish & Krill": {
  "az": {
   "full": [
    "Açıq və ağ tüklü itlər üçün xüsusi hazırlanmış bu filelər zərif sousda təqdim olunur. Ağ balıq və kril dadlı zülal mənbəyi olmaqla yanaşı, gözaltı qəhvəyi ləkələrin azaldılmasına kömək edərək parlaq, təmiz görünüşü dəstəkləyir.",
    "Buğdasız resept həssas dostunuz üçün daha yumşaq seçim təqdim edir. Sulu, ətyana tikələr həm iştahaaçandır, həm də gündəlik nəmlənməyə töhfə verir."
   ],
   "feeding": "Qablaşdırmanın üzərindəki qidalanma cədvəlinə əməl edin və miqdarı itin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; təmiz su həmişə əlçatan olmalıdır.",
   "comp": "Keyfiyyətli, diqqətlə seçilmiş tərkib hissələri ilə hazırlanıb."
  },
  "ru": {
   "full": [
    "Эти филе в нежном соусе созданы специально для собак со светлой и белой шерстью. Белая рыба и криль не только служат вкусным источником белка, но и помогают уменьшить коричневые слёзные дорожки, поддерживая яркий и чистый вид.",
    "Рецепт без пшеницы делает это лакомство более мягким выбором для чувствительного питомца. Сочные мясные кусочки одновременно аппетитны и способствуют ежедневному увлажнению."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию в зависимости от возраста, веса и активности собаки; свежая вода всегда должна быть в свободном доступе.",
   "comp": "Изготовлено из качественных, тщательно отобранных ингредиентов."
  },
  "en": {
   "full": [
    "These fillets in a gentle gravy are made especially for dogs with light and white coats. White fish and krill serve as a tasty protein source while helping to reduce brown tear stains, supporting a bright and clean appearance.",
    "The wheat-free recipe offers a softer choice for a sensitive companion. The juicy, meaty pieces are both appetising and contribute to everyday hydration."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the portion to your dog's age, weight and activity; fresh water should always be available.",
   "comp": "Made with quality, carefully selected ingredients."
  }
 },
 "dogs||Superior Care · Red Coat||Red Coat — Salmon & Krill": {
  "az": {
   "full": [
    "Qızılı və qırmızımtıl tüklü itlər üçün yaradılmış bu filelər zərif sousda təqdim olunur. Qızılbalıq və kril dadlı zülal təmin edir, RCE kompleksi isə qırmızı və qəhvəyi rəng çalarlarını gücləndirərək tükün təbii istiliyini ön plana çıxarır.",
    "Sulu, ətyana tikələr gündəlik qidalanmanı həm ləzzətli, həm də nəmləndirici edir. Bu, dostunuzun parlaq, zəngin görünüşünü qoruyan zərif bir seçimdir."
   ],
   "feeding": "Qablaşdırmanın üzərindəki qidalanma cədvəlinə əməl edin və miqdarı itin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; təmiz su həmişə əlçatan olmalıdır.",
   "comp": "Keyfiyyətli, diqqətlə seçilmiş tərkib hissələri ilə hazırlanıb."
  },
  "ru": {
   "full": [
    "Эти филе в нежном соусе созданы для собак с рыжей и красноватой шерстью. Лосось и криль обеспечивают вкусный белок, а комплекс RCE подчёркивает красные и коричневые оттенки, выявляя естественную теплоту шерсти.",
    "Сочные мясные кусочки делают повседневное питание одновременно аппетитным и увлажняющим. Это изысканный выбор, сохраняющий яркий и насыщенный вид вашего питомца."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию в зависимости от возраста, веса и активности собаки; свежая вода всегда должна быть в свободном доступе.",
   "comp": "Изготовлено из качественных, тщательно отобранных ингредиентов."
  },
  "en": {
   "full": [
    "These fillets in a delicate gravy are created for dogs with red and reddish coats. Salmon and krill provide tasty protein, while the RCE complex enhances red and brown tones, bringing out the natural warmth of the coat.",
    "The juicy, meaty pieces make everyday feeding both appetising and hydrating. It is a refined choice that preserves your companion's vivid, rich appearance."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the portion to your dog's age, weight and activity; fresh water should always be available.",
   "comp": "Made with quality, carefully selected ingredients."
  }
 },
 "dogs||Superior Care · Dark Coat||Dark Coat — Trout & Krill": {
  "az": {
   "full": [
    "Tünd və qara tüklü itlər üçün hazırlanmış bu filelər zərif sousda təqdim olunur. Alabalıq və kril dadlı zülal mənbəyidir, DCE kompleksi isə dərin tünd və qara rəngi qoruyaraq tükün zəngin parıltısını saxlamağa kömək edir.",
    "Sulu, ətyana tikələr gündəlik qidalanmanı ləzzətli edir və nəmlənməyə töhfə verir. Bu, dostunuzun zərif, dolğun görünüşünü dəstəkləyən xüsusi seçimdir."
   ],
   "feeding": "Qablaşdırmanın üzərindəki qidalanma cədvəlinə əməl edin və miqdarı itin yaşına, çəkisinə və aktivliyinə uyğunlaşdırın; təmiz su həmişə əlçatan olmalıdır.",
   "comp": "Keyfiyyətli, diqqətlə seçilmiş tərkib hissələri ilə hazırlanıb."
  },
  "ru": {
   "full": [
    "Эти филе в нежном соусе созданы для собак с тёмной и чёрной шерстью. Форель и криль служат вкусным источником белка, а комплекс DCE сохраняет глубокий тёмный и чёрный окрас, помогая поддерживать насыщенный блеск шерсти.",
    "Сочные мясные кусочки делают повседневное питание аппетитным и способствуют увлажнению. Это особый выбор, поддерживающий изысканный и насыщенный вид вашего питомца."
   ],
   "feeding": "Следуйте таблице кормления на упаковке и корректируйте порцию в зависимости от возраста, веса и активности собаки; свежая вода всегда должна быть в свободном доступе.",
   "comp": "Изготовлено из качественных, тщательно отобранных ингредиентов."
  },
  "en": {
   "full": [
    "These fillets in a gentle gravy are made for dogs with dark and black coats. Trout and krill serve as a tasty protein source, while the DCE complex preserves deep dark and black colour, helping to maintain the coat's rich shine.",
    "The juicy, meaty pieces make everyday feeding appetising and contribute to hydration. It is a special choice that supports your companion's refined, saturated appearance."
   ],
   "feeding": "Follow the feeding table on the pack and adjust the portion to your dog's age, weight and activity; fresh water should always be available.",
   "comp": "Made with quality, carefully selected ingredients."
  }
 },
 "dogs||Veterinary Diet||Gastrointestinal — White Fish": {
  "az": {
   "full": [
    "Bu veterinar pəhriz yetkin itlərdə kəskin bağırsaq pozğunluqları zamanı və bərpa dövründə dəstək üçün hazırlanıb. Asan həzm olunan ağ balıq əsasında, beztaxıl resepti ilə həssas həzm sisteminə qayğı göstərir.",
    "Bütün cins itlər üçün uyğun olan bu formula bağırsaqların yumşaq şəkildə bərpasına yönəlib. Çətin dövrlərdə dostunuza ehtiyac duyduğu nəzakətli qidalanmanı təmin edir."
   ],
   "feeding": "Veterinar pəhriz olduğundan istifadədən əvvəl baytarınızla məsləhətləşin və qablaşdırmadakı qidalanma cədvəlinə əməl edin; təmiz su həmişə əlçatan olmalıdır.",
   "comp": "Asan həzm olunan, keyfiyyətli tərkib hissələri ilə hazırlanıb."
  },
  "ru": {
   "full": [
    "Эта ветеринарная диета разработана для поддержки взрослых собак при острых кишечных расстройствах и в период восстановления. На основе легкоусвояемой белой рыбы и по беззерновому рецепту она бережно заботится о чувствительном пищеварении.",
    "Подходящая для всех пород, эта формула направлена на мягкое восстановление работы кишечника. В непростые периоды она обеспечивает питомцу деликатное питание, в котором он нуждается."
   ],
   "feeding": "Поскольку это ветеринарная диета, перед применением проконсультируйтесь с ветеринаром и следуйте таблице кормления на упаковке; свежая вода всегда должна быть в свободном доступе.",
   "comp": "Изготовлено из легкоусвояемых, качественных ингредиентов."
  },
  "en": {
   "full": [
    "This veterinary diet is formulated to support adult dogs during acute intestinal disorders and recovery. Based on easily digestible white fish and made to a grain-free recipe, it gently cares for a sensitive digestive system.",
    "Suitable for all breeds, this formula is aimed at the smooth restoration of intestinal function. Through difficult periods it provides your companion with the gentle nourishment it needs."
   ],
   "feeding": "As this is a veterinary diet, consult your vet before use and follow the feeding table on the pack; fresh water should always be available.",
   "comp": "Made with easily digestible, quality ingredients."
  }
 },
 "dogs||Veterinary Diet||Hypoallergenic — Insect protein": {
  "az": {
   "full": [
    "Bu veterinar pəhriz qida və qida maddələrinə qarşı dözümsüzlüyü azaltmaq üçün yetkin itlərə yönəlib. Tək, qeyri-adi zülal mənbəyi kimi həşərat zülalından istifadə edir və beztaxıl resepti ilə həssas orqanizmləri rahatlığa qovuşdurur.",
    "Bütün cins itlər üçün nəzərdə tutulan bu formula seçici həzm sistemi olan dostlar üçün ideal seçimdir. Allergiyaya meylli itlərə zərif və balanslaşdırılmış qidalanma təqdim edir."
   ],
   "feeding": "Veterinar pəhriz olduğundan istifadədən əvvəl baytarınızla məsləhətləşin və qablaşdırmadakı qidalanma cədvəlinə əməl edin; təmiz su həmişə əlçatan olmalıdır.",
   "comp": "Diqqətlə seçilmiş, alternativ zülal mənbəyi ilə hazırlanıb."
  },
  "ru": {
   "full": [
    "Эта ветеринарная диета предназначена для взрослых собак, чтобы снизить непереносимость ингредиентов и питательных веществ. Она использует белок насекомых как единственный необычный источник белка и по беззерновому рецепту дарит чувствительному организму облегчение.",
    "Разработанная для всех пород, эта формула станет идеальным выбором для питомцев с избирательным пищеварением. Она обеспечивает склонным к аллергии собакам мягкое и сбалансированное питание."
   ],
   "feeding": "Поскольку это ветеринарная диета, перед применением проконсультируйтесь с ветеринаром и следуйте таблице кормления на упаковке; свежая вода всегда должна быть в свободном доступе.",
   "comp": "Изготовлено с тщательно отобранным альтернативным источником белка."
  },
  "en": {
   "full": [
    "This veterinary diet is intended for adult dogs to reduce intolerances to ingredients and nutrients. It uses insect protein as a single, unusual protein source and, with its grain-free recipe, brings relief to a sensitive system.",
    "Designed for all breeds, this formula is an ideal choice for companions with a selective digestion. It offers allergy-prone dogs gentle and balanced nourishment."
   ],
   "feeding": "As this is a veterinary diet, consult your vet before use and follow the feeding table on the pack; fresh water should always be available.",
   "comp": "Made with a carefully selected alternative protein source."
  }
 },
 "dogs||Veterinary Diet||Dermatosis — Salmon": {
  "az": {
   "full": [
    "Bu veterinar pəhriz dermatoz və həddindən artıq tük tökülməsi zamanı yetkin itlərdə dərinin funksiyasını dəstəkləmək üçün hazırlanıb. Qızılbalıq və qiymətli yağ turşuları ilə dəri sağlamlığına və tükün gözəlliyinə qayğı göstərir.",
    "Bütün cinslər üçün uyğun olan bu formula qıcıqlanmış dəriyə malik dostlara yönəlib. Gündəlik qidalanma vasitəsilə daha sağlam dəri və daha güclü tük örtüyünə dəstək verir."
   ],
   "feeding": "Veterinar pəhriz olduğundan istifadədən əvvəl baytarınızla məsləhətləşin və qablaşdırmadakı qidalanma cədvəlinə əməl edin; təmiz su həmişə əlçatan olmalıdır.",
   "comp": "Qızılbalıq və faydalı yağ turşuları ilə zənginləşdirilib."
  },
  "ru": {
   "full": [
    "Эта ветеринарная диета разработана для поддержки функции кожи у взрослых собак при дерматозе и чрезмерной потере шерсти. Лосось и ценные жирные кислоты заботятся о здоровье кожи и красоте шерсти.",
    "Подходящая для всех пород, эта формула предназначена для питомцев с раздражённой кожей. Через ежедневное питание она поддерживает более здоровую кожу и более крепкий шёрстный покров."
   ],
   "feeding": "Поскольку это ветеринарная диета, перед применением проконсультируйтесь с ветеринаром и следуйте таблице кормления на упаковке; свежая вода всегда должна быть в свободном доступе.",
   "comp": "Обогащено лососем и полезными жирными кислотами."
  },
  "en": {
   "full": [
    "This veterinary diet is formulated to support skin function in adult dogs during dermatosis and excessive hair loss. With salmon and valuable fatty acids, it cares for skin health and the beauty of the coat.",
    "Suitable for all breeds, this formula is intended for companions with irritated skin. Through daily feeding it supports healthier skin and a stronger coat."
   ],
   "feeding": "As this is a veterinary diet, consult your vet before use and follow the feeding table on the pack; fresh water should always be available.",
   "comp": "Enriched with salmon and beneficial fatty acids."
  }
 },
 "dogs||Superior Care · White Dogs · Starter||White Dogs Starter — Salmon": {
  "az": {
   "full": [
    "White Dogs Starter — Qızılbalıq, ağ və açıq rəngli xəzə malik bütün cins balalar, eləcə də boğaz və əmizdirən analar üçün hazırlanmış dənsiz başlanğıc qidasıdır. Yumşaq qızılbalıq zülalı ilə zəngin bu resept, körpə orqanizmin sağlam böyüməsi və güclü immunitet üçün möhkəm təməl qoyur.",
    "Xüsusi olaraq ağ xəz üçün düşünülmüş tərkib, gözətrafı qəhvəyi göz yaşı ləkələrinin azalmasına kömək edir və xəzin təbii parlaqlığını qoruyur. Omega-3 və Omega-6 yağ turşuları sağlam dəri və ipək kimi tük üçün dəstək olur; tərkibində soya, GMO, süni rəng və qoruyucu maddələr yoxdur."
   ],
   "feeding": "Qablaşdırma üzərindəki qidalanma cədvəlinə uyğun olaraq, balanın yaşına, çəkisinə və aktivliyinə görə porsiyanı tənzimləyin və daim təmiz, təzə su təmin edin.",
   "comp": "EU-da yüksək keyfiyyətli heyvan zülalı və diqqətlə seçilmiş təbii inqrediyentlərdən hazırlanır."
  },
  "ru": {
   "full": [
    "White Dogs Starter — Лосось — это беззерновой стартовый корм для щенков всех пород со светлой шерстью, а также для беременных и кормящих сук. Богатый нежным белком лосося рецепт закладывает прочный фундамент для здорового роста малыша и крепкого иммунитета.",
    "Состав специально подобран для белой шерсти и помогает уменьшить коричневые слёзные дорожки вокруг глаз, сохраняя естественное сияние шёрстки. Жирные кислоты Омега-3 и Омега-6 поддерживают здоровье кожи и шелковистость шерсти; без сои, ГМО, искусственных красителей и консервантов."
   ],
   "feeding": "Кормите согласно таблице на упаковке, корректируя порцию с учётом возраста, веса и активности щенка, и всегда обеспечивайте доступ к свежей воде.",
   "comp": "Произведён в ЕС из высококачественного животного белка и тщательно отобранных натуральных ингредиентов."
  },
  "en": {
   "full": [
    "White Dogs Starter — Salmon is a grain-free starter food for puppies of all breeds with a white or light coat, as well as for pregnant and nursing mothers. Rich in gentle salmon protein, this recipe lays a strong foundation for healthy growth and a resilient immune system.",
    "Crafted specifically for white coats, it helps reduce the brown tear stains around the eyes while preserving the natural brightness of the fur. Omega-3 and Omega-6 fatty acids support healthy skin and a silky coat; with no soy, no GMO, and no artificial colours or preservatives."
   ],
   "feeding": "Feed according to the table on the pack, adjusting the portion to your puppy's age, weight and activity, and always keep fresh water available.",
   "comp": "Made in the EU from high-quality animal protein and carefully selected natural ingredients."
  }
 },
 "dogs||Superior Care · White Dogs · Junior||White Dogs Junior — White Fish & Krill": {
  "az": {
   "full": [
    "White Dogs Junior — Qızılbalıq, ağ və açıq xəzli kiçik və mini cins balalar üçün dənsiz qida olub, böyümə dövrünün artan enerji və qidalanma tələblərini ödəmək üçün düşünülmüşdür. Zəngin qızılbalıq zülalı əzələlərin və sümüklərin sağlam inkişafına dəstək olur.",
    "Resept ağ xəz üçün xüsusi tərtib edilib və gözətrafı qəhvəyi göz yaşı ləkələrinin azalmasına kömək edir. Omega-3 və Omega-6 ilə zənginləşdirilmiş tərkib parlaq, sağlam tük və dəri təmin edir; soya, GMO və süni əlavələr olmadan."
   ],
   "feeding": "Qablaşdırma üzərindəki qidalanma cədvəlinə uyğun olaraq balanın yaşına, çəkisinə və aktivliyinə görə porsiyanı tənzimləyin və daim təmiz su təmin edin.",
   "comp": "EU-da yüksək keyfiyyətli qızılbalıq zülalı və təbii inqrediyentlərdən hazırlanır."
  },
  "ru": {
   "full": [
    "White Dogs Junior — Лосось — беззерновой корм с лососем для щенков малых и мини-пород со светлой шерстью, разработанный для повышенных потребностей в энергии и питательных веществах в период активного роста. Богатый белок лосося поддерживает гармоничное развитие мышц и костей.",
    "Рецептура специально создана для белой шерсти и помогает уменьшить коричневые слёзные дорожки вокруг глаз. Обогащённый Омега-3 и Омега-6 состав обеспечивает блестящую, здоровую шерсть и кожу; без сои, ГМО и искусственных добавок."
   ],
   "feeding": "Кормите согласно таблице на упаковке, корректируя порцию с учётом возраста, веса и активности щенка, и всегда обеспечивайте доступ к свежей воде.",
   "comp": "Произведён в ЕС из высококачественного белка лосося и натуральных ингредиентов."
  },
  "en": {
   "full": [
    "White Dogs Junior — Salmon is a grain-free salmon food for small and mini breed puppies with a white coat, designed to meet the higher energy and nutrient demands of the growth phase. The rich salmon protein supports the balanced development of muscles and bones.",
    "Formulated specifically for white coats, it helps reduce the brown tear stains around the eyes. Enriched with Omega-3 and Omega-6, it delivers a glossy, healthy coat and skin; with no soy, no GMO and no artificial additives."
   ],
   "feeding": "Feed according to the table on the pack, adjusting the portion to your puppy's age, weight and activity, and always keep fresh water available.",
   "comp": "Made in the EU from high-quality salmon protein and natural ingredients."
  }
 },
 "dogs||Superior Care · White Dogs · Junior||White Dogs Junior — Salmon": {
  "az": {
   "full": [
    "White Dogs Junior — Ağ balıq, ağ və açıq xəzli bütün cins balalar üçün dənsiz qidadır. Asan həzm olunan ağ balıq zülalı böyümə dövründə həssas mədə üçün incə, lakin qidalı seçim təqdim edərək sağlam inkişafı dəstəkləyir.",
    "Ağ xəz üçün xüsusi hazırlanmış resept gözətrafı qəhvəyi göz yaşı ləkələrinin azalmasına kömək edir və tükün təbii parlaqlığını qoruyur. Omega-3 və Omega-6 sağlam dəri və ipək kimi xəz üçün dəstək olur; soya, GMO və süni qoruyucular olmadan."
   ],
   "feeding": "Qablaşdırma üzərindəki qidalanma cədvəlinə uyğun olaraq balanın yaşına, çəkisinə və aktivliyinə görə porsiyanı tənzimləyin və daim təmiz su təmin edin.",
   "comp": "EU-da yüksək keyfiyyətli ağ balıq zülalı və təbii inqrediyentlərdən hazırlanır."
  },
  "ru": {
   "full": [
    "White Dogs Junior — Белая рыба — беззерновой корм с белой рыбой для щенков всех пород со светлой шерстью. Легкоусвояемый белок белой рыбы предлагает деликатный, но питательный выбор для чувствительного желудка в период роста и поддерживает здоровое развитие.",
    "Рецептура, созданная специально для белой шерсти, помогает уменьшить коричневые слёзные дорожки вокруг глаз и сохраняет естественное сияние шёрстки. Омега-3 и Омега-6 поддерживают здоровье кожи и шелковистость шерсти; без сои, ГМО и искусственных консервантов."
   ],
   "feeding": "Кормите согласно таблице на упаковке, корректируя порцию с учётом возраста, веса и активности щенка, и всегда обеспечивайте доступ к свежей воде.",
   "comp": "Произведён в ЕС из высококачественного белка белой рыбы и натуральных ингредиентов."
  },
  "en": {
   "full": [
    "White Dogs Junior — White Fish is a grain-free white fish food for junior dogs of all breeds with a white coat. The easily digestible white fish protein offers a gentle yet nourishing choice for a sensitive stomach during the growth phase and supports healthy development.",
    "Created specifically for white coats, it helps reduce the brown tear stains around the eyes while preserving the natural brightness of the fur. Omega-3 and Omega-6 support healthy skin and a silky coat; with no soy, no GMO and no artificial preservatives."
   ],
   "feeding": "Feed according to the table on the pack, adjusting the portion to your puppy's age, weight and activity, and always keep fresh water available.",
   "comp": "Made in the EU from high-quality white fish protein and natural ingredients."
  }
 },
 "dogs||Superior Care · White Dogs · Adult||White Dogs Adult — Lamb": {
  "az": {
   "full": [
    "White Dogs Adult — Quzu, ağ və açıq xəzli kiçik və mini cins (1–10 kq) yetkin itlər üçün quzu əti ilə hazırlanmış qidadır. Asan həzm olunan quzu zülalı həssas həzm sistemi olan itlər üçün incə, ləzzətli və qidalı seçim təqdim edir.",
    "Ağ xəz üçün xüsusi tərtib edilmiş resept gözətrafı qəhvəyi göz yaşı ləkələrinin azalmasına kömək edir. Omega-3 və Omega-6 sağlam dəri və parlaq tük üçün dəstək olur; soya, GMO və süni əlavələr olmadan."
   ],
   "feeding": "Qablaşdırma üzərindəki qidalanma cədvəlinə uyğun olaraq itin çəkisinə və aktivliyinə görə porsiyanı tənzimləyin və daim təmiz su təmin edin.",
   "comp": "EU-da yüksək keyfiyyətli quzu zülalı və diqqətlə seçilmiş təbii inqrediyentlərdən hazırlanır."
  },
  "ru": {
   "full": [
    "White Dogs Adult — Ягнёнок — корм с ягнёнком для взрослых собак малых и мини-пород (1–10 кг) со светлой шерстью. Легкоусвояемый белок ягнёнка предлагает деликатный, вкусный и питательный выбор для собак с чувствительным пищеварением.",
    "Рецептура, разработанная специально для белой шерсти, помогает уменьшить коричневые слёзные дорожки вокруг глаз. Омега-3 и Омега-6 поддерживают здоровье кожи и блеск шерсти; без сои, ГМО и искусственных добавок."
   ],
   "feeding": "Кормите согласно таблице на упаковке, корректируя порцию с учётом веса и активности собаки, и всегда обеспечивайте доступ к свежей воде.",
   "comp": "Произведён в ЕС из высококачественного белка ягнёнка и тщательно отобранных натуральных ингредиентов."
  },
  "en": {
   "full": [
    "White Dogs Adult — Lamb is a lamb food for adult small and mini breed (1–10 kg) dogs with a white coat. The easily digestible lamb protein offers a gentle, flavourful and nourishing choice for dogs with sensitive digestion.",
    "Formulated specifically for white coats, it helps reduce the brown tear stains around the eyes. Omega-3 and Omega-6 support healthy skin and a shiny coat; with no soy, no GMO and no artificial additives."
   ],
   "feeding": "Feed according to the table on the pack, adjusting the portion to your dog's weight and activity, and always keep fresh water available.",
   "comp": "Made in the EU from high-quality lamb protein and carefully selected natural ingredients."
  }
 },
 "dogs||Superior Care · White Dogs · Adult||White Dogs Adult — White Fish": {
  "az": {
   "full": [
    "White Dogs Adult — Ağ balıq, ağ və açıq xəzli kiçik və mini cins (1–10 kq) yetkin itlər üçün dənsiz qidadır. Asan həzm olunan ağ balıq zülalı gündəlik enerji və mükəmməl qidalanma üçün incə, yüngül seçim təqdim edir.",
    "Ağ xəz üçün xüsusi hazırlanmış resept gözətrafı qəhvəyi göz yaşı ləkələrinin azalmasına kömək edir və tükün təbii parlaqlığını qoruyur. Omega-3 və Omega-6 sağlam dəri və ipək kimi xəz üçün dəstək olur; soya, GMO və süni qoruyucular olmadan."
   ],
   "feeding": "Qablaşdırma üzərindəki qidalanma cədvəlinə uyğun olaraq itin çəkisinə və aktivliyinə görə porsiyanı tənzimləyin və daim təmiz su təmin edin.",
   "comp": "EU-da yüksək keyfiyyətli ağ balıq zülalı və təbii inqrediyentlərdən hazırlanır."
  },
  "ru": {
   "full": [
    "White Dogs Adult — Белая рыба — беззерновой корм с белой рыбой для взрослых собак малых и мини-пород (1–10 кг) со светлой шерстью. Легкоусвояемый белок белой рыбы предлагает деликатный, лёгкий выбор для ежедневной энергии и полноценного питания.",
    "Рецептура, созданная специально для белой шерсти, помогает уменьшить коричневые слёзные дорожки вокруг глаз и сохраняет естественное сияние шёрстки. Омега-3 и Омега-6 поддерживают здоровье кожи и шелковистость шерсти; без сои, ГМО и искусственных консервантов."
   ],
   "feeding": "Кормите согласно таблице на упаковке, корректируя порцию с учётом веса и активности собаки, и всегда обеспечивайте доступ к свежей воде.",
   "comp": "Произведён в ЕС из высококачественного белка белой рыбы и натуральных ингредиентов."
  },
  "en": {
   "full": [
    "White Dogs Adult — White Fish is a grain-free white fish food for adult small and mini breed (1–10 kg) dogs with a white coat. The easily digestible white fish protein offers a gentle, light choice for everyday energy and complete nutrition.",
    "Created specifically for white coats, it helps reduce the brown tear stains around the eyes while preserving the natural brightness of the fur. Omega-3 and Omega-6 support healthy skin and a silky coat; with no soy, no GMO and no artificial preservatives."
   ],
   "feeding": "Feed according to the table on the pack, adjusting the portion to your dog's weight and activity, and always keep fresh water available.",
   "comp": "Made in the EU from high-quality white fish protein and natural ingredients."
  }
 },
 "dogs||Superior Care · White Dogs · Adult||White Dogs Adult — Salmon": {
  "az": {
   "full": [
    "White Dogs Adult — Qızılbalıq, ağ və açıq xəzli kiçik və mini cins (1–10 kq) yetkin itlər üçün dənsiz qidadır. Zəngin qızılbalıq zülalı və təbii balıq yağları gündəlik canlılığı dəstəkləyərək dəri və xəzin sağlamlığına xüsusi qayğı göstərir.",
    "Ağ xəz üçün xüsusi tərtib edilmiş resept gözətrafı qəhvəyi göz yaşı ləkələrinin azalmasına kömək edir. Omega-3 və Omega-6 ilə zəngin tərkib parlaq, sağlam tük və nəm dəri təmin edir; soya, GMO və süni əlavələr olmadan."
   ],
   "feeding": "Qablaşdırma üzərindəki qidalanma cədvəlinə uyğun olaraq itin çəkisinə və aktivliyinə görə porsiyanı tənzimləyin və daim təmiz su təmin edin.",
   "comp": "EU-da yüksək keyfiyyətli qızılbalıq zülalı və təbii inqrediyentlərdən hazırlanır."
  },
  "ru": {
   "full": [
    "White Dogs Adult — Лосось — беззерновой корм с лососем для взрослых собак малых и мини-пород (1–10 кг) со светлой шерстью. Богатый белок лосося и натуральные рыбные жиры поддерживают ежедневную бодрость и уделяют особое внимание здоровью кожи и шерсти.",
    "Рецептура, разработанная специально для белой шерсти, помогает уменьшить коричневые слёзные дорожки вокруг глаз. Богатый Омега-3 и Омега-6 состав обеспечивает блестящую, здоровую шерсть и увлажнённую кожу; без сои, ГМО и искусственных добавок."
   ],
   "feeding": "Кормите согласно таблице на упаковке, корректируя порцию с учётом веса и активности собаки, и всегда обеспечивайте доступ к свежей воде.",
   "comp": "Произведён в ЕС из высококачественного белка лосося и натуральных ингредиентов."
  },
  "en": {
   "full": [
    "White Dogs Adult — Salmon is a grain-free salmon food for adult small and mini breed (1–10 kg) dogs with a white coat. The rich salmon protein and natural fish oils support everyday vitality while giving special care to skin and coat health.",
    "Formulated specifically for white coats, it helps reduce the brown tear stains around the eyes. Rich in Omega-3 and Omega-6, it delivers a glossy, healthy coat and well-moisturised skin; with no soy, no GMO and no artificial additives."
   ],
   "feeding": "Feed according to the table on the pack, adjusting the portion to your dog's weight and activity, and always keep fresh water available.",
   "comp": "Made in the EU from high-quality salmon protein and natural ingredients."
  }
 },
 "dogs||Superior Care · White Dogs · Adult||White Dogs Adult — Insect": {
  "az": {
   "full": [
    "White Dogs Adult — Həşərat zülalı, ağ və açıq xəzli kiçik cins yetkin itlər üçün dənsiz, novator qidadır. Yüksək həzm olunan həşərat zülalı dayanıqlı və alternativ zülal mənbəyi axtaran sahiblər üçün incə və ekoloji seçim təqdim edir.",
    "Tərkibində orqanik inqrediyentlər olan resept ağ xəz üçün düşünülüb və gözətrafı qəhvəyi göz yaşı ləkələrinin azalmasına kömək edir. Omega-3 və Omega-6 sağlam dəri və parlaq tük üçün dəstək olur; soya, GMO və süni əlavələr olmadan."
   ],
   "feeding": "Qablaşdırma üzərindəki qidalanma cədvəlinə uyğun olaraq itin çəkisinə və aktivliyinə görə porsiyanı tənzimləyin və daim təmiz su təmin edin.",
   "comp": "EU-da yüksək keyfiyyətli həşərat zülalı və orqanik inqrediyentlərdən hazırlanır."
  },
  "ru": {
   "full": [
    "White Dogs Adult — Белок насекомых — беззерновой, инновационный корм для взрослых собак малых пород со светлой шерстью. Высокоусвояемый белок насекомых предлагает деликатный и экологичный выбор для владельцев, ищущих устойчивый альтернативный источник белка.",
    "Рецептура с органическими ингредиентами создана для белой шерсти и помогает уменьшить коричневые слёзные дорожки вокруг глаз. Омега-3 и Омега-6 поддерживают здоровье кожи и блеск шерсти; без сои, ГМО и искусственных добавок."
   ],
   "feeding": "Кормите согласно таблице на упаковке, корректируя порцию с учётом веса и активности собаки, и всегда обеспечивайте доступ к свежей воде.",
   "comp": "Произведён в ЕС из высококачественного белка насекомых и органических ингредиентов."
  },
  "en": {
   "full": [
    "White Dogs Adult — Insect is a grain-free, innovative food for adult small-breed dogs with a white coat. The highly digestible insect protein offers a gentle and eco-conscious choice for owners seeking a sustainable alternative protein source.",
    "With organic ingredients, the recipe is crafted for white coats and helps reduce the brown tear stains around the eyes. Omega-3 and Omega-6 support healthy skin and a shiny coat; with no soy, no GMO and no artificial additives."
   ],
   "feeding": "Feed according to the table on the pack, adjusting the portion to your dog's weight and activity, and always keep fresh water available.",
   "comp": "Made in the EU from high-quality insect protein and organic ingredients."
  }
 },
 "dogs||Superior Care · White Dogs · All Life Stage||White Dogs All Life Stage — White Fish": {
  "az": {
   "full": [
    "White Dogs All Life Stage — Ağ balıq, ağ və açıq xəzli, böyük cinslər də daxil olmaqla bütün ölçülü itlər üçün dənsiz qidadır. Junior, yetkin və yaşlı itlər üçün uyğun olan bu resept, iri itlər üçün rahat gəmirmə təmin edən böyük 13–15 mm dənələrlə təqdim olunur.",
    "Asan həzm olunan ağ balıq zülalı ağ xəz üçün düşünülüb və gözətrafı qəhvəyi göz yaşı ləkələrinin azalmasına kömək edir. Omega-3 və Omega-6 sağlam dəri və ipək kimi tük üçün dəstək olur; soya, GMO və süni qoruyucular olmadan."
   ],
   "feeding": "Qablaşdırma üzərindəki qidalanma cədvəlinə uyğun olaraq itin yaşına, çəkisinə və aktivliyinə görə porsiyanı tənzimləyin və daim təmiz su təmin edin.",
   "comp": "EU-da yüksək keyfiyyətli ağ balıq zülalı və təbii inqrediyentlərdən hazırlanır."
  },
  "ru": {
   "full": [
    "White Dogs All Life Stage — Белая рыба — беззерновой корм для собак всех размеров, включая крупных, со светлой шерстью. Подходящий для щенков, взрослых и пожилых собак, этот рецепт выпускается с крупными гранулами 13–15 мм для удобного разгрызания крупными породами.",
    "Легкоусвояемый белок белой рыбы подобран для белой шерсти и помогает уменьшить коричневые слёзные дорожки вокруг глаз. Омега-3 и Омега-6 поддерживают здоровье кожи и шелковистость шерсти; без сои, ГМО и искусственных консервантов."
   ],
   "feeding": "Кормите согласно таблице на упаковке, корректируя порцию с учётом возраста, веса и активности собаки, и всегда обеспечивайте доступ к свежей воде.",
   "comp": "Произведён в ЕС из высококачественного белка белой рыбы и натуральных ингредиентов."
  },
  "en": {
   "full": [
    "White Dogs All Life Stage — White Fish is a grain-free food for white-coated dogs of all sizes, including large breeds. Suitable for junior, adult and senior dogs, this recipe comes with larger 13–15 mm kibble for comfortable chewing by bigger breeds.",
    "The easily digestible white fish protein is tailored for white coats and helps reduce the brown tear stains around the eyes. Omega-3 and Omega-6 support healthy skin and a silky coat; with no soy, no GMO and no artificial preservatives."
   ],
   "feeding": "Feed according to the table on the pack, adjusting the portion to your dog's age, weight and activity, and always keep fresh water available.",
   "comp": "Made in the EU from high-quality white fish protein and natural ingredients."
  }
 },
 "dogs||Superior Care · White Dogs · All Life Stage||White Dogs All Life Stage — Insect": {
  "az": {
   "full": [
    "White Dogs All Life Stage — Həşərat zülalı, ağ və açıq xəzli, böyük cinslər də daxil olmaqla bütün ölçülü itlər üçün dənsiz, novator qidadır. Junior, yetkin və yaşlı itlər üçün uyğun olan resept, iri itlərə rahat gəmirmə üçün böyük 13–15 mm dənələrlə təqdim olunur.",
    "Yüksək həzm olunan həşərat zülalı dayanıqlı alternativ zülal mənbəyi olub, ağ xəz üçün düşünülüb və gözətrafı qəhvəyi göz yaşı ləkələrinin azalmasına kömək edir. Omega-3 və Omega-6 sağlam dəri və parlaq tük üçün dəstək olur; soya, GMO və süni əlavələr olmadan."
   ],
   "feeding": "Qablaşdırma üzərindəki qidalanma cədvəlinə uyğun olaraq itin yaşına, çəkisinə və aktivliyinə görə porsiyanı tənzimləyin və daim təmiz su təmin edin.",
   "comp": "EU-da yüksək keyfiyyətli həşərat zülalı və təbii inqrediyentlərdən hazırlanır."
  },
  "ru": {
   "full": [
    "White Dogs All Life Stage — Белок насекомых — беззерновой, инновационный корм для собак всех размеров, включая крупных, со светлой шерстью. Подходящий для щенков, взрослых и пожилых собак, рецепт выпускается с крупными гранулами 13–15 мм для удобного разгрызания крупными породами.",
    "Высокоусвояемый белок насекомых — устойчивый альтернативный источник белка — подобран для белой шерсти и помогает уменьшить коричневые слёзные дорожки вокруг глаз. Омега-3 и Омега-6 поддерживают здоровье кожи и блеск шерсти; без сои, ГМО и искусственных добавок."
   ],
   "feeding": "Кормите согласно таблице на упаковке, корректируя порцию с учётом возраста, веса и активности собаки, и всегда обеспечивайте доступ к свежей воде.",
   "comp": "Произведён в ЕС из высококачественного белка насекомых и натуральных ингредиентов."
  },
  "en": {
   "full": [
    "White Dogs All Life Stage — Insect is a grain-free, innovative food for white-coated dogs of all sizes, including large breeds. Suitable for junior, adult and senior dogs, the recipe comes with larger 13–15 mm kibble for comfortable chewing by bigger breeds.",
    "The highly digestible insect protein is a sustainable alternative protein source, tailored for white coats and helping to reduce the brown tear stains around the eyes. Omega-3 and Omega-6 support healthy skin and a shiny coat; with no soy, no GMO and no artificial additives."
   ],
   "feeding": "Feed according to the table on the pack, adjusting the portion to your dog's age, weight and activity, and always keep fresh water available.",
   "comp": "Made in the EU from high-quality insect protein and natural ingredients."
  }
 },
 "dogs||Superior Care · Red Coat||Red Coat Junior — Salmon & Krill": {
  "az": {
   "full": [
    "Red Coat Junior — Qızılbalıq və kril, qəhvəyi və qırmızımtıl xəzli kiçik cins balalar üçün hazırlanmış qidadır. Qızılbalıq və kril birləşməsi Omega-3 və Omega-6 ilə zəngindir, böyümə dövründə sağlam inkişafı və xəzin canlı, parlaq rəngini dəstəkləyir.",
    "RCE kompleksi qırmızı-qəhvəyi rəngin dərinliyini və parlaqlığını gücləndirərək balanın təbii çalarlarını ortaya çıxarır. Zəngin balıq yağları sağlam dəri və ipək kimi tük üçün dəstək olur; soya, GMO və süni əlavələr olmadan."
   ],
   "feeding": "Qablaşdırma üzərindəki qidalanma cədvəlinə uyğun olaraq balanın yaşına, çəkisinə və aktivliyinə görə porsiyanı tənzimləyin və daim təmiz su təmin edin.",
   "comp": "EU-da yüksək keyfiyyətli qızılbalıq, kril və təbii inqrediyentlərdən hazırlanır."
  },
  "ru": {
   "full": [
    "Red Coat Junior — Лосось и криль — корм для щенков малых пород с коричневой/рыжей шерстью. Сочетание лосося и криля богато Омега-3 и Омега-6, поддерживая здоровое развитие в период роста и живой, яркий цвет шерсти.",
    "Комплекс RCE усиливает глубину и насыщенность красно-коричневого окраса, подчёркивая естественные оттенки малыша. Богатые рыбные жиры поддерживают здоровье кожи и шелковистость шерсти; без сои, ГМО и искусственных добавок."
   ],
   "feeding": "Кормите согласно таблице на упаковке, корректируя порцию с учётом возраста, веса и активности щенка, и всегда обеспечивайте доступ к свежей воде.",
   "comp": "Произведён в ЕС из высококачественного лосося, криля и натуральных ингредиентов."
  },
  "en": {
   "full": [
    "Red Coat Junior — Salmon & Krill is a food for small-breed puppies with a brown or red coat. The combination of salmon and krill is rich in Omega-3 and Omega-6, supporting healthy development during the growth phase and a vivid, vibrant coat colour.",
    "The RCE complex enhances the depth and richness of the red-brown colour, bringing out the puppy's natural shades. Rich fish oils support healthy skin and a silky coat; with no soy, no GMO and no artificial additives."
   ],
   "feeding": "Feed according to the table on the pack, adjusting the portion to your puppy's age, weight and activity, and always keep fresh water available.",
   "comp": "Made in the EU from high-quality salmon, krill and natural ingredients."
  }
 },
 "dogs||Superior Care · Red Coat||Red Coat Adult — Lamb": {
  "az": {
   "full": [
    "Red Coat Adult — Quzu, qəhvəyi və qırmızımtıl xəzli kiçik cins yetkin itlər üçün quzu əti ilə hazırlanmış dənsiz tam rasiondur. Asan həzm olunan quzu zülalı gündəlik enerji və mükəmməl qidalanma üçün incə, ləzzətli seçim təqdim edir.",
    "RCE kompleksi xəzin qırmızı-qəhvəyi rəngini və parlaqlığını gücləndirərək təbii çalarları daha da canlandırır. Omega-3 və Omega-6 sağlam dəri və parlaq tük üçün dəstək olur; soya, GMO və süni əlavələr olmadan."
   ],
   "feeding": "Qablaşdırma üzərindəki qidalanma cədvəlinə uyğun olaraq itin çəkisinə və aktivliyinə görə porsiyanı tənzimləyin və daim təmiz su təmin edin.",
   "comp": "EU-da yüksək keyfiyyətli quzu zülalı və təbii inqrediyentlərdən hazırlanır."
  },
  "ru": {
   "full": [
    "Red Coat Adult — Ягнёнок — беззерновой полнорацион с ягнёнком для взрослых собак малых пород с коричневой/рыжей шерстью. Легкоусвояемый белок ягнёнка предлагает деликатный, вкусный выбор для ежедневной энергии и полноценного питания.",
    "Комплекс RCE усиливает красно-коричневый цвет и блеск шерсти, делая естественные оттенки ещё более выразительными. Омега-3 и Омега-6 поддерживают здоровье кожи и блеск шерсти; без сои, ГМО и искусственных добавок."
   ],
   "feeding": "Кормите согласно таблице на упаковке, корректируя порцию с учётом веса и активности собаки, и всегда обеспечивайте доступ к свежей воде.",
   "comp": "Произведён в ЕС из высококачественного белка ягнёнка и натуральных ингредиентов."
  },
  "en": {
   "full": [
    "Red Coat Adult — Lamb is a grain-free complete diet with lamb for adult small-breed dogs with a brown or red coat. The easily digestible lamb protein offers a gentle, flavourful choice for everyday energy and complete nutrition.",
    "The RCE complex enhances the red-brown colour and shine of the coat, making the natural shades even more expressive. Omega-3 and Omega-6 support healthy skin and a shiny coat; with no soy, no GMO and no artificial additives."
   ],
   "feeding": "Feed according to the table on the pack, adjusting the portion to your dog's weight and activity, and always keep fresh water available.",
   "comp": "Made in the EU from high-quality lamb protein and natural ingredients."
  }
 },
 "dogs||Superior Care · Red Coat||Red Coat Adult — Salmon": {
  "az": {
   "full": [
    "Red Coat Adult — Qızılbalıq, qəhvəyi və qırmızımtıl xəzli kiçik cins yetkin itlər üçün qızılbalıqla hazırlanmış dənsiz tam rasiondur. Zəngin qızılbalıq zülalı və təbii balıq yağları gündəlik canlılığı dəstəkləyərək dəri və xəzin sağlamlığına qayğı göstərir.",
    "RCE kompleksi xəzin qırmızı-qəhvəyi rəngini gücləndirərək təbii çalarları daha dolğun və parlaq edir. Omega-3 və Omega-6 sağlam dəri və ipək kimi tük üçün dəstək olur; soya, GMO və süni əlavələr olmadan."
   ],
   "feeding": "Qablaşdırma üzərindəki qidalanma cədvəlinə uyğun olaraq itin çəkisinə və aktivliyinə görə porsiyanı tənzimləyin və daim təmiz su təmin edin.",
   "comp": "EU-da yüksək keyfiyyətli qızılbalıq zülalı və təbii inqrediyentlərdən hazırlanır."
  },
  "ru": {
   "full": [
    "Red Coat Adult — Лосось — беззерновой полнорацион с лососем для взрослых собак малых пород с коричневой/рыжей шерстью. Богатый белок лосося и натуральные рыбные жиры поддерживают ежедневную бодрость и заботятся о здоровье кожи и шерсти.",
    "Комплекс RCE подчёркивает красно-коричневый окрас шерсти, делая естественные оттенки более насыщенными и яркими. Омега-3 и Омега-6 поддерживают здоровье кожи и шелковистость шерсти; без сои, ГМО и искусственных добавок."
   ],
   "feeding": "Кормите согласно таблице на упаковке, корректируя порцию с учётом веса и активности собаки, и всегда обеспечивайте доступ к свежей воде.",
   "comp": "Произведён в ЕС из высококачественного белка лосося и натуральных ингредиентов."
  },
  "en": {
   "full": [
    "Red Coat Adult — Salmon is a grain-free complete diet with salmon for adult small-breed dogs with a brown or red coat. The rich salmon protein and natural fish oils support everyday vitality while caring for skin and coat health.",
    "The RCE complex enhances the red-brown colour of the coat, making the natural shades richer and more vibrant. Omega-3 and Omega-6 support healthy skin and a silky coat; with no soy, no GMO and no artificial additives."
   ],
   "feeding": "Feed according to the table on the pack, adjusting the portion to your dog's weight and activity, and always keep fresh water available.",
   "comp": "Made in the EU from high-quality salmon protein and natural ingredients."
  }
 },
 "dogs||Veterinary Diet||Sensitive Skin & Stomach — Lamb": {
  "az": {
   "full": [
    "Sensitive Skin & Stomach — Quzu, həssas dəri və həzm sistemi olan bütün cinslərdən yetkin itlər üçün xüsusi baytarlıq pəhriz qidasıdır. Asan həzm olunan quzu zülalı incə, ləzzətli mənbə olaraq həssas mədə üçün rahat və balanslı qidalanma təmin edir.",
    "100% təmiz hindqozu yağı, Omega-3 və Omega-6 ilə zənginləşdirilmiş tərkib allergiya əlamətlərinin azalmasına kömək edir, sağlam dəri və parlaq tükü dəstəkləyir. Soya, GMO və süni rəng, dad və qoruyucu maddələr yoxdur."
   ],
   "feeding": "Qablaşdırma üzərindəki qidalanma cədvəlinə uyğun olaraq itin çəkisinə və aktivliyinə görə porsiyanı tənzimləyin və daim təmiz su təmin edin.",
   "comp": "EU-da yüksək keyfiyyətli quzu zülalı, 100% təmiz hindqozu yağı və təbii inqrediyentlərdən hazırlanır."
  },
  "ru": {
   "full": [
    "Sensitive Skin & Stomach — Ягнёнок — специальный ветеринарный диетический корм для взрослых собак всех пород с чувствительной кожей и пищеварением. Легкоусвояемый белок ягнёнка служит деликатным, вкусным источником и обеспечивает комфортное, сбалансированное питание для чувствительного желудка.",
    "Состав, обогащённый 100% чистым кокосовым маслом, Омега-3 и Омега-6, помогает снизить проявления аллергии, поддерживая здоровую кожу и блестящую шерсть. Без сои, ГМО, искусственных красителей, ароматизаторов и консервантов."
   ],
   "feeding": "Кормите согласно таблице на упаковке, корректируя порцию с учётом веса и активности собаки, и всегда обеспечивайте доступ к свежей воде.",
   "comp": "Произведён в ЕС из высококачественного белка ягнёнка, 100% чистого кокосового масла и натуральных ингредиентов."
  },
  "en": {
   "full": [
    "Sensitive Skin & Stomach — Lamb is a special veterinary diet food for adult dogs of all breeds with sensitive skin and digestion. The easily digestible lamb protein serves as a gentle, flavourful source and provides comfortable, balanced nutrition for a sensitive stomach.",
    "Enriched with 100% pure coconut oil, Omega-3 and Omega-6, the formula helps reduce allergy symptoms while supporting healthy skin and a shiny coat. With no soy, no GMO, and no artificial colours, flavours or preservatives."
   ],
   "feeding": "Feed according to the table on the pack, adjusting the portion to your dog's weight and activity, and always keep fresh water available.",
   "comp": "Made in the EU from high-quality lamb protein, 100% pure coconut oil and natural ingredients."
  }
 }
};

// Salmon Oil — для кошек и собак: у кошек то же описание, что у собак
FULL_DESC["cats||Oils||Salmon Oil"] = FULL_DESC["dogs||Oils||Salmon Oil"];

// ===== Новые лакомства (Lifestyle, Superior Care Long Lasting Snacks и др.): официальные страницы naturesprotection.com =====
FULL_DESC["dogs||Lifestyle snack||Lamb Sticks"] = {
 "az": {
  "full": [
   "Quzu əti çubuqları – itinizə dadlı, təbii və qidalı ləzzət vermək üçün yaradılmış yüksək keyfiyyətli qəlyanaltılardır. Diqqətlə seçilmiş tərkiblərdən hazırlanır və hətta ən seçici heyvanların da sevəcəyi yumşaq, xoş dadı ilə seçilir. Bütün cins və ölçülü itlər üçün – kiçikdən iriyə qədər – uyğundur: təlim zamanı mükafat, arabir qəlyanaltı və ya qayğı əlaməti kimi əla seçimdir.",
   "Reseptdə süni rəngləyicilər, dad gücləndiricilər və konservantlar yoxdur – bu, etibar edə biləcəyiniz təmiz və təbii seçimdir. Quzu əti az yağlı, asan həzm olunan və çox qidalı protein mənbəyidir. Buna görə bu qəlyanaltılar xüsusilə həssas həzmli və ya çəki artımına meyilli itlər üçün uyğundur. Hər çubuq təbii dadını və qida dəyərini qoruyacaq şəkildə hazırlanır.",
   "Bu qəlyanaltılar dadı, keyfiyyəti və qayğını birləşdirir – təkcə sevinc anları üçün deyil, həm də heyvanınızın rifahını dəstəkləmək üçün. İtinizi hər gün enerjini, əhval-ruhiyyəni və ümumi canlılığı qorumağa kömək edən təbii, sağlam və balanslı seçimlə ərköyünləşdirin."
  ],
  "feeding": "Əsas yeməklər arasında ev heyvanının çəkisini, yaşını və aktivliyini nəzərə alaraq verin. 3 aylıqdan kiçik küçüklər üçün uyğun deyil. Təmiz, təzə su həmişə əlçatan olmalıdır.",
  "comp": "Quzu əti 44,8 %, toyuq əti 30 %, nişasta 12 %, qliserin 6 %, bitki zülalı 3 %, sorbitol 4 %, duz 0,2 %."
 },
 "ru": {
  "full": [
   "Палочки из баранины – высококачественные лакомства, разработанные для того, чтобы радовать собаку вкусным, натуральным и питательным угощением. Изготовленные из тщательно отобранных ингредиентов, они отличаются приятным вкусом, который понравится даже самым привередливым питомцам. Данные лакомства оптимально подходят для собак всех пород и размеров – от маленьких до крупных – что делает их незаменимым выбором в качестве награды за тренировку, перекуса или дополнения к ежедневному рациону.",
   "Рецептура не содержит искусственных красителей, усилителей вкуса и консервантов, что делает продукт чистым и натуральным выбором. Баранина – это диетический, легкоусвояемый и питательный источник белка. Благодаря этим свойствам лакомства особенно подходят для собак с чувствительным пищеварением или питомцам склонных к набору веса. Каждая палочка разработана таким образом, чтобы сохранять натуральный вкус и питательную ценность, оставаясь при этом приятной для жевания и легкоусвояемой.",
   "Данные лакомства сочетают особый вкус, качество и заботу – они разработаны не только для радостных моментов, но и для поддержания благополучия домашнего питомца. Это натуральный, полезный и сбалансированный выбор, который помогает поддерживать энергию, общее здоровье и полноценность рациона домашнего любимца."
  ],
  "feeding": "Давайте между основными приёмами кормлениями в зависимости от веса, возраста и активности вашего питомца. Не подходит для щенков младше 3 месяцев. У питомца всегда должен быть доступ к свежей и чистой воде.",
  "comp": "Баранина 44,8%, курица 30%, крахмал 12%, глицерин 6%, растительный белок 3%, сорбит 4%, соль 0,2%."
 },
 "en": {
  "full": [
   "Lamb sticks – high-quality treats created to give your dog a delicious, natural, and nutritious indulgence. Made from carefully selected ingredients, they stand out with their mild, pleasant taste that even the pickiest pets will love. These treats are suitable for dogs of all breeds and sizes – from small to large – making them an excellent choice as a training reward, an occasional snack, or a complement to the daily diet.",
   "The recipe contains no artificial colors, flavor enhancers, or preservatives, making it a clean and natural choice you can trust. Lamb is a lean, easily digestible, and highly nutritious source of protein. Thanks to these properties, these treats are especially suitable for dogs with sensitive digestion or a tendency to gain weight. Each stick is crafted to preserve its natural flavor and nutritional value, remaining both enjoyable to chew and easy to digest.",
   "These treats combine taste, quality, and care – designed not only for moments of joy but also to support your pet’s well-being. Treat your dog to a natural, healthy, and balanced choice that helps maintain energy, good mood, and overall vitality every day."
  ],
  "feeding": "Serve between main meals according to your pet’s weight, age, and activity level. Not suitable for puppies younger than 3 months. Fresh, clean water should always be available.",
  "comp": "Lamb 44.8%, chicken 30%, starch 12%, glycerin 6%, vegetable protein 3%, sorbitol 4%, salt 0.2%."
 }
};
FULL_DESC["dogs||Lifestyle snack||Lamb Lollipop"] = {
 "az": {
  "full": [
   "Nature’s Protection Lifestyle quzu əti qəlyanaltıları gözəl dadı funksionallıqla birləşdirir. Onlar itinizin dad üstünlüklərini təmin etməklə yanaşı, diş və ağız boşluğu qulluğunu da dəstəkləmək üçün hazırlanıb. Asan həzm olunan quzu ətindən – etibarlı, yüksək keyfiyyətli protein mənbəyindən – hazırlanır və dişləri təbii yolla təmizləməyə və ağız gigiyenasını qorumağa kömək edən 25 % mal dərisi ilə zənginləşdirilib.",
   "Taxılsız formula onları daha həssas itlər üçün də uyğun edir. Hər dişləmə diş ətini yumşaq masaj edir və ərpin yığılmasını azaldır, rahat zip-lock qablaşdırma isə qəlyanaltıları nəmdən qoruyur və təzəliyini saxlayır. Diqqətlə seçilmiş tərkiblər itlərin xüsusi qida ehtiyaclarına cavab verir və bu qəlyanaltıları gündəlik istifadə üçün ideal edir – yaxşı həzmi və dişlərin təmizliyini dəstəkləyir."
  ],
  "feeding": "Əsas yeməklər arasında ev heyvanının çəkisini, yaşını və aktivliyini nəzərə alaraq verin. 3 aylıqdan kiçik küçüklər üçün uyğun deyil. Təmiz, təzə su həmişə əlçatan olmalıdır.",
  "comp": "Quzu əti 65 %, mal dərisi 25 %, kartof nişastası 7 %, qliserin 3 %."
 },
 "ru": {
  "full": [
   "Лакомства-палочки для собак Nature’s Protection Lifestyle с ягнёнком — сочетают прекрасный вкус и функциональность. Разработаны не только для удовлетворения вкусовых предпочтений домашнего питомца, но и для поддержания гигиены полости рта. Приготовлены из легкоусвояемого ягнёнка — высококачественного источника белка, содержат 25% говяжьей кожи, которая помогает очищать зубы и поддерживать гигиену рта. Беззлаковая формула подходит для чувствительных собак. Каждый кусочек мягко массирует дёсны и снижает накопление зубного налёта, а удобная упаковка с застёжкой zip-lock защищает лакомства от влаги и сохраняет их свежесть. Тщательно отобранные ингредиенты отвечают специфическим питательным потребностям собак, делая дынные палочки идеальными для ежедневного использования — они поддерживают пищеварение и чистоту зубов,поскольку способствуют жеванию."
  ],
  "feeding": "Давайте между основными кормлениями, учитывая вес, возраст и уровень активности питомца. Не подходит для щенков младше 3 месяцев. У питомца должна быть миска с чистой свежей водой.",
  "comp": "Ягнёнок 65%, говяжья кожа 25%, картофельный крахмал 7%, глицерин 3%."
 },
 "en": {
  "full": [
   "Nature’s Protection Lifestyle lamb sticks for dogs are treats that combine great taste with functionality. These snacks are designed not only to satisfy your dog’s taste preferences but also to support dental and oral care. Made from easily digestible lamb—a reliable, high-quality source of protein—and enriched with 25% beef hide to help naturally clean teeth and maintain oral hygiene.",
   "The grain-free formula makes them suitable even for more sensitive dogs. Each bite gently massages the gums and reduces plaque buildup, while the convenient zip-lock packaging protects the treats from moisture and preserves their freshness. Carefully selected ingredients meet dogs’ specific nutritional needs, making these sticks perfect for daily use—they help support good digestion and dental cleanliness, promoting natural chewing and everyday comfort."
  ],
  "feeding": "Give between main meals, taking into account your pet’s weight, age, and activity level. Not suitable for puppies younger than 3 months. A bowl of fresh, clean water should always be available to your pet.",
  "comp": "Lamb 65%, beef hide 25%, potato starch 7%, glycerin 3%."
 }
};
FULL_DESC["dogs||Lifestyle snack||Rawhide Stick with Beef"] = {
 "az": {
  "full": [
   "Mal əti ilə mal dərisi çubuqları – sağlam həyat tərzini, balanslı qidalanmanı və düzgün diş qulluğunu dəyərləndirən itlər üçün yaradılmış yüksək keyfiyyətli, təbii qəlyanaltılardır. Bu dadlı çubuqlar heyvanınıza təkcə sevinc vermir, həm də təbii çeynəmə instinktini təmin edən uzunmüddətli çeynəmə zövqü bəxş edir. Diqqətlə seçilmiş tərkiblərdən hazırlanır, qida maddələri ilə zəngindir və asan həzm olunur.",
   "Mal əti protein və dəmirin təbii mənbəyidir: əzələ tonusunu, enerji balansını və düzgün çəki nəzarətini qorumağa kömək edir. Treska və quş əti əlavə yüksək keyfiyyətli protein və sağlam dəri və parlaq tükü dəstəkləyən Omega-3 yağ turşuları verir. Mal dərisinin bərk teksturası qəlyanaltını həm dadlı, həm də funksional edir – çeynəmə dişləri təbii yolla təmizləməyə və ərpi azaltmağa kömək edir.",
   "Asan həzm olunan formula həzm sisteminə qarşı yumşaqdır – bu qəlyanaltılar gündəlik ləzzət və ya təlim zamanı funksional mükafat üçün idealdır. Mal əti ilə mal dərisi çubuqları – sadəcə dadlı qəlyanaltı deyil, dadı, qida dəyərini və sağlamlığa faydanı birləşdirən düşünülmüş seçimdir.",
   "Qoy heyvanınız hər gün yaxşı rifahı, təmiz dişləri və şən əhval-ruhiyyəni qorumağa kömək edən təbii, sağlam və dadlı qəlyanaltıdan zövq alsın."
  ],
  "feeding": "Əsas yeməklər arasında ev heyvanının çəkisini, yaşını və aktivliyini nəzərə alaraq verin. 3 aylıqdan kiçik küçüklər üçün uyğun deyil. Təmiz, təzə su həmişə əlçatan olmalıdır.",
  "comp": "Mal əti 45,6 %, mal dərisi çubuqları 15 %, quş əti 10 %, treska 10 %, qliserin 8 %, nişasta 6 %, bitki zülalları 3 %, sorbitol 2 %, duz 0,5 %."
 },
 "ru": {
  "full": [
   "Палочки из говяжьей кожи – это высококачественные, натуральные лакомства для собак, обеспечивающие сбалансированное питание и эффективный уход за зубами. Ароматные палочки доставляют питомцу долгоиграющее жевательное удовольствие, которое соответствует его природному инстинкту.",
   "Изготовленные из тщательно отобранных ингредиентов, данные лакомства богаты питательными веществами и легко усваиваются. Говядина — диетическое гипоаллергенное мясо, оптимально подходящее для собак с чувствительным пищеварением или склонностью к аллергиям. Лакомство является источником белка и железа, поддерживает мышечный тонус, энергетический баланс и помогает контролировать вес питомца. Содержание трески и мяса птицы обеспечивает организм питомца высококачественным белком и жирными кислотами Омега-3, которые поддерживают здоровье кожи и блеск шерсти.",
   "Твёрдая структура обеспечивает лакомству не только выраженный вкус, но и особую функциональность – жевание помогает естественным образом очищать зубы, снижать образование зубного налёта и массировать десны. Таким образом, данные лакомства способствуют поддержанию гигиены полости рта и свежести дыхания питомца.",
   "Продукт не содержит зерновых и ингредиентов, что делает его подходящим даже для чувствительных или аллергичных питомцев. Лакомства также не содержат искусственных красителей, усилителей вкуса или антиоксидантов — только натуральные компоненты, полезные для здоровья собаки. Легкоусвояемая формула деликатно воздействует на пищеварительную систему, делая данные лакомства идеально подходящими для ежедневного перекуса или в качестве функционального поощрения во время тренировок.",
   "Палочки из говяжьей кожи – это не просто вкусное лакомство, а продуманный выбор, который объединяет вкус, питательную ценность и оздоровительный эффект в одном продукте. Позвольте домашнему любимцу наслаждаться натуральным, здоровым и вкусным перекусом, который помогает поддерживать общее здоровье и гигиену полости рта."
  ],
  "feeding": "Давайте между основными приёмами кормлениями в зависимости от веса, возраста и активности вашего питомца. Не подходит для щенков младше 3 месяцев. У питомца всегда должен быть доступ к свежей и чистой воде.",
  "comp": "Говядина 45,6%, палочки из говяжьей кожи 15%, мясо птицы 10%, треска 10%, глицерин 8%, крахмал 6%, растительные белки 3%, сорбитол 2%, соль 0,5%."
 },
 "en": {
  "full": [
   "Cattle hide sticks with beef – high-quality, natural treats created for dogs who value a healthy lifestyle, balanced nutrition, and proper dental care. These delicious sticks not only bring joy to your pet but also provide long-lasting chewing satisfaction that fulfills their natural chewing instinct. Made from carefully selected ingredients, these treats are rich in nutrients and easily digestible. Beef is a lean meat with hypoallergenic properties, making it suitable for sensitive or allergy-prone dogs.",
   "It is a natural source of protein and iron, helping to maintain muscle tone, energy balance, and proper weight control. The addition of cod and poultry provides extra high-quality proteins and Omega-3 fatty acids, which support healthy skin and a shiny coat. The firm texture of the cattle hide ensures that the treat is not only tasty but also functional – chewing helps naturally clean teeth, reduce plaque buildup, and massage gums. In this way, these treats contribute to maintaining oral hygiene and keeping breath fresh. The product is made without grains or grain-based ingredients, making it suitable even for sensitive or allergic pets. It contains no artificial colors, flavor enhancers, or antioxidants – only natural components beneficial to your dog’s health.",
   "The easily digestible formula is gentle on the digestive system, making these treats ideal for daily enjoyment or as a functional reward during training. Cattle hide sticks with beef – not just a tasty treat, but a thoughtful choice that combines flavor, nutritional value, and health benefits in one product.",
   "Let your pet enjoy a natural, healthy, and delicious snack that helps maintain good well-being, clean teeth, and a happy mood every day."
  ],
  "feeding": "Serve between main meals according to your pet’s weight, age, and activity level. Not suitable for puppies younger than 3 months. Fresh, clean water should always be available.",
  "comp": "Beef 45.6%, cattle hide sticks 15%, poultry meat 10%, cod 10%, glycerin 8%, starch 6%, vegetable proteins 3%, sorbitol 2%, salt 0.5%."
 }
};
FULL_DESC["dogs||Lifestyle snack||Rawhide Stick with Duck & Cod"] = {
 "az": {
  "full": [
   "Ördək və treska ilə mal dərisi çubuqları – itinizin sağlamlığı və təbii ehtiyacları nəzərə alınmaqla hazırlanmış yüksək keyfiyyətli, təbii qəlyanaltılardır. Bu dadlı qəlyanaltı təkcə uzunmüddətli zövq vermir, həm də ağız gigiyenasını qorumağa kömək edir – çeynəmə ərpin yığılmasını azaldır, dişləri təmizləyir və diş ətini masaj edir.",
   "Diqqətlə seçilmiş heyvani tərkiblərdən – ördək, treska və mal dərisindən – hazırlanan bu qəlyanaltılar yüksək qida dəyəri və təbii dad təqdim edir. Ördək hipoallergen xüsusiyyətli az yağlı quş əti mənbəyidir və həssas və ya allergiyaya meyilli heyvanlar üçün də uyğundur. Treska Omega-3 yağ turşuları, A və D vitaminləri ilə zəngin az yağlı ağ balıqdır – sağlam dəriyə, güclü immunitetə və oynaqlara dəstək olur.",
   "Qəlyanaltılar süni rəngləyicilər, antioksidantlar və dad gücləndiricilər olmadan hazırlanır – yalnız itin orqanizmi üçün faydalı təbii komponentlərdən. Məhsul taxılsızdır və həssas həzmli və ya qida dözümsüzlüyü olan heyvanlar üçün idealdır. Asan həzm olunan tərkib həzm traktına qarşı yumşaqdır və gündəlik rifahı dəstəkləyir.",
   "Çubuqlar bir qədər bərk teksturaya malikdir, təbii çeynəmə davranışını həvəsləndirir və itinizi daha uzun müddət məşğul saxlayır. Onları təlim zamanı sağlam mükafat və ya gündəlik qəlyanaltı kimi də istifadə etmək olar.",
   "Yüksək keyfiyyətli tərkib, təbii dad və funksional fayda bu qəlyanaltıları balanslı qidalanmanı, yaxşı rifahı və sağlam dişləri dəyərləndirən itlər üçün əla seçim edir."
  ],
  "feeding": "Əsas yeməklər arasında ev heyvanının çəkisini, yaşını və aktivliyini nəzərə alaraq verin. 3 aylıqdan kiçik küçüklər üçün uyğun deyil. Təmiz, təzə su həmişə əlçatan olmalıdır.",
  "comp": "Ördək əti 51,5 %, mal dərisi çubuqları 25 %, treska 8 %, qliserin 6 %, nişasta 5 %, sorbitol 2 %, bitki zülalları 2 %, duz 0,5 %."
 },
 "ru": {
  "full": [
   "Жевательные палочки из говяжьей кожи с уткой и треской — высококачественные натуральные лакомства, разработанные с заботой о здоровье и природных потребностях собаки. Лакомство не только обеспечивает долгоиграющее удовольствие от жевания, но и помогает поддерживать гигиену полости рта — жевание снижает образование зубного налёта, очищает зубы и массирует десны.",
   "Изготовленные из тщательно подобранных ингредиентов животного происхождения — утки, трески и говяжьей кожи, данные лакомства обладают высокой питательной ценностью и натуральным вкусом. Утка — диетический источник птицы с гипоаллергенными свойствами, подходящий даже для чувствительных или склонных к аллергии питомцев. Треска — белая рыба, богатая жирными кислотами Омега-3 и витаминами A и D, которые способствуют поддержанию здоровью кожи, иммунитета, гибкости суставов и блеску шерсти.",
   "Лакомства не содержат искусственных красителей, антиоксидантов и усилителей вкуса — только натуральные компоненты, полезные для организма собаки. Продукт также не содержит зерновых, что делает его оптимально подходящим для питомцев с чувствительным пищеварением или пищевой непереносимостью. Легкоусвояемый состав деликатен для желудочно-кишечного тракта и поддерживает общее здоровье домашнего любимца.",
   "Палочки имеют более плотную текстуру, что стимулирует жевание и доставляет собаке долгоиграющее удовольствие. Их также можно использовать как полезное поощрение во время тренировок или как ежедневный перекус. Качественные ингредиенты, натуральный вкус и функциональная польза делают данные лакомства отличным выбором для владельцев стремящихся предоставить своим питомцам, сбалансированное питание."
  ],
  "feeding": "Давайте между основными приёмами кормлениями в зависимости от веса, возраста и активности вашего питомца. Не подходит для щенков младше 3 месяцев. У питомца всегда должен быть доступ к свежей и чистой воде.",
  "comp": "Утка 51,5%, жевательные палочки из говяжьей кожи 25%, треска 8%, глицерин 6%, крахмал 5%, сорбитол 2%, растительные белки 2%, соль 0,5%."
 },
 "en": {
  "full": [
   "Cattle hide sticks with duck and cod – high-quality, natural treats designed with your dog’s health and natural needs in mind. This delicious snack not only provides long-lasting enjoyment but also helps maintain good oral hygiene – chewing reduces plaque buildup, cleans teeth, and massages gums.",
   "Made from carefully selected animal-based ingredients – duck, cod, and cattle hide – these treats offer high nutritional value and a natural flavor. Duck is a lean poultry source with hypoallergenic properties, making it suitable even for sensitive or allergy-prone pets. Cod is a lean white fish rich in Omega-3 fatty acids and vitamins A and D, which help maintain healthy skin, strong immunity, joint flexibility, and a shiny coat.",
   "These treats are made without artificial colors, antioxidants, or flavor enhancers – only from natural components beneficial to your dog’s body. The product is also grain-free, making it ideal for pets with sensitive digestion or food intolerances. The easily digestible composition is gentle on the digestive tract and supports overall well-being on a daily basis.",
   "The sticks have a slightly firmer texture, encouraging natural chewing behavior and keeping your dog engaged for longer. They are a great choice not only for occupying your pet but also for satisfying its natural chewing instinct. They can also be used as a healthy reward during training or as a daily treat.",
   "High-quality ingredients, natural flavor, and functional benefits make these treats an excellent choice for dogs who value balanced nutrition, good well-being, and healthy teeth."
  ],
  "feeding": "Serve between main meals according to your pet’s weight, age, and activity level. Not suitable for puppies younger than 3 months. Fresh, clean water should always be available.",
  "comp": "Duck 51.5%, cattle hide sticks 25%, cod 8%, glycerin 6%, starch 5%, sorbitol 2%, vegetable proteins 2%, salt 0.5%."
 }
};
FULL_DESC["dogs||Lifestyle snack||Duck & Cod Roll"] = {
 "az": {
  "full": [
   "Ördək və treska rulonları – məsuliyyətli qidalanma və xoş ləzzət üçün yaradılmış təbii, yüksək keyfiyyətli qəlyanaltılardır. Onlar qida faydası və hipoallergen xüsusiyyətləri ilə tanınan iki dəyərli heyvani proteini – ördək və treskanı birləşdirir. Treska Omega-3 yağ turşuları, A və D vitaminləri ilə zəngin az yağlı ağ balıqdır: sağlam dəri, parlaq tük və güclü sümüklər üçün.",
   "Ördək asan həzm olunan, az yağlı protein mənbəyidir və allergiyaya və ya artıq çəkiyə meyilli itlər üçün uyğundur. Qəlyanaltılarda allergik reaksiyalar yarada biləcək taxıl yoxdur, buna görə həssas və ya allergiyaya meyilli heyvanlara da uyğundur. Süni rəngləyicilər, antioksidantlar və dad gücləndiricilər yoxdur – yalnız balanslı it rasionunu dəstəkləyən təbii tərkiblər.",
   "Tərkibdəki Omega-3 və Omega-6 yağ turşuları sağlam, parlaq tükə və qidalanmış dəriyə də töhfə verə bilər. Heyvanına sağlam, qidalı və dadlı ərköyünlük təqdim etmək istəyən sahiblər üçün əla seçim – hər tikədə təbiilik, dad və səmimi qayğı birləşir."
  ],
  "feeding": "Əsas yeməklər arasında ev heyvanının çəkisini, yaşını və aktivliyini nəzərə alaraq verin. 3 aylıqdan kiçik küçüklər üçün uyğun deyil. Təmiz, təzə su həmişə əlçatan olmalıdır.",
  "comp": "Ördək əti 71,8 %, treska 20 %, sorbitol 2 %, qliserin 2 %, bitki zülalı 2 %, nişasta 2 %, duz 0,2 %."
 },
 "ru": {
  "full": [
   "Рулетики из утки и трески – это натуральные, высококачественные лакомства, разработанные для сбалансированного питания и приятного удовольствия. Они сочетают два ценных белка животного происхождения — утку и треску, известные своими питательными и гипоаллергенными свойствами. Треска — диетическая белая рыба, богатая жирными кислотами Омега-3 и витаминами A и D, которые помогают поддерживать здоровье кожи, блеск шерсти и крепкость костей. Утка — легкоусвояемый источник белка с низким содержанием жира, оптимально подходящий для собак, склонных к аллергиям или набору избыточного веса.",
   "Лакомства не содержат зерновых, которые способны вызывать аллергические реакции, что делает их подходящими даже для гиперчувствительных или аллергичных питомцев. Без искусственных красителей, антиоксидантов и ароматизаторов — только натуральные ингредиенты, поддерживающие баланс рациона.",
   "Жуя данные рулеты, питомец естественным образом очищает зубы от налёта и массирует десна, что способствует гигиене полости рта. Жирные кислоты Омега-3 и Омега-6 в свою очередь способствуют здоровью кожи и блеску шерсти.",
   "Это осознанный и ответственный выбор для владельцев, которые стремятся предложить домашним любимцам полезный, питательный и вкусный перекус — каждый кусочек сочетает в себе натуральность, выраженный вкус и искреннюю заботу о благополучии домашнего животного."
  ],
  "feeding": "Давать между основными кормлениями, исходя из веса, возраста и активности питомца. Не подходит для щенков младше 3 месяцев. У питомца всегда должен быть доступ к свежей воде.",
  "comp": "Утка 71.8%, треска 20%, сорбитол 2%, глицерин 2%, растительный белок 2%, крахмал 2%, соль 0.2%."
 },
 "en": {
  "full": [
   "Duck and Cod Rolls – natural, high-quality treats created for responsible nutrition and enjoyable indulgence. They combine two valuable animal-based proteins – duck and cod – known for their nutritional benefits and hypoallergenic properties. Cod is a lean white fish rich in Omega-3 fatty acids and vitamins A and D, which help maintain healthy skin, a shiny coat, and strong bones.",
   "Duck is an easily digestible, low-fat protein source, suitable for dogs prone to allergies or excess weight. These treats contain no grains that may trigger allergic reactions, making them suitable even for sensitive or allergy-prone pets. Free from artificial colorants, antioxidants, and flavor enhancers – only natural ingredients that support a balanced canine diet. By chewing these rolls, dogs naturally clean their teeth, helping reduce plaque and massage gums, thus supporting oral hygiene.",
   "The Omega-3 and Omega-6 fatty acids present in the treats may also contribute to a healthy, glossy coat and nourished skin. An excellent choice for owners who want to offer their pets a healthy, nutritious, and delicious way to indulge – every bite blends naturalness, taste, and genuine care for the pet’s well-being."
  ],
  "feeding": "Serve between main meals according to your pet’s weight, age, and activity level. Not suitable for puppies younger than 3 months. Fresh, clean water should always be available.",
  "comp": "Duck 71.8%, cod 20%, sorbitol 2%, glycerin 2%, vegetable protein 2%, starch 2%, salt 0.2%."
 }
};
FULL_DESC["dogs||Lifestyle snack||Rabbit Sticks"] = {
 "az": {
  "full": [
   "Dovşan əti çubuqları – heyvanınıza dadlı və faydalı ləzzət vermək üçün hazırlanmış yüksək keyfiyyətli, təbii qəlyanaltılardır. Diqqətlə seçilmiş tərkiblərdən hazırlanır, əla dad, asan həzm və yüksək qida dəyəri təqdim edir – həssas və ya allergiyaya meyilli itlər üçün də uyğundur. Əsas protein mənbəyi olan az yağlı dovşan əti hipoallergen xüsusiyyətləri ilə tanınır və həzm sisteminə qarşı yumşaqdır.",
   "Toyuq əti ilə birlikdə dovşan əti əzələ tonusunu, enerji balansını və optimal bədən vəziyyətini qorumağa kömək edən asan mənimsənilən proteinlər verir. Bu proteinlər sağlam qan dövranı və ümumi canlılıq üçün vacib olan dəmirin də təbii mənbəyidir. Çubuqlar taxılsız hazırlanır, qida dözümsüzlüyü və ya həssas həzmi olan itlər üçün uyğundur.",
   "Hər çubuq müxtəlif ölçü və yaşda olan itlərə uyğundur. Dadlı tamı və təbii teksturası sayəsində təlim zamanı mükafat və ya heyvanınıza sevgi göstərmək üçün idealdır. İtinizin gündəlik rasionunu yüksək keyfiyyətli protein və vacib qida maddələri ilə tamamlayır.",
   "Dovşan əti çubuqları – dadı, sağlamlığı və keyfiyyəti birləşdirən, itinizin rifahına təbii qayğı yolu."
  ],
  "feeding": "Əsas yeməklər arasında ev heyvanının çəkisini, yaşını və aktivliyini nəzərə alaraq verin. 3 aylıqdan kiçik küçüklər üçün uyğun deyil. Təmiz, təzə su həmişə əlçatan olmalıdır.",
  "comp": "Dovşan əti 46,5 %, toyuq əti 30 %, nişasta 13 %, qliserin 6 %, bitki zülalları 5 %, sorbitol 4 %, duz 0,5 %."
 },
 "ru": {
  "full": [
   "Палочки из кролика — высококачественные натуральные лакомства, разработанные для того, чтобы дарить питомцу вкусное и полезное удовольствие. Изготовленные из тщательно отобранных ингредиентов, они обладают отличным вкусом, легкой усвояемостью и высокой питательной ценностью. Лакомства оптимально подходят даже для гиперчувствительных или склонных к аллергии собак.",
   "Основным источником белка в лакомствах является диетическое кроличье мясо, обладающее гипоаллергенными свойствами. Оно деликатно воздействует на пищеварительную систему и подходит для питомцев с ограниченной диетой. Кролик в комбинации с курицей обеспечивает легкоусвояемый белок, который помогает поддерживать мышечный тонус, энергетический баланс и оптимальную физическую форму домашнего животного. Данные белки также являются источником железа, необходимого для кровообращения и общей жизненной силы питомца.",
   "Палочки из кролика не содержат злаков и продуктов на их основе, что делает их оптимально подходящими для собак с пищевой непереносимостью или чувствительным пищеварением. В составе отсутствуют искусственные красители, антиоксиданты и усилители вкуса – только натуральные компоненты, полезные для организма домашнего животного. Сбалансированная формула обеспечивает не только долгоиграющее жевательное удовольствие, но и поддерживает пищеварение и ежедневное благополучие питомца.",
   "Данные палочки подходят для собак разных размеров и возрастов. Благодаря аромату и натуральной текстуре данные лакомства прекрасно подходят для поощрения во время тренировок, а также ежедневного перекуса. Они обогащают ежедневный рацион собаки высококачественным белком и необходимыми питательными веществами.",
   "Палочки из кролика – это способ заботы о благополучии собаки, сочетающий вкус, пользу и качество. Позвольте вашему питомцу наслаждаться лакомством, отвечающим самым высоким стандартам и дарящим ему радость каждый день."
  ],
  "feeding": "Давайте между основными приёмами кормлениями в зависимости от веса, возраста и активности вашего питомца. Не подходит для щенков младше 3 месяцев. У питомца всегда должен быть доступ к свежей и чистой воде.",
  "comp": "Кролик 46,5%, курица 30%, крахмал 13%, глицерин 6%, растительные белки 5%, сорбитол 4%, соль 0,5%."
 },
 "en": {
  "full": [
   "Rabbit sticks – high-quality, natural treats designed to give your pet a delicious and wholesome indulgence. Made from carefully selected ingredients, they offer excellent taste, easy digestibility, and high nutritional value, making them perfect even for sensitive or allergy-prone dogs. The main protein source, lean rabbit meat, is known for its hypoallergenic properties. It is gentle on the digestive system and suitable for pets that require a mild or limited diet.",
   "Rabbit, combined with chicken, provides easily absorbable proteins that help maintain muscle tone, energy balance, and optimal body condition. These proteins are also a natural source of iron, essential for healthy blood circulation and overall vitality. Rabbit sticks are made without grains or grain-based ingredients, making them suitable for dogs with food intolerances or sensitive digestion. They contain no artificial colors, antioxidants, or flavor enhancers – only natural components beneficial to your pet’s body. The balanced formula not only offers a pleasant chewing experience but also supports healthy digestion and daily well-being.",
   "Each stick is suitable for dogs of different sizes and ages. With their delicious taste and natural texture, these treats are perfect as a reward during training or as a simple way to show affection to your pet. They complement your dog’s daily diet by adding high-quality proteins and essential nutrients.",
   "Rabbit sticks – a natural way to care for your dog’s well-being, combining taste, health, and quality. Let your pet enjoy a treat that meets the highest standards and brings joy every single day."
  ],
  "feeding": "Serve between main meals according to your pet’s weight, age, and activity level. Not suitable for puppies younger than 3 months. Fresh, clean water should always be available.",
  "comp": "Rabbit 46.5%, chicken 30%, starch 13%, glycerin 6%, vegetable proteins 5%, sorbitol 4%, salt 0.5%."
 }
};
FULL_DESC["dogs||Lifestyle snack||Duck Sticks"] = {
 "az": {
  "full": [
   "Ördək əti çubuqları – itinizə dadlı, qidalı və balanslı mükafat vermək üçün hazırlanmış premium keyfiyyətli qəlyanaltılardır. Əsas tərkib – yüksək keyfiyyətli ördək əti – az yağlı, asan həzm olunan və proteinlə zəngin mənbədir: əzələ tonusunu, enerji balansını və ümumi rifahı qorumaq üçün vacib qida maddələri verir.",
   "Tərkibinə görə bu çubuqlar xüsusilə artıq çəkiyə meyilli və ya həssas həzmli itlər üçün uyğundur. Təbii, diqqətlə seçilmiş tərkiblərdən hazırlanır, süni rəngləyicilər, antioksidantlar və dad gücləndiricilər yoxdur – heyvanına həm sağlam, həm də dadlı nəsə vermək istəyən sahiblər üçün təmiz və məsuliyyətli seçim.",
   "Təbii ördək dadı əla ətir və xoş tam verir, buna görə hətta ən seçici itlər də onları sevir. Çubuqlar təlim, yaxşı davranışa görə mükafat və ya sadəcə gündəlik ləzzət üçün idealdır. Yumşaq, çeynənən teksturası xoş təcrübə yaradır, balanslı formula isə heyvanın rifahını dəstəkləyir.",
   "Qayğı və sevgi göstərməyin mükəmməl yolu – hər tikədə təbiilik, dad və keyfiyyət birləşir, itiniz isə xoşbəxt, aktiv və sağlam qalır."
  ],
  "feeding": "Əsas yeməklər arasında ev heyvanının çəkisini, yaşını və aktivliyini nəzərə alaraq verin. 3 aylıqdan kiçik küçüklər üçün uyğun deyil. Təmiz, təzə su həmişə əlçatan olmalıdır.",
  "comp": "Ördək əti 80,8 %, nişasta 8 %, qliserin 6 %, bitki zülalı 3 %, sorbitol 2 %, duz 0,2 %."
 },
 "ru": {
  "full": [
   "Палочки из утятины — лакомства самого высокого качества для собак всех пород. Это вкусный, питательный и сбалансированный перекус, а также поощрение. Основной ингредиент — высококачественная утка, являющаяся диетическим, легкоусвояемым источником белка, который обеспечивает организм питомца важными питательными веществами для поддержания тонуса мышц, энергетического баланса и общего здоровья. Благодаря уникальному составу данные палочки особенно подходят для собак, склонных к набору избыточного веса или имеющих чувствительное пищеварение.",
   "Приготовлены из натуральных, тщательно отобранных ингредиентов, не содержат искусственных красителей, антиокислителей и усилителей вкуса — чистый, полезный и ответственный выбор для тех владельцев, которые стремятся предложить питомцам что-то одновременно вкусное и здоровое. Натуральный вкус утки придаёт лакомствам выраженный аромат и приятный вкус, что делает их особо привлекательными даже для самых привередливых собак.",
   "Палочки оптимально подходят в качестве поощрения во время дрессировок, как награда за хорошее поведение или просто для ежедневного удовольствия. Их мягкая, жевательная текстура дарит питомцу особое вкусовое удовольствие, а сбалансированная формула поддерживает его общее здоровье. Это оптимальный способ выразить заботу и любовь — каждый кусочек сочетает в себе натуральность, вкус и качество, обеспечивая питомцу активность и здоровье."
  ],
  "feeding": "Давать между основными кормлениями, исходя из веса, возраста и активности питомца. Не подходит для щенков младше 3 месяцев. У питомца всегда должен быть доступ к свежей воде.",
  "comp": "Утка 80,8%, крахмал 8%, глицерин 6%, растительный белок 3%, сорбитол 2%, соль 0,2%."
 },
 "en": {
  "full": [
   "Duck Sticks – premium-quality treats crafted to provide your dog with a tasty, nutritious, and well-balanced reward. The main ingredient, high-quality duck, is a lean, easily digestible, and protein-rich source that supplies essential nutrients to help maintain muscle tone, energy balance, and overall wellbeing.",
   "Thanks to their composition, these sticks are especially suitable for dogs prone to excess weight or with sensitive digestion. Made from natural, carefully selected ingredients and free from artificial colorants, antioxidants, and flavor enhancers, these treats are a clean, wholesome, and responsible choice for owners who want to offer their pets something both healthy and delicious.",
   "The natural duck flavor delivers an exceptional aroma and pleasant taste, making them highly appealing even to the pickiest dogs. These sticks are ideal for training, as a reward for good behavior, or simply for everyday enjoyment. Their soft, chewable texture provides a satisfying experience, while the balanced formula supports your pet’s wellbeing.",
   "A perfect way to show care and affection – every bite combines naturalness, flavor, and quality, keeping your dog happy, active, and healthy."
  ],
  "feeding": "Serve between main meals according to your pet’s weight, age, and activity level. Not suitable for puppies younger than 3 months. Fresh, clean water should always be available.",
  "comp": "Duck 80.8%, starch 8%, glycerin 6%, vegetable protein 3%, sorbitol 2%, salt 0.2%."
 }
};
FULL_DESC["cats||Lifestyle snack||Soft Duck Strips"] = {
 "az": {
  "full": [
   "Yumşaq ördək zolaqları – heyvanınızın sağlamlığı və gündəlik qidalanması nəzərə alınmaqla hazırlanmış yüksək keyfiyyətli təbii qəlyanaltılardır. Əsas tərkib – az yağlı ördək əti – yağı az olan əla protein mənbəyidir, buna görə bu qəlyanaltılar çəki nəzarəti üçün idealdır.",
   "Məhsul taxılsız və buğdasızdır, həssas heyvanlar üçün də tam uyğundur. Yumşaq zolaqlar dadlıdır, asan çeynənir, süni rəngləyicilər və dad gücləndiricilər yoxdur – pişiyinizi onun rifahına zərər vermədən ərköyünləşdirməyin daha sağlam yolu.",
   "Əsas tərkib kimi premium keyfiyyətli ətdən istifadə olunduğu üçün bu qəlyanaltılar əzələ tonusunu, sağlam dərini və parlaq tükü qorumaq üçün lazımi proteini verir. Yumşaq ördək zolaqları həm arabir mükafat, həm də gündəlik ərköyünlük üçün əla seçimdir və pişiyinizin ümumi rifahına və balanslı rasionuna töhfə verir."
  ],
  "feeding": "Əsas yeməklər arasında pişiyin çəkisini, yaşını və aktivliyini nəzərə alaraq verin. Təmiz, təzə içməli su həmişə əlçatan olmalıdır. 3 aylıqdan kiçik pişik balaları üçün uyğun deyil.",
  "comp": "Ördək əti 91,8 %, qliserin 5 %, nişasta 2 %, bitki zülalları 1 %, duz 0,2 %."
 },
 "ru": {
  "full": [
   "Мягкие полоски из утки – высококачественные натуральные лакомства, разработанные с заботой о здоровье и сбалансированном питании домашнего питомца. Основной ингредиент – диетическая утка, ценный источник белка с низким содержанием жира, что делает данные лакомства идеальными для контроля веса.",
   "Продукт не содержит злаков и пшеницы, поэтому оптимально подходит даже для чувствительных питомцев. Мягкие полоски вкусны, легко жуются, не содержат искусственных красителей и усилителей вкуса – это здоровый способ побаловать кошку, не причиняя вреда её здоровью.",
   "Использование высококачественного мяса в качестве основного ингредиента обеспечивает организм белком для поддержания тонуса мышц, здоровья кожи и блеска шерсти. Мягкие полоски из утки отлично подходят как для редких поощрений, так и для ежедневных перекусов. Они не только дарят питомцу особое удовольствие, но и способствуют его общему здоровью и сбалансированному рациону. Благодаря высококачественному составу и нежной текстуре, данные лакомства оптимально подходят даже для самым привередливых кошек, владельцы которых стремятся предоставить им натуральное и полезное удовольствие."
  ],
  "feeding": "Давать между основными приёмами пищи в зависимости от веса, возраста и активности питомца. Не подходит для котят младше 3 месяцев. У питомца всегда должен быть доступ к свежей и чистой воде.",
  "comp": "Утка 91,8%, глицерин 5%, крахмал 2%, растительные белки 1%, соль 0,2%."
 },
 "en": {
  "full": [
   "Soft duck strips – high-quality natural treats designed with your pet’s health and daily nutrition in mind. The main ingredient, lean duck, is an excellent source of protein with low fat content, making these treats ideal for weight control.",
   "This product is grain- and wheat-free, making it perfectly suitable even for sensitive pets. The soft strips are tasty, easy to chew, and contain no artificial colors or flavor enhancers – a healthier way to treat your cat without compromising its well-being.",
   "Using premium-quality meat as the main ingredient, these treats provide the necessary protein to help maintain muscle tone, healthy skin, and a shiny coat. Soft duck strips are a great choice both as an occasional reward and for daily indulgence. They not only offer moments of pleasure but also contribute to your cat’s overall well-being and balanced diet. With their high-quality composition and gentle texture, these treats are perfect even for picky cats looking for a natural and healthy delight."
  ],
  "feeding": "Serve between main meals according to your pet’s weight, age, and activity level. Not suitable for kittens younger than 3 months. Fresh, clean water should always be available.",
  "comp": "Duck 91.8%, glycerin 5%, starch 2%, vegetable proteins 1%, salt 0.2%."
 }
};
FULL_DESC["cats||Lifestyle snack||Rabbit with Blueberries"] = {
 "az": {
  "full": [
   "Nature’s Protection Lifestyle «Qaragilə ilə dovşan əti» – həm dad, həm də sağlamlıq faydası vermək üçün hazırlanmış müstəsna təbii qəlyanaltılardır. Dovşan əti (85 %) həssas həzmli və çəki nəzarətinə ehtiyacı olan pişiklər üçün uyğun, az yağlı, asan həzm olunan protein mənbəyidir.",
   "Qaragilə (5 %) superqida kimi çıxış edir – antioksidantların, C və K vitaminlərinin və maqneziumun təbii mənbəyidir, immuniteti və ümumi canlılığı qorumağa kömək edir. Kartof nişastası (7 %) konsistensiya verir və həzmi dəstəkləyir, qliserin (3 %) isə yumşaqlığı və nəmliyi saxlayır. Taxılsız formula allergiya riskini azaldır və yumşaq həzmi dəstəkləyir.",
   "Təkrar bağlanan zip-lock qablaşdırma məhsulun təbii dadını və teksturasını son qəlyanaltıya qədər qoruyur."
  ],
  "feeding": "Əsas yeməklər arasında pişiyin çəkisini, yaşını və aktivliyini nəzərə alaraq verin. Təmiz, təzə içməli su həmişə əlçatan olmalıdır. 3 aylıqdan kiçik pişik balaları üçün uyğun deyil.",
  "comp": "Dovşan əti 85 %, kartof nişastası 7 %, qaragilə 5 %, qliserin 3 %."
 },
 "ru": {
  "full": [
   "Nature’s Protection Lifestyle кролик с черникой – натуральные лакомства, высокой вкусовой привлекательности и пользы для организма кошки.",
   "Кролик (85 %) — нежирный, легкоусвояемый источник белка, подходящий для кошек с чувствительным пищеварением и контроля веса.",
   "Черника (5 %) – суперфуд, источник антиоксидантов, витаминов C и K, а также магния, способствующий поддержанию иммунитета и общего здоровья.",
   "Картофельный крахмал (7 %) придаёт приятную консистенцию и повышает усвояемость, а глицерин (3 %) сохраняет мягкость и влажность продукта.",
   "Беззерновая формула снижает риск аллергий и поддерживает пищеварение.",
   "Упаковка с застёжкой zip-lock сохраняет натуральный вкус и текстуру лакомств."
  ],
  "feeding": "Давать между основными приёмами пищи в зависимости от веса, возраста и активности кошки. У питомца должен быть доступ к чистой, свежей питьевой воде. Не подходит для котят младше 3 месяцев.",
  "comp": "Кролик (85 %), картофельный крахмал (7 %), черника (5 %), глицерин (3 %)."
 },
 "en": {
  "full": [
   "Nature’s Protection Lifestyle “Rabbit with Blueberries” are exceptional natural treats crafted to provide both taste and health benefits. Rabbit (85 %) is a lean, easily digestible source of protein suitable for cats with sensitive digestion and weight control needs.",
   "Blueberries (5 %) act as a superfood – a natural source of antioxidants, vitamins C and K, and magnesium – helping to maintain immunity and overall vitality. Potato starch (7 %) provides consistency and supports digestibility, while glycerine (3 %) helps preserve softness and moisture. The grain-free formula minimizes the risk of allergies and supports gentle digestion.",
   "The resealable zip-lock package maintains the product’s natural flavour and texture until the last treat."
  ],
  "feeding": "Feed between main meals according to your cat’s weight, age and activity level. Always ensure access to clean, fresh drinking water. Not suitable for kittens under 3 months of age.",
  "comp": "Rabbit 85 %, potato starch 7 %, blueberries 5 %, glycerin 3 %."
 }
};
FULL_DESC["dogs||Superior Care · Long Lasting Snacks||Rabbit Ear"] = {
 "az": {
  "full": [
   "Bütün cins yetkin itlər üçün Nature’s Protection Superior Care qəlyanaltısı – tüksüz dovşan qulaqları – sadəcə qəlyanaltıdan daha artığıdır. Bu, gündəlik ərköyünləşdirmə və əlavə fayda üçün təbii, tək tərkibli qəlyanaltıdır – diş gigiyenasından itin məşğul olmasına və yaxşı sağlamlığa qədər.",
   "100 % təbii tüksüz dovşan qulaqları – asan həzm olunan, keyfiyyətli heyvani protein mənbəyi. Çeynəmə dişləri mexaniki təmizləməyə, ərpin yığılmasını azaltmağa və çənə əzələlərini gücləndirməyə kömək edə bilər. Bu, itinizi məşğul saxlamağın, darıxmanı azaltmağın və instinktiv çeynəmə ehtiyacını təmin etməyin təbii yoludur.",
   "Hər tikənin bir məqsədi var: itiniz süni əlavələr, rəngləyicilər və konservantlar olmadan təbii qəlyanaltıdan zövq alsın, siz isə tərkibin aydınlığına və keyfiyyətinə əmin olasınız.",
   "Bu qəlyanaltı ev heyvanlarının qidalanmasına məsuliyyətli yanaşmaya əsaslanır – tərkib siyahısı nə qədər qısadırsa, fayda bir o qədər aydındır. Tüksüz dovşan qulaqları müxtəlif cins itlərə, o cümlədən daha həssas və ya kiçik heyvanlara uyğundur. Bu, təbiiliyi, şəffaf tərkibi və gündəlik funksional ərköyünləşdirməni dəyərləndirənlərin seçimidir.",
   "İstehsal ciddi keyfiyyət nəzarəti standartlarına uyğun aparılır, yalnız etibarlı təchizatçıların xammalından istifadə olunur. Hər mərhələdə təhlükəsizlik və yüksək keyfiyyət təmin edilir.",
   "Nature’s Protection Superior Care – hətta qəlyanaltı da məsuliyyətli qayğının bir hissəsinə çevriləndə."
  ],
  "feeding": "Ev heyvanının çəkisini, yaşını və aktivliyini nəzərə alaraq verin. 3 aylıqdan kiçik küçüklər üçün uyğun deyil. Təmiz, təzə su həmişə əlçatan olmalıdır.",
  "comp": "Dovşan qulağı 100 %."
 },
 "ru": {
  "full": [
   "Лакомство Nature’s Protection Superior Care для взрослых собак всех пород, уши кролика без шерсти – больше чем просто перекус. Натуральное, состоящее из одного ингредиента, угощение для ежедневного баловства и дополнительных преимуществ – от гигиены зубов до занятости и поддержания здоровья.",
   "100% натуральные уши кролика без шерсти – легкоусвояемый, высококачественный источник животного белка. Жевание помогает механически очищать зубы, уменьшать образование зубного налёта и укреплять челюстные мышцы. Это естественный способ занять собаку, снизить скуку и удовлетворить её инстинктивную потребность жевать.",
   "Каждый кусок имеет своё назначение. Чтобы ваша собака могла наслаждаться натуральным лакомством без искусственных добавок, красителей и консервантов, а вы были уверены в прозрачности и качестве ингредиентов.",
   "Это лакомство основано на ответственном подходе к питанию питомцев – чем короче список ингредиентов, тем яснее преимущества. Уши кролика без шерсти подходят собакам разных пород, включая чувствительных и мелких. Это выбор для тех, кто ценит натуральность, прозрачный состав и функциональное баловство в повседневной жизни.",
   "Производство осуществляется в соответствии со строгими стандартами контроля качества с использованием сырья от надёжных поставщиков. Безопасность и высокий уровень качества обеспечиваются на каждом этапе.",
   "Nature’s Protection Superior Care – когда даже лакомство становится частью ответственного ухода."
  ],
  "feeding": "Давайте во время основных приёмов пищи, учитывая вес, возраст и уровень активности вашего питомца. Не подходит для щенков младше 3 месяцев. Всегда должна быть доступна чистая свежая вода.",
  "comp": "Ухо кролика 100%."
 },
 "en": {
  "full": [
   "Nature’s Protection Superior Care treats for adult dogs of all breeds, rabbit ears, skinless – more than just a snack. It is a natural, single-ingredient treat for daily pampering and additional benefits – from dental hygiene to keeping your dog busy and maintaining good health.",
   "100% natural rabbit ears without fur – an easily digestible, high-quality source of animal protein. Chewing can help mechanically clean teeth, reduce plaque buildup, and strengthen jaw muscles. It is a natural way to keep your dog busy, reduce boredom, and satisfy its instinctive need to chew.",
   "Every bite has a purpose. So that your dog can enjoy a natural treat without artificial additives, colorants, or preservatives, and you can rest assured about the clarity and quality of the ingredients.",
   "This treat is based on a responsible approach to pet nutrition – the shorter the list of ingredients, the clearer the benefits. Rabbit ears without fur are suitable for dogs of various breeds, including more sensitive or smaller pets. This is the choice for those who value naturalness, transparent ingredients, and functional pampering in their daily routine.",
   "Production is carried out in accordance with strict quality control standards, using only raw materials from reliable suppliers. Safety and high product quality are ensured at every stage.",
   "Nature’s Protection Superior Care – when even a treat becomes part of responsible care."
  ],
  "feeding": "Give during the main meals, taking into account your pet’s weight, age, and activity level. Not suitable for puppies that are younger than 3 months. Clean, fresh water should be available at all times.",
  "comp": "Rabbit ear 100 %."
 }
};
FULL_DESC["dogs||Superior Care · Long Lasting Snacks||Rabbit Ears with Salmon Filling"] = {
 "az": {
  "full": [
   "Bütün cins yetkin itlər üçün Nature’s Protection Superior Care qəlyanaltısı – qızılbalıq içlikli dovşan qulaqları – sadəcə qəlyanaltıdan daha artığıdır. Bu, gündəlik ərköyünləşdirmə və əlavə fayda üçün funksional içlikli təbii çeynəmə qəlyanaltısıdır – diş gigiyenasından ümumi rifaha qədər.",
   "Tüksüz dovşan qulaqları asan həzm olunan, keyfiyyətli heyvani protein mənbəyidir və qızılbalıq içliyi ilə tamamlanır. Qızılbalıq sağlam dəri, parlaq tük və ümumi rifahı qorumağa kömək edə bilən Omega-3 yağ turşularının dəyərli mənbəyidir. Çeynəmə dişləri mexaniki təmizləməyə, ərpin yığılmasını azaltmağa və çənə əzələlərini gücləndirməyə kömək edə bilər, ətirli içlik isə əlavə dad və motivasiya verir.",
   "Hər tikənin bir məqsədi var: itiniz süni rəngləyicilər və konservantlar olmadan təbii, funksional qəlyanaltıdan zövq alsın, siz isə tərkibin aydınlığına və keyfiyyətinə əmin olasınız.",
   "Bu qəlyanaltı ev heyvanlarının qidalanmasına məsuliyyətli yanaşmaya əsaslanır: çeynəmənin təbii teksturası qidalı qızılbalıq içliyi ilə birləşir. İçlikli tüksüz dovşan qulaqları müxtəlif cins itlərə, o cümlədən daha həssas və ya kiçik heyvanlara uyğundur. Bu, təbiiliyi, şəffaf tərkibi və gündəlik funksional ərköyünləşdirməni dəyərləndirənlərin seçimidir.",
   "İstehsal ciddi keyfiyyət nəzarəti standartlarına uyğun aparılır, yalnız etibarlı təchizatçıların xammalından istifadə olunur. Hər mərhələdə təhlükəsizlik və yüksək keyfiyyət təmin edilir.",
   "Nature’s Protection Superior Care – hətta qəlyanaltı da məsuliyyətli qayğının bir hissəsinə çevriləndə."
  ],
  "feeding": "Ev heyvanının çəkisini, yaşını və aktivliyini nəzərə alaraq verin. 3 aylıqdan kiçik küçüklər üçün uyğun deyil. Təmiz, təzə su həmişə əlçatan olmalıdır.",
  "comp": "Qızılbalıq 57,1 %, dovşan qulaqları 35 %, bitki zülalı 3 %, qliserin 3 %, kartof nişastası 1,5 %, duz 0,38 %."
 },
 "ru": {
  "full": [
   "Лакомства Nature’s Protection Superior Care для взрослых собак всех пород — уши кролика с лососевой начинкой — это больше, чем просто перекус. Это натуральное жевательное лакомство с функциональной начинкой, созданное для ежедневного поощрения и дополнительных преимуществ — от гигиены зубов до поддержания общего здоровья.",
   "Уши кролика без шерсти — легкоусвояемый высококачественный источник животного белка с добавлением лососевой начинки. Лосось является ценным источником омега-3 жирных кислот, которые помогают поддерживать здоровую кожу, блестящую шерсть и общее самочувствие. Жевание способствует механической чистке зубов, снижает образование налёта и укрепляет жевательные мышцы, а ароматная начинка придаёт дополнительный вкус и мотивацию.",
   "В каждом кусочке — смысл. Чтобы ваша собака могла наслаждаться натуральным функциональным лакомством без искусственных красителей и консервантов, а вы могли быть уверены в прозрачности и качестве ингредиентов.",
   "Это лакомство создано на основе ответственного подхода к питанию питомцев, сочетая натуральную текстуру жевательного продукта с питательной лососевой начинкой. Уши кролика без кожи с начинкой подходят для собак разных пород, включая более чувствительных или мелких питомцев. Это выбор тех, кто ценит натуральность, прозрачный состав и функциональное баловство в повседневном уходе.",
   "Производство осуществляется по строгим стандартам контроля качества с использованием только сырья от надёжных поставщиков. Безопасность и высокое качество продукции гарантируются на каждом этапе.",
   "Nature’s Protection Superior Care — когда даже лакомство становится частью ответственного ухода."
  ],
  "feeding": "Давайте во время основных приёмов пищи, учитывая вес, возраст и уровень активности питомца. Не подходит для щенков младше 3 месяцев. Постоянно должен быть доступ к чистой свежей воде.",
  "comp": "Лосось 57,1 %, уши кролика 35 %, растительный белок 3 %, глицерин 3 %, картофельный крахмал 1,5 %, соль 0,38 %."
 },
 "en": {
  "full": [
   "Nature’s Protection Superior Care treats for adult dogs of all breeds, rabbit ears with salmon filling, are more than just a snack. It is a natural chew treat with a functional filling, designed for daily pampering and additional benefits – from dental hygiene to maintaining well-being.",
   "Rabbit ears without fur are an easily digestible, high-quality source of animal protein, supplemented with salmon filling. Salmon is a valuable source of omega-3 fatty acids, which can help maintain healthy skin, a shiny coat, and overall well-being. Chewing can help mechanically clean teeth, reduce plaque buildup, and strengthen jaw muscles, while the aromatic filling provides extra flavor and motivation.",
   "Every bite has a purpose. So that your dog can enjoy a natural, functional treat without artificial colors or preservatives, and you can rest assured about the clarity and quality of the ingredients.",
   "This treat is based on a responsible approach to pet nutrition, combining the natural texture of a chew with a nutritious salmon filling. The skinless rabbit ears with filling are suitable for dogs of various breeds, including more sensitive or smaller pets. This is the choice for those who value naturalness, transparent composition, and functional pampering in their daily routine.",
   "Production is carried out in accordance with strict quality control standards, using only raw materials from reliable suppliers. Safety and high product quality are ensured at every stage.",
   "Nature’s Protection Superior Care – when even a treat becomes part of responsible care."
  ],
  "feeding": "Give during the main meals, taking into account your pet’s weight, age, and activity level. Not suitable for puppies that are younger than 3 months. Clean, fresh water should be available at all times.",
  "comp": "Salmon 57,1 %, rabbit ears 35 %, plant protein 3 %, glycerin 3 %, potato starch 1,5 %, salt 0,38 %."
 }
};
FULL_DESC["dogs||Superior Care · Long Lasting Snacks||Rabbit Ears with Rabbit Filling"] = {
 "az": {
  "full": [
   "Bütün cins yetkin itlər üçün Nature’s Protection Superior Care qəlyanaltısı – dovşan əti içlikli dovşan qulaqları – sadəcə qəlyanaltıdan daha artığıdır. Bu, gündəlik ərköyünləşdirmə və əlavə fayda üçün funksional içlikli təbii çeynəmə qəlyanaltısıdır – diş gigiyenasından ümumi rifaha qədər.",
   "Tüksüz dovşan qulaqları asan həzm olunan, keyfiyyətli heyvani protein mənbəyidir və dovşan əti içliyi ilə tamamlanır. Dovşan əti yumşaq, yaxşı qəbul olunan protein növüdür və tez-tez həssas və ya qida dözümsüzlüyü olan itlər üçün seçilir. Çeynəmə dişləri mexaniki təmizləməyə, ərpin yığılmasını azaltmağa və çənə əzələlərini gücləndirməyə kömək edə bilər, ətirli içlik isə əlavə dad və motivasiya verir.",
   "Hər tikənin bir məqsədi var: itiniz süni rəngləyicilər və konservantlar olmadan təbii, funksional qəlyanaltıdan zövq alsın, siz isə tərkibin aydınlığına və keyfiyyətinə əmin olasınız.",
   "Bu qəlyanaltı ev heyvanlarının qidalanmasına məsuliyyətli yanaşmaya əsaslanır: çeynəmənin təbii teksturası qidalı dovşan əti içliyi ilə birləşir. İçlikli tüksüz dovşan qulaqları müxtəlif cins itlərə, o cümlədən daha həssas və ya kiçik heyvanlara uyğundur. Bu, təbiiliyi, şəffaf tərkibi və gündəlik funksional ərköyünləşdirməni dəyərləndirənlərin seçimidir.",
   "İstehsal ciddi keyfiyyət nəzarəti standartlarına uyğun aparılır, yalnız etibarlı təchizatçıların xammalından istifadə olunur. Hər mərhələdə təhlükəsizlik və yüksək keyfiyyət təmin edilir.",
   "Nature’s Protection Superior Care – hətta qəlyanaltı da məsuliyyətli qayğının bir hissəsinə çevriləndə."
  ],
  "feeding": "Ev heyvanının çəkisini, yaşını və aktivliyini nəzərə alaraq verin. 3 aylıqdan kiçik küçüklər üçün uyğun deyil. Təmiz, təzə su həmişə əlçatan olmalıdır.",
  "comp": "Dovşan əti 57,1 %, dovşan qulaqları 35 %, bitki zülalı 3 %, qliserin 3 %, kartof nişastası 1,5 %, duz 0,38 %."
 },
 "ru": {
  "full": [
   "Лакомства Nature’s Protection Superior Care для взрослых собак всех пород, уши кролика с начинкой из кроличьего мяса — это не просто перекус. Это натуральное жевательное лакомство с функциональной начинкой, которое создано для ежедневного баловства и дополнительной пользы — от ухода за зубами до поддержания здоровья.",
   "Уши кролика без шерсти — легкоусвояемый, высококачественный источник животного белка, дополненный начинкой из кроличьего мяса. Кроличье мясо — мягкий, хорошо переносимый вид белка, часто выбираемый для собак с чувствительным пищеварением или непереносимостью определенных продуктов. Жевание помогает механически очищать зубы, уменьшать образование налета и укреплять жевательные мышцы, а вкусная начинка приносит дополнительное удовольствие и мотивацию.",
   "Каждый кусочек имеет смысл. Чтобы ваш питомец получал натуральное, функциональное лакомство без искусственных красителей и консервантов, а вы могли быть уверены в прозрачности и качестве состава.",
   "Это лакомство основано на ответственном подходе к питанию домашних животных — сочетает натуральную текстуру жевательного продукта с питательной начинкой из кроличьего мяса. Уши кролика без кожи с начинкой подходят для взрослых собак разных пород, в том числе более чувствительных и мелких. Это выбор тех, кто ценит натуральность, прозрачный состав и функциональное баловство в повседневном уходе.",
   "Производство осуществляется в соответствии со строгими стандартами контроля качества с использованием только сырья от надёжных поставщиков. Безопасность и высокое качество продукта гарантируются на каждом этапе.",
   "Nature’s Protection Superior Care — когда даже лакомство становится частью ответственного ухода."
  ],
  "feeding": "Давайте во время основных приёмов пищи, учитывая вес, возраст и уровень активности питомца. Не подходит для щенков младше 3 месяцев. Всегда должен быть доступ к чистой и свежей воде.",
  "comp": "Кролик 57,1 %, уши кролика 35 %, растительный белок 3 %, глицерин 3 %, картофельный крахмал 1,5 %, соль 0,38 %."
 },
 "en": {
  "full": [
   "Nature’s Protection Superior Care treats for adult dogs of all breeds, rabbit ears with rabbit meat filling, are more than just a snack. It is a natural chew treat with a functional filling, designed for daily pampering and additional benefits – from dental hygiene to maintaining well-being.",
   "Rabbit ears without fur are an easily digestible, high-quality source of animal protein, supplemented with rabbit meat filling. Rabbit meat is a mild, well-tolerated type of protein, often chosen for sensitive dogs or those with food intolerances. Chewing can help mechanically clean teeth, reduce plaque buildup, and strengthen jaw muscles, while the rich-tasting filling provides extra enjoyment and motivation.",
   "Every bite has a purpose. So that your dog can enjoy a natural, functional treat without artificial colors or preservatives, and you can rest assured about the clarity and quality of the ingredients.",
   "This treat is based on a responsible approach to pet nutrition, combining the natural texture of a chew with a nutritious rabbit meat filling. The skinless rabbit ears with filling are suitable for adult dogs of various breeds, including more sensitive or smaller pets. This is the choice for those who value naturalness, transparent composition, and functional pampering in their daily routine.",
   "Production is carried out in accordance with strict quality control standards, using only raw materials from reliable suppliers. Safety and high product quality are ensured at every stage.",
   "Nature’s Protection Superior Care – when even a treat becomes part of responsible care."
  ],
  "feeding": "Give during the main meals, taking into account your pet’s weight, age, and activity level. Not suitable for puppies that are younger than 3 months. Clean, fresh water should be available at all times.",
  "comp": "Rabbit 57,1 %, rabbit ears 35 %, plant protein 3 %, glycerin 3 %, potato starch 1,5 %, salt 0,38 %."
 }
};
FULL_DESC["dogs||Superior Care · Long Lasting Snacks||Rabbit Ears with Lamb Filling"] = {
 "az": {
  "full": [
   "Bütün cins yetkin itlər üçün Nature’s Protection Superior Care qəlyanaltısı – quzu əti içlikli dovşan qulaqları – sadəcə qəlyanaltıdan daha artığıdır. Bu, gündəlik ərköyünləşdirmə və əlavə fayda üçün funksional içlikli təbii çeynəmə qəlyanaltısıdır – diş gigiyenasından ümumi rifaha qədər.",
   "Tüksüz dovşan qulaqları asan həzm olunan, keyfiyyətli heyvani protein mənbəyidir və quzu əti içliyi ilə tamamlanır. Quzu əti daha yumşaq, yaxşı qəbul olunan protein növü sayılır və həssas itlər üçün uyğundur. Çeynəmə dişləri mexaniki təmizləməyə, ərpin yığılmasını azaltmağa və çənə əzələlərini gücləndirməyə kömək edə bilər, ətirli içlik isə əlavə dad və motivasiya verir.",
   "Hər tikənin bir məqsədi var: itiniz süni rəngləyicilər və konservantlar olmadan təbii, funksional qəlyanaltıdan zövq alsın, siz isə tərkibin aydınlığına və keyfiyyətinə əmin olasınız.",
   "Bu qəlyanaltı ev heyvanlarının qidalanmasına məsuliyyətli yanaşmaya əsaslanır: çeynəmənin təbii teksturası qidalı quzu əti içliyi ilə birləşir. İçlikli tüksüz dovşan qulaqları müxtəlif cins itlərə, o cümlədən daha həssas və ya kiçik heyvanlara uyğundur. Bu, təbiiliyi, şəffaf tərkibi və gündəlik funksional ərköyünləşdirməni dəyərləndirənlərin seçimidir.",
   "İstehsal ciddi keyfiyyət nəzarəti standartlarına uyğun aparılır, yalnız etibarlı təchizatçıların xammalından istifadə olunur. Hər mərhələdə təhlükəsizlik və yüksək keyfiyyət təmin edilir.",
   "Nature’s Protection Superior Care – hətta qəlyanaltı da məsuliyyətli qayğının bir hissəsinə çevriləndə."
  ],
  "feeding": "Ev heyvanının çəkisini, yaşını və aktivliyini nəzərə alaraq verin. 3 aylıqdan kiçik küçüklər üçün uyğun deyil. Təmiz, təzə su həmişə əlçatan olmalıdır.",
  "comp": "Quzu əti 57,1 %, dovşan qulaqları 35 %, bitki zülalı 3 %, qliserin 3 %, kartof nişastası 1,5 %, duz 0,38 %."
 },
 "ru": {
  "full": [
   "Лакомство Nature’s Protection Superior Care для взрослых собак всех пород — уши кролика с начинкой из ягнятины — это больше, чем просто перекус. Это натуральное жевательное лакомство с функциональной начинкой, созданное для ежедневного поощрения и дополнительной пользы — от гигиены полости рта до улучшения самочувствия.",
   "Уши кролика без шерсти — легкоусвояемый, высококачественный источник животного белка, дополненный начинкой из ягнятины. Ягнятина считается более мягким, хорошо переносимым белком, подходящим для собак с чувствительным пищеварением. Жевание помогает механически очищать зубы, уменьшает образование зубного налета и укрепляет мышцы челюсти, а вкусная начинка дарит дополнительное удовольствие и мотивацию.",
   "Каждое угощение имеет свою цель. Чтобы ваша собака могла наслаждаться натуральным функциональным лакомством без искусственных красителей и консервантов, а вы могли быть уверены в чистоте и качестве ингредиентов.",
   "Это лакомство основано на ответственном подходе к питанию питомцев, сочетая натуральную текстуру жевательного продукта с питательной начинкой из ягнятины. Уши кролика без кожи с начинкой подходят для взрослых собак разных пород, включая чувствительных и мелких питомцев. Это выбор тех, кто ценит натуральность, прозрачный состав и функциональное поощрение в ежедневном уходе.",
   "Производство осуществляется в соответствии с строгими стандартами контроля качества с использованием только сырья от надежных поставщиков. Безопасность и высокое качество продукции гарантируются на каждом этапе.",
   "Nature’s Protection Superior Care — когда даже лакомство становится частью ответственной заботы."
  ],
  "feeding": "Давайте во время основных приёмов пищи с учётом веса, возраста и активности вашего питомца. Не подходит для щенков младше 3 месяцев. Всегда обеспечьте свежую питьевую воду.",
  "comp": "Ягнятина 57,1 %, уши кролика 35 %, растительный белок 3 %, глицерин 3 %, картофельный крахмал 1,5 %, соль 0,38 %."
 },
 "en": {
  "full": [
   "Nature’s Protection Superior Care treats for adult dogs of all breeds, rabbit ears with lamb filling, are more than just a snack. It is a natural chew treat with a functional filling, designed for daily pampering and additional benefits – from dental hygiene to maintaining well-being.",
   "Rabbit ears without fur are an easily digestible, high-quality source of animal protein, supplemented with lamb filling. Lamb is considered a milder, well-tolerated type of protein, suitable for sensitive dogs. Chewing can help mechanically clean teeth, reduce plaque buildup, and strengthen jaw muscles, while the rich-tasting filling provides extra pleasure and motivation.",
   "Every bite has a purpose. So that your dog can enjoy a natural, functional treat without artificial colors or preservatives, and you can rest assured about the clarity and quality of the ingredients.",
   "This treat is based on a responsible approach to pet nutrition, combining the natural texture of a chew with a nutritious lamb filling. The skinless rabbit ears with filling are suitable for adult dogs of various breeds, including more sensitive or smaller pets. This is the choice for those who value naturalness, transparent composition, and functional pampering in their daily routine.",
   "Production is carried out in accordance with strict quality control standards, using only raw materials from reliable suppliers. Safety and high product quality are ensured at every stage.",
   "Nature’s Protection Superior Care – when even a treat becomes part of responsible care."
  ],
  "feeding": "Give during the main meals, taking into account your pet’s weight, age, and activity level. Not suitable for puppies that are younger than 3 months. Clean, fresh water should be available at all times.",
  "comp": "Lamb 57,1 %, rabbit ears 35 %, plant protein 3 %, glycerin 3 %, potato starch 1,5 %, salt 0,38 %."
 }
};
FULL_DESC["dogs||Superior Care · Long Lasting Snacks||Rabbit Ears with Duck Filling"] = {
 "az": {
  "full": [
   "Bütün cins yetkin itlər üçün Nature’s Protection Superior Care qəlyanaltısı – ördək əti içlikli dovşan qulaqları – sadəcə qəlyanaltıdan daha artığıdır. Bu, gündəlik ərköyünləşdirmə və əlavə fayda üçün funksional içlikli təbii çeynəmə qəlyanaltısıdır – diş gigiyenasından ümumi rifaha qədər.",
   "Tüksüz dovşan qulaqları asan həzm olunan, keyfiyyətli heyvani protein mənbəyidir və ördək əti içliyi ilə tamamlanır. Ördək əti yaxşı həzm olunması və dadı ilə qiymətləndirilən qidalı və ətirli heyvani protein növüdür. Çeynəmə dişləri mexaniki təmizləməyə, ərpin yığılmasını azaltmağa və çənə əzələlərini gücləndirməyə kömək edə bilər, ətirli içlik isə əlavə dad və motivasiya verir.",
   "Hər tikənin bir məqsədi var: itiniz süni rəngləyicilər və konservantlar olmadan təbii, funksional qəlyanaltıdan zövq alsın, siz isə tərkibin aydınlığına və keyfiyyətinə əmin olasınız.",
   "Bu qəlyanaltı ev heyvanlarının qidalanmasına məsuliyyətli yanaşmaya əsaslanır: çeynəmənin təbii teksturası qidalı ördək əti içliyi ilə birləşir. İçlikli tüksüz dovşan qulaqları müxtəlif cins itlərə, o cümlədən daha həssas və ya kiçik heyvanlara uyğundur. Bu, təbiiliyi, şəffaf tərkibi və gündəlik funksional ərköyünləşdirməni dəyərləndirənlərin seçimidir.",
   "İstehsal ciddi keyfiyyət nəzarəti standartlarına uyğun aparılır, yalnız etibarlı təchizatçıların xammalından istifadə olunur. Hər mərhələdə təhlükəsizlik və yüksək keyfiyyət təmin edilir.",
   "Nature’s Protection Superior Care – hətta qəlyanaltı da məsuliyyətli qayğının bir hissəsinə çevriləndə."
  ],
  "feeding": "Ev heyvanının çəkisini, yaşını və aktivliyini nəzərə alaraq verin. 3 aylıqdan kiçik küçüklər üçün uyğun deyil. Təmiz, təzə su həmişə əlçatan olmalıdır.",
  "comp": "Ördək əti 57,1 %, dovşan qulaqları 35 %, bitki zülalı 3 %, qliserin 3 %, kartof nişastası 1,5 %, duz 0,38 %."
 },
 "ru": {
  "full": [
   "Лакомства Nature’s Protection Superior Care для взрослых собак всех пород, ушки кролика с начинкой из утки — это больше, чем просто угощение. Это натуральная жевательная игрушка с функциональной начинкой, созданная для ежедневного баловства и дополнительных преимуществ — от гигиены зубов до поддержания общего самочувствия.",
   "Ушки кролика без шерсти — легкоусвояемый, высококачественный источник животного белка с дополнением из утиной начинки. Утиное мясо — питательный и ароматный источник животного белка, ценимый за хорошую усвояемость и вкус. Жевание помогает механически очищать зубы, уменьшать налёт и укреплять жевательные мышцы, а насыщенная начинка придаёт дополнительную мотивацию и удовольствие.",
   "Каждый кусочек несёт смысл. Чтобы ваша собака могла наслаждаться натуральным, функциональным лакомством без искусственных красителей и консервантов, а вы были уверены в прозрачности и качестве ингредиентов.",
   "Это лакомство основано на ответственном подходе к питанию питомцев, сочетающем натуральную текстуру жевательного продукта с питательной утиной начинкой. Безшерстные ушки кролика с начинкой подходят для собак разных пород, включая чувствительных или маленьких питомцев. Это выбор для тех, кто ценит натуральность, прозрачный состав и функциональное баловство в повседневной жизни.",
   "Производство проводится в соответствии со строгими стандартами контроля качества с использованием сырья от надёжных поставщиков. Безопасность и высокое качество продукции гарантируются на каждом этапе.",
   "Nature’s Protection Superior Care — когда даже лакомство становится частью заботы с ответственностью."
  ],
  "feeding": "Давать во время основных приёмов пищи, учитывая вес, возраст и активность питомца. Не подходит для щенков моложе 3 месяцев. Всегда обеспечивайте свежею, чистую воду.",
  "comp": "Утка 57,1 %, ушки кролика 35 %, растительный белок 3 %, глицерин 3 %, картофельный крахмал 1,5 %, соль 0,38 %."
 },
 "en": {
  "full": [
   "Nature’s Protection Superior Care treats for adult dogs of all breeds, rabbit ears with duck filling, are more than just a snack. It is a natural chew treat with a functional filling, designed for daily pampering and additional benefits – from dental hygiene to maintaining well-being.",
   "Rabbit ears without fur are an easily digestible, high-quality source of animal protein, supplemented with duck filling. Duck is a nutritious and aromatic type of animal protein, valued for its good digestibility and taste. Chewing can help mechanically clean teeth, reduce plaque buildup, and strengthen jaw muscles, while the rich-tasting filling provides additional motivation and enjoyment.",
   "Every bite has a purpose. So that your dog can enjoy a natural, functional treat without artificial colors or preservatives, and you can rest assured about the clarity and quality of the ingredients.",
   "This treat is based on a responsible approach to pet nutrition, combining the natural texture of a chew with a nutritious duck filling. The skinless rabbit ears with filling are suitable for dogs of various breeds, including more sensitive or smaller pets. This is the choice for those who value naturalness, transparent composition, and functional pampering in their daily routine.",
   "Production is carried out in accordance with strict quality control standards, using only raw materials from reliable suppliers. Safety and high product quality are ensured at every stage.",
   "Nature’s Protection Superior Care – when even a treat becomes part of responsible care."
  ],
  "feeding": "Give during the main meals, taking into account your pet’s weight, age, and activity level. Not suitable for puppies that are younger than 3 months. Clean, fresh water should be available at all times.",
  "comp": "Duck 57,1 %, rabbit ears 35 %, plant protein 3 %, glycerin 3 %, potato starch 1,5 %, salt 0,38 %."
 }
};
FULL_DESC["dogs||Superior Care · Snacks||Rabbit Heart Bites"] = {
 "az": {
  "full": [
   "Nature’s Protection Superior Care qəlyanaltıları heyvanınıza dadlı və sağlam mükafat vermək üçün xüsusi hazırlanmış yüksək keyfiyyətli, təbii qəlyanaltılardır. Özünəməxsus dadları və diqqətlə seçilmiş tərkibləri ilə müxtəlif heyvanların fərqli ehtiyaclarına cavab verir – sağlamlığı və qidalanmanı ön planda tutan sahiblər üçün universal seçimdir.",
   "Qəlyanaltılar təmizlik və keyfiyyətə sadiqliklə hazırlanır: süni rəngləyicilər, dad gücləndiricilər və digər lazımsız əlavələr tamamilə yoxdur. Beləliklə, heyvanınız potensial zərərli tərkiblər olmadan təbii, faydalı qəlyanaltıdan zövq alır.",
   "Bu qəlyanaltıların əsas tərkibi premium dovşan ətidir – az yağlı və asan həzm olunan protein mənbəyi. Dovşan əti vacib qida maddələri ilə zəngindir və çəki nəzarətinə ehtiyacı olan və ya həssas həzmli heyvanlar üçün ideal seçimdir. Az yağlı olduğu üçün sağlam bədən vəziyyətini qorumağa, əzələlərin inkişafını və ümumi canlılığı dəstəkləməyə uyğundur.",
   "Nature’s Protection Superior Care qəlyanaltıları dad və qidalanmanın mükəmməl birləşməsidir: heyvanınız dadlı qəlyanaltı alır, sağlamlığı və rifahı nəzərə alınaraq hazırlanmış premium tərkibdən də faydalanır."
  ],
  "feeding": "Gündəlik norma xarici mühitin temperaturundan, ev heyvanının həyat tərzindən, temperamentindən və aktivliyindən asılı olaraq dəyişə bilər. Təmiz, təzə su həmişə əlçatan olmalıdır.",
  "comp": "Toyuq əti 44,5 %, dovşan ürəyi 25 %, nişasta 15 %, qliserin 6 %, bitki zülalı 5 %, sorbitol 4 %, duz 0,5 %."
 },
 "ru": {
  "full": [
   "Лакомства для собак Nature’s Protection Superior Care — это высококачественные, натуральные, полезные и сбалансированные продукты, разных вкусов и видов, созданные для небольших перекусов и общего разнообразия рациона различных домашних животных. Данные лакомства не содержат искусственных красителей, антиоксидантов и усилителей вкуса. Жевательные лакомства массируют десна собаки и счищают мягкий зубной налёт, что предотвращает образование зубного камня и в целом является профилактикой стоматологических заболеваний.",
   "Натуральный вкус и запах",
   "В составе лакомства только натуральные и полезные для организма питомца компоненты. Лакомство является отличным выбором при желании разнообразить рацион или побаловать домашнего любимца.",
   "Оптимально подходит для собак с белым окрасом шерсти",
   "Тщательно подобранная комбинация белков, помогает урегулировать и поддержать надлежащий состав слезно жидкости, а это в свою очередь помогает избавиться от коричневых пятен возле глаз, а также потемнений на мордочке и лапах белошерстного питомца.",
   "Тщательно продуманный гипоаллергенный состав",
   "Продукт не содержит злаковых культур, которые могут вызывать аллергические реакции.",
   "Подходит для собак с чувствительной пищеварительной системой",
   "Продукт оптимально подходит для домашних питомцев с чувствительной системой пищеварения и способствует улучшению работы желудочно-кишечного тракта.",
   "Удобная упаковка",
   "Удобная, легко открывающаяся упаковка со струнным зажимом (англ. zip lock) надежно защищает лакомства от влаги и сохраняет его аромат.",
   "Основные характеристики:",
   "Предназначено для взрослых собак.",
   "Вес — 75 гр.",
   "Сделано в Китае."
  ],
  "feeding": "Давать между основными кормлениями, исходя из веса, возраста и активности питомца. Подходит для щенков старше 3 месяцев. У питомца всегда должна быть миска со свежей водой. Хранить в сухом и прохладном месте, защищенном от прямых солнечных лучей — температуре не выше +25 ⁰C. После вскрытия упаковки использовать в течение 3 дней.",
  "comp": "Мясо курицы 44,5 %, кроличьи потрошки 25 %, крахмал 15 %, глицерин 6 %, растительные белки 5 %, сорбит 4 %, cоль 0,5 %."
 },
 "en": {
  "full": [
   "Nature’s Protection Superior Care snacks are high-quality, natural treats specially crafted to provide a delicious and healthy reward for your pet. With their unique flavours and carefully selected ingredients, these snacks are designed to meet the diverse needs of various pets, making them a versatile choice for pet owners who prioritize health and nutrition.",
   "The snacks are made with a commitment to purity and quality, being completely free of artificial colours, flavour enhancers, and other unnecessary additives. This ensures that your pet enjoys a natural, wholesome snack without exposure to potentially harmful ingredients.",
   "The key ingredient in these snacks is premium rabbit meat, a lean and easily digestible protein source. Rabbit meat is not only rich in essential nutrients but also an ideal choice for pets that require weight management or have sensitive digestive systems. Its low-fat content makes it suitable for maintaining a healthy body condition while supporting muscle development and overall vitality.",
   "Nature’s Protection Superior Care snacks are a perfect blend of taste and nutrition, ensuring your pet gets a delicious treat while benefiting from a premium-quality composition designed with their health and well-being in mind."
  ],
  "feeding": "Daily dose may vary according to outdoor temperature, pet’s lifestyle, temperament and activity. Clean, fresh water should be available at all times.",
  "comp": "Chicken 44,5 %, rabbit heart 25 %, starch 15 %, glycerin 6 %, plant protein 5 %, sorbitol 4 %, salt 0,5 %."
 }
};
FULL_DESC["dogs||Superior Care · Snacks||Soft Duck Slices"] = {
 "az": {
  "full": [
   "Nature’s Protection Superior Care qəlyanaltıları heyvanların müxtəlif ehtiyaclarını qarşılamaq üçün xüsusi yaradılmış premium keyfiyyətli, təbii qəlyanaltılardır. Özünəməxsus dadları və geniş çeşidi ilə heyvanının rasionunda həm sağlamlığa, həm də dada önəm verən sahiblər üçün mükəmməl seçimdir.",
   "Bu qəlyanaltılarda süni rəngləyicilər və dad gücləndiricilər tamamilə yoxdur – heyvanınızın ümumi rifahını dəstəkləyən təmiz, təbii məhsuldur. Diqqətlə balanslaşdırılmış tərkibi onları təkcə dadlı qəlyanaltı deyil, həm də gündəlik rasiona faydalı əlavə edir.",
   "Əsas tərkib yüksək keyfiyyətli ördək ətidir – az yağlı və asan həzm olunan protein mənbəyi. Ördək əti dəmir və amin turşuları kimi vacib qida maddələri ilə zəngindir, hipoallergen xüsusiyyətləri isə onu qida həssaslığı və ya allergiyası olan heyvanlar üçün uyğun edir. Az yağlı olması sağlam çəkini qorumağa və əzələlərin inkişafını dəstəkləməyə kömək edir.",
   "Nature’s Protection Superior Care qəlyanaltıları heyvanların sevdiyi sağlam, dadlı və təbii mükafat olmaqla yanaşı, onların sağlamlığına və xoşbəxtliyinə də töhfə verir."
  ],
  "feeding": "Gündəlik norma xarici mühitin temperaturundan, ev heyvanının həyat tərzindən, temperamentindən və aktivliyindən asılı olaraq dəyişə bilər. Təmiz, təzə su həmişə əlçatan olmalıdır.",
  "comp": "Ördək əti 92,8 %, qliserin 5 %, nişasta 1 %, bitki zülalı 1 %, duz 0,2 %."
 },
 "ru": {
  "full": [
   "Лакомства для собак Nature’s Protection Superior Care — это высококачественные, натуральные, полезные и сбалансированные продукты, разных вкусов и видов, созданные для небольших перекусов и общего разнообразия рациона различных домашних животных. Данные лакомства не содержат искусственных красителей, антиоксидантов и усилителей вкуса.",
   "Натуральный вкус и запах",
   "В составе лакомства только натуральные и полезные для организма домашнего питомца компоненты. Данный продукт является отличным выбором при желании разнообразить рацион или побаловать домашнего любимца.",
   "Для собак с белым и светлым окрасом шерсти",
   "Тщательно подобранная комбинация белков, помогает урегулировать состав слезной жидкости, что в свою очередь помогает избавиться от коричневых пятен возле глаз, а также потемнений на мордочке и лапах белошерстного питомца.",
   "Оптимально подходит для домашних животных, склонных к пищевой аллергии",
   "Мясо утки — гипоаллергенный продукт, который оптимально подходит для собак, склонных к пищевой аллергии.",
   "Натуральный состав",
   "В составе — 92,8 % мяса утки. Мясо утки — источник диетического белка, отлично подходящий для поддержания оптимального веса домашнего питомца.",
   "Удобная упаковка",
   "Удобная, легко открывающаяся упаковка со струнным зажимом (англ. zip lock) надежно защищает лакомства от влаги.",
   "Основные характеристики:",
   "Предназначено для взрослых собак.",
   "Состав — 92,8 % мяса утки.",
   "Вес — 75 гр.",
   "Сделано в Китае."
  ],
  "feeding": "Давать между основными кормлениями, исходя из веса, возраста и активности питомца. Подходит для щенков старше 3 месяцев.У питомца всегда должна быть миска со свежей водой. Хранить в сухом и прохладном месте, защищенном от прямых солнечных лучей — температуре не выше +25 ⁰C. После вскрытия упаковки использовать в течение 3 дней.",
  "comp": "Мясо утки 92,8 %, глицерин 5 %, крахмал 1 %, растительные белки 1 %, cоль 0,2 %."
 },
 "en": {
  "full": [
   "Nature’s Protection Superior Care snacks are premium-quality, natural treats specially created to cater to the diverse needs of pets. With their unique flavours and wide variety, these snacks are a perfect choice for pet owners who prioritize both health and taste in their pet’s diet.",
   "These snacks are completely free from artificial colours and flavour enhancers, ensuring a pure, natural product that supports your pet’s overall well-being. Their carefully balanced composition makes them not only a delicious treat but also a wholesome addition to your pet’s daily diet.",
   "The main ingredient in these snacks is high-quality duck, a lean and easily digestible source of protein. Duck meat is rich in essential nutrients, such as iron and amino acids, and its hypoallergenic properties make it suitable for pets with food sensitivities or allergies. Its low-fat content also helps maintain a healthy weight and supports muscle development.",
   "Nature’s Protection Superior Care snacks are designed to provide a healthy, delicious, and natural reward that pets love, while promoting their health and happiness."
  ],
  "feeding": "Daily dose may vary according to outdoor temperature, pet’s lifestyle, temperament and activity. Clean, fresh water should be available at all times.",
  "comp": "Duck 92,8 %, glycerin 5 %, starch 1 %, plant protein 1 %, salt 0,2 %."
 }
};
FULL_DESC["dogs||Nature's Protection · Snacks||Rabbit & Cod Rolls"] = {
 "az": {
  "full": [
   "Nature’s Protection qəlyanaltıları müxtəlif heyvanların ehtiyaclarına cavab vermək üçün hazırlanmış yüksək keyfiyyətli, təbii, özünəməxsus dadlı və müxtəlif növ qəlyanaltılardır. Süni rəngləyicilər və dad gücləndiricilər yoxdur. Tərkibində yüksək keyfiyyətli dovşan əti var – az yağlı ət. Treska – hipoallergen, az yağlı balıq, Omega-3 və Omega-6 yağ turşularının, A və D vitaminlərinin mənbəyidir."
  ],
  "feeding": "Gündəlik norma xarici mühitin temperaturundan, ev heyvanının həyat tərzindən, temperamentindən və aktivliyindən asılı olaraq dəyişə bilər. Təmiz, təzə su həmişə əlçatan olmalıdır.",
  "comp": "Dovşan əti 58,5 %, treska 35 %, nişasta 2 %, sorbitol 2 %, qliserin 2 %, duz 0,5 %."
 },
 "ru": {
  "full": [
   "Лакомства для собак NATURE»S PROTECTION — это высококачественные натуральные и сбалансированные деликатесы, разных видов и вкусов, созданные для небольших перекусов и общего разнообразия рациона домашних животных. Данные лакомства не содержат искусственных красителей, антиоксидантов и усилителей вкуса, в их составе — только природные ингредиенты, полезные для организма питомца.",
   "Натуральный состав",
   "Рулетики из мяса крольчатины и трески — изысканное лакомство для собак, в состав которого входят только полезные для организма питомца — натуральные ингредиенты. Продукт содержит 58,5 % мяса кролика и 35 % трески. Крольчатина — легкоусвояемое, диетическое мясо, поэтому продукт отлично подходит для питомцев с чувствительной системой пищеварения; треска богата полиненасыщенными жирными кислотами Омега-3 и Омега-6, а также витаминами А и D, поддерживающими здоровье кожи, блеск и густоту шерсти питомца.",
   "Не содержит искусственных красителей",
   "Продукт не содержит искусственных красителей и усилителей вкуса.",
   "Для собак со склонностью к пищевой аллергии",
   "Лакомство не содержит ингредиентов зернового происхождения, поэтому подходит для животных склонных к пищевой аллергии.",
   "Для поддержания оптимального веса",
   "В основе лакомства — крольчатина и треска, богатые источники высококачественного белка, легкоусвояемые, диетические и гипоаллергенные продукты, помогающие поддерживать оптимальный вес тела питомца.",
   "Удобная упаковка",
   "Удобная, легко открывающаяся упаковка со струнным зажимом (англ. zip lock) защищает лакомства от влаги.",
   "Основные характеристики:",
   "Состав: 58,5 % мяса кролика, 35 % трески.",
   "Отлично подойдёт как для процесса дрессировки, так и при желании побаловать домашнего любимца.",
   "Предназначено для взрослых собак.",
   "Подходит для питомцев склонных к аллергии.",
   "Сделано в Китае."
  ],
  "feeding": "Давать между кормлениями, исходя из веса, возраста и активности питомца. Подходит для щенков старше 3 месяцев. У питомца всегда должна быть миска со свежей водой. Хранить в сухом и прохладном месте, защищенном от прямых солнечных лучей — температуре не выше +25 ⁰C. После вскрытия упаковки употребить в течение 3 дней.",
  "comp": "Мясо кролика 58,5 %, треска 35 %, крахмал 2 %, сорбит 2 %, глицерин 2 %, cоль 0,5 %."
 },
 "en": {
  "full": [
   "Nature’s Protection snacks are high-quality, natural, unique flavours, and different types of snacks, designed to meet the needs of various pets. These snacks are free of artificial colours, and flavour enhancers. The composition contains high-quality rabbit meat. It is a low-weight meat. Cod – hypoallergenic, lean fish, source of Omega-3 and Omega-6 fattyacids, source of vitamins A and D."
  ],
  "feeding": "Daily dose may vary according to outdoor temperature, pet’s lifestyle, temperament and activity. Clean, fresh water should be available at all times.",
  "comp": "Rabbit 58,5 %, cod 35 %, starch 2 %, sorbitol 2 %, glycerin 2 %, salt 0,5 %."
 }
};
FULL_DESC["dogs||Nature's Protection · Snacks||Beef Sticks"] = {
 "az": {
  "full": [
   "Nature’s Protection qəlyanaltıları müxtəlif heyvanların ehtiyaclarına cavab vermək üçün hazırlanmış yüksək keyfiyyətli, təbii, özünəməxsus dadlı və müxtəlif növ qəlyanaltılardır. Süni rəngləyicilər və dad gücləndiricilər yoxdur. Tərkibində yüksək keyfiyyətli mal əti var – çəki nəzarəti üçün faydalı ola bilən az yağlı protein mənbəyi."
  ],
  "feeding": "Gündəlik norma xarici mühitin temperaturundan, ev heyvanının həyat tərzindən, temperamentindən və aktivliyindən asılı olaraq dəyişə bilər. Təmiz, təzə su həmişə əlçatan olmalıdır.",
  "comp": "Mal əti 71,8 %, mal ürəyi və qaraciyəri 21 %, noxud zülalları 3 %, nişasta 2 %, sorbitol 1 %, qliserin 1 %, duz 0,2 %."
 },
 "ru": {
  "full": [
   "Лакомства для собак NATURE»S PROTECTION — это высококачественные натуральные и сбалансированные деликатесы, разных видов и вкусов, созданные для небольших перекусов и общего разнообразия рациона домашних животных. Данные лакомства не содержат искусственных красителей, антиоксидантов и усилителей вкуса, в их составе только полезные для организма питомца — природные ингредиенты.",
   "Натуральный состав",
   "Полочки из говядины — натуральное и полезное лакомство для собак. Отлично подойдёт как для процесса дрессировки, так и при желании побаловать домашнего любимца. В состав продукта входит 71,8 % высококачественной говядины и 21 % говяжьего сердца и печени. Лакомство с высоким содержанием белка, способствует поддержанию оптимального веса питомца.",
   "Не содержит искусственных красителей",
   "Продукт не содержит искусственных красителей и усилителей вкуса.",
   "Для поддержания оптимального веса",
   "Говядина — диетический продукт с высоким содержанием высококачественного белка и низким содержанием жира, способствующий достижению и / или поддержанию оптимального веса питомца.",
   "Удобная упаковка",
   "Удобная, легко открывающаяся упаковка со струнным зажимом (англ. zip lock) защищает лакомства от влаги.",
   "Основные характеристики:",
   "Состав: 71, 8 % говядины и 21 % говяжьего сердца и печени.",
   "Отлично подойдёт как для процесса дрессировки, так и при желании побаловать домашнего любимца.",
   "Предназначено для взрослых собак.",
   "Подходит для поддержания оптимального веса питомца.",
   "Сделано в Китае."
  ],
  "feeding": "Давать между кормлениями, исходя из веса, возраста и активности питомца. Подходит для щенков старше 3 месяцев. У питомца всегда должна быть миска со свежей водой. Хранить в сухом и прохладном месте, защищенном от прямых солнечных лучей — температуре не выше +25 ⁰C. После вскрытия упаковки употребить в течение 3 дней.",
  "comp": "Говядина 71,8 %, говяжья печень, сердце 21 %, гороховый протеин 3 %, крахмал 2 %, сорбит 1 %, глицерин 1 %, cоль 0,2 %."
 },
 "en": {
  "full": [
   "Nature’s Protection snacks are high-quality, natural, unique flavours, and different types of snacks, designed to meet the needs of various pets. These snacks are free of artificial colours, and flavour enhancers. The composition contains high-quality beef. It is a lean protein source which may be beneficial for weight control."
  ],
  "feeding": "Daily dose may vary according to outdoor temperature, pet’s lifestyle, temperament and activity. Clean, fresh water should be available at all times.",
  "comp": "Beef 71,8 %, beef heart and liver 21 %, pea proteins 3 %, starch 2 %, sorbitol 1 %, glycerin 1 %, salt 0,2 %."
 }
};

// ===== Новинки из магазина: кремы Superior Care для кошек, BOOST, Hypoallergenic Grain Free Salmon (официальные страницы naturesprotection.com) =====
FULL_DESC["cats||Superior Care · Creamy snacks||Anti-Hairball Cream — Tuna & Anchovies"] = {
 "az": {
  "full": [
   "Nature’s Protection Superior Care Anti-Hairball — yetkin pişiklər üçün tunes və hamsi ilə kremli funksional qəlyanaltı; yalnız əlavə qidalanma üçün nəzərdə tutulmuş 4 × 15 q-lıq rahat paketlərdə.",
   "Reseptin əsasını tunes (40 %), hamsi (6 %), sellüloza və psillium qabığı təşkil edir. Tük topalarına nəzarəti dəstəkləyir, gündəlik rifaha töhfə verir və sahibinə hər gün ev heyvanı ilə dadlı və faydalı an bölüşmək imkanı yaradır.",
   "Kremli tekstura qəlyanaltını birbaşa paketdən verməyə imkan verir — təlim zamanı mükafat, emosional bağ, səyahət və ya baytar ziyarəti üçün rahat seçimdir. Yüksək nəmlik (88 %) gündəlik maye qəbuluna töhfə verir; bu, pişiklər üçün xüsusilə vacibdir.",
   "Taxılsız, soyasız, süni boya, ətir və GMO-suz — gündəlik rasion üçün təmiz tərkib. Avropa İttifaqında yüksək keyfiyyət standartlarına uyğun olaraq, diqqətlə seçilmiş sertifikatlı inqrediyentlərdən istehsal olunur.",
   "Ev heyvanını təkcə dadla deyil, gündəlik qidalanmanı dəstəkləyən funksional inqrediyentlərlə də sevindirmək istəyən sahiblər üçün məsuliyyətli seçim."
  ],
  "feeding": "Yalnız əlavə qidalanma üçün. Balanslı rasion üçün tam rasionlu yemlə birlikdə verilməsi tövsiyə olunur. Pişiyin çəkisinə görə tövsiyə olunan miqdar: 1–2 kq — gündə 2–3 paket; 2–4 kq — 3–4 paket; 4 kq-dan çox — 4–5 paket. Təmiz, təzə su həmişə əlçatan olmalıdır. Miqdar tövsiyə xarakterlidir — fərdi ehtiyaclara görə tənzimləyin.",
  "comp": "Balıq bulyonu, tunes 40 %, hamsi 6 %, tapioka nişastası, hidrolizə olunmuş balıq, sellüloza 1 %, qızılbalıq yağı, psillium qabığı 0,5 %, pivə mayası, minerallar, inulin (FOS mənbəyi), balıq kollageni 0,1 %."
 },
 "ru": {
  "full": [
   "NATURE’S PROTECTION SUPERIOR CARE Anti-Hairball кремовые функциональные лакомства для взрослых кошек с тунцом и анчоусами 4 × 15 г в пакетах, предназначенные для обогащения рациона.",
   "Основу рецепта составляют – тунец (40 %), анчоусы (6 %), целлюлоза и шелуха семян псиллиума, которые помогают контролировать образование комков шерсти, способствуют общему здоровью и дарят владельцу возможность ежедневно радовать питомца вкусным и полезным перекусом.",
   "Кремовая текстура позволяет давать лакомство прямо из пакетика – что особо удобно для поощрения во время дрессировки, укрепления эмоциональной связи, в путешествиях или при визите к ветеринару. Высокое содержание влаги (88 %) способствует оптимальному питьевому режиму, что особенно важно для кошек.",
   "Без зерновых, сои, искусственных красителей, ароматизаторов и ГМО – чистый состав для здорового ежедневного рациона. Произведено в Европейском союзе согласно самым высоким стандартам качества с использованием тщательно отобранных сертифицированных ингредиентов.",
   "Данные лакомства – это ответственный выбор владельцев, которые стремятся радовать питомца не только вкусными, но и функциональными продуктами, помогающими обогатить ежедневный рацион."
  ],
  "feeding": "Предназначено только для дополнительного кормления. Рекомендуется давать вместе с полнорационным кормом для сбалансированного питания. Рекомендуемое количество в зависимости от веса кошки: 1–2 кг – 2–3 пакетика в день; 2–4 кг – 3–4 пакетика; свыше 4 кг – 4–5 пакетиков. У питомца всегда должна быть свежая и чистая вода. Количество является рекомендуемым – оно корректируется индивидуально согласно потребностям.",
  "comp": "Рыбный бульон, тунец 40 %, анчоусы 6 %, тапиоковый крахмал, гидролизованная рыба, целлюлоза 1 %, лососевое масло, оболочки семян псиллиума 0,5 %, пивные дрожжи, минералы, инулин (источник FOS), рыбный коллаген 0,1 %."
 },
 "en": {
  "full": [
   "Nature’s Protection Superior Care Anti-Hairball creamy functional snacks for adult cats with tuna and anchovies is a convenient creamy functional snack in 4 × 15 g sachets for supplementary feeding only.",
   "The recipe is built around tuna (40 %), anchovies (6 %), cellulose and psyllium husk. It helps support hairball control, contributes to daily wellbeing and gives owners a chance to share a tasty, wholesome moment with their pet every day.",
   "The creamy texture allows the snack to be fed straight from the sachet — a convenient choice for training rewards, bonding moments, travel or vet visits. The high moisture content (88 %) contributes to daily fluid intake, which is especially important for cats.",
   "Free of grains, soy, artificial colours, flavours and GMO — a clean-label choice for daily routines. Made in the European Union to high quality standards, using carefully selected, certified ingredients.",
   "A responsible choice for owners who want to treat their pet not just to flavour but also to functional ingredients that support daily nutrition."
  ],
  "feeding": "For supplementary feeding only. Recommended to feed alongside a complete food to keep the diet balanced. Suggested amounts by cat weight: 1–2 kg — 2–3 sachets per day; 2–4 kg — 3–4 sachets; over 4 kg — 4–5 sachets. Clean, fresh water should be available at all times. Amounts are guidelines only — adjust to individual needs.",
  "comp": "Fish broth, tuna 40 %, anchovies 6 %, tapioca starch, hydrolysed fish, cellulose 1 %, salmon oil, psyllium husk 0.5 %, brewer’s yeast, minerals, inulin (source of FOS), fish collagen 0.1 %."
 }
};
FULL_DESC["cats||Superior Care · Creamy snacks||Immunity Support Cream — Tuna"] = {
 "az": {
  "full": [
   "Nature’s Protection Superior Care Immunity Support — yetkin pişiklər üçün tunesli kremli funksional qəlyanaltı; yalnız əlavə qidalanma üçün nəzərdə tutulmuş 4 × 15 q-lıq rahat paketlərdə.",
   "Reseptin əsasını tunes (45 %), yaşıl çay ekstraktı və balıq kollageni təşkil edir. İmmun sistemin təbii fəaliyyətini dəstəkləyir, gündəlik rifaha töhfə verir və sahibinə hər gün ev heyvanı ilə dadlı və faydalı an bölüşmək imkanı yaradır.",
   "Kremli tekstura qəlyanaltını birbaşa paketdən verməyə imkan verir — təlim zamanı mükafat, emosional bağ, səyahət və ya baytar ziyarəti üçün rahat seçimdir. Yüksək nəmlik (88 %) gündəlik maye qəbuluna töhfə verir; bu, pişiklər üçün xüsusilə vacibdir.",
   "Taxılsız, soyasız, süni boya, ətir və GMO-suz — gündəlik rasion üçün təmiz tərkib. Avropa İttifaqında yüksək keyfiyyət standartlarına uyğun olaraq, diqqətlə seçilmiş sertifikatlı inqrediyentlərdən istehsal olunur.",
   "Ev heyvanını təkcə dadla deyil, gündəlik qidalanmanı dəstəkləyən funksional inqrediyentlərlə də sevindirmək istəyən sahiblər üçün məsuliyyətli seçim."
  ],
  "feeding": "Yalnız əlavə qidalanma üçün. Balanslı rasion üçün tam rasionlu yemlə birlikdə verilməsi tövsiyə olunur. Pişiyin çəkisinə görə tövsiyə olunan miqdar: 1–2 kq — gündə 2–3 paket; 2–4 kq — 3–4 paket; 4 kq-dan çox — 4–5 paket. Təmiz, təzə su həmişə əlçatan olmalıdır. Miqdar tövsiyə xarakterlidir — fərdi ehtiyaclara görə tənzimləyin.",
  "comp": "Tunes 45 %, balıq bulyonu, tapioka nişastası, hidrolizə olunmuş balıq, qızılbalıq yağı, sellüloza, pivə mayası, minerallar, psillium qabığı 0,2 %, inulin (FOS mənbəyi), qurudulmuş Schizochytrium sp. yosunu 0,16 %, balıq kollageni 0,1 %, yaşıl çay."
 },
 "ru": {
  "full": [
   "NATURE’S PROTECTION SUPERIOR CARE Immunity Support кремовые функциональные лакомства для взрослых кошек с тунцом 4 × 15 г, предназначены для обогащения рациона.",
   "Основу рецептуры составляют тунец (45 %), экстракт зелёного чая и рыбный коллаген, которые помогают поддерживать иммунную систему, способствуют хорошему самочувствию и дают владельцу возможность ежедневно радовать питомца вкусным и полезным перекусом.",
   "Кремовая текстура позволяет давать лакомство прямо из пакетика – что особо удобно для поощрения во время дрессировки, укрепления эмоциональной связи, в путешествиях или при визите к ветеринару. Высокое содержание влаги (88 %) способствует оптимальному питьевому режиму, что особенно важно для кошек.",
   "Без зерновых, сои, искусственных красителей, ароматизаторов и ГМО – чистый состав для здорового ежедневного рациона. Произведено в Европейском союзе согласно самым высоким стандартам качества с использованием тщательно отобранных сертифицированных ингредиентов.",
   "Данные лакомства – это ответственный выбор владельцев, которые стремятся радовать питомца не только вкусными, но и функциональными продуктами, помогающими обогатить ежедневный рацион."
  ],
  "feeding": "Предназначено только для дополнительного кормления. Рекомендуется давать вместе с полнорационным кормом для сбалансированного питания. Рекомендуемое количество в зависимости от веса кошки: 1–2 кг – 2–3 пакетика в день; 2–4 кг – 3–4 пакетика; свыше 4 кг – 4–5 пакетиков. У питомца всегда должна быть свежая и чистая вода. Количество является рекомендуемым – оно корректируется индивидуально согласно потребностям.",
  "comp": "Тунец 45 %, рыбный бульон, тапиоковый крахмал, гидролизованная рыба, лососевое масло, целлюлоза, пивные дрожжи, минералы, шелуха семян псиллиума 0,2 %, инулин (источник FOS), сушёные водоросли Schizochytrium sp. 0,16 %, рыбный коллаген 0,1 %, зелёный чай."
 },
 "en": {
  "full": [
   "Nature’s Protection Superior Care Immunity Support creamy functional snacks for adult cats with tuna is a convenient creamy functional snack in 4 × 15 g sachets for supplementary feeding only.",
   "The recipe is built around tuna (45 %), green tea extract and fish collagen. It helps support natural immune-system function, contributes to daily wellbeing and gives owners a chance to share a tasty, wholesome moment with their pet every day.",
   "The creamy texture allows the snack to be fed straight from the sachet — a convenient choice for training rewards, bonding moments, travel or vet visits. The high moisture content (88 %) contributes to daily fluid intake, which is especially important for cats.",
   "Free of grains, soy, artificial colours, flavours and GMO — a clean-label choice for daily routines. Made in the European Union to high quality standards, using carefully selected, certified ingredients.",
   "A responsible choice for owners who want to treat their pet not just to flavour but also to functional ingredients that support daily nutrition."
  ],
  "feeding": "For supplementary feeding only. Recommended to feed alongside a complete food to keep the diet balanced. Suggested amounts by cat weight: 1–2 kg — 2–3 sachets per day; 2–4 kg — 3–4 sachets; over 4 kg — 4–5 sachets. Clean, fresh water should be available at all times. Amounts are guidelines only — adjust to individual needs.",
  "comp": "Tuna 45 %, fish broth, tapioca starch, hydrolysed fish, salmon oil, cellulose, brewer’s yeast, minerals, psyllium husk 0.2 %, inulin (source of FOS), dried algae Schizochytrium sp. 0.16 %, fish collagen 0.1 %, green tea."
 }
};
FULL_DESC["cats||Superior Care · Creamy snacks||Skin & Coat Cream — Chicken & Herring"] = {
 "az": {
  "full": [
   "Nature’s Protection Superior Care Skin&Coat — yetkin pişiklər üçün toyuq və siyənəkli kremli funksional qəlyanaltı; yalnız əlavə qidalanma üçün nəzərdə tutulmuş 4 × 15 q-lıq rahat paketlərdə.",
   "Reseptin əsasını toyuq (30 %), siyənək (17 %) və qızılbalıq yağı təşkil edir. Sağlam dərini və parlaq tükü dəstəkləyir, gündəlik rifaha töhfə verir və sahibinə hər gün ev heyvanı ilə dadlı və faydalı an bölüşmək imkanı yaradır.",
   "Kremli tekstura qəlyanaltını birbaşa paketdən verməyə imkan verir — təlim zamanı mükafat, emosional bağ, səyahət və ya baytar ziyarəti üçün rahat seçimdir. Yüksək nəmlik (88 %) gündəlik maye qəbuluna töhfə verir; bu, pişiklər üçün xüsusilə vacibdir.",
   "Taxılsız, soyasız, süni boya, ətir və GMO-suz — gündəlik rasion üçün təmiz tərkib. Avropa İttifaqında yüksək keyfiyyət standartlarına uyğun olaraq, diqqətlə seçilmiş sertifikatlı inqrediyentlərdən istehsal olunur.",
   "Ev heyvanını təkcə dadla deyil, gündəlik qidalanmanı dəstəkləyən funksional inqrediyentlərlə də sevindirmək istəyən sahiblər üçün məsuliyyətli seçim."
  ],
  "feeding": "Yalnız əlavə qidalanma üçün. Balanslı rasion üçün tam rasionlu yemlə birlikdə verilməsi tövsiyə olunur. Pişiyin çəkisinə görə tövsiyə olunan miqdar: 1–2 kq — gündə 2–3 paket; 2–4 kq — 3–4 paket; 4 kq-dan çox — 4–5 paket. Təmiz, təzə su həmişə əlçatan olmalıdır. Miqdar tövsiyə xarakterlidir — fərdi ehtiyaclara görə tənzimləyin.",
  "comp": "Toyuq bulyonu, toyuq 30 %, siyənək 17 %, tapioka nişastası, hidrolizə olunmuş toyuq, sellüloza, qızılbalıq yağı, pivə mayası, minerallar, psillium qabığı 0,5 %, qurudulmuş Schizochytrium sp. yosunu 0,16 %, inulin (FOS mənbəyi), balıq kollageni 0,1 %."
 },
 "ru": {
  "full": [
   "NATURE’S PROTECTION SUPERIOR CARE Skin&Coat кремовые функциональные лакомства для взрослых кошек с курицей и сельдью (4 × 15 г в пакетиках), предназначенные для обогащения ежедневного рациона.",
   "Основу рецепта составляют курица (30 %), сельдь (17 %) и лососевое масло, которые помогают поддерживать здоровье кожи и блеск шерсти, а также способствуют общему здоровью и дарят владельцу возможность ежедневно радовать питомца вкусным и полезным перекусом.",
   "Кремовая текстура позволяет давать лакомство прямо из пакетика – что особо удобно для поощрения во время дрессировки, укрепления эмоциональной связи, в путешествиях или при визите к ветеринару. Высокое содержание влаги (88 %) способствует оптимальному питьевому режиму, что особенно важно для кошек.",
   "Без зерновых, сои, искусственных красителей, ароматизаторов и ГМО – чистый состав для здорового ежедневного рациона. Произведено в Европейском союзе согласно самым высоким стандартам качества с использованием тщательно отобранных сертифицированных ингредиентов.",
   "Данные лакомства – это ответственный выбор владельцев, которые стремятся радовать питомца не только вкусными, но и функциональными продуктами, помогающими обогатить ежедневный рацион."
  ],
  "feeding": "Предназначено только для дополнительного кормления. Рекомендуется давать вместе с полнорационным кормом для сбалансированного питания. Рекомендуемое количество в зависимости от веса кошки: 1–2 кг – 2–3 пакетика в день; 2–4 кг – 3–4 пакетика; свыше 4 кг – 4–5 пакетиков. У питомца всегда должна быть свежая и чистая вода. Количество является рекомендуемым – оно корректируется индивидуально согласно потребностям.",
  "comp": "Куриный бульон, курица 30 %, сельдь 17 %, тапиоковый крахмал, гидролизованная курица, целлюлоза, лососевое масло, пивные дрожжи, минералы, оболочки семян псиллиума 0,5 %, сушеные водоросли Schizochytrium sp. 0,16 %, инулин (источник FOS), рыбный коллаген 0,1 %."
 },
 "en": {
  "full": [
   "Nature’s Protection Superior Care Skin&Coat creamy functional snacks for adult cats with chicken and herring is a convenient creamy functional snack in 4 × 15 g sachets for supplementary feeding only.",
   "The recipe is built around chicken (30 %), herring (17 %) and salmon oil. It helps support healthy skin and a shiny coat, contributes to daily wellbeing and gives owners a chance to share a tasty, wholesome moment with their pet every day.",
   "The creamy texture allows the snack to be fed straight from the sachet — a convenient choice for training rewards, bonding moments, travel or vet visits. The high moisture content (88 %) contributes to daily fluid intake, which is especially important for cats.",
   "Free of grains, soy, artificial colours, flavours and GMO — a clean-label choice for daily routines. Made in the European Union to high quality standards, using carefully selected, certified ingredients.",
   "A responsible choice for owners who want to treat their pet not just to flavour but also to functional ingredients that support daily nutrition."
  ],
  "feeding": "For supplementary feeding only. Recommended to feed alongside a complete food to keep the diet balanced. Suggested amounts by cat weight: 1–2 kg — 2–3 sachets per day; 2–4 kg — 3–4 sachets; over 4 kg — 4–5 sachets. Clean, fresh water should be available at all times. Amounts are guidelines only — adjust to individual needs.",
  "comp": "Chicken broth, chicken 30 %, herring 17 %, tapioca starch, hydrolysed chicken, cellulose, salmon oil, brewer’s yeast, minerals, psyllium husk 0.5 %, dried algae Schizochytrium sp. 0.16 %, inulin (source of FOS), fish collagen 0.1 %."
 }
};
FULL_DESC["cats||Superior Care · Creamy snacks||Skin & Coat Cream — Tuna & Salmon"] = {
 "az": {
  "full": [
   "Nature’s Protection Superior Care Skin&Coat — yetkin pişiklər üçün tunes və qızılbalıqlı kremli funksional qəlyanaltı; yalnız əlavə qidalanma üçün nəzərdə tutulmuş 4 × 15 q-lıq rahat paketlərdə.",
   "Reseptin əsasını tunes (28 %), qızılbalıq (18 %) və qızılbalıq yağı təşkil edir. Sağlam dərini və parlaq tükü dəstəkləyir, gündəlik rifaha töhfə verir və sahibinə hər gün ev heyvanı ilə dadlı və faydalı an bölüşmək imkanı yaradır.",
   "Kremli tekstura qəlyanaltını birbaşa paketdən verməyə imkan verir — təlim zamanı mükafat, emosional bağ, səyahət və ya baytar ziyarəti üçün rahat seçimdir. Yüksək nəmlik (88 %) gündəlik maye qəbuluna töhfə verir; bu, pişiklər üçün xüsusilə vacibdir.",
   "Taxılsız, soyasız, süni boya, ətir və GMO-suz — gündəlik rasion üçün təmiz tərkib. Avropa İttifaqında yüksək keyfiyyət standartlarına uyğun olaraq, diqqətlə seçilmiş sertifikatlı inqrediyentlərdən istehsal olunur.",
   "Ev heyvanını təkcə dadla deyil, gündəlik qidalanmanı dəstəkləyən funksional inqrediyentlərlə də sevindirmək istəyən sahiblər üçün məsuliyyətli seçim."
  ],
  "feeding": "Yalnız əlavə qidalanma üçün. Balanslı rasion üçün tam rasionlu yemlə birlikdə verilməsi tövsiyə olunur. Pişiyin çəkisinə görə tövsiyə olunan miqdar: 1–2 kq — gündə 2–3 paket; 2–4 kq — 3–4 paket; 4 kq-dan çox — 4–5 paket. Təmiz, təzə su həmişə əlçatan olmalıdır. Miqdar tövsiyə xarakterlidir — fərdi ehtiyaclara görə tənzimləyin.",
  "comp": "Balıq bulyonu, tunes 28 %, qızılbalıq 18 %, tapioka nişastası, hidrolizə olunmuş balıq, sellüloza, qızılbalıq yağı, pivə mayası, minerallar, psillium qabığı 0,3 %, inulin (FOS mənbəyi), qurudulmuş Schizochytrium sp. yosunu 0,16 %, balıq kollageni 0,1 %."
 },
 "ru": {
  "full": [
   "NATURE’S PROTECTION SUPERIOR CARE Skin&Coat кремовые функциональные лакомства для взрослых кошек с тунцом и лососем, 4 × 15 г в пакетиках, предназначенные для обогащения рациона.",
   "Основу рецепта составляют тунец (28 %), лосось (18 %) и лососевое масло, которые помогают поддерживать здоровье кожи и блеск шерсти, способствуют общему здоровью и дают владельцу возможность ежедневно радовать питомца вкусным и полезным перекусом.",
   "Кремовая текстура позволяет давать лакомство прямо из пакетика – что особо удобно для поощрения во время дрессировки, укрепления эмоциональной связи, в путешествиях или при визите к ветеринару. Высокое содержание влаги (88 %) способствует оптимальному питьевому режиму, что особенно важно для кошек.",
   "Без зерновых, сои, искусственных красителей, ароматизаторов и ГМО – чистый состав для здорового ежедневного рациона. Произведено в Европейском союзе согласно самым высоким стандартам качества с использованием тщательно отобранных сертифицированных ингредиентов.",
   "Данные лакомства – это ответственный выбор владельцев, которые стремятся радовать питомца не только вкусными, но и функциональными продуктами, помогающими обогатить ежедневный рацион."
  ],
  "feeding": "Предназначено только для дополнительного кормления. Рекомендуется давать вместе с полнорационным кормом для сбалансированного питания. Рекомендуемое количество в зависимости от веса кошки: 1–2 кг – 2–3 пакетика в день; 2–4 кг – 3–4 пакетика; свыше 4 кг – 4–5 пакетиков. У питомца всегда должна быть свежая и чистая вода. Количество является рекомендуемым – оно корректируется индивидуально согласно потребностям.",
  "comp": "Рыбный бульон, тунец 28 %, лосось 18 %, тапиоковый крахмал, гидролизованная рыба, целлюлоза, лососевое масло, пивные дрожжи, минералы, шелуха семян псиллиума 0,3 %, инулин (источник FOS), сушеные водоросли Schizochytrium sp. 0,16 %, рыбный коллаген 0,1 %."
 },
 "en": {
  "full": [
   "Nature’s Protection Superior Care Skin&Coat creamy functional snacks for adult cats with tuna and salmon is a convenient creamy functional snack in 4 × 15 g sachets for supplementary feeding only.",
   "The recipe is built around tuna (28 %), salmon (18 %) and salmon oil. It helps support healthy skin and a shiny coat, contributes to daily wellbeing and gives owners a chance to share a tasty, wholesome moment with their pet every day.",
   "The creamy texture allows the snack to be fed straight from the sachet — a convenient choice for training rewards, bonding moments, travel or vet visits. The high moisture content (88 %) contributes to daily fluid intake, which is especially important for cats.",
   "Free of grains, soy, artificial colours, flavours and GMO — a clean-label choice for daily routines. Made in the European Union to high quality standards, using carefully selected, certified ingredients.",
   "A responsible choice for owners who want to treat their pet not just to flavour but also to functional ingredients that support daily nutrition."
  ],
  "feeding": "For supplementary feeding only. Recommended to feed alongside a complete food to keep the diet balanced. Suggested amounts by cat weight: 1–2 kg — 2–3 sachets per day; 2–4 kg — 3–4 sachets; over 4 kg — 4–5 sachets. Clean, fresh water should be available at all times. Amounts are guidelines only — adjust to individual needs.",
  "comp": "Fish broth, tuna 28 %, salmon 18 %, tapioca starch, hydrolysed fish, cellulose, salmon oil, brewer’s yeast, minerals, psyllium husk 0.3 %, inulin (source of FOS), dried algae Schizochytrium sp. 0.16 %, fish collagen 0.1 %."
 }
};
FULL_DESC["cats||BOOST · Soft chews||BOOST Anti-Hairball"] = {
 "az": {
  "full": [
   "Tük topaları pişiklərdə, xüsusilə uzuntüklülərdə və mövsümi tüktökmə dövründə tez-tez rast gəlinən problemdir. Nature’s Protection BOOST Anti-Hairball yumşaq çeynənən əlavələri onların əmələ gəlməsini azaltmağa və təbii yolla xaric olunmasını dəstəkləməyə kömək etmək üçün hazırlanıb.",
   "Formulda psillium qabığı var — udulmuş tüklərin həzm traktından rahat keçməsinə kömək edən təbii lif mənbəyi. Prebiotik lif olan inulin bağırsaq mikroflorasının balansına töhfə verir və normal həzmi dəstəkləyir.",
   "Qurudulmuş alma püresi və kətan toxumu əlavə lif verir və həzmin müntəzəmliyini qorumağa kömək edir. Pişiklər üçün əvəzolunmaz amin turşusu olan taurin ümumi rifaha töhfə verir və normal fizioloji funksiyaları dəstəkləyir.",
   "Klinoptilolit (Microzeogen®) daxili balansı dəstəkləməyə kömək edir.",
   "Yumşaq çeynənən forma gündəlik qəbulu asan və xoş edir, adi qulluğu sadə vərdişə çevirir.",
   "Bu, sadəcə əlavə deyil — pişiyinizin həzm rahatlığına gündəlik dəstəkdir: tük topalarının yaratdığı narahatlığı azaltmağa və ümumi rifahı qorumağa kömək edir."
  ],
  "feeding": "Əsas yemləmələrin arasında verin. Tövsiyə olunan gündəlik miqdarı aşmayın. Təmiz, təzə su həmişə əlçatan olmalıdır.\nTövsiyə olunan gündəlik miqdar:\n• 4 kq-a qədər – 1 tablet\n• 4 kq-dan çox – 2 tablet",
  "comp": "İnaktivləşdirilmiş pivə mayası, kartof nişastası, bitki qliserini, kartof lopaları, qurudulmuş alma püresi, psillium tozu, hidrolizə olunmuş heyvan zülalları, inulin, təmizlənmiş kokos yağı, tapioka unu, qızılbalıq yağı, kətan toxumu tozu."
 },
 "ru": {
  "full": [
   "Комки шерсти в желудке – распространённая проблема, особенно у длинношерстных кошек и в периоды линьки. Мягкие жевательные добавки Nature’s Protection BOOST Anti-Hairball разработаны для снижения образования и поддержания их выведения.",
   "Формула содержит шелуху псиллиума – натуральный источник клетчатки, поддерживающий прохождение шерсти через пищеварительный тракт. Инулин, пребиотическая клетчатка, способствует балансу микрофлоры кишечника и пищеварению.",
   "Сушёная яблочная масса и льняная мука обеспечивают дополнительную поддержку клетчаткой для улучшения стула. Таурин, незаменимая аминокислота, способствует общему здоровью и поддержанию физиологических функций кошки.",
   "Клиноптилолит (Microzeogen®) помогает поддерживать внутренний баланс.",
   "Мягкая жевательная форма делает ежедневный приём добавок удобным, превращая рутинный уход в приятную привычку.",
   "Это больше, чем добавка – это ежедневная поддержка пищеварительного тракта кошки, помогающая снизить дискомфорт и предотвратить образование комков шерсти в желудке."
  ],
  "feeding": "Давать между основными кормлениями. Не превышать рекомендуемую суточную дозу. У питомца всегда должен быть доступ к чистой воде.\nРекомендуемая суточная доза:\n• До 4 кг – 1 мягкая жевательная таблетка\n• Более 4 кг – 2 мягких жевательных таблетки",
  "comp": "Инактивированные прессованные дрожжи, картофельный крахмал, растительный глицерин, картофельные хлопья, сушёная яблочная масса, порошок псиллиума, гидролизованные животные белки, инулин, рафинированное кокосовое масло, мука тапиоки, лососевое масло, льняная мука."
 },
 "en": {
  "full": [
   "Hairballs are a common issue for cats, especially those with longer coats or during seasonal shedding. Nature’s Protection BOOST Anti-Hairball soft chew supplements are designed to help reduce their formation and support natural elimination.",
   "The formula contains psyllium husk – a natural source of fibre that helps support the smooth passage of ingested hair through the digestive tract. Inulin, a prebiotic fibre, contributes to a balanced gut microbiome and supports normal digestion.",
   "Dried apple pulp and linseed provide additional fibre support, helping maintain digestive regularity. Taurine, an essential amino acid for cats, contributes to overall well-being and supports normal physiological functions.",
   "Clinoptilolite (Microzeogen®) helps support internal balance.",
   "The soft chew format makes daily supplementation easy and enjoyable, helping turn routine care into a simple habit.",
   "This is more than a supplement – it is daily support for your cat’s digestive comfort, helping reduce hairball discomfort and maintain overall well-being."
  ],
  "feeding": "Give between regular meals. Do not exceed the recommended daily amount. Fresh, clean water should be available at all times.\nRecommended daily amount:\n• Up to 4 kg – 1 soft chew\n• Over 4 kg – 2 soft chews",
  "comp": "Inactivated brewer’s yeast, potato starch, vegetable glycerin, potato flakes, dried apple pulp, psyllium powder, hydrolysed animal proteins, inulin, refined coconut oil, tapioca flour, salmon oil, linseed powder."
 }
};
FULL_DESC["dogs||BOOST · Soft chews||BOOST Calming Support"] = {
 "az": {
  "full": [
   "İtlər müxtəlif vəziyyətlərdə stres yaşaya bilər — səfər zamanı, mühit dəyişəndə, tək qalanda və ya güclü qıcıqlandırıcılara məruz qalanda. Nature’s Protection BOOST Calming Support yumşaq çeynənən əlavələri emosional balansı və daha sakit vəziyyəti qorumağa kömək edən gündəlik qida dəstəyi kimi hazırlanıb.",
   "Formul serotoninin sintezində iştirak edən və daha rahat əhval-ruhiyyəni dəstəkləyə bilən amin turşusu L-triptofanla zənginləşdirilib. Maqnezium qlisinat sinir sisteminin normal işində mühüm rol oynayır və rahatlamağa, ümumi balansa töhfə verə bilər.",
   "Valeriana kökü ekstraktı, melissa və aşvaqanda kimi bitki inqrediyentləri ənənəvi olaraq sakitləşdirici xüsusiyyətlərinə görə qiymətləndirilir; L-teanin olan yaşıl çay ekstraktı isə yuxululuq yaratmadan rahatlamağa kömək edə bilər.",
   "Bundan əlavə, formuldakı klinoptilolit (seolit) daxili balansı dəstəkləməyə və ümumi rifaha töhfə verə bilər.",
   "Yumşaq və dadlı tekstura bu əlavələri itin gündəlik rejiminə asanlıqla daxil etməyə imkan verir — həm ev heyvanı, həm də sahibi üçün stressiz.",
   "Bu, sadəcə əlavə deyil — itinizin müxtəlif vəziyyətlərdə özünü daha sakit, təhlükəsiz və rahat hiss etməsinə kömək etmək üçün düşünülmüş gündəlik dəstək sistemidir."
  ],
  "feeding": "Əlavə yem əsas yemləmələrin arasında verilə bilər. Tövsiyə olunan gündəlik dozanı aşmayın. Təzə içməli su həmişə əlçatan olmalıdır.\nTövsiyə olunan gündəlik miqdar:\n• 10 kq-a qədər – 1 tablet\n• 10–30 kq – 2 tablet\n• 30 kq-dan çox – 3 tablet",
  "comp": "İnaktivləşdirilmiş pivə mayası, kartof nişastası, bitki qliserini, kartof lopaları, qurudulmuş alma püresi, tapioka unu, çətənə toxumu yağı, təmizlənmiş kokos yağı, hidrolizə olunmuş heyvan zülalları, maqnezium qlisinat, aşvaqanda tozu, melissa tozu, kətan toxumu tozu."
 },
 "ru": {
  "full": [
   "Собаки могут испытывать стресс в разных ситуациях — во время поездок, при изменении окружения, наличии внешних раздражителей и когда остаются одни. Мягкие жевательные добавки Nature’s Protection BOOST Calming Support разработаны для ежедневной поддержки эмоционального баланса и спокойствия.",
   "Формула обогащена L-триптофаном — аминокислотой, участвующей в синтезе серотонина, которая способствует расслаблению. Глицинат магния играет важную роль в нормальном функционировании нервной системы и способствует эмоциональному балансу.",
   "Растительные компоненты, такие как экстракт корня валерианы, мелисса и ашваганда, традиционно ценятся за успокаивающие свойства, а экстракт зелёного чая с L-теанином также способствует расслаблению без сонливости.",
   "Более того, находящийся в составе клиноптилолит (зеолит), помогает поддерживать внутреннее равновесие и общее здоровье.",
   "Мягкая и приятная текстура делает данные добавки легко интегрируемыми в ежедневный рацион собаки — без стресса (ни для питомца, ни для владельца).",
   "Это больше, чем добавка — это продуманная ежедневная система обогащения рациона, помогающая собаке чувствовать себя спокойнее и комфортнее в самых разных ситуациях."
  ],
  "feeding": "Давать между основными кормлениями. Не превышать рекомендуемую суточную дозу. У питомца всегда должен быть доступ к чистой воде.\nРекомендуемая суточная доза:\n• До 10 кг – 1 мягкая жевательная таблетка\n• 10–30 кг – 2 мягкие жевательные таблетки\n• Свыше 30 кг – 3 мягкие жевательные таблетки",
  "comp": "Инактивированные пивные дрожжи, картофельный крахмал, растительный глицерин, картофельные хлопья, сушёная яблочная мякоть, тапиоковая мука, масло семян конопли, рафинированное кокосовое масло, гидролизованные белки животного происхождения, глицинат магния, порошок ашваганды, порошок мелиссы, порошок льняного семени."
 },
 "en": {
  "full": [
   "Dogs can experience stress in various situations – during travel, environmental changes, when left alone or exposed to strong stimuli. Nature’s Protection BOOST Calming Support soft chew supplements are designed as a daily nutritional support solution to help maintain emotional balance and a calmer state.",
   "The formula is enriched with L-tryptophan – an amino acid involved in serotonin synthesis, which may help support a more relaxed mood. Magnesium glycinate plays an important role in normal nervous system function and may contribute to relaxation and overall balance.",
   "Plant-based ingredients such as valerian root extract, lemon balm and ashwagandha are traditionally valued for their calming properties, while green tea extract containing L-theanine may help promote relaxation without causing drowsiness.",
   "Additionally, clinoptilolite (zeolite) included in the formula may help support internal balance and contribute to overall well-being.",
   "The soft, palatable texture makes these supplements easy to integrate into your dog’s daily routine – stress-free for both pet and owner.",
   "This is more than just a supplement – it is a thoughtfully developed daily support system designed to help your dog feel calmer, more secure and comfortable in different situations."
  ],
  "feeding": "Give between regular meals. Do not exceed the recommended daily dose. Fresh drinking water should always be available.\nRecommended daily amount:\n• Up to 10 kg – 1 soft chew\n• 10–30 kg – 2 soft chews\n• Over 30 kg – 3 soft chews",
  "comp": "Inactivated brewer’s yeast, potato starch, vegetable glycerin, potato flakes, dried apple pulp, tapioca flour, hemp seed oil, refined coconut oil, hydrolysed animal proteins, magnesium glycinate, ashwagandha powder, lemon balm powder, linseed powder."
 }
};
FULL_DESC["dogs||BOOST · Soft chews||BOOST Joint Support"] = {
 "az": {
  "full": [
   "Oynaqların sağlamlığı itin hərəkətliliyi, rahatlığı və ümumi həyat keyfiyyəti üçün vacibdir — it aktiv, yaşlı olsun və ya sadəcə əlavə dəstəyə ehtiyac duysun. Nature’s Protection BOOST Joint Support yumşaq çeynənən əlavələri oynaqların elastikliyini qorumağa və gündəlik hərəkəti dəstəkləməyə kömək etmək üçün hazırlanıb.",
   "Formulda qığırdağın mühüm struktur komponentləri olan və oynaqların bütövlüyünü qorumağa kömək edə bilən qlükozamin və xondroitin kimi əsas funksional inqrediyentlər birləşdirilib. MSM (metilsulfonilmetan) və yaşıldodaqlı midiya oynaqların rahatlığı və hərəkətliliyi üçün əlavə dəstək verir.",
   "Kollagen (Colartix®) və hialuron turşusu oynaqların quruluşunu və sürtkü mayesini dəstəkləmək üçün əlavə olunub, bu da daha rahat hərəkətə töhfə verir. C vitamini kollagenin sintezində rol oynayır, E vitamini isə hüceyrələri oksidləşdirici stresdən qorumağa kömək edir.",
   "Boswellia serrata və zerdəçal kimi bitki ekstraktları ənənəvi olaraq oynaqların rahatlığını qorumaqdakı dəstəkləyici roluna görə qiymətləndirilir; qara istiot ekstraktı isə aktiv maddələrin mənimsənilməsini yaxşılaşdırmağa kömək edir.",
   "Formuldakı klinoptilolit (seolit) daxili balansı dəstəkləməyə kömək edə bilər.",
   "Yumşaq çeynənən forma gündəlik qəbulu sadə və rahat edir, stressiz və davamlı dəstək təmin edir.",
   "Bu, sadəcə əlavə deyil — itinizin aktiv, çevik və rahat qalmasına kömək etmək üçün hazırlanmış gündəlik hərəkətlilik dəstəyi sistemidir."
  ],
  "feeding": "Əlavə yem əsas yemləmələrin arasında verilə bilər. Tövsiyə olunan gündəlik dozanı aşmayın. Təzə içməli su həmişə əlçatan olmalıdır.\nTövsiyə olunan gündəlik miqdar:\n• 10 kq-a qədər – 1 tablet\n• 10–30 kq – 2 tablet\n• 30 kq-dan çox – 3 tablet",
  "comp": "İnaktivləşdirilmiş pivə mayası, kartof nişastası, bitki qliserini, qurudulmuş alma püresi, kartof lopaları, heyvan toxumalarından qlükozamin (xərçəngkimilər), metilsulfonilmetan (MSM), yaşıldodaqlı midiya tozu, hidrolizə olunmuş heyvan zülalı, tapioka unu, təmizlənmiş kokos yağı, kollagen (Colartix®), qızılbalıq yağı, xondroitin sulfat, hialuron turşusu, kətan toxumu tozu."
 },
 "ru": {
  "full": [
   "Здоровье суставов является ключевым для подвижности, комфорта и общего качества жизни собаки — независимо от того, активна ли она, стареет или нуждается в дополнительной поддержке. Мягкие жевательные добавки Nature’s Protection BOOST Joint Support разработаны для поддержания гибкости суставов и облегчения повседневного движения.",
   "Формула сочетает важные функциональные компоненты, такие как глюкозамин и хондроитин, которые являются структурными элементами хряща и помогают сохранять здоровье суставов. МСМ (метилсульфонилметан) и порошок мидиевых моллюсков обеспечивают дополнительную поддержку для подвижности суставов.",
   "Коллаген (Colartix®) и гиалуроновая кислота способствуют поддержанию структуры суставов и их смазке, что способствует плавности движений. Витамин C участвует в синтезе коллагена, а витамин E защищает клетки от окислительного стресса.",
   "Растительные экстракты босвеллии и куркумы традиционно ценятся за поддержания здоровья суставов, а экстракт черного перца повышает усвоение активных веществ.",
   "В состав также входит клиноптилолит (зеолит), который способствует внутреннему балансу и общему здоровью питомца.",
   "Мягкие жевательные таблетки делают ежедневное их применение простым и удобным, обеспечивая поддержку здоровья без стресса.",
   "Это не просто добавка — это система поддержания подвижности, которая помогает собаке оставаться активной."
  ],
  "feeding": "Давать между основными кормлениями. Не превышать рекомендуемую суточную дозу. У питомца всегда должен быть доступ к чистой воде.\nРекомендуемая суточная доза:\n• До 10 кг – 1 мягкая жевательная таблетка\n• 10–30 кг – 2 мягкие жевательные таблетки\n• Свыше 30 кг – 3 мягкие жевательные таблетки",
  "comp": "Инактивированные пивные дрожжи, картофельный крахмал, растительный глицерин, сушеные яблочные выжимки, картофельные хлопья, глюкозамин из тканей животных (панцири ракообразных), метилсульфонилметан (МСМ), порошок зеленомидиевых моллюсков, гидролизованный животный белок, мука тапиоки, очищенное кокосовое масло, коллаген (Colartix®), лососевое масло, сульфат хондроитина, гиалуроновая кислота, порошок семян льна."
 },
 "en": {
  "full": [
   "Joint health is essential for a dog’s mobility, comfort and overall quality of life – whether the dog is active, aging or simply requires additional support. Nature’s Protection BOOST Joint Support soft chew supplements are designed to help maintain joint flexibility and support everyday movement.",
   "The formula combines key functional ingredients such as glucosamine and chondroitin, which are important structural components of cartilage and may help maintain joint integrity. MSM (methylsulfonylmethane) and green-lipped mussel provide additional support for joint comfort and mobility.",
   "Collagen (Colartix®) and hyaluronic acid are included to help support joint structure and lubrication, contributing to smoother movement. Vitamin C plays a role in collagen synthesis, while vitamin E helps protect cells from oxidative stress.",
   "Plant extracts such as Boswellia serrata and turmeric are traditionally valued for their supportive role in maintaining joint comfort, while black pepper extract helps improve absorption of active compounds.",
   "Clinoptilolite (zeolite) included in the formula may help support internal balance.",
   "The soft chew format makes daily supplementation simple and convenient, ensuring consistent support without stress.",
   "This is more than just a supplement – it is a daily mobility support system designed to help your dog stay active, flexible and comfortable."
  ],
  "feeding": "Give between regular meals. Do not exceed the recommended daily dose. Fresh drinking water should always be available.\nRecommended daily amount:\n• Up to 10 kg – 1 soft chew\n• 10–30 kg – 2 soft chews\n• Over 30 kg – 3 soft chews",
  "comp": "Inactivated brewer’s yeast, potato starch, vegetable glycerin, dried apple pulp, potato flakes, glucosamine from animal tissues (crustaceans), methylsulfonylmethane (MSM), green-lipped mussel powder, hydrolysed animal protein, tapioca flour, refined coconut oil, collagen (Colartix®), salmon oil, chondroitin sulphate, hyaluronic acid, flaxseed powder."
 }
};
FULL_DESC["cats||BOOST · Soft chews||BOOST Urinary Support"] = {
 "az": {
  "full": [
   "Sidik yollarının həssaslığı pişiklərdə tez-tez rast gəlinən problemdir və onların ümumi rahatlığına və davranışına təsir edə bilər. Nature’s Protection BOOST Urinary Support sidik sisteminin normal işini və gündəlik rifahı dəstəkləməyə kömək etmək üçün diqqətlə hazırlanmış əlavə yemdir.",
   "Bu yumşaq çeynənən əlavələrdə diqqətlə seçilmiş inqrediyentlər birləşdirilib. Mərcanı sidik yollarının sağlamlığını dəstəkləmək üçün geniş istifadə olunan təbii inqrediyentdir. D-mannoza sidik yollarının təmizliyini qorumağa töhfə verə bilər, xitozan isə daxili balansı dəstəkləyir.",
   "DL-metionin sidiyin uyğun pH balansını qorumağa kömək edə bilən əvəzolunmaz amin turşusudur. Bu inqrediyentlər birlikdə sidik sistemi üçün əlverişli mühit yaratmağa və ümumi rifahı dəstəkləməyə kömək edə bilər.",
   "Yumşaq çeynənən forma əlavəni verməyi asanlaşdırır və o, hətta seçici pişiklər üçün də çox dadlıdır. Bu, pişiyin gündəlik rasionunu əlavə stres yaratmadan funksional inqrediyentlərlə zənginləşdirməyin sadə yoludur.",
   "Nature’s Protection BOOST Urinary Support pişiyinin sidik yollarının sağlamlığına hər gün qayğı göstərmək istəyən sahiblər üçün praktik seçimdir."
  ],
  "feeding": "Əsas yemləmələrin arasında verin. Tövsiyə olunan gündəlik miqdarı aşmayın. Təmiz, təzə su həmişə əlçatan olmalıdır.\nTövsiyə olunan gündəlik miqdar:\n• 4 kq-a qədər – 1 tablet\n• 4 kq-dan çox – 2 tablet",
  "comp": "İnaktivləşdirilmiş pivə mayası, kartof nişastası, bitki qliserini, mərcanı tozu, kartof lopaları, qurudulmuş alma püresi, hidrolizə olunmuş heyvan zülalları, xitozan, D-mannoza, təmizlənmiş kokos yağı, qızılbalıq yağı, tapioka unu, kətan toxumu tozu."
 },
 "ru": {
  "full": [
   "Чувствительность мочевыводящих путей — распространённая проблема у кошек, которая влияет на их общее здоровье и поведение. Nature’s Protection BOOST Urinary Support — тщательно разработанная пищевая добавка, предназначенная для поддержания мочевыводящей системы и ежедневного благополучия питомца.",
   "Мягкие жевательные добавки содержат тщательно продуманное сочетание ингредиентов. Клюква широко используется как натуральное средство для поддержания здоровья мочевыводящих путей. D-манноза способствует очищению мочевыводящих путей, а хитозан помогает поддерживать внутренний баланс и общее здоровье питомца.",
   "DL-метионин — незаменимая аминокислота, способствующая поддержанию оптимального pH мочи. Сочетание данных ингредиентов особо благоприятно для мочевыводящей системы, а также поддерживает общее здоровье домашнего животного.",
   "Мягкая жевательная форма облегчает прием добавки и делает её привлекательной даже для самых привередливых кошек. Это простой способ обогатить ежедневный рацион кошки функциональными ингредиентами без дополнительного стресса.",
   "Nature’s Protection BOOST Urinary Support — практичный выбор для владельцев, которые стремятся заботиться о здоровье мочевыводящих путей своей кошки."
  ],
  "feeding": "Давать между основными кормлениями. Не превышать рекомендованную суточную норму. У питомца всегда должен быть доступ к чистой воде.\nРекомендуемая суточная доза:\n• До 4 кг – 1 мягкая жевательная таблетка\n• Свыше 4 кг – 2 мягкие жевательные таблетки",
  "comp": "Инактивированные пивные дрожжи, картофельный крахмал, растительный глицерин, порошок клюквы, картофельные хлопья, сушеная яблочная пульпа, гидролизованные животные белки, хитозан, D-манноза, очищенное кокосовое масло, лососевое масло, мука тапиоки, льняная мука."
 },
 "en": {
  "full": [
   "Urinary tract sensitivity is a common issue in cats and may affect their overall comfort and behavior. Nature’s Protection BOOST Urinary Support is a carefully formulated complementary feed designed to help support normal urinary system function and daily well-being.",
   "These soft chew supplements contain a thoughtfully selected combination of ingredients. Cranberry is widely used as a natural ingredient to help support urinary tract health. D-mannose may contribute to maintaining urinary tract cleanliness, while chitosan supports internal balance.",
   "DL-methionine is an essential amino acid that may help maintain an appropriate urinary pH balance. Together, these ingredients may help create a favorable environment for the urinary system and support overall well-being.",
   "The soft chew format makes the supplement easy to administer and highly palatable, even for more selective cats. It offers a simple way to enrich your cat’s daily diet with functional ingredients without causing additional stress.",
   "Nature’s Protection BOOST Urinary Support is a practical choice for pet owners who want to care for their cat’s urinary health every day."
  ],
  "feeding": "Give between regular meals. Do not exceed the recommended daily amount. Fresh, clean water should be available at all times.\nRecommended daily amount:\n• Up to 4 kg – 1 soft chew\n• Over 4 kg – 2 soft chews",
  "comp": "Inactivated brewer’s yeast, potato starch, vegetable glycerin, cranberry powder, potato flakes, dried apple pulp, hydrolysed animal proteins, chitosan, D-mannose, refined coconut oil, salmon oil, tapioca flour, linseed powder."
 }
};
FULL_DESC["dogs||Superior Care · Hypoallergenic||Hypoallergenic Grain Free — Salmon"] = {
 "az": {
  "full": [
   "NATURE’S PROTECTION SUPERIOR CARE qızılbalıqlı hipoallergen taxılsız quru qidası allergiyaya meylli və ya həssas mədəli bütün cins yetkin itlər üçün hazırlanıb. Əsas protein qızılbalıqdır (42 %), taxılları isə qurudulmuş kartof və noxud əvəz edir.",
   "Prebiotik FOS faydalı bağırsaq bakteriyaları üçün qida rolunu oynayır və rahat həzmi, normal formalı nəcisi qorumağa kömək edə bilər. Şəkər çuğunduru pulpası müntəzəm həzmi dəstəkləyə bilən fermentləşən lif əlavə edir, yukka isə nəcis iyini azaltmağa kömək edə bilər. Çöküntü mənşəli təbii mineral olan klinoptilolit həzm traktında arzuolunmaz maddələri bağlamağa kömək edə bilər.",
   "Allergiyaya meylli itlərdə dəri və tük də eyni diqqətə layiqdir. Qızılbalıq yağı və kətan toxumu elastik dərini və parlaq tükü qorumağa kömək edə bilən omeqa-3 yağ turşuları verir. Quş yağı omeqa-6 və gündəlik aktivlik üçün enerji əlavə edir, sink və biotin isə sağlam dərini və möhkəm tükü dəstəkləyə bilər.",
   "Vitamin-mineral premiksli tam rasionlu qida kimi əlavə vasitələr olmadan əsas gündəlik yemək ola bilər. E vitamini immun funksiyasını, A vitamini isə yaxşı görməni dəstəkləməyə kömək edə bilər. Rozmarin və tokoferol ekstraktları qidanın daha uzun müddət təzə qalmasına kömək edir."
  ],
  "feeding": "Cədvəldə göstərilən miqdar yalnız tövsiyə xarakterlidir və hər ev heyvanının fərdi ehtiyaclarına görə tənzimlənməlidir. Gündəlik norma havanın temperaturundan, həyat tərzindən, temperamentdən və aktivlikdən asılı olaraq dəyişə bilər. Təmiz, təzə su həmişə əlçatan olmalıdır. Yemləmə normaları: cədvələ baxın.",
  "comp": "Qızılbalıq 42 % (qurudulmuş və xırda üyüdülmüş qızılbalıq, dehidratlaşdırılmış qızılbalıq), qurudulmuş kartof, noxud, quş yağı, şəkər çuğunduru pulpası, qızılbalıq yağı, kətan toxumu, sellüloza, prebiotik fruktooliqosaxaridlər (FOS) 0,2 %, Mojave yukkası 0,02 %, qurudulmuş gülümbahar (lütein mənbəyi) 0,02 %."
 },
 "ru": {
  "full": [
   "NATURE’S PROTECTION SUPERIOR CARE — гипоаллергенный беззерновой сухой корм с лососем для взрослых собак всех пород, склонных к аллергии или с чувствительным пищеварением. Основной белок — лосось (42 %), а вместо зерновых — сушёный картофель и горох.",
   "Пребиотик FOS служит пищей для полезных бактерий кишечника и может помогать поддерживать спокойное пищеварение и нормально сформированный стул. Жом сахарной свёклы добавляет ферментируемую клетчатку для регулярного пищеварения, а юкка может помогать уменьшать запах стула. Клиноптилолит — натуральный минерал осадочного происхождения — может помогать связывать нежелательные вещества в пищеварительном тракте.",
   "Коже и шерсти собак, склонных к аллергии, нужно не меньше внимания. Лососёвое масло и льняное семя дают жирные кислоты омега-3, которые могут помогать сохранять кожу эластичной, а шерсть — блестящей. Птичий жир добавляет омега-6 и энергию для ежедневной активности, а цинк и биотин могут поддерживать здоровье кожи и крепость шерсти.",
   "Это полнорационный корм с витаминно-минеральным премиксом: он может быть основным ежедневным рационом без дополнительных добавок. Витамин E может поддерживать иммунитет, а витамин A — хорошее зрение. Экстракты розмарина и токоферолов помогают корму дольше оставаться свежим."
  ],
  "feeding": "Указанные в таблице количества носят исключительно ориентировочный характер и должны корректироваться с учетом индивидуальных потребностей каждого питомца. Суточная норма корма может варьироваться в зависимости от температуры на улице, образа жизни, темперамента и уровня активности питомца. Чистая свежая вода должна быть доступна в любое время.\nРекомендации по кормлению: см. таблицу.",
  "comp": "Лосось 42 % (сушеный и мелкоизмельченный лосось, дегидратированный лосось), сушеный картофель, горох, птичий жир, жом сахарной свеклы, лососевое масло, льняное семя, целлюлоза, пребиотические фруктоолигосахариды (FOS) 0,2 %, юкка мохаве 0,02 %, сушёная календула (источник лютеина) 0,02 %."
 },
 "en": {
  "full": [
   "NATURE’S PROTECTION SUPERIOR CARE hypoallergenic grain free dry dog food with salmon is made for adult dogs of all breeds that are prone to allergies or have a sensitive stomach. Salmon (42%) is the main protein, and dried potato and peas replace cereal grains.",
   "FOS, a prebiotic, serves as food for beneficial gut bacteria and may help maintain smooth digestion and well-formed stools. Sugar beet pulp adds fermentable fiber that may help support regular digestion, and yucca may help reduce stool odor. Clinoptilolite, a natural mineral of sedimentary origin, may help bind unwanted substances in the digestive tract.",
   "Skin and coat deserve the same attention in dogs prone to allergies. Salmon oil and linseed supply omega-3 fatty acids that may help maintain supple skin and a shiny coat. Poultry fat adds omega-6 and energy for everyday activity, while zinc and biotin may support healthy skin and a strong coat.",
   "As a complete food with a vitamin and mineral premix, it can be the main daily meal without added supplements. Vitamin E may help support immune function, and vitamin A may help maintain good eyesight. Rosemary and tocopherol extracts help keep the food fresh for longer."
  ],
  "feeding": "The amounts presented in the table are guidelines only and should be adapted to the individual needs of each pet. Daily dose may vary according to outdoor temperature, pet’s lifestyle, temperament and activity. Clean, fresh water should be available at all times.\nFeeding guide: see table.",
  "comp": "Salmon 42 % (dried and finely ground salmon, dehydrated salmon), dried potato, peas, poultry fat, sugar beet pulp, salmon oil, linseed, cellulose, prebiotic fructooligosaccharides (FOS) 0,2 %, mojave yucca 0,02 %, dried marigold (a source of lutein) 0,02 %."
 }
};

// ===== Новые товары из магазина дистрибьютора =====
FULL_DESC["cats||Superior Care · Creamy snacks||Digestive Care Cream — Chicken & Salmon"] = {
 "az": {
  "full": [
   "NATURE’S PROTECTION SUPERIOR CARE Digestive Adult Cats with Chicken and Salmon — həssas həzm sistemi olan pişiklərdə gündəlik rahat həzmi dəstəkləmək üçün hazırlanmış funksional kremli qəlyanaltıdır. Zərif kremli tekstura hətta seçici pişiklərin də xoşuna gəlir: qəlyanaltını birbaşa paketdən verə, qabdakı yemə əlavə edə və ya ovucunuzdan təklif edə bilərsiniz.",
   "Rahat həzm üçün. Prebiotik inulin faydalı bağırsaq bakteriyalarının qidalanmasına kömək edə bilər, sellüloza lifi isə bağırsağın normal fəaliyyətini və formalaşmış nəcisi qorumağa yardım edir. Təbii mineral MicroZeoGen bağırsaq mikroflorasını və qida maddələrinin mənimsənilməsini fəal şəkildə stimullaşdırır.",
   "Heyvan zülalı. Əsas zülal mənbələri toyuq (27 %) və qızılbalıqdır (20 %). Pişiklər təbiətcə ətyeyəndir, buna görə heyvan zülalı xüsusilə vacibdir: güclü əzələləri, sağlam dərini və tükü qorumağa kömək edir və gündəlik aktivlik üçün enerji verir.",
   "Sağlam dəri və parlaq tük üçün. Qızılbalıq yağı dərinin qoruyucu baryerini, tükün yumşaqlığını və parlaqlığını qorumaq üçün vacib olan Omeqa-3 və Omeqa-6 yağ turşularının mənbəyidir. Biotin (B7 vitamini) dərinin sağlamlığını və tükün böyüməsini dəstəkləyir, sink isə dərinin sağlamlığı və immun sistemin normal fəaliyyəti üçün vacibdir.",
   "Fiziki sağlamlıq. Taurin pişiklər üçün əvəzolunmaz amin turşusudur: orqanizm onu kifayət qədər istehsal edə bilmir, buna görə o, yemlə qəbul edilməlidir. Taurin ürəyin normal işi və yaxşı görmə üçün vacibdir.",
   "Tam rasionlu yemə əlavə olaraq yetkin pişiklər üçün. 4 paket, hər biri 15 q. Seriyada altı dad var, hamısı prebiotik inulinlə."
  ],
  "feeding": "Yalnız əlavə qidalanma üçün: balanslı rasion üçün tam rasionlu yemlə birlikdə verin. Miqdar tövsiyə xarakterlidir və pişiyin fərdi ehtiyaclarına görə tənzimlənməlidir. Təmiz, təzə su həmişə əlçatan olmalıdır. Birbaşa günəş şüalarından qorunan sərin, quru yerdə saxlayın; açılmış paketi dərhal istifadə edin.",
  "comp": "Toyuq bulyonu, toyuq 27 %, qızılbalıq 20 %, tapioka nişastası, hidrolizə olunmuş toyuq, sellüloza, qızılbalıq yağı, pivə mayası, minerallar, inulin (FOS mənbəyi), qurudulmuş Schizochytrium sp. yosunu 0,16 %, balıq kollageni 0,1 %."
 },
 "ru": {
  "full": [
   "NATURE’S PROTECTION SUPERIOR CARE Digestive Adult Cats with Chicken and Salmon — функциональное крем-лакомство, созданное для ежедневной поддержки комфортного пищеварения у кошек с чувствительной пищеварительной системой. Нежная кремовая текстура понравится даже привередливым кошкам: предлагайте лакомство прямо из пакетика, добавляйте в корм или угощайте с ладони.",
   "Для комфортного пищеварения. Пребиотик инулин может способствовать питанию полезных кишечных бактерий, а волокна целлюлозы помогают поддерживать нормальную работу кишечника и формирование оформленного стула. Натуральный минерал MicroZeoGen активно стимулирует микрофлору кишечника и усвоение питательных веществ.",
   "Белки животного происхождения. Основные источники белка — курица (27 %) и лосось (20 %). Кошки по природе плотоядны, поэтому животные белки особенно важны: они помогают поддерживать крепкие мышцы, здоровую кожу и шерсть и обеспечивают энергией для ежедневной активности.",
   "Для здоровой кожи и блестящей шерсти. Лососевое масло — источник жирных кислот омега-3 и омега-6, важных для поддержания защитного барьера кожи, мягкости и блеска шерсти. Биотин (витамин B7) помогает поддерживать здоровье кожи и рост шерсти, а цинк важен для здоровья кожи и нормальной работы иммунной системы.",
   "Поддержка физического здоровья. Таурин — незаменимая для кошек аминокислота: организм кошки вырабатывает её в недостаточном количестве, поэтому она должна поступать с кормом. Таурин важен для нормальной работы сердца и хорошего зрения.",
   "Для взрослых кошек в дополнение к полнорационному корму. 4 пакетика по 15 г. В линейке шесть вкусов, все с пребиотиком инулином."
  ],
  "feeding": "Предназначено только для дополнительного кормления: давайте вместе с полнорационным кормом для сбалансированного питания. Количество является рекомендательным и корректируется с учётом индивидуальных потребностей кошки. У кошки всегда должна быть чистая свежая вода. Хранить в прохладном сухом месте, защищённом от прямых солнечных лучей; после вскрытия пакетик использовать сразу.",
  "comp": "Куриный бульон, курица 27 %, лосось 20 %, тапиоковый крахмал, гидролизованная курица, целлюлоза, лососевое масло, пивные дрожжи, минералы, инулин (источник FOS), сушёные водоросли Schizochytrium sp. 0,16 %, рыбный коллаген 0,1 %."
 },
 "en": {
  "full": [
   "NATURE’S PROTECTION SUPERIOR CARE Digestive Adult Cats with Chicken and Salmon is a functional creamy treat designed to help support smooth everyday digestion in cats with sensitive digestive systems. The smooth, creamy texture appeals even to picky eaters: serve it straight from the sachet, add it to food in the bowl or offer it from your palm.",
   "For smooth digestion. The prebiotic inulin may help nourish beneficial gut bacteria, while cellulose fibre helps maintain normal intestinal function and well-formed stools. The natural mineral MicroZeoGen actively stimulates gut microflora and nutrient absorption.",
   "Animal protein. The main protein sources are chicken (27 %) and salmon (20 %). Cats are naturally carnivorous, so animal protein is particularly important: it helps maintain strong muscles, healthy skin and coat and provides energy for daily activities.",
   "For healthy skin and a shiny coat. Salmon oil is a source of omega-3 and omega-6 fatty acids, important for maintaining the skin barrier and a soft, shiny coat. Biotin (vitamin B7) helps maintain healthy skin and hair growth, while zinc is important for skin health and normal immune function.",
   "Physical health. Taurine is an essential amino acid for cats: their bodies cannot produce enough of it, so it must be obtained through food. Taurine is important for normal heart function and good vision.",
   "For adult cats, alongside complete food. 4 sachets of 15 g. The range includes six flavours, all with the prebiotic inulin."
  ],
  "feeding": "For supplementary feeding only: feed alongside a complete food to ensure a balanced diet. The amounts are guidelines only and should be adjusted to your cat’s individual needs. Fresh, clean water should always be available. Store in a cool, dry place away from direct sunlight; use the sachet immediately after opening.",
  "comp": "Chicken broth, chicken 27 %, salmon 20 %, tapioca starch, hydrolysed chicken, cellulose, salmon oil, brewer’s yeast, minerals, inulin (source of FOS), dried algae Schizochytrium sp. 0.16 %, fish collagen 0.1 %."
 }
};
FULL_DESC["cats||Superior Care · Creamy snacks||Urinary Cream — Chicken & Cranberries"] = {
 "az": {
  "full": [
   "Nature’s Protection Superior Care Urinary — yetkin pişiklər üçün toyuq və mərcanı ilə kremli funksional qəlyanaltı; yalnız əlavə qidalanma üçün nəzərdə tutulmuş 4 × 15 q-lıq rahat paketlərdə.",
   "Reseptin əsasını toyuq (42 %), qurudulmuş mərcanı (4 %), L-karnitin, taurin və DL-metionin təşkil edir. Sidik yollarının sağlam fəaliyyətini dəstəkləməyə kömək edir, gündəlik rifaha töhfə verir və sahibinə hər gün ev heyvanı ilə dadlı və qayğılı an bölüşmək imkanı yaradır.",
   "Kremli tekstura qəlyanaltını birbaşa paketdən verməyə imkan verir — təlim zamanı mükafat, emosional bağ, səyahət və ya baytar ziyarəti üçün rahat seçimdir. Yüksək nəmlik (88 %) gündəlik maye qəbuluna töhfə verir; bu, pişiklər üçün xüsusilə vacibdir.",
   "Mərcanı (4 %) ənənəvi olaraq sidik yollarının sağlamlığının dəstəklənməsi ilə əlaqələndirilir, DL-metionin sidiyin pH-ını dəstəkləməyə kömək edir, azaldılmış maqnezium miqdarı (0,01 %) isə pişiklərin sidik yollarının ehtiyaclarına uyğunlaşdırılıb.",
   "Taxılsız, soyasız, süni boya, ətir və GMO-suz — gündəlik rasion üçün təmiz tərkib. Avropa İttifaqında yüksək keyfiyyət standartlarına uyğun olaraq, diqqətlə seçilmiş sertifikatlı inqrediyentlərdən istehsal olunur.",
   "Sidik yollarına əlavə funksional dəstək tələb olunan bütün cinslərdən yetkin pişiklər üçün — xüsusilə az su içən pişiklərə. Tam rasionlu yemlə birlikdə verin."
  ],
  "feeding": "Yalnız əlavə qidalanma üçün. Balanslı rasion üçün tam rasionlu yemlə birlikdə verilməsi tövsiyə olunur. Pişiyin çəkisinə görə tövsiyə olunan miqdar: 1–2 kq — gündə 2–3 paket; 2–4 kq — 3–4 paket; 4 kq-dan çox — 4–5 paket. Təmiz, təzə su həmişə əlçatan olmalıdır. Miqdar tövsiyə xarakterlidir — fərdi ehtiyaclara görə tənzimləyin. Birbaşa günəş şüalarından qorunan sərin, quru yerdə saxlayın; açılmış paketi həmin gün istifadə edin.",
  "comp": "Toyuq bulyonu, toyuq 42 %, qurudulmuş mərcanı 4 %, tapioka nişastası, hidrolizə olunmuş balıq, sellüloza, pivə mayası, qızılbalıq yağı, minerallar, psillium qabığı 0,2 %, inulin (FOS mənbəyi), qurudulmuş Schizochytrium sp. yosunu 0,16 %, balıq kollageni 0,1 %."
 },
 "ru": {
  "full": [
   "NATURE’S PROTECTION SUPERIOR CARE Urinary кремовые функциональные лакомства для взрослых кошек с курицей и клюквой 4 × 15 г, предназначены только для дополнительного кормления.",
   "Основу рецептуры составляют курица (42 %), сушёная клюква (4 %), L-карнитин, таурин и DL-метионин, которые помогают поддерживать здоровую работу мочевыводящих путей, способствуют хорошему самочувствию и дают владельцу возможность ежедневно радовать питомца вкусным и полезным перекусом.",
   "Кремовая текстура позволяет давать лакомство прямо из пакетика – что особо удобно для поощрения во время дрессировки, укрепления эмоциональной связи, в путешествиях или при визите к ветеринару. Высокое содержание влаги (88 %) способствует оптимальному питьевому режиму, что особенно важно для кошек.",
   "Клюква (4 %) традиционно связана с поддержкой здоровья мочевыводящих путей, DL-метионин помогает поддерживать pH мочи, а сниженное содержание магния (0,01 %) учитывает потребности мочевыводящей системы кошек.",
   "Без зерновых, сои, искусственных красителей, ароматизаторов и ГМО – чистый состав для здорового ежедневного рациона. Произведено в Европейском союзе согласно самым высоким стандартам качества с использованием тщательно отобранных сертифицированных ингредиентов.",
   "Для взрослых кошек всех пород, которым нужна дополнительная функциональная поддержка мочевыводящих путей, — особенно для кошек, которые мало пьют. Давать вместе с полнорационным кормом."
  ],
  "feeding": "Предназначено только для дополнительного кормления. Рекомендуется давать вместе с полнорационным кормом для сбалансированного питания. Рекомендуемое количество в зависимости от веса кошки: 1–2 кг – 2–3 пакетика в день; 2–4 кг – 3–4 пакетика; свыше 4 кг – 4–5 пакетиков. У питомца всегда должна быть свежая и чистая вода. Количество является рекомендуемым – оно корректируется индивидуально согласно потребностям. Хранить в прохладном сухом месте, защищённом от прямых солнечных лучей; открытый пакетик использовать в тот же день.",
  "comp": "Куриный бульон, курица 42 %, сушёная клюква 4 %, тапиоковый крахмал, гидролизованная рыба, целлюлоза, пивные дрожжи, лососевое масло, минералы, шелуха семян псиллиума 0,2 %, инулин (источник FOS), сушёные водоросли Schizochytrium sp. 0,16 %, рыбный коллаген 0,1 %."
 },
 "en": {
  "full": [
   "Nature’s Protection Superior Care Urinary creamy functional snacks for adult cats with chicken and cranberries is a convenient creamy functional snack in 4 × 15 g sachets for supplementary feeding only.",
   "The recipe is built around chicken (42 %), dried cranberries (4 %), L-carnitine, taurine and DL-methionine. It helps support healthy urinary tract function, contributes to daily wellbeing and gives owners a chance to share a tasty, caring moment with their pet every day.",
   "The creamy texture allows the snack to be fed straight from the sachet — a convenient choice for training rewards, bonding moments, travel or vet visits. The high moisture content (88 %) contributes to daily fluid intake, which is especially important for cats.",
   "Cranberries (4 %) are traditionally associated with urinary tract support, DL-methionine helps support urine pH, and the reduced magnesium content (0.01 %) is adapted to cats’ urinary needs.",
   "Free of grains, soy, artificial colours, flavours and GMO — a clean-label choice for daily routines. Made in the European Union to high quality standards, using carefully selected, certified ingredients.",
   "For adult cats of all breeds that need extra functional support for the urinary tract — especially cats that drink little water. Feed alongside a complete food."
  ],
  "feeding": "For supplementary feeding only. Recommended to feed alongside a complete food to keep the diet balanced. Suggested amounts by cat weight: 1–2 kg — 2–3 sachets per day; 2–4 kg — 3–4 sachets; over 4 kg — 4–5 sachets. Clean, fresh water should be available at all times. Amounts are guidelines only — adjust to individual needs. Store in a cool, dry place away from direct sunlight; once opened, use the same day.",
  "comp": "Chicken broth, chicken 42 %, dried cranberries 4 %, tapioca starch, hydrolysed fish, cellulose, brewer’s yeast, salmon oil, minerals, psyllium husk 0.2 %, inulin (source of FOS), dried algae Schizochytrium sp. 0.16 %, fish collagen 0.1 %."
 }
};
FULL_DESC["dogs||BOOST · Soft chews||BOOST Microbiome Support"] = {
 "az": {
  "full": [
   "Bağırsaq mikrobiomu həzmdə, immunitetdə və ümumi sağlamlıqda əsas rol oynayır. Nature’s Protection BOOST Microbiome Support yumşaq çeynənən əlavələri bu həssas balansı hər gün qorumağa kömək etmək üçün hazırlanıb.",
   "Formulda bağırsaq mikroflorasının sabitliyini dəstəkləməyə kömək edən probiotik Bacillus velezensis var. MOS və FOS prebiotikləri faydalı bakteriyalar üçün qida mənbəyidir və onların fəallığını, həzmin ahəngini qorumağa kömək edir.",
   "L-qlutamin bağırsağın selikli qişasının funksiyasının qorunmasına və qida maddələrinin səmərəli mənimsənilməsinə töhfə verən vacib amin turşusudur. Çobanyastığı həzm sisteminə yumşaq təsiri ilə qiymətləndirilir, kətan toxumu və qızılbalıq yağı isə əlavə qidalı dəstək verir.",
   "Formuldakı klinoptilolit (Microzeogen®) daxili balansı dəstəkləməyə kömək edir.",
   "Yumşaq çeynənən forma əlavənin qəbulunu asan və stressiz edir, gündəlik dəstəyi sadə vərdişə çevirir.",
   "Bu, sadəcə əlavə deyil — itinizin özünü daha yüngül, rahat və enerji dolu hiss etməsinə kömək etmək üçün hazırlanmış gündəlik həzm dəstəyi sistemidir."
  ],
  "feeding": "Əlavə yem əsas yemləmələrin arasında verilə bilər. Tövsiyə olunan gündəlik dozanı aşmayın. Təzə içməli su həmişə əlçatan olmalıdır.\nTövsiyə olunan gündəlik miqdar:\n• 10 kq-a qədər – 1 tablet\n• 10–30 kq – 2 tablet\n• 30 kq-dan çox – 3 tablet",
  "comp": "İnaktivləşdirilmiş pivə mayası, kartof nişastası, bitki qliserini, qurudulmuş alma püresi, kartof lopaları, tapioka unu, təmizlənmiş kokos yağı, qızılbalıq yağı, hidrolizə olunmuş heyvan zülalları, mannan-oliqosaxaridlər (MOS), fruktooliqosaxaridlər (FOS), çobanyastığı tozu, kətan toxumu tozu."
 },
 "ru": {
  "full": [
   "Микробиом кишечника играет ключевую роль в пищеварении, иммунитете и общем здоровье питомца. Мягкие жевательные добавки Nature’s Protection BOOST Microbiome Support разработаны для ежедневной поддержки этого хрупкого баланса.",
   "В формуле используется пробиотик Bacillus velezensis, который помогает поддерживать микрофлору кишечника. Пребиотики MOS и FOS служат пищей для полезных бактерий, что способствует улучшению пищеварения.",
   "L-глутамин — аминокислота, которая способствует восстановлению слизистой кишечника и эффективному усвоению питательных веществ. Ромашка известна своим мягким воздействием на пищеварительную систему, а льняное семя и масло лосося обеспечивают дополнительную питательную поддержку.",
   "Клиноптилолит (Microzeogen®), входящий в состав добавки, помогает поддерживать внутренний баланс и общее здоровье питомца.",
   "Форма в виде мягких жевательных таблеток облегчает приём добавки и делает ежедневную поддержку простой и бесстрессовой процедурой.",
   "Это не просто добавка — это ежедневная система поддержания пищеварения, чтобы собака чувствовала себя лучше и была полна энергии."
  ],
  "feeding": "Давать между основными кормлениями. Не превышать рекомендуемую суточную дозу. У питомца всегда должен быть доступ к чистой воде.\nРекомендуемая суточная доза:\n• До 10 кг – 1 мягкая жевательная таблетка\n• 10–30 кг – 2 мягкие жевательные таблетки\n• Свыше 30 кг – 3 мягкие жевательные таблетки",
  "comp": "Инактивированные пивные дрожжи, картофельный крахмал, растительный глицерин, сушёная яблочная масса, картофельные хлопья, мука тапиоки, рафинированное кокосовое масло, лососевое масло, гидролизованные животные белки, маннан-олигосахариды (MOS), фруктоолигосахариды (FOS), порошок ромашки, порошок льняного семени."
 },
 "en": {
  "full": [
   "The gut microbiome plays a key role in digestion, immunity and overall health. Nature’s Protection BOOST Microbiome Support soft chew supplements are designed to help maintain this delicate balance every day.",
   "The formula includes the probiotic Bacillus velezensis, which helps support a stable intestinal microflora. Prebiotics MOS and FOS act as a source of nourishment for beneficial bacteria, helping maintain their activity and digestive harmony.",
   "L-glutamine is an important amino acid that contributes to the maintenance of intestinal lining function and efficient nutrient absorption. Chamomile is valued for its gentle effect on the digestive system, while linseed and salmon oil provide additional nutritional support.",
   "Clinoptilolite (Microzeogen®) included in the formula helps support internal balance.",
   "The soft chew format makes supplementation easy and stress-free, turning daily support into a simple routine.",
   "This is more than a supplement – it is a daily digestive support system designed to help your dog feel lighter, more comfortable and full of energy."
  ],
  "feeding": "Give between regular meals. Do not exceed the recommended daily amount. Fresh, clean water should always be available.\nRecommended daily amount:\n• Up to 10 kg – 1 soft chew\n• 10–30 kg – 2 soft chews\n• Over 30 kg – 3 soft chews",
  "comp": "Inactivated brewer’s yeast, potato starch, vegetable glycerin, dried apple pulp, potato flakes, tapioca flour, refined coconut oil, salmon oil, hydrolysed animal proteins, mannan-oligosaccharides (MOS), fructooligosaccharides (FOS), chamomile powder, linseed powder."
 }
};
FULL_DESC["dogs||Superior Care · Snacks||White Dogs — Hypoallergenic & Digestive Care"] = {
 "az": {
  "full": [
   "Nature’s Protection Superior Care White Dogs Grain Free Hypoallergenic & Digestive Care – ağ və ya açıq rəngli tükü olan bütün cinslərdən yetkin itlər üçün qızılbalıqla hazırlanmış ən yüksək keyfiyyətli qəlyanaltı-əlavələrdir; ev heyvanının ümumi rifahı və həzminin dəstəklənməsi üçün yaradılıb. Bu, itinizə sevginizi göstərmək və eyni zamanda onu vacib vitamin, mineral, prebiotik və probiotiklərin gündəlik dozası ilə təmin etmək üçün mükəmməl üsuldur.",
   "Qəlyanaltıların tərkibində Tear Stains Off formulu var – diqqətlə seçilmiş amin turşuları kompleksi və tam balanslaşdırılmış inqrediyentlər gözlərin, ağzın, pəncələrin və bədənin digər hissələrinin ətrafındakı qəhvəyi göz yaşı ləkələri ilə mübarizəyə kömək edə bilər. Protein mənbəyi tərkibdə birinci inqrediyentdir. Əsas protein mənbəyi qızılbalıqdır – yüksək keyfiyyətli, asan həzm olunan proteinin yaxşı mənbəyi olub Omeqa-3 yağ turşuları, vitaminlər və minerallarla zəngindir və hipoallergen protein mənbəyi hesab olunur; bundan əlavə, qızılbalıq yüksək dad cəlbediciliyi ilə tanınır.",
   "Tərkibdəki probiotik və prebiotiklər qidanın rahat parçalanmasına və enerjiyə çevrilməsinə kömək edə bilər; təbii noxud lifi və inulin həzm sisteminin yaxşı işləməsinə töhfə verir. Dəniz yosunu A, C, K və B6 vitaminlərinin, həmçinin kalsium, kalium, mis, yod və manqanın dəyərli təbii mənbəyidir və diş ərpinin və daşının əmələ gəlməsinin qarşısını alaraq ağız boşluğunun gigiyenasını qorumağa kömək edir.",
   "Bu funksional qəlyanaltılar adi ləzzətlərdən daha nəm və yumşaq teksturaya malikdir; nəm məhsullarda təbii aroma daha yaxşı açılır, buna görə də onları hətta ən seçici ev heyvanları da sevir. Qəlyanaltılar MicroZeoGen – vulkanik mənşəli təbii klinoptilolit ilə zənginləşdirilib: o, toksinlərin ev heyvanının orqanizmindən çıxarılmasına kömək edir ki, qida maddələri, vitaminlər və minerallar səmərəli mənimsənilsin. Qəlyanaltıların tərkibində allergik reaksiyalara səbəb ola bilən dənli mənşəli inqrediyentlər, qarğıdalı və soya məhsulları yoxdur.",
   "Nature’s Protection Superior Care – innovativ inqrediyentləri və ev heyvanlarının sağlam qidalanmasında ən yeni texnologiyaları ilə tanınan super premium sinifli qəlyanaltı-əlavələr xəttidir; qəlyanaltıların tərkibində yalnız ən yüksək keyfiyyətli inqrediyentlər və protein mənbələri var. Rahat, asan açılan qablaşdırmada 110 q ətirli qəlyanaltı var. Aİ-də istehsal olunub."
  ],
  "feeding": "Gündəlik doza havanın temperaturundan, ev heyvanının həyat tərzindən, temperamentindən və aktivliyindən asılı olaraq dəyişə bilər. Təmiz, təzə su həmişə əlçatan olmalıdır. Bədən çəkisinə görə tövsiyə olunan gündəlik norma: 1–5 kq – 1 əd.; 5–10 kq – 1–2 əd.; 10–15 kq – 2–3 əd.; 15–20 kq – 3–4 əd.; 20–30 kq – 4–6 əd.; 30–40 kq – 6–7 əd.",
  "comp": "qızılbalıq min. 24 % (qurudulmuş və narın üyüdülmüş), qurudulmuş kartof pulpası, əvvəlcədən jelatinləşdirilmiş kartof nişastası, hidroliz olunmuş lələk unu, dəniz yosunu Ascophyllum nodosum, sorbit, qliserin, qlükoza şərbəti, noxud lifi, dinamik mikronlaşdırılmış klinoptilolit (1 %), xitozamin (su heyvanlarından) (1 %), fruktooliqosaxaridlər (FOS) (0,9 %), yaşıl çay ekstraktı (0,5 %), qlükozamin (500 mq/kq), xondroitin sulfat (250 mq/kq), qurudulmuş yosun Schizochytrium sp."
 },
 "ru": {
  "full": [
   "«Nature’s Protection Superior Care White Dogs Grain Free Hypoallergenic & Digestive Care» — пищевые добавки-лакомства с лососем высочайшего качества для взрослых собак всех пород с белой или светлой шерстью, созданные для общего благополучия питомца и поддержки пищеварения. Это прекрасный способ проявить любовь к собаке и одновременно обеспечить её суточной дозой необходимых витаминов, минералов, пребиотиков и пробиотиков.",
   "Лакомства содержат формулу Tear Stains Off — тщательно подобранный комплекс аминокислот и полностью сбалансированные ингредиенты, которые помогают бороться с коричневыми пятнами от слёз вокруг глаз, пасти, на лапах и других частях тела. Источник белка — первый ингредиент в составе. Основной источник белка — лосось: хороший источник высококачественного легкоусвояемого белка, богатый жирными кислотами Омега-3, витаминами и минералами и считающийся гипоаллергенным источником белка; кроме того, лосось известен своей высокой вкусовой привлекательностью.",
   "Пробиотики и пребиотики в составе помогают лёгкому расщеплению пищи и её превращению в энергию, а натуральная гороховая клетчатка и инулин способствуют хорошей работе пищеварительной системы. Морские водоросли — ценный природный источник витаминов A, C, K и B6, а также кальция, калия, меди, йода и марганца; они помогают поддерживать гигиену полости рта, предотвращая образование зубного налёта и камня.",
   "Эти функциональные лакомства имеют более влажную и мягкую текстуру, чем обычные; во влажных продуктах сильнее раскрывается натуральный аромат, поэтому они нравятся даже самым привередливым питомцам. Лакомства обогащены MicroZeoGen — природным клиноптилолитом вулканического происхождения: он помогает выводить токсины из организма питомца, чтобы питательные вещества, витамины и минералы эффективно усваивались. Лакомства не содержат ингредиентов зернового происхождения, кукурузы и сои, способных вызывать аллергические реакции.",
   "Nature’s Protection Superior Care — линейка лакомств класса супер-премиум, известная инновационными ингредиентами и новейшими технологиями в здоровом питании домашних животных; в составе лакомств — только источники белка и ингредиенты высочайшего качества. Удобная, легко открывающаяся упаковка содержит 110 г ароматных лакомств. Произведено в ЕС."
  ],
  "feeding": "Суточная доза может варьироваться в зависимости от температуры воздуха, образа жизни, темперамента и активности питомца. У питомца всегда должен быть доступ к чистой свежей воде. Рекомендуемая суточная норма в зависимости от массы тела: 1–5 кг – 1 шт.; 5–10 кг – 1–2 шт.; 10–15 кг – 2–3 шт.; 15–20 кг – 3–4 шт.; 20–30 кг – 4–6 шт.; 30–40 кг – 6–7 шт.",
  "comp": "лосось мин. 24 % (высушенный и мелко измельчённый), сушёная картофельная мякоть, предварительно желатинизированный картофельный крахмал, гидролизованная перьевая мука, морские водоросли Ascophyllum nodosum, сорбит, глицерин, глюкозный сироп, гороховая клетчатка, динамически микронизированный клиноптилолит (1 %), хитозамин (из водных животных) (1 %), фруктоолигосахариды (ФОС) (0,9 %), экстракт зелёного чая (0,5 %), глюкозамин (500 мг/кг), хондроитинсульфат (250 мг/кг), сушёные водоросли Schizochytrium sp."
 },
 "en": {
  "full": [
   "Nature’s Protection Superior Care White Dogs Grain Free Hypoallergenic & Digestive Care supplemental snacks are the highest quality feed supplement designed for adult dogs of all breeds with a white or light coat, for the pet’s overall well-being and digestive care support. They are a perfect way to show love for your dog and at the same time provide the daily dose of essential vitamins, minerals, prebiotics and probiotics.",
   "The snacks contain the Tear Stains Off formula – a carefully selected amino acid complex and fully balanced ingredients that may help fight brown tear stains around the eyes, mouth, paws and other parts of the body. The protein source is the first ingredient in the composition. The main source of protein is salmon – a good source of high-quality, easily digestible protein, rich in omega-3 fatty acids, vitamins and minerals and considered a hypoallergenic protein source; salmon is also known as a highly palatable protein source.",
   "The composition contains probiotics and prebiotics that may help ensure the smooth breakdown of food and its conversion into energy; natural pea fibre and inulin contribute to the good functioning of the digestive system. Seaweed is a valuable natural source of vitamins A, C, K and B6, as well as calcium, potassium, copper, iodine and manganese, and helps maintain oral hygiene by preventing the formation of plaque and tartar.",
   "These functional snacks have a wetter and softer texture than ordinary treats; wetter products reveal a more natural aroma, which makes them a favourite even of the pickiest pets. The snacks are enriched with MicroZeoGen – clinoptilolite of volcanic origin from nature: it helps remove toxins from the pet’s body, so that nutrients, vitamins and minerals are absorbed efficiently. The supplemental snacks do not contain ingredients of grain origin, corn or soy products that can cause allergic reactions.",
   "Nature’s Protection Superior Care is a Super Premium line of supplemental snacks known for innovative ingredients and the newest technologies in healthy pet nutrition; the snacks contain only the highest quality ingredients and protein sources. The convenient, easy-to-open pack holds 110 g of tasty snacks. Made in the EU."
  ],
  "feeding": "The daily dose may vary according to the outdoor temperature and the pet’s lifestyle, temperament and activity. Clean, fresh water should be available at all times. Recommended daily amount by body weight: 1–5 kg – 1 piece; 5–10 kg – 1–2 pieces; 10–15 kg – 2–3 pieces; 15–20 kg – 3–4 pieces; 20–30 kg – 4–6 pieces; 30–40 kg – 6–7 pieces.",
  "comp": "salmon min. 24 % (dried and finely ground), dried potato pulp, pregelatinised potato starch, hydrolysed feather meal, seaweed Ascophyllum nodosum, sorbitol, glycerine, glucose syrup, pea fibre, dynamic micronized clinoptilolite (1 %), chitosamine (from aquatic animals) (1 %), fructooligosaccharides (FOS) (0.9 %), green tea extract (0.5 %), glucosamine (500 mg/kg), chondroitin sulphate (250 mg/kg), dried algae Schizochytrium sp."
 }
};
