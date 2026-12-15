// ===== Каталог брендов Araton / Tauro Pro Line / Misoko (3 языка) =====
// Названия и описания взяты с упаковок (фото в assets/products).
const BRANDS_EXTRA = {
  "araton": [
    {
      group: { az: "İtlər üçün quru qida", ru: "Сухой корм для собак", en: "Dry food for dogs" },
      species: "dogs",
      items: [
        { img: "assets/products/art-dog-lamb.webp",
          az: { cat: "Adult · Bütün cinslər", name: "Adult Lamb", desc: "Bütün cins yetkin itlər üçün quzu əti ilə tam rasion; sağlam dəri və parlaq tük üçün, 65% heyvani protein.", tags: ["Quzu", "Adult"] },
          ru: { cat: "Adult · Все породы", name: "Adult Lamb", desc: "Полнорационный корм с ягнёнком для взрослых собак всех пород; для здоровой кожи и блестящей шерсти, 65% животного белка.", tags: ["Ягнёнок", "Adult"] },
          en: { cat: "Adult · All breeds", name: "Adult Lamb", desc: "Complete lamb food for adult dogs of all breeds; for healthy skin and a shiny coat, 65% animal protein.", tags: ["Lamb", "Adult"] } },
        { img: "assets/products/art-dog-poultry.webp",
          az: { cat: "Adult · Bütün cinslər", name: "Adult Poultry", desc: "Bütün cins yetkin itlər üçün quş əti ilə tam rasion; sağlam dəri və tük üçün.", tags: ["Quş əti", "Adult"] },
          ru: { cat: "Adult · Все породы", name: "Adult Poultry", desc: "Полнорационный корм с птицей для взрослых собак всех пород; для здоровой кожи и шерсти.", tags: ["Птица", "Adult"] },
          en: { cat: "Adult · All breeds", name: "Adult Poultry", desc: "Complete poultry food for adult dogs of all breeds; for healthy skin and coat.", tags: ["Poultry", "Adult"] } },
        { img: "assets/products/art-dog-active.webp",
          az: { cat: "Adult · Bütün cinslər", name: "Adult Active", desc: "Aktiv və idmançı yetkin itlər üçün yüksək enerjili qida; otlarla (kəklikotu, adaçayı, cəfəri, qantəpər), yüksək heyvani protein.", tags: ["Active", "Yüksək enerji"] },
          ru: { cat: "Adult · Все породы", name: "Adult Active", desc: "Высокоэнергетический корм для активных и рабочих взрослых собак; с травами (тимьян, шалфей, петрушка, орегано), высокое содержание животного белка.", tags: ["Active", "Высокая энергия"] },
          en: { cat: "Adult · All breeds", name: "Adult Active", desc: "High-energy food for active and athletic adult dogs; powered by herbs (thyme, sage, parsley, oregano), high animal protein.", tags: ["Active", "High energy"] } },
        { img: "assets/products/art-dog-junior.webp", baby: true,
          az: { cat: "Junior · <1 yaş", name: "Junior Poultry", desc: "Bütün cins böyüyən bala itlər üçün qida; sağlam böyümə üçün, 58% heyvani protein.", tags: ["Junior", "<1 yaş"] },
          ru: { cat: "Junior · <1 года", name: "Junior Poultry", desc: "Корм для растущих щенков всех пород; для здорового роста, 58% животного белка.", tags: ["Junior", "<1 года"] },
          en: { cat: "Junior · <1 year", name: "Junior Poultry", desc: "Food for growing puppies of all breeds; for healthy growth, 58% animal protein.", tags: ["Junior", "<1 year"] } },
        { img: "assets/products/art-dog-junior-lamb.webp", baby: true,
          az: { cat: "Junior · <1 yaş", name: "Junior Lamb", desc: "Bütün cins böyüyən bala itlər üçün quzu əti ilə qida; optimal böyümə və həssas həzm üçün.", tags: ["Junior", "Quzu"] },
          ru: { cat: "Junior · <1 года", name: "Junior Lamb", desc: "Корм с ягнёнком для растущих щенков всех пород; для оптимального роста и чувствительного пищеварения.", tags: ["Junior", "Ягнёнок"] },
          en: { cat: "Junior · <1 year", name: "Junior Lamb", desc: "Lamb food for growing puppies of all breeds; for optimal growth and sensitive digestion.", tags: ["Junior", "Lamb"] } },
        { img: "assets/products/art-dog-maxi.webp",
          az: { cat: "Adult · İri cinslər", name: "Adult Maxi", desc: "İri cins (25–80 kq) yetkin itlər üçün tam rasion.", tags: ["Maxi", "25–80 kq"] },
          ru: { cat: "Adult · Крупные породы", name: "Adult Maxi", desc: "Полнорационный корм для взрослых собак крупных пород (25–80 кг).", tags: ["Maxi", "25–80 кг"] },
          en: { cat: "Adult · Large breeds", name: "Adult Maxi", desc: "Complete food for adult large-breed dogs (25–80 kg).", tags: ["Maxi", "25–80 kg"] } }
      ]
    },
    {
      group: { az: "Pişiklər üçün quru qida", ru: "Сухой корм для кошек", en: "Dry food for cats" },
      species: "cats",
      items: [
        { img: "assets/products/art-cat-salmon.webp",
          az: { cat: "Adult · Bütün cinslər", name: "Salmon", desc: "Bütün cins yetkin pişiklər üçün qızılbalıqlı qida; 87% ət tərkibi.", tags: ["Qızılbalıq", "Adult"] },
          ru: { cat: "Adult · Все породы", name: "Salmon", desc: "Корм с лососем для взрослых кошек всех пород; 87% мясных ингредиентов.", tags: ["Лосось", "Adult"] },
          en: { cat: "Adult · All breeds", name: "Salmon", desc: "Salmon food for adult cats of all breeds; 87% meat content.", tags: ["Salmon", "Adult"] } },
        { img: "assets/products/art-cat-outdoor.webp",
          az: { cat: "Adult · Bütün cinslər", name: "Outdoor", desc: "Aktiv, çöldə gəzən pişiklər üçün enerjili qida; 87% ət tərkibi.", tags: ["Outdoor", "Aktiv"] },
          ru: { cat: "Adult · Все породы", name: "Outdoor", desc: "Энергетический корм для активных, гуляющих на улице кошек; 87% мясных ингредиентов.", tags: ["Outdoor", "Активные"] },
          en: { cat: "Adult · All breeds", name: "Outdoor", desc: "Energy food for active, outdoor cats; 87% meat content.", tags: ["Outdoor", "Active"] } },
        { img: "assets/products/art-cat-sterilised.webp",
          az: { cat: "Adult · Bütün cinslər", name: "Sterilised", desc: "Sterilizə olunmuş yetkin pişiklər üçün ideal çəki formulası; 47% heyvani protein.", tags: ["Sterilised", "İdeal çəki"] },
          ru: { cat: "Adult · Все породы", name: "Sterilised", desc: "Формула идеального веса для стерилизованных взрослых кошек; 47% животного белка.", tags: ["Sterilised", "Идеальный вес"] },
          en: { cat: "Adult · All breeds", name: "Sterilised", desc: "Ideal-weight formula for sterilised adult cats; 47% animal protein.", tags: ["Sterilised", "Ideal weight"] } },
        { img: "assets/products/art-cat-kitten.webp", baby: true,
          az: { cat: "Kitten · <1 yaş", name: "Kitten", desc: "Bütün cins böyüyən balaca pişiklər üçün qida.", tags: ["Kitten", "<1 yaş"] },
          ru: { cat: "Kitten · <1 года", name: "Kitten", desc: "Корм для растущих котят всех пород.", tags: ["Kitten", "<1 года"] },
          en: { cat: "Kitten · <1 year", name: "Kitten", desc: "Food for growing kittens of all breeds.", tags: ["Kitten", "<1 year"] } }
      ]
    },
    {
      group: { az: "İtlər üçün yaş qida (paket)", ru: "Влажный корм для собак (паучи)", en: "Wet food for dogs (pouches)" },
      species: "dogs",
      items: [
        { img: "assets/products/art-dog-pouch-lamb.webp", baby: true,
          az: { cat: "Junior · Bütün cinslər", name: "Lamb & Rabbit", desc: "Bala itlər üçün quzu və dovşan əti ilə paket; sousda şirəli ət parçaları, 92% heyvani protein, 85 q.", tags: ["Quzu", "Dovşan", "Junior"] },
          ru: { cat: "Junior · Все породы", name: "Lamb & Rabbit", desc: "Пауч с ягнёнком и кроликом для щенков; сочные кусочки мяса в соусе, 92% животного белка, 85 г.", tags: ["Ягнёнок", "Кролик", "Junior"] },
          en: { cat: "Junior · All breeds", name: "Lamb & Rabbit", desc: "Lamb and rabbit pouch for puppies; juicy meaty chunks in gravy, 92% animal protein, 85 g.", tags: ["Lamb", "Rabbit", "Junior"] } },
        { img: "assets/products/art-dog-pouch-beef.webp",
          az: { cat: "Adult · Bütün cinslər", name: "Beef & Rabbit", desc: "Yetkin itlər üçün mal və dovşan əti ilə paket; sousda şirəli ət parçaları, 93% heyvani protein, 85 q.", tags: ["Mal əti", "Dovşan", "Adult"] },
          ru: { cat: "Adult · Все породы", name: "Beef & Rabbit", desc: "Пауч с говядиной и кроликом для взрослых собак; сочные кусочки мяса в соусе, 93% животного белка, 85 г.", tags: ["Говядина", "Кролик", "Adult"] },
          en: { cat: "Adult · All breeds", name: "Beef & Rabbit", desc: "Beef and rabbit pouch for adult dogs; juicy meaty chunks in gravy, 93% animal protein, 85 g.", tags: ["Beef", "Rabbit", "Adult"] } },
        { img: "assets/products/art-dog-pouch-poultry.webp",
          az: { cat: "Adult · Bütün cinslər", name: "Poultry & Rabbit", desc: "Yetkin itlər üçün quş və dovşan əti ilə paket; sousda şirəli ət parçaları, 93% heyvani protein, 85 q.", tags: ["Quş əti", "Dovşan", "Adult"] },
          ru: { cat: "Adult · Все породы", name: "Poultry & Rabbit", desc: "Пауч с птицей и кроликом для взрослых собак; сочные кусочки мяса в соусе, 93% животного белка, 85 г.", tags: ["Птица", "Кролик", "Adult"] },
          en: { cat: "Adult · All breeds", name: "Poultry & Rabbit", desc: "Poultry and rabbit pouch for adult dogs; juicy meaty chunks in gravy, 93% animal protein, 85 g.", tags: ["Poultry", "Rabbit", "Adult"] } }
      ]
    },
    {
      group: { az: "Pişiklər üçün yaş qida (paket)", ru: "Влажный корм для кошек (паучи)", en: "Wet food for cats (pouches)" },
      species: "cats",
      items: [
        { img: "assets/products/art-cat-pouch-salmon.webp",
          az: { cat: "Adult · Bütün cinslər", name: "Salmon & Chicken", desc: "Yetkin pişiklər üçün qızılbalıq və toyuq ilə paket; sousda şirəli ət parçaları, 93% heyvani protein, 85 q.", tags: ["Qızılbalıq", "Toyuq", "Adult"] },
          ru: { cat: "Adult · Все породы", name: "Salmon & Chicken", desc: "Пауч с лососем и курицей для взрослых кошек; сочные кусочки мяса в соусе, 93% животного белка, 85 г.", tags: ["Лосось", "Курица", "Adult"] },
          en: { cat: "Adult · All breeds", name: "Salmon & Chicken", desc: "Salmon and chicken pouch for adult cats; juicy meaty chunks in gravy, 93% animal protein, 85 g.", tags: ["Salmon", "Chicken", "Adult"] } },
        { img: "assets/products/art-cat-pouch-beef.webp",
          az: { cat: "Adult · Bütün cinslər", name: "Beef & Chicken", desc: "Yetkin pişiklər üçün mal və toyuq əti ilə paket; sousda şirəli ət parçaları, 93% heyvani protein, 85 q.", tags: ["Mal əti", "Toyuq", "Adult"] },
          ru: { cat: "Adult · Все породы", name: "Beef & Chicken", desc: "Пауч с говядиной и курицей для взрослых кошек; сочные кусочки мяса в соусе, 93% животного белка, 85 г.", tags: ["Говядина", "Курица", "Adult"] },
          en: { cat: "Adult · All breeds", name: "Beef & Chicken", desc: "Beef and chicken pouch for adult cats; juicy meaty chunks in gravy, 93% animal protein, 85 g.", tags: ["Beef", "Chicken", "Adult"] } },
        { img: "assets/products/art-cat-pouch-turkey.webp",
          az: { cat: "Adult · Sterilised", name: "Sterilised — Turkey & Chicken", desc: "Sterilizə olunmuş yetkin pişiklər üçün hinduşka və toyuq ilə paket; sousda şirəli ət parçaları, 93% heyvani protein, 85 q.", tags: ["Hinduşka", "Toyuq", "Sterilised"] },
          ru: { cat: "Adult · Sterilised", name: "Sterilised — Turkey & Chicken", desc: "Пауч с индейкой и курицей для стерилизованных взрослых кошек; сочные кусочки мяса в соусе, 93% животного белка, 85 г.", tags: ["Индейка", "Курица", "Sterilised"] },
          en: { cat: "Adult · Sterilised", name: "Sterilised — Turkey & Chicken", desc: "Turkey and chicken pouch for sterilised adult cats; juicy meaty chunks in gravy, 93% animal protein, 85 g.", tags: ["Turkey", "Chicken", "Sterilised"] } }
      ]
    }
  ],

  "tpl": [
    {
      "group": {
        "az": "Volume Boost — həcm",
        "ru": "Volume Boost — объём",
        "en": "Volume Boost — volume"
      },
      "species": "both",
      "items": [
        {
          "img": "assets/products/tpl-un-volume.webp",
          "az": {
            "cat": "Şampun",
            "name": "Volume Boost Shampoo",
            "desc": "Hər növ tükə heyrətamiz həcm verən şampun; buğda proteini və qliserinlə. 90% təbii.",
            "tags": [
              "Şampun",
              "Həcm"
            ]
          },
          "ru": {
            "cat": "Шампунь",
            "name": "Volume Boost Shampoo",
            "desc": "Шампунь, придающий потрясающий объём любому типу шерсти; с пшеничным протеином и глицерином. 90% натуральных компонентов.",
            "tags": [
              "Шампунь",
              "Объём"
            ]
          },
          "en": {
            "cat": "Shampoo",
            "name": "Volume Boost Shampoo",
            "desc": "Shampoo that adds astonishing volume to any kind of coat; with wheat protein and glycerin. 90% natural.",
            "tags": [
              "Shampoo",
              "Volume"
            ]
          }
        },
        {
          "img": "assets/products/tpl-un-volume-leavein.webp",
          "az": {
            "cat": "Kondisioner · Step 3",
            "name": "Volume Boost Leave-in Conditioner",
            "desc": "Bütün tük tipləri üçün yuyulmayan həcm verən kondisioner; buğda proteini və pantenol ilə hər tük tipinə heyrətamiz sıxlıq verir. 97% təbii.",
            "tags": [
              "Kondisioner",
              "Həcm"
            ]
          },
          "ru": {
            "cat": "Кондиционер · Step 3",
            "name": "Volume Boost Leave-in Conditioner",
            "desc": "Несмываемый кондиционер для объёма для всех типов шерсти; с пшеничным протеином и пантенолом придаёт потрясающую густоту любой шерсти. 97% натуральных компонентов.",
            "tags": [
              "Кондиционер",
              "Объём"
            ]
          },
          "en": {
            "cat": "Conditioner · Step 3",
            "name": "Volume Boost Leave-in Conditioner",
            "desc": "Leave-in volume conditioner for all coat types; with wheat protein and panthenol it adds astonishing density to any kind of coat. 97% natural.",
            "tags": [
              "Conditioner",
              "Volume"
            ]
          }
        }
      ]
    },
    {
      "group": {
        "az": "Dolaşıqlaşmağa qarşı vasitə",
        "ru": "Средство от колтунов",
        "en": "Anti-mat & detangling"
      },
      "species": "both",
      "items": [
        {
          "img": "assets/products/tpl-un-detangling.webp",
          "az": {
            "cat": "Kondisioner · Dolaşıqlaşmağa qarşı",
            "name": "Detangling Leave-in Conditioner",
            "desc": "Dolaşıqlaşmağa (dolaşıq tüklərə) qarşı vasitə — bütün tük tipləri üçün yuyulmayan kondisioner; keratin və günəbaxan ekstraktı ilə tükü açır, daranmanı asanlaşdırır və nəmi saxlayır. 97% təbii.",
            "tags": [
              "Dolaşıqlaşmağa qarşı",
              "Yuyulmayan"
            ]
          },
          "ru": {
            "cat": "Кондиционер · От колтунов",
            "name": "Detangling Leave-in Conditioner",
            "desc": "Средство от колтунов — несмываемый кондиционер для всех типов шерсти; с кератином и экстрактом подсолнечника распутывает шерсть, облегчает расчёсывание и удерживает влагу. 97% натуральных компонентов.",
            "tags": [
              "От колтунов",
              "Несмываемый"
            ]
          },
          "en": {
            "cat": "Conditioner · Anti-mat",
            "name": "Detangling Leave-in Conditioner",
            "desc": "Anti-mat detangler — leave-in conditioner for all coat types; with keratin and sunflower seed extract it detangles the coat, eases combing and retains moisture. 97% natural.",
            "tags": [
              "Anti-mat",
              "Leave-in"
            ]
          }
        }
      ]
    },
    {
      "group": {
        "az": "Pəncə və burun balzamları",
        "ru": "Бальзамы для лап и носа",
        "en": "Paw & nose balms"
      },
      "species": "both",
      "items": [
        {
          "img": "assets/products/tpl-pn-pawbalm.webp",
          "az": {
            "cat": "Balzam",
            "name": "Paw & Nose Balm",
            "desc": "Pəncə və burun üçün nəmləndirici balzam; şirin badam yağı, hindqozu və sidr ağacı ilə. Pure Nature.",
            "tags": [
              "Pəncə",
              "Burun",
              "Nəmləndirmə"
            ]
          },
          "ru": {
            "cat": "Бальзам",
            "name": "Paw & Nose Balm",
            "desc": "Увлажняющий бальзам для лап и носа; со сладким миндальным маслом, кокосом и кедром. Pure Nature.",
            "tags": [
              "Лапы",
              "Нос",
              "Увлажнение"
            ]
          },
          "en": {
            "cat": "Balm",
            "name": "Paw & Nose Balm",
            "desc": "Hydrating balm for paws and nose; with sweet almond oil, coconut and cedarwood. Pure Nature.",
            "tags": [
              "Paw",
              "Nose",
              "Hydration"
            ]
          }
        },
        {
          "img": "assets/products/tpl-pn-pawbalm-repair.webp",
          "az": {
            "cat": "Balzam",
            "name": "Paw Balm — Repairs & Protects",
            "desc": "Pəncələri bərpa edən və qoruyan balzam; şirin badam yağı, aloe və lavanda ilə. Pure Nature.",
            "tags": [
              "Pəncə",
              "Bərpa"
            ]
          },
          "ru": {
            "cat": "Бальзам",
            "name": "Paw Balm — Repairs & Protects",
            "desc": "Бальзам для лап, который восстанавливает и защищает; со сладким миндальным маслом, алоэ и лавандой. Pure Nature.",
            "tags": [
              "Лапы",
              "Защита"
            ]
          },
          "en": {
            "cat": "Balm",
            "name": "Paw Balm — Repairs & Protects",
            "desc": "Paw balm that repairs and protects; with sweet almond oil, aloe and lavender. Pure Nature.",
            "tags": [
              "Paw",
              "Repair"
            ]
          }
        },
        {
          "img": "assets/products/tpl-pn-pawbalm-nourish.webp",
          "az": {
            "cat": "Balzam",
            "name": "Paw Balm — Nourishes & Restores",
            "desc": "Pəncələri qidalandıran və bərpa edən balzam; aloe, çətənə yağı və may chang ilə. Pure Nature.",
            "tags": [
              "Pəncə",
              "Qidalandırma"
            ]
          },
          "ru": {
            "cat": "Бальзам",
            "name": "Paw Balm — Nourishes & Restores",
            "desc": "Бальзам для лап, который питает и восстанавливает; с алоэ, конопляным маслом и may chang. Pure Nature.",
            "tags": [
              "Лапы",
              "Питание"
            ]
          },
          "en": {
            "cat": "Balm",
            "name": "Paw Balm — Nourishes & Restores",
            "desc": "Paw balm that nourishes and restores; with aloe, hemp oil and may chang. Pure Nature.",
            "tags": [
              "Paw",
              "Nourish"
            ]
          }
        }
      ]
    },
    {
      "group": {
        "az": "Gündəlik qulluq",
        "ru": "Ежедневный уход",
        "en": "Daily care"
      },
      "species": "both",
      "items": [
        {
          "img": "assets/products/tpl-un-eyeear.webp",
          "az": {
            "cat": "Göz və qulaq baxımı",
            "name": "Pure Mist Pro — Eye & Ear Care",
            "desc": "Göz və qulaqların gündəlik gigiyenası üçün damcı uclu Ultra Natural Care vasitəsi: altı mineralla ionlaşdırılmış qələvi su (pH 11), kimyəvi əlavələr yoxdur. İt və pişiklər üçün, 150 ml.",
            "tags": [
              "Gözlər",
              "Qulaqlar",
              "Gündəlik"
            ],
            "full": [
              "Ev heyvanlarının göz və qulaqlarının gündəlik gigiyenası üçün vasitə. Əsası altı ionlu ionlaşdırılmış qələvi sudur (pH 11): kalsium, maqnezium, bikarbonat, xlorid, sulfat və natrium. Bu ionlar suyun təbii mineral tərkibini təşkil edir; əlavə kimyəvi maddələr istifadə olunmur.",
              "Göz qapaqları nahiyəsini, gözətrafı tükləri və qulaq seyvanının xarici hissəsini təmizləyir. İt, pişik və digər heyvanlarda müntəzəm istifadə üçün uyğundur.",
              "Bu, gigiyena vasitəsidir, müalicə üçün nəzərdə tutulmayıb."
            ],
            "sections": [
              {
                "title": "İstifadə qaydası",
                "list": [
                  "Birbaşa və ya pambıq disk, yaxud yumşaq cuna ilə tətbiq edin — vəziyyətə və heyvanın rahatlığına görə.",
                  "Gözlər: çirkin yayılmaması üçün xarici küncdən daxili küncə doğru silin.",
                  "Qulaqlar: yalnız qulağın xarici hissəsi və qulaq kanalının görünən hissəsi."
                ]
              }
            ]
          },
          "ru": {
            "cat": "Уход за глазами и ушами",
            "name": "Pure Mist Pro — Eye & Ear Care",
            "desc": "Средство Ultra Natural Care с носиком-капельницей для ежедневной гигиены глаз и ушей: ионизированная щелочная вода (pH 11) с шестью минералами, без химических добавок. Для собак и кошек, 150 мл.",
            "tags": [
              "Глаза",
              "Уши",
              "Ежедневно"
            ],
            "full": [
              "Средство для ежедневной гигиены глаз и ушей питомцев. Основа — ионизированная щелочная вода (pH 11) с шестью ионами: кальций, магний, бикарбонат, хлорид, сульфат и натрий. Они образуют природный минеральный состав воды; дополнительные химические добавки не используются.",
              "Очищает область век, шерсть вокруг глаз и наружную часть ушной раковины. Подходит для регулярного применения у собак, кошек и других животных.",
              "Это гигиеническое средство, оно не предназначено для лечения."
            ],
            "sections": [
              {
                "title": "Как применять",
                "list": [
                  "Наносите напрямую или ватным диском либо мягкой марлей — в зависимости от ситуации и комфорта питомца.",
                  "Глаза: протирайте от внешнего угла к внутреннему, чтобы не разносить загрязнения.",
                  "Уши: только наружная часть уха и видимая часть слухового прохода."
                ]
              }
            ]
          },
          "en": {
            "cat": "Eye & ear care",
            "name": "Pure Mist Pro — Eye & Ear Care",
            "desc": "Ultra Natural Care solution with a dropper tip for daily eye and ear hygiene: ionised alkaline water (pH 11) with six minerals, no added chemicals. For dogs and cats, 150 ml.",
            "tags": [
              "Eyes",
              "Ears",
              "Daily"
            ],
            "full": [
              "A product for daily eye and ear hygiene of pets. Its base is ionised alkaline water (pH 11) with six ions — calcium, magnesium, bicarbonate, chloride, sulphate and sodium — which make up the natural mineral composition of water; no additional chemical additives are used.",
              "It cleanses the eyelid area, the fur around the eyes and the outer ear flap. Suitable for regular use in dogs, cats and other animals.",
              "This is a hygiene product: it is not intended for medical treatment."
            ],
            "sections": [
              {
                "title": "How to use",
                "list": [
                  "Apply directly or with a cotton pad or soft gauze, depending on the situation and your pet's comfort.",
                  "Eyes: wipe from the outer to the inner corner so impurities don't spread.",
                  "Ears: only the outer ear and the visible part of the ear canal."
                ]
              }
            ]
          }
        },
        {
          "img": "assets/products/tpl-un-puremist.webp",
          "az": {
            "cat": "Sprey · 6in1",
            "name": "Pure Mist 6in1",
            "desc": "Gündəlik qulluq üçün 6-i-1 çoxfunksiyalı sprey; tükü, pəncələri, gözləri və qulaqları təzələyir, balalar üçün də uyğundur. Bütün tük tipləri üçün.",
            "tags": [
              "Sprey",
              "6in1",
              "Gündəlik"
            ]
          },
          "ru": {
            "cat": "Спрей · 6в1",
            "name": "Pure Mist 6in1",
            "desc": "Многофункциональный спрей 6в1 для ежедневного ухода; освежает шерсть, лапы, глаза и уши, подходит и для щенков и котят. Для всех типов шерсти.",
            "tags": [
              "Спрей",
              "6в1",
              "Ежедневно"
            ]
          },
          "en": {
            "cat": "Spray · 6in1",
            "name": "Pure Mist 6in1",
            "desc": "6-in-1 multi-functional spray for daily pet care; refreshes coat, paws, eyes and ears, suitable for growing pets too. For all coat types.",
            "tags": [
              "Spray",
              "6in1",
              "Daily"
            ]
          }
        },
        {
          "img": "assets/products/tpl-pn-stainless.webp",
          "az": {
            "cat": "Maska · 3in1",
            "name": "Stainless Look",
            "desc": "Pişik və itlərdə qəhvəyi göz yaşı ləkələrinə qarşı 3-i-1 gil qoruyucu maska; kaolin və MZG ilə, təbii və təhlükəsiz. 50 ml.",
            "tags": [
              "Göz yaşı ləkələri",
              "Gil maska"
            ]
          },
          "ru": {
            "cat": "Маска · 3в1",
            "name": "Stainless Look",
            "desc": "Глиняная защитная маска 3в1 против коричневых слёзных пятен у кошек и собак; с каолином и MZG, натуральная и безопасная. 50 мл.",
            "tags": [
              "Слёзные пятна",
              "Глиняная маска"
            ]
          },
          "en": {
            "cat": "Mask · 3in1",
            "name": "Stainless Look",
            "desc": "3-in-1 clay shield mask against brown tear stains for dogs and cats; with kaolin and MZG, natural and safe. 50 ml.",
            "tags": [
              "Tear stains",
              "Clay mask"
            ]
          }
        }
      ]
    },
    {
      "group": {
        "az": "Dəsmallar",
        "ru": "Полотенца",
        "en": "Towels"
      },
      "species": "both",
      "items": [
        {
          "img": "assets/products/tpl-acc-towel-cool.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Drying & Cooling Towel",
            "desc": "Quruducu və sərinləşdirici PVA dəsmal, 64×43 sm; isti havada sərinlədir, tez hopdurur, yumşaqdır və təkrar istifadə olunur. Bənövşəyi, mavi, yaşıl, çəhrayı, sarı.",
            "tags": [
              "Dəsmal",
              "Sərinləşdirici",
              "5 rəng"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Drying & Cooling Towel",
            "desc": "Сушащее и охлаждающее полотенце из PVA, 64×43 см; охлаждает в жару, быстро впитывает, мягкое и многоразовое. Фиолетовое, синее, зелёное, розовое, жёлтое.",
            "tags": [
              "Полотенце",
              "Охлаждение",
              "5 цветов"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Drying & Cooling Towel",
            "desc": "Drying and cooling PVA towel, 64×43 cm; cools in hot weather, absorbs fast, soft and reusable. Purple, blue, green, pink and yellow.",
            "tags": [
              "Towel",
              "Cooling",
              "5 colours"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-towel-60x90.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Microfiber Towel 60×90",
            "desc": "Ultra-hopdurucu mikrofiber dəsmal, 60×90 sm; öz çəkisindən 10 dəfəyədək su hopdurur, tez quruyur, yüngüldür, maşında yuyulur. Boz, nanə rəngi və bənövşəyi.",
            "tags": [
              "Dəsmal",
              "Mikrofiber",
              "60×90"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Microfiber Towel 60×90",
            "desc": "Ультравпитывающее полотенце из микрофибры 60×90 см; впитывает до 10 раз больше своего веса, быстро сохнет, лёгкое, стирается в машине. Серое, мятное, фиолетовое.",
            "tags": [
              "Полотенце",
              "Микрофибра",
              "60×90"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Microfiber Towel 60×90",
            "desc": "Ultra-absorbent microfiber towel, 60×90 cm; soaks up to 10× its own weight, dries quickly, lightweight and machine-washable. Grey, mint and purple.",
            "tags": [
              "Towel",
              "Microfiber",
              "60×90"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-towel.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Microfiber Towel 80×120",
            "desc": "Ultra-hopdurucu mikrofiber dəsmal, 80×120 sm; çimdikdən sonra tez qurutmaq üçün, bütün tük tipləri. Öz çəkisindən 10 dəfəyədək su hopdurur, maşında yuyulur. Bənövşəyi.",
            "tags": [
              "Dəsmal",
              "Mikrofiber",
              "80×120"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Microfiber Towel 80×120",
            "desc": "Ультравпитывающее полотенце из микрофибры 80×120 см; для быстрой сушки после купания, для всех типов шерсти. Впитывает до 10 раз больше своего веса. Фиолетовое.",
            "tags": [
              "Полотенце",
              "Микрофибра",
              "80×120"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Microfiber Towel 80×120",
            "desc": "Ultra-absorbent microfiber towel, 80×120 cm; for quick drying after bathing, all coat types. Soaks up to 10× its own weight, machine-washable. Purple.",
            "tags": [
              "Towel",
              "Microfiber",
              "80×120"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-towel-poodles.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Ultra-Absorbent Towel · Poodles",
            "desc": "Premium mikrofiber dəsmal, 80×160 sm, pudellərin təsviri ilə unikal dizayn; nəmi çox yaxşı hopdurur, tez quruyur, yüngül və yığcamdır.",
            "tags": [
              "Dəsmal",
              "Dizayn",
              "80×160"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Ultra-Absorbent Towel · Poodles",
            "desc": "Премиальное полотенце из микрофибры 80×160 см, уникальный дизайн с пуделями; отлично впитывает влагу, быстро сохнет, лёгкое и компактное.",
            "tags": [
              "Полотенце",
              "Дизайн",
              "80×160"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Ultra-Absorbent Towel · Poodles",
            "desc": "Premium microfiber towel, 80×160 cm, unique design with poodles; highly absorbent, quick-drying, light and compact.",
            "tags": [
              "Towel",
              "Design",
              "80×160"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-towel-spitz.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Ultra-Absorbent Towel · Pomeranian",
            "desc": "Premium mikrofiber dəsmal, 80×160 sm, pomeranian şpitslərin təsviri ilə unikal dizayn; nəmi çox yaxşı hopdurur, tez quruyur, yüngül və yığcamdır.",
            "tags": [
              "Dəsmal",
              "Dizayn",
              "80×160"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Ultra-Absorbent Towel · Pomeranian",
            "desc": "Премиальное полотенце из микрофибры 80×160 см, уникальный дизайн с померанскими шпицами; отлично впитывает влагу, быстро сохнет, лёгкое и компактное.",
            "tags": [
              "Полотенце",
              "Дизайн",
              "80×160"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Ultra-Absorbent Towel · Pomeranian",
            "desc": "Premium microfiber towel, 80×160 cm, unique design with Pomeranian spitz; highly absorbent, quick-drying, light and compact.",
            "tags": [
              "Towel",
              "Design",
              "80×160"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-towel-spitz-trio.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Ultra-Absorbent Towel · Spitz, Maltese & Bichon",
            "desc": "Premium mikrofiber dəsmal, 80×160 sm, şpits, maltezer və bişon frize itlərinin təsviri ilə unikal dizayn; nəmi çox yaxşı hopdurur, tez quruyur, yüngül və yığcamdır.",
            "tags": [
              "Dəsmal",
              "Dizayn",
              "80×160"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Ultra-Absorbent Towel · Spitz, Maltese & Bichon",
            "desc": "Премиальное полотенце из микрофибры 80×160 см, уникальный дизайн с шпицем, мальтезе и бишон фризе; отлично впитывает влагу, быстро сохнет, лёгкое и компактное.",
            "tags": [
              "Полотенце",
              "Дизайн",
              "80×160"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Ultra-Absorbent Towel · Spitz, Maltese & Bichon",
            "desc": "Premium microfiber towel, 80×160 cm, unique design with Pomeranian spitz, Maltese and Bichon Frise; highly absorbent, quick-drying, light and compact.",
            "tags": [
              "Towel",
              "Design",
              "80×160"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-towel-ultra.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Ultra-Absorbent Towel · Maltese, Shih Tzu & Lhasa Apso",
            "desc": "Premium mikrofiber dəsmal, 80×160 sm, maltezer, şi-tsu və lhasa-apso itlərinin təsviri ilə unikal dizayn; nəmi çox yaxşı hopdurur, tez quruyur, yüngül və yığcamdır.",
            "tags": [
              "Dəsmal",
              "Dizayn",
              "80×160"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Ultra-Absorbent Towel · Maltese, Shih Tzu & Lhasa Apso",
            "desc": "Премиальное полотенце из микрофибры 80×160 см, уникальный дизайн с мальтезе, ши-тцу и лхаса апсо; отлично впитывает влагу, быстро сохнет, лёгкое и компактное.",
            "tags": [
              "Полотенце",
              "Дизайн",
              "80×160"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Ultra-Absorbent Towel · Maltese, Shih Tzu & Lhasa Apso",
            "desc": "Premium microfiber towel, 80×160 cm, unique design with Maltese, Shih Tzu and Lhasa Apso; highly absorbent, quick-drying, light and compact.",
            "tags": [
              "Towel",
              "Design",
              "80×160"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-towel-round.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Round Microfiber Towel",
            "desc": "Dairəvi mikrofiber dəsmal, 150×150 sm, unikal dizayn: çəhrayı fonda mavi naxışlar və saçaqlar; tez quruyur, nəmi yaxşı hopdurur, yüngül və yığcamdır.",
            "tags": [
              "Dəsmal",
              "Dairəvi",
              "150×150"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Round Microfiber Towel",
            "desc": "Круглое полотенце из микрофибры 150×150 см, уникальный дизайн: розовое с синими деталями и бахромой; быстро сохнет, хорошо впитывает, лёгкое и компактное.",
            "tags": [
              "Полотенце",
              "Круглое",
              "150×150"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Round Microfiber Towel",
            "desc": "Round microfiber towel, 150×150 cm, unique design: pink with blue details and fringes; quick-drying, highly absorbent, light and compact.",
            "tags": [
              "Towel",
              "Round",
              "150×150"
            ]
          }
        }
      ]
    },
    {
      "group": {
        "az": "Daraqlar və fırçalar",
        "ru": "Расчёски и щётки",
        "en": "Brushes & combs"
      },
      "species": "both",
      "items": [
        {
          "img": "assets/products/tpl-acc-slicker-soft11.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Curved Slicker Brush · Soft 11 mm",
            "desc": "Böyük əyri puxoderka, 17,5×10,6 sm; nazik və yumşaq 11 mm paslanmayan polad pinlər, elastik yastıq və sürüşməyən sap; tükü darayır, dolaşıqları açır. Bənövşəyi.",
            "tags": [
              "Puxoderka",
              "Yumşaq",
              "11 mm"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Curved Slicker Brush · Soft 11 mm",
            "desc": "Большая изогнутая пуходёрка 17,5×10,6 см; тонкие мягкие стальные пины 11 мм, эластичная подушка и нескользящая ручка; расчёсывает и распутывает шерсть. Фиолетовая.",
            "tags": [
              "Пуходёрка",
              "Мягкая",
              "11 мм"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Curved Slicker Brush · Soft 11 mm",
            "desc": "Large curved slicker brush, 17.5×10.6 cm; thin, soft 11 mm stainless-steel pins, flexible cushion and non-slip handle; brushes and detangles the coat. Purple.",
            "tags": [
              "Slicker",
              "Soft",
              "11 mm"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-slicker.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Curved Slicker Brush · Soft 20 mm",
            "desc": "Böyük əyri puxoderka, 17,5×10,6 sm; nazik və yumşaq 20 mm paslanmayan polad pinlər, elastik yastıq və sürüşməyən sap; ölü tükü və dolaşıqları çıxarır. Bənövşəyi.",
            "tags": [
              "Puxoderka",
              "Yumşaq",
              "20 mm"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Curved Slicker Brush · Soft 20 mm",
            "desc": "Большая изогнутая пуходёрка 17,5×10,6 см; тонкие мягкие стальные пины 20 мм, эластичная подушка и нескользящая ручка; удаляет отмершую шерсть и колтуны. Фиолетовая.",
            "tags": [
              "Пуходёрка",
              "Мягкая",
              "20 мм"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Curved Slicker Brush · Soft 20 mm",
            "desc": "Large curved slicker brush, 17.5×10.6 cm; thin, soft 20 mm stainless-steel pins, flexible cushion and non-slip handle; removes dead hair and tangles. Purple.",
            "tags": [
              "Slicker",
              "Soft",
              "20 mm"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-slicker-soft25.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Curved Slicker Brush · Soft 25 mm",
            "desc": "Böyük əyri puxoderka, 17,5×10,6 sm; uzun, yumşaq 25 mm polad pinlər 135° bucaq altında — uzun və sıx tük üçün (retriver, samoyed, men-kun). Bənövşəyi və çəhrayı.",
            "tags": [
              "Puxoderka",
              "Yumşaq",
              "25 mm"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Curved Slicker Brush · Soft 25 mm",
            "desc": "Большая изогнутая пуходёрка 17,5×10,6 см; длинные мягкие пины 25 мм под углом 135° — для длинной и густой шерсти (ретриверы, самоеды, мейн-куны). Фиолетовая и розовая.",
            "tags": [
              "Пуходёрка",
              "Мягкая",
              "25 мм"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Curved Slicker Brush · Soft 25 mm",
            "desc": "Large curved slicker brush, 17.5×10.6 cm; long, soft 25 mm steel pins angled at 135° for long, dense coats (Retrievers, Samoyeds, Maine Coons). Purple and pink.",
            "tags": [
              "Slicker",
              "Soft",
              "25 mm"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-slicker-hard20.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Curved Slicker Brush · Hard 20 mm",
            "desc": "Böyük əyri puxoderka, 17,5×10,6 sm; nazik və sərt 20 mm paslanmayan polad pinlər sıx, qalın tükdə dolaşıqları tükü qırmadan açır. Nanə rəngi.",
            "tags": [
              "Puxoderka",
              "Sərt",
              "20 mm"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Curved Slicker Brush · Hard 20 mm",
            "desc": "Большая изогнутая пуходёрка 17,5×10,6 см; тонкие жёсткие пины 20 мм из нержавеющей стали распутывают густую плотную шерсть, не ломая волос. Мятная.",
            "tags": [
              "Пуходёрка",
              "Жёсткая",
              "20 мм"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Curved Slicker Brush · Hard 20 mm",
            "desc": "Large curved slicker brush, 17.5×10.6 cm; thin, hard 20 mm stainless-steel pins untangle dense, thick coats without breaking the hair. Mint.",
            "tags": [
              "Slicker",
              "Hard",
              "20 mm"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-slicker-hard25.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Curved Slicker Brush · Hard 25 mm",
            "desc": "Böyük əyri puxoderka, 17,5×10,6 sm; nazik və sərt 25 mm paslanmayan polad pinlər — sıx və qalın tük üçün, dolaşıqları açır. Nanə rəngi.",
            "tags": [
              "Puxoderka",
              "Sərt",
              "25 mm"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Curved Slicker Brush · Hard 25 mm",
            "desc": "Большая изогнутая пуходёрка 17,5×10,6 см; тонкие жёсткие пины 25 мм из нержавеющей стали — для густой плотной шерсти, распутывают колтуны. Мятная.",
            "tags": [
              "Пуходёрка",
              "Жёсткая",
              "25 мм"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Curved Slicker Brush · Hard 25 mm",
            "desc": "Large curved slicker brush, 17.5×10.6 cm; thin, hard 25 mm stainless-steel pins for dense, thick coats; untangle mats. Mint.",
            "tags": [
              "Slicker",
              "Hard",
              "25 mm"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-slicker-plastic.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Plastic Slicker Brush",
            "desc": "Əyri 20 mm paslanmayan polad pinli və antistatik örtüklü plastik puxoderka (slicker) fırçası; ölü tükü və dolaşıqları çıxarır, bütün tük tipləri üçün. Bənövşəyi və nanə rəngi.",
            "tags": [
              "Fırça",
              "Puxoderka"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Plastic Slicker Brush",
            "desc": "Пластиковая пуходёрка с изогнутыми пинами из нержавеющей стали 20 мм и антистатическим покрытием; удаляет отмершую шерсть и колтуны, для всех типов шерсти. Фиолетовая и мятная.",
            "tags": [
              "Щётка",
              "Пуходёрка"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Plastic Slicker Brush",
            "desc": "Plastic slicker brush with curved 20 mm stainless-steel pins and an anti-static coating; removes dead hair and tangles, for all coat types. Purple and mint.",
            "tags": [
              "Brush",
              "Slicker"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-narrowbrush.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Narrow Grooming Brush",
            "desc": "Dar puxoderka fırçası, 10,5×6,5 sm, nazik və sərt 20 mm paslanmayan polad pinlərlə; ağız-burun, qulaq, qoltuq altı və pəncələrə rahat çatır. Bənövşəyi və nanə rəngi.",
            "tags": [
              "Fırça",
              "Dar"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Narrow Grooming Brush",
            "desc": "Узкая пуходёрка 10,5×6,5 см с тонкими жёсткими пинами из нержавеющей стали 20 мм; легко достаёт до морды, ушей, подмышек и лап. Фиолетовая и мятная.",
            "tags": [
              "Щётка",
              "Узкая"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Narrow Grooming Brush",
            "desc": "Narrow slicker brush, 10.5×6.5 cm, with thin, hard 20 mm stainless-steel pins; easily reaches the muzzle, ears, armpits and paws. Purple and mint.",
            "tags": [
              "Brush",
              "Narrow"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-rimbrush.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Metal Rim Slicker Brush",
            "desc": "Metal çərçivəli, 11 mm paslanmayan polad pinli və fıstıq ağacı saplı puxoderka fırçası; tükü qabardır, ölü tükü və dolaşıqları çıxarır. S, M, L ölçüləri.",
            "tags": [
              "Fırça",
              "Puxoderka",
              "S · M · L"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Metal Rim Slicker Brush",
            "desc": "Пуходёрка с металлической рамкой, пинами из нержавеющей стали 11 мм и ручкой из бука; распушает шерсть, удаляет отмерший волос и колтуны. Размеры S, M, L.",
            "tags": [
              "Щётка",
              "Пуходёрка",
              "S · M · L"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Metal Rim Slicker Brush",
            "desc": "Slicker brush with a metal rim, 11 mm stainless-steel pins and a beechwood handle; fluffs the coat and removes dead hair and tangles. Sizes S, M, L.",
            "tags": [
              "Brush",
              "Slicker",
              "S · M · L"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-woodslicker-m.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Wooden Slicker Brush M",
            "desc": "Düzbucaqlı puxoderka, M ölçü (9,2×17 sm); əyri 11 mm polad pinlər, elastik yastıq, antistatik örtük və rezin örtüklü bərk ağac sap. Bənövşəyi.",
            "tags": [
              "Fırça",
              "Ağac",
              "M"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Wooden Slicker Brush M",
            "desc": "Прямоугольная пуходёрка, размер M (9,2×17 см); изогнутые пины 11 мм, эластичная подушка, антистатик и ручка из твёрдой древесины с резиновым покрытием. Фиолетовая.",
            "tags": [
              "Щётка",
              "Дерево",
              "M"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Wooden Slicker Brush M",
            "desc": "Rectangular slicker brush, size M (9.2×17 cm); curved 11 mm steel pins, elastic cushion, anti-static coating and rubber-coated hardwood handle. Purple.",
            "tags": [
              "Brush",
              "Wood",
              "M"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-woodslicker.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Wooden Slicker Brush L",
            "desc": "Düzbucaqlı puxoderka, L ölçü (12×17 sm); yumşaq əyri 11 mm polad pinlər, elastik yastıq, antistatik örtük və sürüşməyən ağac sap. Nanə rəngi.",
            "tags": [
              "Fırça",
              "Ağac",
              "L"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Wooden Slicker Brush L",
            "desc": "Прямоугольная пуходёрка, размер L (12×17 см); мягкие изогнутые пины 11 мм, эластичная подушка, антистатик и нескользящая деревянная ручка. Мятная.",
            "tags": [
              "Щётка",
              "Дерево",
              "L"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Wooden Slicker Brush L",
            "desc": "Rectangular slicker brush, size L (12×17 cm); soft curved 11 mm steel pins, elastic cushion, anti-static coating and non-slip wooden handle. Mint.",
            "tags": [
              "Brush",
              "Wood",
              "L"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-massagebrush.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Massage Brush 27×9 cm",
            "desc": "Böyük taxta masaj fırçası, 27×9 sm; oval uclu 17 mm paslanmayan polad pinlər və antistatik örtük; sıx tükü darayır, orta və iri cinslər üçün.",
            "tags": [
              "Fırça",
              "Masaj",
              "Böyük"
            ],
            "full": [
              "Tauro Pro Line masaj fırçası peşəkar qruminq alətidir: yüngüldür, erqonomik forması isə əlin yorulmasının qarşısını alır. Xüsusi forması sayəsində ən sıx tükü belə darayır; orta və iri cinslər, həmçinin bol tüklü heyvanlar üçün nəzərdə tutulub.",
              "STOP texnologiyası pinlərin yastığın içinə ilişib qalmasına imkan vermir, oval uclar isə dərini yumşaq masaj edir və qan dövranını yaxşılaşdırır. Antistatik örtük tükün elektriklənməsinin qarşısını alır, tük daha hamar və parlaq qalır.",
              "Sap bərk ağacdan, pinlər paslanmayan poladdandır. Bütün tük tipləri üçün uyğundur."
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Massage Brush 27×9 cm",
            "desc": "Большая деревянная массажная щётка 27×9 см; стальные пины 17 мм с овальными кончиками и антистатик; прочёсывает густую шерсть, для средних и крупных пород.",
            "tags": [
              "Щётка",
              "Массаж",
              "Большая"
            ],
            "full": [
              "Массажная щётка Tauro Pro Line — профессиональный инструмент для груминга: она лёгкая, а эргономичная форма помогает рукам не уставать. Благодаря особой форме щётка прочёсывает даже самую густую шерсть; она предназначена для средних и крупных пород и питомцев с обильной шерстью.",
              "Технология STOP не даёт пинам застревать в подушке, а овальные кончики мягко массируют кожу и улучшают кровообращение. Антистатическое покрытие не даёт шерсти электризоваться, поэтому она остаётся более гладкой и блестящей.",
              "Ручка из твёрдой древесины, пины из нержавеющей стали. Подходит для всех типов шерсти."
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Massage Brush 27×9 cm",
            "desc": "Large wooden massage brush, 27×9 cm; 17 mm oval-tipped stainless-steel pins and an anti-static coating; combs dense coats, for medium and large breeds.",
            "tags": [
              "Brush",
              "Massage",
              "Large"
            ],
            "full": [
              "The Tauro Pro Line Massage Brush is a professional grooming tool: it is lightweight, and its ergonomic shape helps prevent hand fatigue. Thanks to its special shape it combs through even the densest coats; it is designed for medium and large breeds and pets with a lot of coat.",
              "STOP technology keeps the pins from getting stuck inside the cushion, and the oval tips gently massage the skin and improve blood circulation. The anti-static coating stops the hair from becoming electrified, so the coat stays smoother and shinier.",
              "Hardwood handle and stainless-steel pins. Suitable for all coat types."
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-massagebrush-s.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Massage Brush 22.5×6.5 cm",
            "desc": "Taxta masaj fırçası, 22,5×6,5 sm; oval uclu uzun 22 mm polad pinlər tükü qırmadan dolaşıqları açır, antistatik örtük; orta və iri cinslər üçün.",
            "tags": [
              "Fırça",
              "Masaj",
              "Ağac"
            ],
            "full": [
              "Tauro Pro Line masaj fırçası peşəkar qruminq alətidir: yüngüldür, erqonomik forması isə əlin yorulmasının qarşısını alır. Xüsusi forması sayəsində ən sıx tükü belə darayır; orta və iri cinslər, həmçinin bol tüklü heyvanlar üçün nəzərdə tutulub.",
              "STOP texnologiyası pinlərin yastığın içinə ilişib qalmasına imkan vermir, oval uclar isə dərini yumşaq masaj edir və qan dövranını yaxşılaşdırır. Antistatik örtük tükün elektriklənməsinin qarşısını alır, tük daha hamar və parlaq qalır.",
              "Sap bərk ağacdan, pinlər paslanmayan poladdandır. Bütün tük tipləri üçün uyğundur."
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Massage Brush 22.5×6.5 cm",
            "desc": "Деревянная массажная щётка 22,5×6,5 см; длинные стальные пины 22 мм с овальными кончиками распутывают шерсть, не ломая волос, антистатик; для средних и крупных пород.",
            "tags": [
              "Щётка",
              "Массаж",
              "Дерево"
            ],
            "full": [
              "Массажная щётка Tauro Pro Line — профессиональный инструмент для груминга: она лёгкая, а эргономичная форма помогает рукам не уставать. Благодаря особой форме щётка прочёсывает даже самую густую шерсть; она предназначена для средних и крупных пород и питомцев с обильной шерстью.",
              "Технология STOP не даёт пинам застревать в подушке, а овальные кончики мягко массируют кожу и улучшают кровообращение. Антистатическое покрытие не даёт шерсти электризоваться, поэтому она остаётся более гладкой и блестящей.",
              "Ручка из твёрдой древесины, пины из нержавеющей стали. Подходит для всех типов шерсти."
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Massage Brush 22.5×6.5 cm",
            "desc": "Wooden massage brush, 22.5×6.5 cm; long 22 mm oval-tipped steel pins detangle without breaking the hair, anti-static coating; for medium and large breeds.",
            "tags": [
              "Brush",
              "Massage",
              "Wood"
            ],
            "full": [
              "The Tauro Pro Line Massage Brush is a professional grooming tool: it is lightweight, and its ergonomic shape helps prevent hand fatigue. Thanks to its special shape it combs through even the densest coats; it is designed for medium and large breeds and pets with a lot of coat.",
              "STOP technology keeps the pins from getting stuck inside the cushion, and the oval tips gently massage the skin and improve blood circulation. The anti-static coating stops the hair from becoming electrified, so the coat stays smoother and shinier.",
              "Hardwood handle and stainless-steel pins. Suitable for all coat types."
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-woodbrush.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Wooden Pin Brush",
            "desc": "Armud ağacından oval pin fırça, 18,5×4,8 sm; 16 mm taxta (vələs) pinlər, antistatik; həssas dəri və gənc heyvanlar üçün. Almaniyada istehsal.",
            "tags": [
              "Fırça",
              "Ağac"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Wooden Pin Brush",
            "desc": "Овальная щётка из груши 18,5×4,8 см с деревянными пинами из граба 16 мм, антистатик; для чувствительной кожи и молодых питомцев. Сделано в Германии.",
            "tags": [
              "Щётка",
              "Дерево"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Wooden Pin Brush",
            "desc": "Oval pear-wood pin brush, 18.5×4.8 cm, with 16 mm hornbeam wooden pins, anti-static; for sensitive skin and young pets. Made in Germany.",
            "tags": [
              "Brush",
              "Wood"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-comb-m.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Metal Grooming Comb M · 19 cm",
            "desc": "Xrom örtüklü metal daraq, M ölçü, 19 sm; 69 diş (3,2 sm), seyrək və sıx hissələr; tükü kökündən qaldırır, dolaşıqları açır, nəmə davamlıdır.",
            "tags": [
              "Daraq",
              "Metal",
              "M"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Metal Grooming Comb M · 19 cm",
            "desc": "Металлическая расчёска с хромовым покрытием, M, 19 см; 69 зубьев по 3,2 см, редкая и частая части; поднимает шерсть от корней, не боится влаги.",
            "tags": [
              "Расчёска",
              "Металл",
              "M"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Metal Grooming Comb M · 19 cm",
            "desc": "Chrome-plated metal comb, size M, 19 cm; 69 teeth (3.2 cm) with wide and narrow sections; lifts the coat from the roots, moisture-resistant.",
            "tags": [
              "Comb",
              "Metal",
              "M"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-comb-oval.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Oval Metal Comb L · 16.5 cm",
            "desc": "Oval formalı metal daraq, L, 16,5 sm; xrom örtüklü dəmir, 69 diş (3,2 sm), seyrək və sıx hissələr; ağız-burun və pəncələri ehtiyatla darayır.",
            "tags": [
              "Daraq",
              "Metal",
              "Oval"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Oval Metal Comb L · 16.5 cm",
            "desc": "Овальная металлическая расчёска L, 16,5 см; хромированное железо, 69 зубьев по 3,2 см, редкая и частая части; бережно прочёсывает морду и лапы.",
            "tags": [
              "Расчёска",
              "Металл",
              "Овальная"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Oval Metal Comb L · 16.5 cm",
            "desc": "Oval metal comb, size L, 16.5 cm; chrome-plated iron, 69 teeth (3.2 cm) with wide and narrow sections; gently combs the muzzle and paws.",
            "tags": [
              "Comb",
              "Metal",
              "Oval"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-comb.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Metal Grooming Comb L · 24.5 cm",
            "desc": "Xrom örtüklü metal daraq, L ölçü, 24,5 sm; seyrək və sıx dişlər (77 diş, 3,9 sm); dolaşıqları açır, tükə həcm verir, nəmə davamlıdır.",
            "tags": [
              "Daraq",
              "Metal",
              "L"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Metal Grooming Comb L · 24.5 cm",
            "desc": "Металлическая расчёска с хромовым покрытием, L, 24,5 см; редкие и частые зубья (77 шт., 3,9 см); распутывает шерсть и придаёт объём, не боится влаги.",
            "tags": [
              "Расчёска",
              "Металл",
              "L"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Metal Grooming Comb L · 24.5 cm",
            "desc": "Chrome-plated metal comb, size L, 24.5 cm; wide and narrow teeth (77 teeth, 3.9 cm); detangles and adds volume to the coat, moisture-resistant.",
            "tags": [
              "Comb",
              "Metal",
              "L"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-comb-sparse.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Wide-Tooth Metal Comb L · 24.5 cm",
            "desc": "Seyrək dişli metal daraq, L ölçü, 24,5 sm; xrom örtüklü dəmir, 47 diş (3,9 sm); qırxımdan əvvəl tükü kökündən qaldırır və həcm verir.",
            "tags": [
              "Daraq",
              "Seyrək diş",
              "L"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Wide-Tooth Metal Comb L · 24.5 cm",
            "desc": "Металлическая расчёска с редкими зубьями, L, 24,5 см; хромированное железо, 47 зубьев по 3,9 см; поднимает шерсть от корней перед стрижкой, придаёт объём.",
            "tags": [
              "Расчёска",
              "Редкие зубья",
              "L"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Wide-Tooth Metal Comb L · 24.5 cm",
            "desc": "Wide-tooth metal comb, size L, 24.5 cm; chrome-plated iron, 47 teeth (3.9 cm); lifts the coat from the roots before trimming and adds volume.",
            "tags": [
              "Comb",
              "Wide teeth",
              "L"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-rake-m.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Deshedding Undercoat Rake M",
            "desc": "Alt tük darağı, M ölçü: fırlanan ikiqat paslanmayan polad dişlər (76×40 mm, 0,8 və 0,6 mm aralıq) üst tükü zədələmədən ölü alt tükü çıxarır. Narıncı sap.",
            "tags": [
              "Alt tük",
              "Tük tökülməsi",
              "M"
            ],
            "full": [
              "TAURO alt tük darağı tükə müntəzəm qulluq üçün nəzərdə tutulub: artıq tükü və ölü alt tükü effektiv şəkildə çıxarır. Tam quru və dolaşıqsız tükdə istifadə edin — belə daramaq bərabər və nəzarətli olur.",
              "Paslanmayan poladdan ikiqat dişlər sürtünməni və mexaniki qıcıqlanmanı azaldır, qulluq daha yumşaq və bərabər olur. İki diş aralığı (0,8 və 0,6 mm) üst tükü zədələmədən və dəriyə artıq yük vermədən alt tükü yığır.",
              "Balanslı konstruksiya və erqonomik sap uzun müddət işləyəndə də əldə möhkəm durur və kəskin dartmaların qarşısını almağa kömək edir.",
              "Ölçünü tükün sahəsinə və heyvanın bədən quruluşuna görə seçin. Müntəzəm daramaq alt tükün keçələşməsini azaldır, evdə və ya salonda qulluğu asanlaşdırır."
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Deshedding Undercoat Rake M",
            "desc": "Грабли для подшёрстка, размер M: вращающиеся двойные зубья из нержавеющей стали (76×40 мм, шаг 0,8 и 0,6 мм) убирают подшёрсток, не повреждая ость. Оранжевая ручка.",
            "tags": [
              "Подшёрсток",
              "Линька",
              "M"
            ],
            "full": [
              "Грабли TAURO для подшёрстка предназначены для регулярного ухода: они эффективно удаляют лишнюю шерсть и отмерший подшёрсток. Используйте их на полностью сухой и распутанной шерсти — так вычёсывание будет ровным и контролируемым.",
              "Двойные зубья из нержавеющей стали снижают трение и механическое раздражение, поэтому уход становится мягче и равномернее. Два шага зубьев (0,8 и 0,6 мм) собирают подшёрсток, не повреждая остевой волос и не нагружая кожу.",
              "Сбалансированная конструкция и эргономичная ручка надёжно лежат в руке даже при долгой работе и помогают избегать резких рывков.",
              "Размер подбирайте по площади шерсти и сложению питомца. Регулярное вычёсывание уменьшает свалявшийся подшёрсток и упрощает груминг дома или в салоне."
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Deshedding Undercoat Rake M",
            "desc": "Undercoat rake, size M: rotating double stainless-steel teeth (76×40 mm, 0.8 and 0.6 mm spacing) remove dead undercoat without harming the top coat. Orange handle.",
            "tags": [
              "Undercoat",
              "Shedding",
              "M"
            ],
            "full": [
              "The TAURO undercoat rake is designed for regular coat care: it effectively removes excess coat and dead undercoat. Use it on a completely dry, tangle-free coat for even, controlled brushing.",
              "Double stainless-steel teeth reduce friction and mechanical irritation, making grooming gentler and more consistent. Two tooth spacings (0.8 and 0.6 mm) collect the undercoat without damaging the top coat or straining the skin.",
              "The balanced construction and ergonomic handle give a secure grip during long sessions and help avoid sudden pulling movements.",
              "Choose the size by coat area and body build. Regular brushing reduces undercoat matting and makes grooming easier at home or in a salon."
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-rake.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Deshedding Undercoat Rake L",
            "desc": "Alt tük darağı, L ölçü: fırlanan ikiqat paslanmayan polad dişlər (110×40 mm, 0,8 və 0,6 mm aralıq) üst tükü zədələmədən ölü alt tükü çıxarır. Bənövşəyi sap.",
            "tags": [
              "Alt tük",
              "Tük tökülməsi",
              "L"
            ],
            "full": [
              "TAURO alt tük darağı tükə müntəzəm qulluq üçün nəzərdə tutulub: artıq tükü və ölü alt tükü effektiv şəkildə çıxarır. Tam quru və dolaşıqsız tükdə istifadə edin — belə daramaq bərabər və nəzarətli olur.",
              "Paslanmayan poladdan ikiqat dişlər sürtünməni və mexaniki qıcıqlanmanı azaldır, qulluq daha yumşaq və bərabər olur. İki diş aralığı (0,8 və 0,6 mm) üst tükü zədələmədən və dəriyə artıq yük vermədən alt tükü yığır.",
              "Balanslı konstruksiya və erqonomik sap uzun müddət işləyəndə də əldə möhkəm durur və kəskin dartmaların qarşısını almağa kömək edir.",
              "Ölçünü tükün sahəsinə və heyvanın bədən quruluşuna görə seçin. Müntəzəm daramaq alt tükün keçələşməsini azaldır, evdə və ya salonda qulluğu asanlaşdırır."
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Deshedding Undercoat Rake L",
            "desc": "Грабли для подшёрстка, размер L: вращающиеся двойные зубья из нержавеющей стали (110×40 мм, шаг 0,8 и 0,6 мм) убирают подшёрсток, не повреждая ость. Фиолетовая ручка.",
            "tags": [
              "Подшёрсток",
              "Линька",
              "L"
            ],
            "full": [
              "Грабли TAURO для подшёрстка предназначены для регулярного ухода: они эффективно удаляют лишнюю шерсть и отмерший подшёрсток. Используйте их на полностью сухой и распутанной шерсти — так вычёсывание будет ровным и контролируемым.",
              "Двойные зубья из нержавеющей стали снижают трение и механическое раздражение, поэтому уход становится мягче и равномернее. Два шага зубьев (0,8 и 0,6 мм) собирают подшёрсток, не повреждая остевой волос и не нагружая кожу.",
              "Сбалансированная конструкция и эргономичная ручка надёжно лежат в руке даже при долгой работе и помогают избегать резких рывков.",
              "Размер подбирайте по площади шерсти и сложению питомца. Регулярное вычёсывание уменьшает свалявшийся подшёрсток и упрощает груминг дома или в салоне."
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Deshedding Undercoat Rake L",
            "desc": "Undercoat rake, size L: rotating double stainless-steel teeth (110×40 mm, 0.8 and 0.6 mm spacing) remove dead undercoat without harming the top coat. Purple handle.",
            "tags": [
              "Undercoat",
              "Shedding",
              "L"
            ],
            "full": [
              "The TAURO undercoat rake is designed for regular coat care: it effectively removes excess coat and dead undercoat. Use it on a completely dry, tangle-free coat for even, controlled brushing.",
              "Double stainless-steel teeth reduce friction and mechanical irritation, making grooming gentler and more consistent. Two tooth spacings (0.8 and 0.6 mm) collect the undercoat without damaging the top coat or straining the skin.",
              "The balanced construction and ergonomic handle give a secure grip during long sessions and help avoid sudden pulling movements.",
              "Choose the size by coat area and body build. Regular brushing reduces undercoat matting and makes grooming easier at home or in a salon."
            ]
          }
        }
      ]
    },
    {
      "group": {
        "az": "Diş qulluğu",
        "ru": "Уход за зубами",
        "en": "Dental care"
      },
      "species": "both",
      "items": [
        {
          "img": "assets/products/tpl-acc-toothbrush.webp",
          "az": {
            "cat": "Diş qulluğu",
            "name": "Toothbrush for Pets",
            "desc": "Pişik və itlər üçün ikitərəfli diş fırçası (Pure Nature); gündəlik ağız qulluğu üçün.",
            "tags": [
              "Diş",
              "Fırça"
            ]
          },
          "ru": {
            "cat": "Уход за зубами",
            "name": "Toothbrush for Pets",
            "desc": "Двусторонняя зубная щётка для кошек и собак (Pure Nature); для ежедневного ухода за полостью рта.",
            "tags": [
              "Зубы",
              "Щётка"
            ]
          },
          "en": {
            "cat": "Dental care",
            "name": "Toothbrush for Pets",
            "desc": "Double-ended toothbrush for cats and dogs (Pure Nature); for daily oral care.",
            "tags": [
              "Teeth",
              "Brush"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-fingerbrush.webp",
          "az": {
            "cat": "Diş qulluğu",
            "name": "Finger Brushes Set",
            "desc": "Pişik və itlər üçün barmaq diş fırçaları dəsti (Pure Nature); diş ərpini yumşaq təmizləyir, çətin nahiyələrə çatır.",
            "tags": [
              "Diş",
              "Barmaq fırça"
            ]
          },
          "ru": {
            "cat": "Уход за зубами",
            "name": "Finger Brushes Set",
            "desc": "Набор пальчиковых зубных щёток для кошек и собак (Pure Nature); мягко удаляет налёт и достаёт до труднодоступных зон.",
            "tags": [
              "Зубы",
              "Пальчиковая щётка"
            ]
          },
          "en": {
            "cat": "Dental care",
            "name": "Finger Brushes Set",
            "desc": "Finger toothbrush set for cats and dogs (Pure Nature); gently removes plaque and reaches hard-to-reach areas.",
            "tags": [
              "Teeth",
              "Finger brush"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-toothpaste.webp",
          "az": {
            "cat": "Diş qulluğu",
            "name": "Toothpaste — Kaolin & Nano Silver",
            "desc": "Pişik və itlər üçün antibakterial diş pastası; kaolin gili və nano gümüş ilə, ağız sağlamlığını qoruyur. 100 ml. Pure Nature.",
            "tags": [
              "Diş",
              "Antibakterial"
            ]
          },
          "ru": {
            "cat": "Уход за зубами",
            "name": "Toothpaste — Kaolin & Nano Silver",
            "desc": "Антибактериальная зубная паста для кошек и собак; с каолиновой глиной и наносеребром, поддерживает здоровье полости рта. 100 мл. Pure Nature.",
            "tags": [
              "Зубы",
              "Антибактериальная"
            ]
          },
          "en": {
            "cat": "Dental care",
            "name": "Toothpaste — Kaolin & Nano Silver",
            "desc": "Antibacterial toothpaste for cats and dogs; with kaolin clay and nano silver, supports oral health. 100 ml. Pure Nature.",
            "tags": [
              "Teeth",
              "Antibacterial"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-toothpaste2.webp",
          "az": {
            "cat": "Diş qulluğu",
            "name": "Toothpaste 2in1 — Kaolin & Green Tea",
            "desc": "Pişik və itlər üçün 2-i-1 diş pastası; kaolin gili və yaşıl çay ekstraktı ilə, ərpi təmizləyir və nəfəsi təravətləndirir. 100 ml. Pure Nature.",
            "tags": [
              "Diş",
              "Yaşıl çay"
            ]
          },
          "ru": {
            "cat": "Уход за зубами",
            "name": "Toothpaste 2in1 — Kaolin & Green Tea",
            "desc": "Зубная паста 2в1 для кошек и собак; с каолиновой глиной и экстрактом зелёного чая, удаляет налёт и освежает дыхание. 100 мл. Pure Nature.",
            "tags": [
              "Зубы",
              "Зелёный чай"
            ]
          },
          "en": {
            "cat": "Dental care",
            "name": "Toothpaste 2in1 — Kaolin & Green Tea",
            "desc": "2-in-1 toothpaste for cats and dogs; with kaolin clay and green tea extract, removes plaque and freshens breath. 100 ml. Pure Nature.",
            "tags": [
              "Teeth",
              "Green tea"
            ]
          }
        }
      ]
    },
    {
      "group": {
        "az": "Qırxım maşınları və trimmerlər",
        "ru": "Машинки и триммеры",
        "en": "Clippers & trimmers"
      },
      "species": "both",
      "items": [
        {
          "img": "assets/products/tpl-acc-clipper.webp",
          "az": {
            "cat": "Alət",
            "name": "Pro Hair Clipper",
            "desc": "Peşəkar simsiz tük maşını; məcburi hava soyutma sistemi, Turbo rejimi və LCD ekran. Bütün tük tipləri üçün.",
            "tags": [
              "Maşın",
              "Peşəkar"
            ]
          },
          "ru": {
            "cat": "Инструмент",
            "name": "Pro Hair Clipper",
            "desc": "Профессиональная беспроводная машинка для стрижки; система воздушного охлаждения, режим Turbo и LCD-дисплей. Для всех типов шерсти.",
            "tags": [
              "Машинка",
              "Профессиональная"
            ]
          },
          "en": {
            "cat": "Tool",
            "name": "Pro Hair Clipper",
            "desc": "Professional cordless hair clipper; forced-air cooling system, Turbo mode and LCD display. For all coat types.",
            "tags": [
              "Clipper",
              "Professional"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-trimmer.webp",
          "az": {
            "cat": "Alət",
            "name": "Cordless Trimmer",
            "desc": "Simsiz dəqiq trimmer; pəncə, üz və həssas nahiyələrin səliqəli kəsimi üçün, sakit və yüngül.",
            "tags": [
              "Trimmer",
              "Pəncə"
            ]
          },
          "ru": {
            "cat": "Инструмент",
            "name": "Cordless Trimmer",
            "desc": "Беспроводной триммер для точной стрижки; для аккуратной стрижки лап, морды и чувствительных зон, тихий и лёгкий.",
            "tags": [
              "Триммер",
              "Лапы"
            ]
          },
          "en": {
            "cat": "Tool",
            "name": "Cordless Trimmer",
            "desc": "Cordless precision trimmer; for neat trimming of paws, face and sensitive areas, quiet and lightweight.",
            "tags": [
              "Trimmer",
              "Paws"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-vacuum.webp",
          "az": {
            "cat": "Alət",
            "name": "Grooming Vacuum Kit",
            "desc": "Peşəkar qulluq vakuum dəsti; tük maşını və nasadkaları ilə tükü kəsərkən eyni anda toplayır — təmiz qulluq üçün.",
            "tags": [
              "Vakuum",
              "Qulluq"
            ]
          },
          "ru": {
            "cat": "Инструмент",
            "name": "Grooming Vacuum Kit",
            "desc": "Профессиональный груминговый вакуумный набор; с машинкой и насадками собирает шерсть прямо во время стрижки — для чистого ухода.",
            "tags": [
              "Вакуум",
              "Груминг"
            ]
          },
          "en": {
            "cat": "Tool",
            "name": "Grooming Vacuum Kit",
            "desc": "Professional grooming vacuum kit; with clipper and attachments it collects hair while trimming — for clean grooming.",
            "tags": [
              "Vacuum",
              "Grooming"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-blade.webp",
          "az": {
            "cat": "Ehtiyat hissə",
            "name": "Clipper Blade",
            "desc": "Tauro Pro Line tük maşınları üçün əvəzedici kəsici baş; iti və davamlı.",
            "tags": [
              "Bıçaq",
              "Ehtiyat"
            ]
          },
          "ru": {
            "cat": "Запчасть",
            "name": "Clipper Blade",
            "desc": "Сменный режущий блок для машинок Tauro Pro Line; острый и долговечный.",
            "tags": [
              "Лезвие",
              "Запчасть"
            ]
          },
          "en": {
            "cat": "Spare part",
            "name": "Clipper Blade",
            "desc": "Replacement cutting blade for Tauro Pro Line clippers; sharp and durable.",
            "tags": [
              "Blade",
              "Spare"
            ]
          }
        }
      ]
    },
    {
      "group": {
        "az": "Dırnaq qulluğu",
        "ru": "Уход за когтями",
        "en": "Claw care"
      },
      "species": "both",
      "items": [
        {
          "img": "assets/products/tpl-acc-scissors.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Claw Scissors",
            "desc": "Pişik və balaca heyvanlar üçün dırnaq qayçısı; ağac saplı, dəqiq kəsim.",
            "tags": [
              "Dırnaq",
              "Qayçı"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Claw Scissors",
            "desc": "Когтерез-ножницы для кошек и мелких животных; деревянные ручки, аккуратный срез.",
            "tags": [
              "Когти",
              "Ножницы"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Claw Scissors",
            "desc": "Claw scissors for cats and small pets; wooden handles, precise cut.",
            "tags": [
              "Claws",
              "Scissors"
            ]
          }
        },
        {
          "img": "assets/products/tpl-acc-clawclip.webp",
          "az": {
            "cat": "Aksesuar",
            "name": "Claw Clipper",
            "desc": "Ağac saplı dırnaq kəskisi; pişik və itlərin dırnaqlarının təhlükəsiz və dəqiq kəsimi üçün.",
            "tags": [
              "Dırnaq",
              "Kəski"
            ]
          },
          "ru": {
            "cat": "Аксессуар",
            "name": "Claw Clipper",
            "desc": "Когтерез с деревянными ручками; для безопасной и точной стрижки когтей кошек и собак.",
            "tags": [
              "Когти",
              "Когтерез"
            ]
          },
          "en": {
            "cat": "Accessory",
            "name": "Claw Clipper",
            "desc": "Claw clipper with wooden handles; for safe and precise trimming of cats' and dogs' claws.",
            "tags": [
              "Claws",
              "Clipper"
            ]
          }
        }
      ]
    },
    {
      "group": {
        "az": "Ultra Natural Care",
        "ru": "Ultra Natural Care",
        "en": "Ultra Natural Care"
      },
      "species": "both",
      "items": [
        {
          "img": "assets/products/tpl-un-deep.webp",
          "az": {
            "cat": "Şampun · Step 1",
            "name": "Deep Clean Shampoo",
            "desc": "Bütün tük tipləri üçün dərin təmizləyən şampun; dəri və tükdən artıq yağ, çirk və toz hissəciklərini təmizləyir. Adaçayı, pantenol və qliserinlə, 94% təbii.",
            "tags": [
              "Şampun",
              "Dərin təmizləmə"
            ]
          },
          "ru": {
            "cat": "Шампунь · Step 1",
            "name": "Deep Clean Shampoo",
            "desc": "Глубоко очищающий шампунь для всех типов шерсти; удаляет излишки жира, грязь и частицы пыли с кожи и шерсти. С шалфеем, пантенолом и глицерином, 94% натуральных компонентов.",
            "tags": [
              "Шампунь",
              "Глубокое очищение"
            ]
          },
          "en": {
            "cat": "Shampoo · Step 1",
            "name": "Deep Clean Shampoo",
            "desc": "Deep cleansing shampoo for all coat types; wicks away excess oil, dirt and dust particles from skin and coat. With sage, panthenol and glycerin, 94% natural.",
            "tags": [
              "Shampoo",
              "Deep clean"
            ]
          }
        },
        {
          "img": "assets/products/tpl-un-repair-sh.webp",
          "az": {
            "cat": "Şampun · Step 2",
            "name": "Repair & Nourish Shampoo",
            "desc": "Bütün tük tipləri üçün bərpa edən və qidalandıran şampun; tükün quruluşunu bərpa edir, susuzlaşmış dərini və zədələnmiş tükü canlandırır. 95% təbii.",
            "tags": [
              "Şampun",
              "Bərpa"
            ]
          },
          "ru": {
            "cat": "Шампунь · Step 2",
            "name": "Repair & Nourish Shampoo",
            "desc": "Восстанавливающий и питающий шампунь для всех типов шерсти; восстанавливает структуру волоса, оживляет обезвоженную кожу и повреждённую шерсть. 95% натуральных компонентов.",
            "tags": [
              "Шампунь",
              "Восстановление"
            ]
          },
          "en": {
            "cat": "Shampoo · Step 2",
            "name": "Repair & Nourish Shampoo",
            "desc": "Repairing and nourishing shampoo for all coat types; repairs hair structure, revitalizes dehydrated skin and damaged coat. 95% natural.",
            "tags": [
              "Shampoo",
              "Repair"
            ]
          }
        },
        {
          "img": "assets/products/tpl-un-repair-mask.webp",
          "az": {
            "cat": "Maska · Step 3",
            "name": "Repair & Nourish Mask",
            "desc": "Bütün tük tipləri üçün bərpaedici maska; şi yağı və hidrolizə olunmuş ipəklə tükü dərindən bərpa edir. 97% təbii.",
            "tags": [
              "Maska",
              "Bərpa"
            ]
          },
          "ru": {
            "cat": "Маска · Step 3",
            "name": "Repair & Nourish Mask",
            "desc": "Восстанавливающая маска для всех типов шерсти; глубоко восстанавливает с маслом ши и гидролизованным шёлком. 97% натуральных компонентов.",
            "tags": [
              "Маска",
              "Восстановление"
            ]
          },
          "en": {
            "cat": "Mask · Step 3",
            "name": "Repair & Nourish Mask",
            "desc": "Repairing mask for all coat types; deeply restores with shea butter and hydrolyzed silk. 97% natural.",
            "tags": [
              "Mask",
              "Repair"
            ]
          }
        },
        {
          "img": "assets/products/tpl-un-whitening.webp",
          "az": {
            "cat": "Şampun · Ağ tük",
            "name": "Whitening Shampoo",
            "desc": "Ağ və açıq tüklər üçün ağardıcı şampun; açıq və ağ tükü canlandırır və nəmləndirir. 92% təbii.",
            "tags": [
              "Şampun",
              "Ağ tük"
            ]
          },
          "ru": {
            "cat": "Шампунь · Белая шерсть",
            "name": "Whitening Shampoo",
            "desc": "Отбеливающий шампунь для белой и светлой шерсти; интенсивно осветляет и увлажняет светлую и белую шерсть. 92% натуральных компонентов.",
            "tags": [
              "Шампунь",
              "Белая шерсть"
            ]
          },
          "en": {
            "cat": "Shampoo · White coat",
            "name": "Whitening Shampoo",
            "desc": "Whitening shampoo for white and light coats; intensely brightens and hydrates light and white coats. 92% natural.",
            "tags": [
              "Shampoo",
              "White coat"
            ]
          }
        },
        {
          "img": "assets/products/tpl-un-hydrate-mask.webp",
          "az": {
            "cat": "Maska · Açıq tük",
            "name": "Intense Hydrate Mask",
            "desc": "Ağ və açıq tüklər üçün intensiv nəmləndirici maska; quru dərinin və açıq tükün təbii nəm balansını bərpa edir. 97% təbii.",
            "tags": [
              "Maska",
              "Nəmləndirmə"
            ]
          },
          "ru": {
            "cat": "Маска · Светлая шерсть",
            "name": "Intense Hydrate Mask",
            "desc": "Интенсивно увлажняющая маска для белой и светлой шерсти; восстанавливает естественный баланс влаги сухой кожи и светлой шерсти. 97% натуральных компонентов.",
            "tags": [
              "Маска",
              "Увлажнение"
            ]
          },
          "en": {
            "cat": "Mask · Light coat",
            "name": "Intense Hydrate Mask",
            "desc": "Intensive hydrating mask for white and light coats; restores the natural moisture balance of dry skin and light coat. 97% natural.",
            "tags": [
              "Mask",
              "Hydration"
            ]
          }
        },
        {
          "img": "assets/products/tpl-un-hydrate-sh.webp",
          "az": {
            "cat": "Şampun · Açıq tük",
            "name": "Intense Hydrate Shampoo",
            "desc": "Ağ və açıq tüklər üçün intensiv nəmləndirici şampun; quru dərini və açıq tükü nəmləndirir və təbii nəm balansını bərpa edir. Badam, üreya və bal ekstraktı ilə, 96% təbii.",
            "tags": [
              "Şampun",
              "Nəmləndirmə"
            ]
          },
          "ru": {
            "cat": "Шампунь · Светлая шерсть",
            "name": "Intense Hydrate Shampoo",
            "desc": "Интенсивно увлажняющий шампунь для белой и светлой шерсти; увлажняет сухую кожу и светлую шерсть, восстанавливает естественный баланс влаги. С миндалём, мочевиной и экстрактом мёда, 96% натуральных компонентов.",
            "tags": [
              "Шампунь",
              "Увлажнение"
            ]
          },
          "en": {
            "cat": "Shampoo · Light coat",
            "name": "Intense Hydrate Shampoo",
            "desc": "Intensively hydrating shampoo for white and light coats; hydrates dry skin and light coat and restores the natural moisture balance. With almond, urea and honey extract, 96% natural.",
            "tags": [
              "Shampoo",
              "Hydration"
            ]
          }
        },
        {
          "img": "assets/products/tpl-un-wc-deep.webp",
          "az": {
            "cat": "Şampun · Ağ tük",
            "name": "White Coat Deep Clean Shampoo",
            "desc": "Ağ və açıq tüklər üçün dərin təmizləyən şampun; sapı ağardan effekt verir, çirk və ləkələri təmizləyir. Bütün tük tipləri üçün.",
            "tags": [
              "Şampun",
              "Ağ tük"
            ]
          },
          "ru": {
            "cat": "Шампунь · Белая шерсть",
            "name": "White Coat Deep Clean Shampoo",
            "desc": "Глубоко очищающий шампунь для белой и светлой шерсти; придаёт осветляющий эффект, удаляет грязь и пятна. Для всех типов шерсти.",
            "tags": [
              "Шампунь",
              "Белая шерсть"
            ]
          },
          "en": {
            "cat": "Shampoo · White coat",
            "name": "White Coat Deep Clean Shampoo",
            "desc": "Deep cleansing shampoo for white and light coats; gives a brightening effect, removes dirt and stains. For all coat types.",
            "tags": [
              "Shampoo",
              "White coat"
            ]
          }
        }
      ]
    },
    {
      "group": {
        "az": "Pure Nature",
        "ru": "Pure Nature",
        "en": "Pure Nature"
      },
      "species": "both",
      "items": [
        {
          "img": "assets/products/tpl-pn-5in1.webp",
          "az": {
            "cat": "Şampun",
            "name": "5in1 Shampoo",
            "desc": "Nəmləndirilmiş və güclü tük üçün efir yağı əsaslı universal 5-i-1 şampun; silikon, SLS, paraben və mineral yağsız.",
            "tags": [
              "5in1",
              "Efir yağı"
            ]
          },
          "ru": {
            "cat": "Шампунь",
            "name": "5in1 Shampoo",
            "desc": "Универсальный шампунь 5в1 на эфирных маслах для увлажнённой и крепкой шерсти; без силиконов, SLS, парабенов и минеральных масел.",
            "tags": [
              "5в1",
              "Эфирные масла"
            ]
          },
          "en": {
            "cat": "Shampoo",
            "name": "5in1 Shampoo",
            "desc": "Universal 5-in-1 essential-oil shampoo for moisturized and strong hair; no silicones, SLS, parabens or mineral oils.",
            "tags": [
              "5in1",
              "Essential oils"
            ]
          }
        },
        {
          "img": "assets/products/tpl-pn-furgrowth.webp",
          "az": {
            "cat": "Şampun",
            "name": "Fur Growth Shampoo",
            "desc": "Tükün sıxlığı və yenidən böyüməsi üçün efir yağı əsaslı şampun.",
            "tags": [
              "Tük böyüməsi"
            ]
          },
          "ru": {
            "cat": "Шампунь",
            "name": "Fur Growth Shampoo",
            "desc": "Шампунь на эфирных маслах для густоты и роста шерсти.",
            "tags": [
              "Рост шерсти"
            ]
          },
          "en": {
            "cat": "Shampoo",
            "name": "Fur Growth Shampoo",
            "desc": "Essential-oil shampoo for coat density and regrowth.",
            "tags": [
              "Fur growth"
            ]
          }
        },
        {
          "img": "assets/products/tpl-pn-magicplex.webp",
          "az": {
            "cat": "Şampun",
            "name": "Magic-Plex Shampoo",
            "desc": "Tükü ani canlandıran efir yağı əsaslı bərpaedici şampun.",
            "tags": [
              "Bərpa"
            ]
          },
          "ru": {
            "cat": "Шампунь",
            "name": "Magic-Plex Shampoo",
            "desc": "Восстанавливающий шампунь на эфирных маслах для мгновенного оживления шерсти.",
            "tags": [
              "Восстановление"
            ]
          },
          "en": {
            "cat": "Shampoo",
            "name": "Magic-Plex Shampoo",
            "desc": "Repairing essential-oil shampoo for instant revitalization.",
            "tags": [
              "Repair"
            ]
          }
        },
        {
          "img": "assets/products/tpl-pn-5in1-cond.webp",
          "az": {
            "cat": "Kondisioner",
            "name": "5in1 Conditioner",
            "desc": "Nəmləndirilmiş və güclü tük üçün efir yağı əsaslı universal 5-i-1 kondisioner; silikon, SLS, paraben və mineral yağsız.",
            "tags": [
              "5in1",
              "Efir yağı"
            ]
          },
          "ru": {
            "cat": "Кондиционер",
            "name": "5in1 Conditioner",
            "desc": "Универсальный кондиционер 5в1 на эфирных маслах для увлажнённой и крепкой шерсти; без силиконов, SLS, парабенов и минеральных масел.",
            "tags": [
              "5в1",
              "Эфирные масла"
            ]
          },
          "en": {
            "cat": "Conditioner",
            "name": "5in1 Conditioner",
            "desc": "Universal 5-in-1 essential-oil conditioner for moisturized and strong hair; no silicones, SLS, parabens or mineral oils.",
            "tags": [
              "5in1",
              "Essential oils"
            ]
          }
        },
        {
          "img": "assets/products/tpl-pn-furgrowth-cond.webp",
          "az": {
            "cat": "Kondisioner",
            "name": "Fur Growth Conditioner",
            "desc": "Tükün sıxlığı və yenidən böyüməsi üçün efir yağı əsaslı kondisioner.",
            "tags": [
              "Tük böyüməsi"
            ]
          },
          "ru": {
            "cat": "Кондиционер",
            "name": "Fur Growth Conditioner",
            "desc": "Кондиционер на эфирных маслах для густоты и роста шерсти.",
            "tags": [
              "Рост шерсти"
            ]
          },
          "en": {
            "cat": "Conditioner",
            "name": "Fur Growth Conditioner",
            "desc": "Essential-oil conditioner for coat density and regrowth.",
            "tags": [
              "Fur growth"
            ]
          }
        },
        {
          "img": "assets/products/tpl-pn-furgrowth-leavein.webp",
          "az": {
            "cat": "Kondisioner · Yuyulmayan",
            "name": "Fur Growth Leave-in Conditioner",
            "desc": "Tükün sıxlığı və böyüməsi üçün efir yağı əsaslı yuyulmayan kondisioner; gün ərzində qoruyur və nəmləndirir. 250 ml.",
            "tags": [
              "Tük böyüməsi",
              "Yuyulmayan"
            ]
          },
          "ru": {
            "cat": "Кондиционер · Несмываемый",
            "name": "Fur Growth Leave-in Conditioner",
            "desc": "Несмываемый кондиционер на эфирных маслах для густоты и роста шерсти; защищает и увлажняет в течение дня. 250 мл.",
            "tags": [
              "Рост шерсти",
              "Несмываемый"
            ]
          },
          "en": {
            "cat": "Conditioner · Leave-in",
            "name": "Fur Growth Leave-in Conditioner",
            "desc": "Leave-in essential-oil conditioner for coat density and regrowth; protects and moisturizes throughout the day. 250 ml.",
            "tags": [
              "Fur growth",
              "Leave-in"
            ]
          }
        },
        {
          "img": "assets/products/tpl-pn-magicplex-cond.webp",
          "az": {
            "cat": "Kondisioner",
            "name": "Magic-Plex Conditioner",
            "desc": "Tükü ani canlandıran efir yağı əsaslı bərpaedici kondisioner.",
            "tags": [
              "Bərpa"
            ]
          },
          "ru": {
            "cat": "Кондиционер",
            "name": "Magic-Plex Conditioner",
            "desc": "Восстанавливающий кондиционер на эфирных маслах для мгновенного оживления шерсти.",
            "tags": [
              "Восстановление"
            ]
          },
          "en": {
            "cat": "Conditioner",
            "name": "Magic-Plex Conditioner",
            "desc": "Repairing essential-oil conditioner for instant revitalization.",
            "tags": [
              "Repair"
            ]
          }
        }
      ]
    }
  ],

  "misoko": [
    {
      group: { az: "Yumşaq plüş oyuncaqlar", ru: "Плюшевые игрушки", en: "Plush toys" },
      species: "dogs",
      items: [
        { img: "assets/products/misoko-beimr01182.webp",
          az: { cat: "Yumşaq oyuncaq", name: "Lemon", desc: "Səsli yumşaq plüş oyuncaq «Limon»; əyləncəli oyun və yumşaq gəmirmək üçün.", tags: ["Plüş", "Səsli"] },
          ru: { cat: "Плюшевая игрушка", name: "Лимон", desc: "Мягкая плюшевая игрушка «Лимон» с пищалкой; для весёлой игры и бережного покусывания.", tags: ["Плюш", "Пищалка"] },
          en: { cat: "Plush toy", name: "Lemon", desc: "Soft plush toy “Lemon” with a squeaker; for playful fun and gentle chewing.", tags: ["Plush", "Squeaky"] } },
        { img: "assets/products/misoko-beimr01181.webp",
          az: { cat: "Yumşaq oyuncaq", name: "Orange", desc: "Səsli yumşaq plüş oyuncaq «Portağal»; əyləncəli oyun və yumşaq gəmirmək üçün.", tags: ["Plüş", "Səsli"] },
          ru: { cat: "Плюшевая игрушка", name: "Апельсин", desc: "Мягкая плюшевая игрушка «Апельсин» с пищалкой; для весёлой игры и бережного покусывания.", tags: ["Плюш", "Пищалка"] },
          en: { cat: "Plush toy", name: "Orange", desc: "Soft plush toy “Orange” with a squeaker; for playful fun and gentle chewing.", tags: ["Plush", "Squeaky"] } },
        { img: "assets/products/misoko-beimr01157.webp",
          az: { cat: "Yumşaq oyuncaq", name: "Pear", desc: "Səsli yumşaq plüş oyuncaq «Armud»; əyləncəli oyun və yumşaq gəmirmək üçün.", tags: ["Plüş", "Səsli"] },
          ru: { cat: "Плюшевая игрушка", name: "Груша", desc: "Мягкая плюшевая игрушка «Груша» с пищалкой; для весёлой игры и бережного покусывания.", tags: ["Плюш", "Пищалка"] },
          en: { cat: "Plush toy", name: "Pear", desc: "Soft plush toy “Pear” with a squeaker; for playful fun and gentle chewing.", tags: ["Plush", "Squeaky"] } },
        { img: "assets/products/misoko-beimr01375.webp",
          az: { cat: "Yumşaq oyuncaq", name: "Avocado", desc: "Səsli yumşaq plüş oyuncaq «Avokado»; əyləncəli oyun və yumşaq gəmirmək üçün.", tags: ["Plüş", "Səsli"] },
          ru: { cat: "Плюшевая игрушка", name: "Авокадо", desc: "Мягкая плюшевая игрушка «Авокадо» с пищалкой; для весёлой игры и бережного покусывания.", tags: ["Плюш", "Пищалка"] },
          en: { cat: "Plush toy", name: "Avocado", desc: "Soft plush toy “Avocado” with a squeaker; for playful fun and gentle chewing.", tags: ["Plush", "Squeaky"] } },
        { img: "assets/products/misoko-beimr01373.webp",
          az: { cat: "Yumşaq oyuncaq", name: "Kiwi", desc: "Səsli yumşaq plüş oyuncaq «Kivi»; əyləncəli oyun və yumşaq gəmirmək üçün.", tags: ["Plüş", "Səsli"] },
          ru: { cat: "Плюшевая игрушка", name: "Киви", desc: "Мягкая плюшевая игрушка «Киви» с пищалкой; для весёлой игры и бережного покусывания.", tags: ["Плюш", "Пищалка"] },
          en: { cat: "Plush toy", name: "Kiwi", desc: "Soft plush toy “Kiwi” with a squeaker; for playful fun and gentle chewing.", tags: ["Plush", "Squeaky"] } },
        { img: "assets/products/misoko-beimr01374.webp",
          az: { cat: "Yumşaq oyuncaq", name: "Grape", desc: "Səsli yumşaq plüş oyuncaq «Üzüm»; əyləncəli oyun və yumşaq gəmirmək üçün.", tags: ["Plüş", "Səsli"] },
          ru: { cat: "Плюшевая игрушка", name: "Виноград", desc: "Мягкая плюшевая игрушка «Виноград» с пищалкой; для весёлой игры и бережного покусывания.", tags: ["Плюш", "Пищалка"] },
          en: { cat: "Plush toy", name: "Grape", desc: "Soft plush toy “Grape” with a squeaker; for playful fun and gentle chewing.", tags: ["Plush", "Squeaky"] } },
        { img: "assets/products/misoko-hanyt132409.webp",
          az: { cat: "Yumşaq oyuncaq", name: "Ostrich", desc: "Səsli yumşaq plüş oyuncaq «Dəvəquşu»; əyləncəli oyun və yumşaq gəmirmək üçün.", tags: ["Plüş", "Səsli"] },
          ru: { cat: "Плюшевая игрушка", name: "Страус", desc: "Мягкая плюшевая игрушка «Страус» с пищалкой; для весёлой игры и бережного покусывания.", tags: ["Плюш", "Пищалка"] },
          en: { cat: "Plush toy", name: "Ostrich", desc: "Soft plush toy “Ostrich” with a squeaker; for playful fun and gentle chewing.", tags: ["Plush", "Squeaky"] } }
      ]
    },
    {
      group: { az: "Lateks heyvancıqlar və fiqurlar", ru: "Латексные зверюшки и фигурки", en: "Latex animals & figures" },
      species: "dogs",
      items: [
        { img: "assets/products/misoko-beirj02939.webp",
          az: { cat: "Lateks oyuncaq", name: "Dachshund dog", desc: "Səsli lateks/rezin oyuncaq «Taksa it»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Собачка такса", desc: "Латексная/резиновая игрушка-пищалка «Собачка такса»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Dachshund dog", desc: "Latex/rubber squeaky toy “Dachshund dog”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj05706.webp",
          az: { cat: "Lateks oyuncaq", name: "Mouse", desc: "Səsli lateks/rezin oyuncaq «Siçan»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Мышка", desc: "Латексная/резиновая игрушка-пищалка «Мышка»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Mouse", desc: "Latex/rubber squeaky toy “Mouse”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj01393.webp",
          az: { cat: "Lateks oyuncaq", name: "Duck", desc: "Səsli lateks/rezin oyuncaq «Ördək»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Уточка", desc: "Латексная/резиновая игрушка-пищалка «Уточка»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Duck", desc: "Latex/rubber squeaky toy “Duck”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj01391.webp",
          az: { cat: "Lateks oyuncaq", name: "Rooster", desc: "Səsli lateks/rezin oyuncaq «Xoruz»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Петух", desc: "Латексная/резиновая игрушка-пищалка «Петух»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Rooster", desc: "Latex/rubber squeaky toy “Rooster”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj05707.webp",
          az: { cat: "Lateks oyuncaq", name: "Fox", desc: "Səsli lateks/rezin oyuncaq «Tülkü»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Лиса", desc: "Латексная/резиновая игрушка-пищалка «Лиса»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Fox", desc: "Latex/rubber squeaky toy “Fox”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj03769.webp",
          az: { cat: "Lateks oyuncaq", name: "Hedgehog", desc: "Səsli lateks/rezin oyuncaq «Kirpi»; yumşaq və gəmirməyə davamlı. Bir neçə rəngdə mövcuddur.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Ёжик", desc: "Латексная/резиновая игрушка-пищалка «Ёжик»; мягкая и устойчивая к покусыванию. Доступно в нескольких цветах.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Hedgehog", desc: "Latex/rubber squeaky toy “Hedgehog”; soft and chew-resistant. Available in several colours.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj02573.webp",
          az: { cat: "Lateks oyuncaq", name: "Elephant", desc: "Səsli lateks/rezin oyuncaq «Fil»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Слоник", desc: "Латексная/резиновая игрушка-пищалка «Слоник»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Elephant", desc: "Latex/rubber squeaky toy “Elephant”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj05710.webp",
          az: { cat: "Lateks oyuncaq", name: "Hippo", desc: "Səsli lateks/rezin oyuncaq «Begemot»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Бегемот", desc: "Латексная/резиновая игрушка-пищалка «Бегемот»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Hippo", desc: "Latex/rubber squeaky toy “Hippo”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj01770.webp",
          az: { cat: "Lateks oyuncaq", name: "Rhino", desc: "Səsli lateks/rezin oyuncaq «Kərgədan»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Носорог", desc: "Латексная/резиновая игрушка-пищалка «Носорог»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Rhino", desc: "Latex/rubber squeaky toy “Rhino”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj06663.webp",
          az: { cat: "Lateks oyuncaq", name: "Seal", desc: "Səsli lateks/rezin oyuncaq «Su iti»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Тюлень", desc: "Латексная/резиновая игрушка-пищалка «Тюлень»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Seal", desc: "Latex/rubber squeaky toy “Seal”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj05708.webp",
          az: { cat: "Lateks oyuncaq", name: "Shark", desc: "Səsli lateks/rezin oyuncaq «Akula»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Акула", desc: "Латексная/резиновая игрушка-пищалка «Акула»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Shark", desc: "Latex/rubber squeaky toy “Shark”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beimr01372.webp",
          az: { cat: "Lateks oyuncaq", name: "Moon", desc: "Səsli lateks/rezin oyuncaq «Ay»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Луна", desc: "Латексная/резиновая игрушка-пищалка «Луна»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Moon", desc: "Latex/rubber squeaky toy “Moon”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj03851.webp",
          az: { cat: "Lateks oyuncaq", name: "Sneaker shoe", desc: "Səsli lateks/rezin oyuncaq «Ayaqqabı»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Кроссовок", desc: "Латексная/резиновая игрушка-пищалка «Кроссовок»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Sneaker shoe", desc: "Latex/rubber squeaky toy “Sneaker shoe”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } }
      ]
    },
    {
      group: { az: "Lateks dinozavrlar və sürünənlər", ru: "Латексные динозавры и рептилии", en: "Latex dinosaurs & reptiles" },
      species: "dogs",
      items: [
        { img: "assets/products/misoko-beitj00614.webp",
          az: { cat: "Lateks oyuncaq", name: "Dinosaur", desc: "Səsli lateks/rezin oyuncaq «Dinozavr»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Динозавр", desc: "Латексная/резиновая игрушка-пищалка «Динозавр»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Dinosaur", desc: "Latex/rubber squeaky toy “Dinosaur”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj06374.webp",
          az: { cat: "Lateks oyuncaq", name: "Dinosaur (Brontosaurus)", desc: "Səsli lateks/rezin oyuncaq «Dinozavr (brontozavr)»; yumşaq və gəmirməyə davamlı. Bir neçə rəngdə mövcuddur.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Динозавр (бронтозавр)", desc: "Латексная/резиновая игрушка-пищалка «Динозавр (бронтозавр)»; мягкая и устойчивая к покусыванию. Доступно в нескольких цветах.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Dinosaur (Brontosaurus)", desc: "Latex/rubber squeaky toy “Dinosaur (Brontosaurus)”; soft and chew-resistant. Available in several colours.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beitj00613.webp",
          az: { cat: "Lateks oyuncaq", name: "Dinosaur (Stegosaurus)", desc: "Səsli lateks/rezin oyuncaq «Dinozavr (Steqozavr)»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Динозавр (Стегозавр)", desc: "Латексная/резиновая игрушка-пищалка «Динозавр (Стегозавр)»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Dinosaur (Stegosaurus)", desc: "Latex/rubber squeaky toy “Dinosaur (Stegosaurus)”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj06765.webp",
          az: { cat: "Lateks oyuncaq", name: "Crocodile", desc: "Səsli lateks/rezin oyuncaq «Timsah»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Крокодильчик", desc: "Латексная/резиновая игрушка-пищалка «Крокодильчик»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Crocodile", desc: "Latex/rubber squeaky toy “Crocodile”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj06664.webp",
          az: { cat: "Lateks oyuncaq", name: "Turtle", desc: "Səsli lateks/rezin oyuncaq «Tısbağa»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Черепаха", desc: "Латексная/резиновая игрушка-пищалка «Черепаха»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Turtle", desc: "Latex/rubber squeaky toy “Turtle”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } }
      ]
    },
    {
      group: { az: "Lateks yeməklər və içkilər", ru: "Латексная еда и напитки", en: "Latex food & drinks" },
      species: "dogs",
      items: [
        { img: "assets/products/misoko-beimr01503.webp",
          az: { cat: "Lateks oyuncaq", name: "Broccoli", desc: "Səsli lateks/rezin oyuncaq «Brokoli»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Брокколи", desc: "Латексная/резиновая игрушка-пищалка «Брокколи»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Broccoli", desc: "Latex/rubber squeaky toy “Broccoli”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beimr01502.webp",
          az: { cat: "Lateks oyuncaq", name: "Garlic", desc: "Səsli lateks/rezin oyuncaq «Sarımsaq»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Чеснок", desc: "Латексная/резиновая игрушка-пищалка «Чеснок»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Garlic", desc: "Latex/rubber squeaky toy “Garlic”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj03530.webp",
          az: { cat: "Lateks oyuncaq", name: "Salmon sushi (nigiri)", desc: "Səsli lateks/rezin oyuncaq «Qızılbalıq suşi (nigiri)»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Суши с лососем (нигири)", desc: "Латексная/резиновая игрушка-пищалка «Суши с лососем (нигири)»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Salmon sushi (nigiri)", desc: "Latex/rubber squeaky toy “Salmon sushi (nigiri)”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj03528.webp",
          az: { cat: "Lateks oyuncaq", name: "Sushi roll", desc: "Səsli lateks/rezin oyuncaq «Suşi roll»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Суши-ролл", desc: "Латексная/резиновая игрушка-пищалка «Суши-ролл»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Sushi roll", desc: "Latex/rubber squeaky toy “Sushi roll”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj03707.webp",
          az: { cat: "Lateks oyuncaq", name: "Apple juice carton", desc: "Səsli lateks/rezin oyuncaq «Alma şirəsi paketi»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Пакет яблочного сока", desc: "Латексная/резиновая игрушка-пищалка «Пакет яблочного сока»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Apple juice carton", desc: "Latex/rubber squeaky toy “Apple juice carton”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj03706.webp",
          az: { cat: "Lateks oyuncaq", name: "Orange juice bottle", desc: "Səsli lateks/rezin oyuncaq «Portağal şirəsi butulkası»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Бутылка апельсинового сока", desc: "Латексная/резиновая игрушка-пищалка «Бутылка апельсинового сока»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Orange juice bottle", desc: "Latex/rubber squeaky toy “Orange juice bottle”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj03708.webp",
          az: { cat: "Lateks oyuncaq", name: "Grape soda can", desc: "Səsli lateks/rezin oyuncaq «Üzüm qazlı içki bankası»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Банка виноградной газировки", desc: "Латексная/резиновая игрушка-пищалка «Банка виноградной газировки»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Grape soda can", desc: "Latex/rubber squeaky toy “Grape soda can”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } }
      ]
    },
    {
      group: { az: "Lentli və ayaqlı lateks oyuncaqlar", ru: "Латексные игрушки с ленточками и лапками", en: "Latex toys with ribbons & legs" },
      species: "dogs",
      items: [
        { img: "assets/products/misoko-beitr00082.webp",
          az: { cat: "Lateks oyuncaq", name: "Dog with ribbons", desc: "Səsli lateks/rezin oyuncaq «Lentli it»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Собачка с лентами", desc: "Латексная/резиновая игрушка-пищалка «Собачка с лентами»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Dog with ribbons", desc: "Latex/rubber squeaky toy “Dog with ribbons”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beitr00083.webp",
          az: { cat: "Lateks oyuncaq", name: "Rabbit with ribbons", desc: "Səsli lateks/rezin oyuncaq «Lentli dovşan»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Зайчик с лентами", desc: "Латексная/резиновая игрушка-пищалка «Зайчик с лентами»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Rabbit with ribbons", desc: "Latex/rubber squeaky toy “Rabbit with ribbons”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beitr00081.webp",
          az: { cat: "Lateks oyuncaq", name: "Rabbit with legs", desc: "Səsli lateks/rezin oyuncaq «Ayaqlı dovşan»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Зайчик с лапками", desc: "Латексная/резиновая игрушка-пищалка «Зайчик с лапками»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Rabbit with legs", desc: "Latex/rubber squeaky toy “Rabbit with legs”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beitr00080.webp",
          az: { cat: "Lateks oyuncaq", name: "Rooster with legs", desc: "Səsli lateks/rezin oyuncaq «Ayaqlı xoruz»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Петушок с лапками", desc: "Латексная/резиновая игрушка-пищалка «Петушок с лапками»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Rooster with legs", desc: "Latex/rubber squeaky toy “Rooster with legs”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } }
      ]
    },
    {
      group: { az: "Yorğanlı sakitləşdirici oyuncaqlar", ru: "Игрушки-комфортеры с пелёнкой", en: "Comforter toys with blanket" },
      species: "dogs",
      items: [
        { img: "assets/products/misoko-beirj03416.webp",
          az: { cat: "Lateks oyuncaq", name: "Cow with blanket", desc: "Səsli lateks/rezin oyuncaq «Yorğanlı inək»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Коровка с пелёнкой", desc: "Латексная/резиновая игрушка-пищалка «Коровка с пелёнкой»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Cow with blanket", desc: "Latex/rubber squeaky toy “Cow with blanket”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj03415.webp",
          az: { cat: "Lateks oyuncaq", name: "Giraffe with blanket", desc: "Səsli lateks/rezin oyuncaq «Yorğanlı zürafə»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Жираф с пелёнкой", desc: "Латексная/резиновая игрушка-пищалка «Жираф с пелёнкой»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Giraffe with blanket", desc: "Latex/rubber squeaky toy “Giraffe with blanket”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } }
      ]
    },
    {
      group: { az: "Kəndirli lateks oyuncaqlar", ru: "Латексные игрушки с канатом", en: "Latex toys with rope" },
      species: "dogs",
      items: [
        { img: "assets/products/misoko-beirj06912.webp",
          az: { cat: "Lateks oyuncaq", name: "Bird on a rope", desc: "Səsli lateks/rezin oyuncaq «Quş kəndirdə»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Птичка на канате", desc: "Латексная/резиновая игрушка-пищалка «Птичка на канате»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Bird on a rope", desc: "Latex/rubber squeaky toy “Bird on a rope”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj06914.webp",
          az: { cat: "Lateks oyuncaq", name: "Orange on a rope", desc: "Səsli lateks/rezin oyuncaq «Portağal kəndirdə»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Апельсин на канате", desc: "Латексная/резиновая игрушка-пищалка «Апельсин на канате»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Orange on a rope", desc: "Latex/rubber squeaky toy “Orange on a rope”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj06913.webp",
          az: { cat: "Lateks oyuncaq", name: "Piglet on a rope", desc: "Səsli lateks/rezin oyuncaq «Donuz balası kəndirdə»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Поросёнок на канате", desc: "Латексная/резиновая игрушка-пищалка «Поросёнок на канате»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Piglet on a rope", desc: "Latex/rubber squeaky toy “Piglet on a rope”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirm00155.webp",
          az: { cat: "Lateks oyuncaq", name: "Dog with rope tail", desc: "Səsli lateks/rezin oyuncaq «İt kəndir quyruqlu»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Собачка с канатным хвостом", desc: "Латексная/резиновая игрушка-пищалка «Собачка с канатным хвостом»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Dog with rope tail", desc: "Latex/rubber squeaky toy “Dog with rope tail”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirm00186.webp",
          az: { cat: "Lateks oyuncaq", name: "Unicorn with rope tail", desc: "Səsli lateks/rezin oyuncaq «Təkbuynuz kəndir quyruqlu»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Единорог с канатным хвостом", desc: "Латексная/резиновая игрушка-пищалка «Единорог с канатным хвостом»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Unicorn with rope tail", desc: "Latex/rubber squeaky toy “Unicorn with rope tail”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirm00206.webp",
          az: { cat: "Lateks oyuncaq", name: "Dinosaur with rope tail", desc: "Səsli lateks/rezin oyuncaq «Dinozavr kəndir quyruqlu»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Динозавр с канатным хвостом", desc: "Латексная/резиновая игрушка-пищалка «Динозавр с канатным хвостом»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Dinosaur with rope tail", desc: "Latex/rubber squeaky toy “Dinosaur with rope tail”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } }
      ]
    },
    {
      group: { az: "Səsli lateks toplar", ru: "Латексные мячики с пищалкой", en: "Squeaky latex balls" },
      species: "dogs",
      items: [
        { img: "assets/products/misoko-beirj01523.webp",
          az: { cat: "Lateks oyuncaq", name: "Soccer ball", desc: "Səsli lateks/rezin oyuncaq «Futbol topu»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Футбольный мяч", desc: "Латексная/резиновая игрушка-пищалка «Футбольный мяч»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Soccer ball", desc: "Latex/rubber squeaky toy “Soccer ball”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj01525.webp",
          az: { cat: "Lateks oyuncaq", name: "Basketball", desc: "Səsli lateks/rezin oyuncaq «Basketbol topu»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Баскетбольный мяч", desc: "Латексная/резиновая игрушка-пищалка «Баскетбольный мяч»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Basketball", desc: "Latex/rubber squeaky toy “Basketball”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj01524.webp",
          az: { cat: "Lateks oyuncaq", name: "Rugby ball", desc: "Səsli lateks/rezin oyuncaq «Reqbi topu»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Мяч для регби", desc: "Латексная/резиновая игрушка-пищалка «Мяч для регби»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Rugby ball", desc: "Latex/rubber squeaky toy “Rugby ball”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beixj00602.webp",
          az: { cat: "Lateks oyuncaq", name: "Rugby ball with tail", desc: "Səsli lateks/rezin oyuncaq «Quyruqlu reqbi topu»; yumşaq və gəmirməyə davamlı. Bir neçə rəngdə mövcuddur.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Мяч-регби с хвостом", desc: "Латексная/резиновая игрушка-пищалка «Мяч-регби с хвостом»; мягкая и устойчивая к покусыванию. Доступно в нескольких цветах.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Rugby ball with tail", desc: "Latex/rubber squeaky toy “Rugby ball with tail”; soft and chew-resistant. Available in several colours.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beixj00603.webp",
          az: { cat: "Lateks oyuncaq", name: "Fish-tail rugby ball", desc: "Səsli lateks/rezin oyuncaq «Balıq quyruqlu reqbi topu»; yumşaq və gəmirməyə davamlı. Bir neçə rəngdə mövcuddur.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Регби-мяч с хвостом рыбки", desc: "Латексная/резиновая игрушка-пищалка «Регби-мяч с хвостом рыбки»; мягкая и устойчивая к покусыванию. Доступно в нескольких цветах.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Fish-tail rugby ball", desc: "Latex/rubber squeaky toy “Fish-tail rugby ball”; soft and chew-resistant. Available in several colours.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beixj00288.webp",
          az: { cat: "Lateks oyuncaq", name: "Spiky ball", desc: "Səsli lateks/rezin oyuncaq «Tikanlı top»; yumşaq və gəmirməyə davamlı.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Мяч с шипами", desc: "Латексная/резиновая игрушка-пищалка «Мяч с шипами»; мягкая и устойчивая к покусыванию.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Spiky ball", desc: "Latex/rubber squeaky toy “Spiky ball”; soft and chew-resistant.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beitj00795.webp",
          az: { cat: "Lateks oyuncaq", name: "Ball with hearts", desc: "Səsli lateks/rezin oyuncaq «Ürəkli top»; yumşaq və gəmirməyə davamlı. Bir neçə rəngdə mövcuddur.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Мячик с сердечками", desc: "Латексная/резиновая игрушка-пищалка «Мячик с сердечками»; мягкая и устойчивая к покусыванию. Доступно в нескольких цветах.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Ball with hearts", desc: "Latex/rubber squeaky toy “Ball with hearts”; soft and chew-resistant. Available in several colours.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj06635.webp",
          az: { cat: "Lateks oyuncaq", name: "Cat face ball", desc: "Səsli lateks/rezin oyuncaq «Pişik topu»; yumşaq və gəmirməyə davamlı. Bir neçə rəngdə mövcuddur.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Мячик-котик", desc: "Латексная/резиновая игрушка-пищалка «Мячик-котик»; мягкая и устойчивая к покусыванию. Доступно в нескольких цветах.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Cat face ball", desc: "Latex/rubber squeaky toy “Cat face ball”; soft and chew-resistant. Available in several colours.", tags: ["Latex", "Squeaky"] } }
      ]
    },
    {
      group: { az: "Futbol və tennis topları", ru: "Футбольные и теннисные мячи", en: "Soccer & tennis balls" },
      species: "dogs",
      items: [
        { img: "assets/products/misoko-kinmsk70106.webp",
          az: { cat: "Top", name: "Soccer ball with tabs", desc: "Oyun topu «Tutacaqlı futbol topu»; aktiv oyun, atma və apportirovka üçün.", tags: ["Top"] },
          ru: { cat: "Мячик", name: "Футбольный мяч с захватами", desc: "Игровой мячик «Футбольный мяч с захватами»; для активной игры, бросков и апортировки.", tags: ["Мяч"] },
          en: { cat: "Ball", name: "Soccer ball with tabs", desc: "Play ball “Soccer ball with tabs”; for active play, throwing and fetch.", tags: ["Ball"] } },
        { img: "assets/products/misoko-kinmsk70555.webp",
          az: { cat: "Top", name: "Lime soccer ball with tabs", desc: "Oyun topu «Tutacaqlı Lime futbol topu»; aktiv oyun, atma və apportirovka üçün.", tags: ["Top"] },
          ru: { cat: "Мячик", name: "Футбольный мяч Лайм с захватами", desc: "Игровой мячик «Футбольный мяч Лайм с захватами»; для активной игры, бросков и апортировки.", tags: ["Мяч"] },
          en: { cat: "Ball", name: "Lime soccer ball with tabs", desc: "Play ball “Lime soccer ball with tabs”; for active play, throwing and fetch.", tags: ["Ball"] } },
        { img: "assets/products/misoko-kinmsk70556.webp",
          az: { cat: "Top", name: "Watermelon soccer ball with tabs", desc: "Oyun topu «Tutacaqlı Qarpız futbol topu»; aktiv oyun, atma və apportirovka üçün.", tags: ["Top"] },
          ru: { cat: "Мячик", name: "Футбольный мяч Арбуз с захватами", desc: "Игровой мячик «Футбольный мяч Арбуз с захватами»; для активной игры, бросков и апортировки.", tags: ["Мяч"] },
          en: { cat: "Ball", name: "Watermelon soccer ball with tabs", desc: "Play ball “Watermelon soccer ball with tabs”; for active play, throwing and fetch.", tags: ["Ball"] } },
        { img: "assets/products/misoko-anhmsk70139.webp",
          az: { cat: "Top", name: "Tennis ball set", desc: "Oyun topu «Tennis topu dəsti»; aktiv oyun, atma və apportirovka üçün.", tags: ["Top"] },
          ru: { cat: "Мячик", name: "Набор теннисных мячей", desc: "Игровой мячик «Набор теннисных мячей»; для активной игры, бросков и апортировки.", tags: ["Мяч"] },
          en: { cat: "Ball", name: "Tennis ball set", desc: "Play ball “Tennis ball set”; for active play, throwing and fetch.", tags: ["Ball"] } },
        { img: "assets/products/misoko-msktxdt12501.webp",
          az: { cat: "Top", name: "Tennis ball on rope", desc: "Oyun topu «Kəndirli tennis topu»; aktiv oyun, atma və apportirovka üçün.", tags: ["Top"] },
          ru: { cat: "Мячик", name: "Теннисный мяч на канате", desc: "Игровой мячик «Теннисный мяч на канате»; для активной игры, бросков и апортировки.", tags: ["Мяч"] },
          en: { cat: "Ball", name: "Tennis ball on rope", desc: "Play ball “Tennis ball on rope”; for active play, throwing and fetch.", tags: ["Ball"] } }
      ]
    },
    {
      group: { az: "Kəndir və çəkişmə oyuncaqları", ru: "Канатные игрушки и перетяжки", en: "Rope & tug toys" },
      species: "dogs",
      items: [
        { img: "assets/products/misoko-shnpakdt5903.webp",
          az: { cat: "Kəndir oyuncaq", name: "Cotton rope tug toy with knots", desc: "Kəndir oyuncaq «Düyünlü pambıq çəkişmə kəndiri»; çəkişmə oyunu və dişlərin təbii təmizlənməsi üçün.", tags: ["Kəndir", "Dartışma"] },
          ru: { cat: "Канатная игрушка", name: "Канатная игрушка-погрызушка с узлами", desc: "Канатная игрушка «Канатная игрушка-погрызушка с узлами»; для перетягивания и естественной чистки зубов.", tags: ["Канат", "Перетягивание"] },
          en: { cat: "Rope toy", name: "Cotton rope tug toy with knots", desc: "Rope toy “Cotton rope tug toy with knots”; for tug-of-war and natural teeth cleaning.", tags: ["Rope", "Tug"] } },
        { img: "assets/products/misoko-mskakdt5905.webp",
          az: { cat: "Kəndir oyuncaq", name: "Knotted rope toy", desc: "Kəndir oyuncaq «Düyünlü kəndir»; çəkişmə oyunu və dişlərin təbii təmizlənməsi üçün. Bir neçə rəngdə mövcuddur.", tags: ["Kəndir", "Dartışma"] },
          ru: { cat: "Канатная игрушка", name: "Канат с узлами", desc: "Канатная игрушка «Канат с узлами»; для перетягивания и естественной чистки зубов. Доступно в нескольких цветах.", tags: ["Канат", "Перетягивание"] },
          en: { cat: "Rope toy", name: "Knotted rope toy", desc: "Rope toy “Knotted rope toy”; for tug-of-war and natural teeth cleaning. Available in several colours.", tags: ["Rope", "Tug"] } },
        { img: "assets/products/misoko-mskakdt5903.webp",
          az: { cat: "Kəndir oyuncaq", name: "Braided rope toy with knots", desc: "Kəndir oyuncaq «Düyünlü hörülmüş kəndir oyuncağı»; çəkişmə oyunu və dişlərin təbii təmizlənməsi üçün.", tags: ["Kəndir", "Dartışma"] },
          ru: { cat: "Канатная игрушка", name: "Плетёная игрушка-канат с узлами", desc: "Канатная игрушка «Плетёная игрушка-канат с узлами»; для перетягивания и естественной чистки зубов.", tags: ["Канат", "Перетягивание"] },
          en: { cat: "Rope toy", name: "Braided rope toy with knots", desc: "Rope toy “Braided rope toy with knots”; for tug-of-war and natural teeth cleaning.", tags: ["Rope", "Tug"] } },
        { img: "assets/products/misoko-shnptxdt15101.webp",
          az: { cat: "Kəndir oyuncaq", name: "Woven rope tug mat", desc: "Kəndir oyuncaq «Hörmə kəndir oyuncağı»; çəkişmə oyunu və dişlərin təbii təmizlənməsi üçün.", tags: ["Kəndir", "Dartışma"] },
          ru: { cat: "Канатная игрушка", name: "Плетёная игрушка-перетяжка", desc: "Канатная игрушка «Плетёная игрушка-перетяжка»; для перетягивания и естественной чистки зубов.", tags: ["Канат", "Перетягивание"] },
          en: { cat: "Rope toy", name: "Woven rope tug mat", desc: "Rope toy “Woven rope tug mat”; for tug-of-war and natural teeth cleaning.", tags: ["Rope", "Tug"] } },
        { img: "assets/products/misoko-beitr00117.webp",
          az: { cat: "Kəndir oyuncaq", name: "Rope with ball", desc: "Kəndir oyuncaq «Toplu kəndir»; çəkişmə oyunu və dişlərin təbii təmizlənməsi üçün. Bir neçə rəngdə mövcuddur.", tags: ["Kəndir", "Dartışma"] },
          ru: { cat: "Канатная игрушка", name: "Канат с мячом", desc: "Канатная игрушка «Канат с мячом»; для перетягивания и естественной чистки зубов. Доступно в нескольких цветах.", tags: ["Канат", "Перетягивание"] },
          en: { cat: "Rope toy", name: "Rope with ball", desc: "Rope toy “Rope with ball”; for tug-of-war and natural teeth cleaning. Available in several colours.", tags: ["Rope", "Tug"] } },
        { img: "assets/products/misoko-beitr00181.webp",
          az: { cat: "Kəndir oyuncaq", name: "Rope with rubber spiral", desc: "Kəndir oyuncaq «Rezin spiralli kəndir»; çəkişmə oyunu və dişlərin təbii təmizlənməsi üçün. Bir neçə rəngdə mövcuddur.", tags: ["Kəndir", "Dartışma"] },
          ru: { cat: "Канатная игрушка", name: "Канат с резиновой спиралью", desc: "Канатная игрушка «Канат с резиновой спиралью»; для перетягивания и естественной чистки зубов. Доступно в нескольких цветах.", tags: ["Канат", "Перетягивание"] },
          en: { cat: "Rope toy", name: "Rope with rubber spiral", desc: "Rope toy “Rope with rubber spiral”; for tug-of-war and natural teeth cleaning. Available in several colours.", tags: ["Rope", "Tug"] } },
        { img: "assets/products/misoko-msktxdt5303.webp",
          az: { cat: "Kəndir oyuncaq", name: "Canvas bone with rope", desc: "Kəndir oyuncaq «Kəndirli parça sümük»; çəkişmə oyunu və dişlərin təbii təmizlənməsi üçün.", tags: ["Kəndir", "Dartışma"] },
          ru: { cat: "Канатная игрушка", name: "Тканевая косточка с канатом", desc: "Канатная игрушка «Тканевая косточка с канатом»; для перетягивания и естественной чистки зубов.", tags: ["Канат", "Перетягивание"] },
          en: { cat: "Rope toy", name: "Canvas bone with rope", desc: "Rope toy “Canvas bone with rope”; for tug-of-war and natural teeth cleaning.", tags: ["Rope", "Tug"] } },
        { img: "assets/products/misoko-msktxdt5204.webp",
          az: { cat: "Kəndir oyuncaq", name: "Canvas Y-bone with rope", desc: "Kəndir oyuncaq «Kəndirli Y formalı parça sümük»; çəkişmə oyunu və dişlərin təbii təmizlənməsi üçün.", tags: ["Kəndir", "Dartışma"] },
          ru: { cat: "Канатная игрушка", name: "Тканевая косточка-игрек с канатом", desc: "Канатная игрушка «Тканевая косточка-игрек с канатом»; для перетягивания и естественной чистки зубов.", tags: ["Канат", "Перетягивание"] },
          en: { cat: "Rope toy", name: "Canvas Y-bone with rope", desc: "Rope toy “Canvas Y-bone with rope”; for tug-of-war and natural teeth cleaning.", tags: ["Rope", "Tug"] } }
      ]
    },
    {
      group: { az: "Strong — möhkəm parça oyuncaqlar", ru: "Strong — прочные тканевые игрушки", en: "Strong — tough fabric toys" },
      species: "dogs",
      items: [
        { img: "assets/products/misoko-hanyt133752.webp",
          az: { cat: "Kəndir oyuncaq", name: "Koala rope toy", desc: "Kəndir oyuncaq «Kəndir oyuncaq Koala»; çəkişmə oyunu və dişlərin təbii təmizlənməsi üçün.", tags: ["Kəndir", "Dartışma"] },
          ru: { cat: "Канатная игрушка", name: "Канатная игрушка Коала", desc: "Канатная игрушка «Канатная игрушка Коала»; для перетягивания и естественной чистки зубов.", tags: ["Канат", "Перетягивание"] },
          en: { cat: "Rope toy", name: "Koala rope toy", desc: "Rope toy “Koala rope toy”; for tug-of-war and natural teeth cleaning.", tags: ["Rope", "Tug"] } },
        { img: "assets/products/misoko-hanyt133742.webp",
          az: { cat: "Kəndir oyuncaq", name: "Moose with rope knot", desc: "Kəndir oyuncaq «Sığın düyünlü kəndirlə»; çəkişmə oyunu və dişlərin təbii təmizlənməsi üçün.", tags: ["Kəndir", "Dartışma"] },
          ru: { cat: "Канатная игрушка", name: "Лось с канатным узлом", desc: "Канатная игрушка «Лось с канатным узлом»; для перетягивания и естественной чистки зубов.", tags: ["Канат", "Перетягивание"] },
          en: { cat: "Rope toy", name: "Moose with rope knot", desc: "Rope toy “Moose with rope knot”; for tug-of-war and natural teeth cleaning.", tags: ["Rope", "Tug"] } },
        { img: "assets/products/misoko-hanyt125395.webp",
          az: { cat: "Kəndir oyuncaq", name: "Crocodile rope tug toy", desc: "Kəndir oyuncaq «Timsah kəndirli oyuncaq»; çəkişmə oyunu və dişlərin təbii təmizlənməsi üçün.", tags: ["Kəndir", "Dartışma"] },
          ru: { cat: "Канатная игрушка", name: "Крокодил с канатом (игрушка-перетяжка)", desc: "Канатная игрушка «Крокодил с канатом (игрушка-перетяжка)»; для перетягивания и естественной чистки зубов.", tags: ["Канат", "Перетягивание"] },
          en: { cat: "Rope toy", name: "Crocodile rope tug toy", desc: "Rope toy “Crocodile rope tug toy”; for tug-of-war and natural teeth cleaning.", tags: ["Rope", "Tug"] } },
        { img: "assets/products/misoko-hanyt125397.webp",
          az: { cat: "Kəndir oyuncaq", name: "Donkey rope tug toy", desc: "Kəndir oyuncaq «Eşşək kəndirli oyuncaq»; çəkişmə oyunu və dişlərin təbii təmizlənməsi üçün.", tags: ["Kəndir", "Dartışma"] },
          ru: { cat: "Канатная игрушка", name: "Ослик с канатом (игрушка-перетяжка)", desc: "Канатная игрушка «Ослик с канатом (игрушка-перетяжка)»; для перетягивания и естественной чистки зубов.", tags: ["Канат", "Перетягивание"] },
          en: { cat: "Rope toy", name: "Donkey rope tug toy", desc: "Rope toy “Donkey rope tug toy”; for tug-of-war and natural teeth cleaning.", tags: ["Rope", "Tug"] } },
        { img: "assets/products/misoko-hanyt125392.webp",
          az: { cat: "Kəndir oyuncaq", name: "Giraffe rope tug toy", desc: "Kəndir oyuncaq «Zürafə kəndirli oyuncaq»; çəkişmə oyunu və dişlərin təbii təmizlənməsi üçün.", tags: ["Kəndir", "Dartışma"] },
          ru: { cat: "Канатная игрушка", name: "Жираф с канатом (игрушка-перетяжка)", desc: "Канатная игрушка «Жираф с канатом (игрушка-перетяжка)»; для перетягивания и естественной чистки зубов.", tags: ["Канат", "Перетягивание"] },
          en: { cat: "Rope toy", name: "Giraffe rope tug toy", desc: "Rope toy “Giraffe rope tug toy”; for tug-of-war and natural teeth cleaning.", tags: ["Rope", "Tug"] } },
        { img: "assets/products/misoko-hanyt133722.webp",
          az: { cat: "Kəndir oyuncaq", name: "Crocodile", desc: "Kəndir oyuncaq «Timsah»; çəkişmə oyunu və dişlərin təbii təmizlənməsi üçün.", tags: ["Kəndir", "Dartışma"] },
          ru: { cat: "Канатная игрушка", name: "Крокодил", desc: "Канатная игрушка «Крокодил»; для перетягивания и естественной чистки зубов.", tags: ["Канат", "Перетягивание"] },
          en: { cat: "Rope toy", name: "Crocodile", desc: "Rope toy “Crocodile”; for tug-of-war and natural teeth cleaning.", tags: ["Rope", "Tug"] } },
        { img: "assets/products/misoko-hanyt133724.webp",
          az: { cat: "Kəndir oyuncaq", name: "Elephant", desc: "Kəndir oyuncaq «Fil»; çəkişmə oyunu və dişlərin təbii təmizlənməsi üçün.", tags: ["Kəndir", "Dartışma"] },
          ru: { cat: "Канатная игрушка", name: "Слон", desc: "Канатная игрушка «Слон»; для перетягивания и естественной чистки зубов.", tags: ["Канат", "Перетягивание"] },
          en: { cat: "Rope toy", name: "Elephant", desc: "Rope toy “Elephant”; for tug-of-war and natural teeth cleaning.", tags: ["Rope", "Tug"] } },
        { img: "assets/products/misoko-hanyt133750.webp",
          az: { cat: "Kəndir oyuncaq", name: "Dog with bungee tail", desc: "Kəndir oyuncaq «İt, elastik quyruqla»; çəkişmə oyunu və dişlərin təbii təmizlənməsi üçün.", tags: ["Kəndir", "Dartışma"] },
          ru: { cat: "Канатная игрушка", name: "Собака с резинкой-хвостом", desc: "Канатная игрушка «Собака с резинкой-хвостом»; для перетягивания и естественной чистки зубов.", tags: ["Канат", "Перетягивание"] },
          en: { cat: "Rope toy", name: "Dog with bungee tail", desc: "Rope toy “Dog with bungee tail”; for tug-of-war and natural teeth cleaning.", tags: ["Rope", "Tug"] } },
        { img: "assets/products/misoko-hanyt133751.webp",
          az: { cat: "Kəndir oyuncaq", name: "Sloth with bungee and ring", desc: "Kəndir oyuncaq «Tənbəlquşu, elastik və halqa ilə»; çəkişmə oyunu və dişlərin təbii təmizlənməsi üçün.", tags: ["Kəndir", "Dartışma"] },
          ru: { cat: "Канатная игрушка", name: "Ленивец с резинкой и кольцом", desc: "Канатная игрушка «Ленивец с резинкой и кольцом»; для перетягивания и естественной чистки зубов.", tags: ["Канат", "Перетягивание"] },
          en: { cat: "Rope toy", name: "Sloth with bungee and ring", desc: "Rope toy “Sloth with bungee and ring”; for tug-of-war and natural teeth cleaning.", tags: ["Rope", "Tug"] } }
      ]
    },
    {
      group: { az: "Dişlər üçün gəmirmə oyuncaqları", ru: "Жевательные игрушки для зубов", en: "Dental chew toys" },
      species: "dogs",
      items: [
        { img: "assets/products/misoko-beirj06757.webp",
          az: { cat: "Gəmirək oyuncaq", name: "Chew fox", desc: "Gəmirək oyuncaq «Gəmirmə tülkü»; dişlərin və diş ətinin sağlamlığı üçün.", tags: ["Tülkü", "Diş"] },
          ru: { cat: "Жевательная игрушка", name: "Жевательная лиса", desc: "Жевательная игрушка «Жевательная лиса»; для чистки зубов и здоровья дёсен.", tags: ["Лиса", "Зубы"] },
          en: { cat: "Chew toy", name: "Chew fox", desc: "Chew toy “Chew fox”; for teeth cleaning and gum health.", tags: ["Fox", "Dental"] } },
        { img: "assets/products/misoko-beirj06756.webp",
          az: { cat: "Gəmirək oyuncaq", name: "Corn dog", desc: "Gəmirək oyuncaq «Qarğıdalı-it»; dişlərin və diş ətinin sağlamlığı üçün.", tags: ["Diş"] },
          ru: { cat: "Жевательная игрушка", name: "Собачка-кукуруза", desc: "Жевательная игрушка «Собачка-кукуруза»; для чистки зубов и здоровья дёсен.", tags: ["Зубы"] },
          en: { cat: "Chew toy", name: "Corn dog", desc: "Chew toy “Corn dog”; for teeth cleaning and gum health.", tags: ["Dental"] } },
        { img: "assets/products/misoko-beirj06758.webp",
          az: { cat: "Gəmirək oyuncaq", name: "Chew crocodile", desc: "Gəmirək oyuncaq «Gəmirmə timsah»; dişlərin və diş ətinin sağlamlığı üçün.", tags: ["Timsah", "Diş"] },
          ru: { cat: "Жевательная игрушка", name: "Жевательный крокодил", desc: "Жевательная игрушка «Жевательный крокодил»; для чистки зубов и здоровья дёсен.", tags: ["Крокодил", "Зубы"] },
          en: { cat: "Chew toy", name: "Chew crocodile", desc: "Chew toy “Chew crocodile”; for teeth cleaning and gum health.", tags: ["Crocodile", "Dental"] } },
        { img: "assets/products/misoko-beirj04182.webp",
          az: { cat: "Lateks oyuncaq", name: "Bone", desc: "Səsli lateks/rezin oyuncaq «Sümük»; yumşaq və gəmirməyə davamlı. Bir neçə rəngdə mövcuddur.", tags: ["Lateks", "Səsli"] },
          ru: { cat: "Латексная игрушка", name: "Косточка", desc: "Латексная/резиновая игрушка-пищалка «Косточка»; мягкая и устойчивая к покусыванию. Доступно в нескольких цветах.", tags: ["Латекс", "Пищалка"] },
          en: { cat: "Latex toy", name: "Bone", desc: "Latex/rubber squeaky toy “Bone”; soft and chew-resistant. Available in several colours.", tags: ["Latex", "Squeaky"] } },
        { img: "assets/products/misoko-beirj03457.webp",
          az: { cat: "Gəmirək oyuncaq", name: "Crocodile with rope", desc: "Gəmirək oyuncaq «Kəndirli timsah»; dişlərin və diş ətinin sağlamlığı üçün.", tags: ["Diş"] },
          ru: { cat: "Жевательная игрушка", name: "Крокодил с канатом", desc: "Жевательная игрушка «Крокодил с канатом»; для чистки зубов и здоровья дёсен.", tags: ["Зубы"] },
          en: { cat: "Chew toy", name: "Crocodile with rope", desc: "Chew toy “Crocodile with rope”; for teeth cleaning and gum health.", tags: ["Dental"] } },
        { img: "assets/products/misoko-mskakdt5108.webp",
          az: { cat: "Gəmirək oyuncaq", name: "Rubber and rope chew stick", desc: "Gəmirək oyuncaq «Kauçuk və kəndir çubuğu»; dişlərin və diş ətinin sağlamlığı üçün.", tags: ["Diş"] },
          ru: { cat: "Жевательная игрушка", name: "Резиновая палочка с канатом", desc: "Жевательная игрушка «Резиновая палочка с канатом»; для чистки зубов и здоровья дёсен.", tags: ["Зубы"] },
          en: { cat: "Chew toy", name: "Rubber and rope chew stick", desc: "Chew toy “Rubber and rope chew stick”; for teeth cleaning and gum health.", tags: ["Dental"] } }
      ]
    },
    {
      group: { az: "İnteraktiv oyuncaqlar", ru: "Интерактивные игрушки", en: "Interactive toys" },
      species: "dogs",
      items: [
        { img: "assets/products/misoko-hanyt133740.webp",
          az: { cat: "İnteraktiv oyuncaq", name: "Lemur with suction cup", desc: "İnteraktiv oyuncaq «Vantuzlu lemur»; zəkanı inkişaf etdirir və ev heyvanını məşğul edir.", tags: ["İnteraktiv"] },
          ru: { cat: "Интерактивная игрушка", name: "Лемур на присоске", desc: "Интерактивная игрушка «Лемур на присоске»; развивает сообразительность и увлекает питомца.", tags: ["Интерактив"] },
          en: { cat: "Interactive toy", name: "Lemur with suction cup", desc: "Interactive toy “Lemur with suction cup”; develops cleverness and keeps your pet engaged.", tags: ["Interactive"] } },
        { img: "assets/products/misoko-hanyt133741.webp",
          az: { cat: "İnteraktiv oyuncaq", name: "Monkey with suction cup", desc: "İnteraktiv oyuncaq «Vantuzlu meymun»; zəkanı inkişaf etdirir və ev heyvanını məşğul edir.", tags: ["İnteraktiv"] },
          ru: { cat: "Интерактивная игрушка", name: "Обезьяна на присоске", desc: "Интерактивная игрушка «Обезьяна на присоске»; развивает сообразительность и увлекает питомца.", tags: ["Интерактив"] },
          en: { cat: "Interactive toy", name: "Monkey with suction cup", desc: "Interactive toy “Monkey with suction cup”; develops cleverness and keeps your pet engaged.", tags: ["Interactive"] } },
        { img: "assets/products/misoko-beixj00089.webp",
          az: { cat: "İnteraktiv oyuncaq", name: "Treat-dispensing rugby ball", desc: "İnteraktiv oyuncaq «Yem paylayan reqbi topu»; zəkanı inkişaf etdirir və ev heyvanını məşğul edir.", tags: ["İnteraktiv"] },
          ru: { cat: "Интерактивная игрушка", name: "Мяч-регби для лакомств", desc: "Интерактивная игрушка «Мяч-регби для лакомств»; развивает сообразительность и увлекает питомца.", tags: ["Интерактив"] },
          en: { cat: "Interactive toy", name: "Treat-dispensing rugby ball", desc: "Interactive toy “Treat-dispensing rugby ball”; develops cleverness and keeps your pet engaged.", tags: ["Interactive"] } }
      ]
    },
    {
      group: { az: "Gəzinti üçün su butulkaları", ru: "Поилки для прогулок", en: "Travel water bottles" },
      species: "both",
      items: [
        { img: "assets/products/misoko-hanmsk70477.webp",
          az: { cat: "Qab", name: "Travel water bottle", desc: "«Səyahət üçün su qabı-butulka» — yem və su üçün.", tags: ["Qab"] },
          ru: { cat: "Миска", name: "Дорожная поилка-бутылка", desc: "«Дорожная поилка-бутылка» — для корма и воды.", tags: ["Миска"] },
          en: { cat: "Bowl", name: "Travel water bottle", desc: "“Travel water bottle” — for food and water.", tags: ["Bowl"] } },
        { img: "assets/products/misoko-hanmsk70478.webp",
          az: { cat: "Qab", name: "Collapsible water bottle", desc: "«Yığılan su qabı-butulka» — yem və su üçün.", tags: ["Qab"] },
          ru: { cat: "Миска", name: "Складная поилка-бутылка", desc: "«Складная поилка-бутылка» — для корма и воды.", tags: ["Миска"] },
          en: { cat: "Bowl", name: "Collapsible water bottle", desc: "“Collapsible water bottle” — for food and water.", tags: ["Bowl"] } }
      ]
    },
    {
      group: { az: "İtlər üçün birdəfəlik bezlər", ru: "Подгузники для собак", en: "Dog diapers" },
      species: "dogs",
      items: [
        { img: "assets/products/misoko-shamsk63047.webp",
          az: { cat: "Aksesuar", name: "Disposable diapers", desc: "«Birdəfəlik bezlər» — gəzinti və gündəlik qulluq üçün aksesuar.", tags: ["Aksesuar"] },
          ru: { cat: "Аксессуар", name: "Одноразовые подгузники", desc: "«Одноразовые подгузники» — аксессуар для прогулок и повседневного ухода.", tags: ["Аксессуар"] },
          en: { cat: "Accessory", name: "Disposable diapers", desc: "“Disposable diapers” — an accessory for walks and everyday care.", tags: ["Accessory"] } },
        { img: "assets/products/misoko-shamsk63048.webp",
          az: { cat: "Gigiyena", name: "Disposable dog diapers (blue dogs print)", desc: "«Birdəfəlik it bezləri (mavi naxış)».", tags: ["Gigiyena"] },
          ru: { cat: "Гигиена", name: "Одноразовые подгузники для собак (синий принт)", desc: "«Одноразовые подгузники для собак (синий принт)».", tags: ["Гигиена"] },
          en: { cat: "Hygiene", name: "Disposable dog diapers (blue dogs print)", desc: "“Disposable dog diapers (blue dogs print)”.", tags: ["Hygiene"] } },
        { img: "assets/products/misoko-shamsk63138.webp",
          az: { cat: "Gigiyena", name: "Disposable dog diapers (orange/purple dogs print)", desc: "«Birdəfəlik it bezləri (narıncı-bənövşəyi naxış)».", tags: ["Gigiyena"] },
          ru: { cat: "Гигиена", name: "Одноразовые подгузники для собак (оранжево-фиолетовый принт)", desc: "«Одноразовые подгузники для собак (оранжево-фиолетовый принт)».", tags: ["Гигиена"] },
          en: { cat: "Hygiene", name: "Disposable dog diapers (orange/purple dogs print)", desc: "“Disposable dog diapers (orange/purple dogs print)”.", tags: ["Hygiene"] } }
      ]
    },
    {
      group: { az: "Altlıqlar və ləkə təmizləyici", ru: "Пелёнки и средство от пятен", en: "Pee pads & stain remover" },
      species: "both",
      items: [
        { img: "assets/products/misoko-shamsk63055.webp",
          az: { cat: "Gigiyena", name: "Disposable training pee pads (dog print)", desc: "«Birdəfəlik uducu altlıqlar (it naxışlı)».", tags: ["Gigiyena"] },
          ru: { cat: "Гигиена", name: "Одноразовые впитывающие пеленки (принт с собаками)", desc: "«Одноразовые впитывающие пеленки (принт с собаками)».", tags: ["Гигиена"] },
          en: { cat: "Hygiene", name: "Disposable training pee pads (dog print)", desc: "“Disposable training pee pads (dog print)”.", tags: ["Hygiene"] } },
        { img: "assets/products/misoko-shamsk63057.webp",
          az: { cat: "Gigiyena", name: "Disposable charcoal pee pads", desc: "«Birdəfəlik kömürlü altlıqlar».", tags: ["Gigiyena"] },
          ru: { cat: "Гигиена", name: "Одноразовые угольные пеленки", desc: "«Одноразовые угольные пеленки».", tags: ["Гигиена"] },
          en: { cat: "Hygiene", name: "Disposable charcoal pee pads", desc: "“Disposable charcoal pee pads”.", tags: ["Hygiene"] } },
        { img: "assets/products/misoko-misok70743.webp",
          az: { cat: "Gigiyena", name: "Stain & odour remover spray", desc: "Ləkə və qoxu təmizləyici sprey — 3 növ: limon, lavanda, qoxusuz.", tags: ["Gigiyena", "Limon", "Lavanda", "Qoxusuz"] },
          ru: { cat: "Гигиена", name: "Спрей для удаления пятен и запахов", desc: "Спрей для удаления пятен и запахов — 3 вида: лимон, лаванда, без запаха.", tags: ["Гигиена", "Лимон", "Лаванда", "Без запаха"] },
          en: { cat: "Hygiene", name: "Stain & odour remover spray", desc: "Stain & odour remover spray — 3 varieties: lemon, lavender, unscented.", tags: ["Hygiene", "Lemon", "Lavender", "Unscented"] } }
      ]
    },
    {
      group: { az: "Qoruyucu yaxalıqlar", ru: "Защитные воротники", en: "Protective collars" },
      species: "both",
      items: [
        { img: "assets/products/misoko-sinmisok30325.webp",
          az: { cat: "Yaxalıq", name: "Crab", desc: "Ev heyvanları üçün yumşaq qoruyucu yaxalıq «Crab»; rahat və təhlükəsiz qorunma üçün.", tags: ["Yaxalıq", "Qoruyucu"] },
          ru: { cat: "Воротник", name: "Краб", desc: "Мягкий защитный воротник для домашних животных «Краб»; удобная и безопасная защита после операций и процедур.", tags: ["Воротник", "Защитный"] },
          en: { cat: "Collar", name: "Crab", desc: "Soft protective collar for pets “Crab”; comfortable and safe protection after surgery and grooming.", tags: ["Collar", "Protective"] } }
      ]
    }
  ]
};

// ===== Разделы каталога (фильтр-чипы): бренд → РАЗДЕЛЫ → группы (подзаголовки) → карточки =====
// Порядок в массиве = порядок чипов. Группы Araton / Tauro / Misoko получают section + стабильный sectionId ниже;
// группы Nature's Protection (из PRODUCTS в translations.js) распределяются по разделам в main.js.
const CATALOG_SECTIONS = {
  np: [
    // сухой корм: линейки Superior Care по цвету шерсти и остальные сухие корма — один раздел (main.js coatBlock)
    { id: "dry",           az: "Quru qida",                        ru: "Сухой корм",                      en: "Dry food" },
    { id: "wet",           az: "Yaş qida (konservlər)",            ru: "Влажный корм (консервы)",         en: "Wet food (cans)",
      chip: { az: "Konservlər", ru: "Консервы", en: "Cans" } },
    { id: "pouches",       az: "Jele",                             ru: "Паучи",                           en: "Pouches" },
    { id: "vet",           az: "Baytarlıq pəhrizi",                ru: "Ветеринарная диета",              en: "Veterinary diet",
      chip: { az: "Baytarlıq pəhrizi", ru: "Ветдиета", en: "Vet diet" } },
    { id: "treats",        az: "Qəlyanaltılar",                     ru: "Лакомства",                       en: "Treats" },
    { id: "supplements",   az: "Qida əlavələri və vitaminlər",     ru: "Добавки и витамины",              en: "Supplements & vitamins",
      chip: { az: "Əlavələr", ru: "Добавки", en: "Supplements" } }
  ],
  araton: [
    { id: "dry", az: "Quru qida",            ru: "Сухой корм",            en: "Dry food" },
    { id: "wet", az: "Jele",                ru: "Влажный корм (паучи)",  en: "Wet food (pouches)" }
  ],
  tpl: [
    { id: "systems",     az: "Step kompleksləri",  ru: "Комплексы Step",   en: "Step systems" },
    { id: "coat",        az: "Tük qulluğu",        ru: "Уход за шерстью",  en: "Coat care" },
    { id: "paws",        az: "Pəncə və burun",     ru: "Лапы и нос",       en: "Paws & nose" },
    { id: "accessories", az: "Aksesuarlar",        ru: "Аксессуары",       en: "Accessories" }
  ],
  misoko: [
    { id: "soft",        az: "Yumşaq oyuncaqlar",           ru: "Мягкие игрушки",            en: "Soft toys" },
    { id: "latex",       az: "Lateks oyuncaqlar",           ru: "Латексные игрушки",         en: "Latex toys" },
    { id: "balls",       az: "Toplar",                      ru: "Мячи",                      en: "Balls" },
    { id: "rope",        az: "Kəndir və möhkəm oyuncaqlar", ru: "Канаты и прочные игрушки",  en: "Rope & tough toys",
      chip: { az: "Kəndirlər", ru: "Канаты", en: "Rope & tough" } },
    { id: "interactive", az: "İnteraktiv oyuncaqlar",       ru: "Интерактивные",             en: "Interactive" },
    { id: "walk",        az: "Gəzinti və gigiyena",         ru: "Прогулка и гигиена",        en: "Walks & hygiene" }
  ]
};

// Привязка групп к разделам — по английскому названию группы (оно стабильно)
(function assignSections() {
  const MAP = {
    araton: {
      "Dry food for dogs": "dry", "Dry food for cats": "dry",
      "Wet food for dogs (pouches)": "wet", "Wet food for cats (pouches)": "wet"
    },
    tpl: {
      "Volume Boost — volume": "coat", "Anti-mat & detangling": "coat",
      "For puppies & kittens — Puppy & Kitten": "coat", "Daily care": "coat",
      "Ultra Natural Care": "coat", "Pure Nature": "coat",       // целиком в витринах Step — карточками не выводятся
      "Paw & nose balms": "paws",
      "Towels": "accessories", "Brushes & combs": "accessories", "Dental care": "accessories",
      "Clippers & trimmers": "accessories", "Claw care": "accessories"
    },
    misoko: {
      "Plush toys": "soft", "Comforter toys with blanket": "soft",
      "Latex animals & figures": "latex", "Latex dinosaurs & reptiles": "latex", "Latex food & drinks": "latex",
      "Latex toys with ribbons & legs": "latex", "Latex toys with rope": "latex",
      "Squeaky latex balls": "balls", "Soccer & tennis balls": "balls",
      "Rope & tug toys": "rope", "Strong — tough fabric toys": "rope", "Dental chew toys": "rope",
      "Interactive toys": "interactive",
      "Travel water bottles": "walk", "Dog diapers": "walk", "Pee pads & stain remover": "walk", "Protective collars": "walk"
    }
  };
  Object.keys(MAP).forEach(brand => {
    const defs = CATALOG_SECTIONS[brand];
    (BRANDS_EXTRA[brand] || []).forEach(g => {
      const id = MAP[brand][g.group && g.group.en] || defs[defs.length - 1].id;
      const def = defs.find(d => d.id === id);
      g.sectionId = id;
      g.section = { az: def.az, ru: def.ru, en: def.en };
    });
  });
})();

// ===== Новые товары из магазина дистрибьютора (те, у которых в магазине есть розничная цена; цены на сайте не показываются) =====
// Встают в группу своего бренда, вида и раздела с тем же английским названием; нет такой — новая группа.
(function addStoreItems() {
  const add = (brand, species, sectionId, group, item) => {
    const list = BRANDS_EXTRA[brand];
    let g = list.find(x => x.group && x.group.en === group.en && (x.species || "both") === species && x.sectionId === sectionId);
    if (!g) {
      const def = CATALOG_SECTIONS[brand].find(d => d.id === sectionId);
      g = { group, species, sectionId, section: { az: def.az, ru: def.ru, en: def.en }, items: [] };
      list.push(g);
    }
    g.items.push(item);
  };
  add("misoko", "dogs", "walk", {"az": "İtlər üçün birdəfəlik bezlər", "ru": "Подгузники для собак", "en": "Dog diapers"}, {"img": "assets/products/misoko-hainmsk63981rin.webp", "az": {"cat": "Gigiyena", "name": "Reusable male dog diapers, set of 3", "desc": "Erkək itlər üçün yuyula bilən 3 qatlı bez-kəmərlər, 3 ədədlik dəst; ərazi işarələmə, sidik saxlaya bilməmə və tualet öyrədilməsi üçün, 300 dəfəyə qədər yuyulur. Ölçülər S, M.", "tags": ["Gigiyena", "Təkrar istifadə"]}, "ru": {"cat": "Гигиена", "name": "Многоразовые подгузники для кобелей, набор 3 шт.", "desc": "Моющиеся 3-слойные подгузники-пояса для кобелей, набор из 3 шт.; при метках, недержании и приучении к чистоте, до 300 стирок. Размеры S, M.", "tags": ["Гигиена", "Многоразовые"]}, "en": {"cat": "Hygiene", "name": "Reusable male dog diapers, set of 3", "desc": "Washable 3-layer belly-band diapers for male dogs, set of 3; for marking, incontinence and house training, up to 300 washes. Sizes S, M.", "tags": ["Hygiene", "Reusable"]}});
  add("misoko", "dogs", "walk", {"az": "İtlər üçün birdəfəlik bezlər", "ru": "Подгузники для собак", "en": "Dog diapers"}, {"img": "assets/products/misoko-hainmsk63969rin.webp", "az": {"cat": "Gigiyena", "name": "Reusable female dog diapers, set of 3", "desc": "Dişi itlər üçün yuyula bilən 3 qatlı bezlər, 3 ədədlik dəst; qızışma dövrü, sidik saxlaya bilməmə və tualet öyrədilməsi üçün, 300 dəfəyə qədər yuyulur. Ölçülər S, M.", "tags": ["Gigiyena", "Təkrar istifadə"]}, "ru": {"cat": "Гигиена", "name": "Многоразовые подгузники для сук, набор 3 шт.", "desc": "Моющиеся 3-слойные подгузники для сук, набор из 3 шт.; во время течки, при недержании и приучении к чистоте, до 300 стирок. Размеры S, M.", "tags": ["Гигиена", "Многоразовые"]}, "en": {"cat": "Hygiene", "name": "Reusable female dog diapers, set of 3", "desc": "Washable 3-layer diapers for female dogs, set of 3; for heat, incontinence and house training, up to 300 washes. Sizes S, M.", "tags": ["Hygiene", "Reusable"]}});
  add("misoko", "both", "walk", {"az": "Altlıqlar və ləkə təmizləyici", "ru": "Пелёнки и средство от пятен", "en": "Pee pads & stain remover"}, {"img": "assets/products/misoko-hainmsk70029.webp", "az": {"cat": "Gigiyena", "name": "Reusable pee pad", "desc": "Tualet öyrədilməsi üçün yuyula bilən 4 qatlı altlıq; alt qatı sürüşmür və cırılmır, pəncələri quru saxlayır, 90 °C-yə qədər yuyulur. 40×50 və ya 70×80 sm.", "tags": ["Gigiyena", "Təkrar istifadə"]}, "ru": {"cat": "Гигиена", "name": "Многоразовая впитывающая пелёнка", "desc": "Моющаяся 4-слойная пелёнка для приучения к туалету; нескользящий прочный низ, лапы остаются сухими, стирка до 90 °C. 40×50 или 70×80 см.", "tags": ["Гигиена", "Многоразовая"]}, "en": {"cat": "Hygiene", "name": "Reusable pee pad", "desc": "Washable 4-layer pee pad for house training; non-slip, tear-resistant bottom keeps paws dry, machine-washable at up to 90 °C. 40×50 or 70×80 cm.", "tags": ["Hygiene", "Reusable"]}});
  add("misoko", "both", "walk", {"az": "Altlıqlar və ləkə təmizləyici", "ru": "Пелёнки и средство от пятен", "en": "Pee pads & stain remover"}, {"img": "assets/products/misoko-misok70742.webp", "az": {"cat": "Gigiyena", "name": "Cat litter odour & stain remover", "desc": "MISOKO & FRIENDS pişik tualeti üçün qoxusuz sprey, 750 ml; PRO-BACTERIA™ bioaktiv formulu sidik və nəcis qalıqlarını parçalayır, qoxuları neytrallaşdırır.", "tags": ["Gigiyena", "Pişiklər", "Qoxusuz"]}, "ru": {"cat": "Гигиена", "name": "Средство от запахов и пятен для кошачьего туалета", "desc": "Спрей без запаха MISOKO & FRIENDS для зоны кошачьего туалета, 750 мл; биоактивная формула PRO-BACTERIA™ расщепляет остатки мочи и кала и нейтрализует запахи.", "tags": ["Гигиена", "Кошки", "Без запаха"]}, "en": {"cat": "Hygiene", "name": "Cat litter odour & stain remover", "desc": "MISOKO & FRIENDS unscented spray for cat litter areas, 750 ml; the PRO-BACTERIA™ bioactive formula breaks down urine and faeces residues and neutralises odours.", "tags": ["Hygiene", "Cats", "Unscented"]}});
  add("misoko", "both", "walk", {"az": "Daşıma çantaları", "ru": "Переноски", "en": "Carriers"}, {"img": "assets/products/misoko-yiwmsk70610.webp", "az": {"cat": "Daşıma çantası", "name": "Car seat pet carrier", "desc": "Oturacaq qoruyuculu açıq avtomobil daşıma çantası; içi yumşaqdır, hündür kənarlar heyvanı qoruyur, salon tük və çirkdən təmiz qalır. Dəri, qəhvəyi və ya boz.", "tags": ["Daşıma", "Avtomobil"]}, "ru": {"cat": "Переноска", "name": "Автопереноска с защитой сиденья", "desc": "Открытая автопереноска с защитой сиденья; мягкая внутри, высокие бортики берегут питомца, салон остаётся чистым от шерсти и грязи. Кожа, коричневая или серая.", "tags": ["Переноска", "Авто"]}, "en": {"cat": "Carrier", "name": "Car seat pet carrier", "desc": "Open car-seat pet carrier with seat protection; soft inside, high sides keep the pet secure and the car free of hair and dirt. Leather, brown or grey.", "tags": ["Carrier", "Car"]}});
  add("misoko", "dogs", "soft", {"az": "Yumşaq plüş oyuncaqlar", "ru": "Плюшевые игрушки", "en": "Plush toys"}, {"img": "assets/products/misoko-beimr01275.webp", "az": {"cat": "Yumşaq oyuncaq", "name": "Carrot", "desc": "Yumşaq plüş oyuncaq «Kök», narıncı, 22,5 sm; uzun forması tutmaq və daşımaq üçün rahatdır, sakit oyun və yanında mürgüləmək üçün.", "tags": ["Plüş", "Yumşaq"]}, "ru": {"cat": "Плюшевая игрушка", "name": "Морковка", "desc": "Мягкая плюшевая игрушка «Морковка», оранжевая, 22,5 см; вытянутую форму удобно хватать и носить, для спокойной игры и сна рядом.", "tags": ["Плюш", "Мягкая"]}, "en": {"cat": "Plush toy", "name": "Carrot", "desc": "Soft plush toy “Carrot” in orange, 22.5 cm; the long shape is easy to grip and carry, for calm play, cuddling and naps.", "tags": ["Plush", "Soft"]}});
  add("misoko", "dogs", "soft", {"az": "Yumşaq plüş oyuncaqlar", "ru": "Плюшевые игрушки", "en": "Plush toys"}, {"img": "assets/products/misoko-beimr01514.webp", "az": {"cat": "Yumşaq oyuncaq", "name": "Round bird", "desc": "Yuvarlaq plüş oyuncaq «Quş», çəhrayı, 17 sm; yumşaq, toxunuşa xoş materiallardan, yüngül gəmirmək, daşımaq və qucaqlamaq üçün.", "tags": ["Plüş", "Yumşaq"]}, "ru": {"cat": "Плюшевая игрушка", "name": "Круглая птичка", "desc": "Круглая плюшевая игрушка «Птичка», розовая, 17 см; из мягких, приятных на ощупь материалов, для бережного покусывания, переноски и объятий.", "tags": ["Плюш", "Мягкая"]}, "en": {"cat": "Plush toy", "name": "Round bird", "desc": "Round plush toy “Bird” in pink, 17 cm; made of soft, pleasant-to-touch materials for gentle chewing, carrying and cuddling.", "tags": ["Plush", "Soft"]}});
  add("misoko", "dogs", "soft", {"az": "Yumşaq plüş oyuncaqlar", "ru": "Плюшевые игрушки", "en": "Plush toys"}, {"img": "assets/products/misoko-beimr01492.webp", "az": {"cat": "Yumşaq oyuncaq", "name": "Round duck", "desc": "Yuvarlaq plüş oyuncaq «Ördək», sarı, 7,5 sm; yumşaq, toxunuşa xoş materiallardan, yüngül gəmirmək, daşımaq və qucaqlamaq üçün.", "tags": ["Plüş", "Yumşaq"]}, "ru": {"cat": "Плюшевая игрушка", "name": "Круглая уточка", "desc": "Круглая плюшевая игрушка «Уточка», жёлтая, 7,5 см; из мягких, приятных на ощупь материалов, для бережного покусывания, переноски и объятий.", "tags": ["Плюш", "Мягкая"]}, "en": {"cat": "Plush toy", "name": "Round duck", "desc": "Round plush toy “Duck” in yellow, 7.5 cm; made of soft, pleasant-to-touch materials for gentle chewing, carrying and cuddling.", "tags": ["Plush", "Soft"]}});
  add("misoko", "dogs", "soft", {"az": "Yumşaq plüş oyuncaqlar", "ru": "Плюшевые игрушки", "en": "Plush toys"}, {"img": "assets/products/misoko-beimr01493.webp", "az": {"cat": "Yumşaq oyuncaq", "name": "Round shark", "desc": "Yuvarlaq plüş oyuncaq «Köpəkbalığı», mavi, 7,5 sm; yumşaq, toxunuşa xoş materiallardan, yüngül gəmirmək, daşımaq və qucaqlamaq üçün.", "tags": ["Plüş", "Yumşaq"]}, "ru": {"cat": "Плюшевая игрушка", "name": "Круглая акула", "desc": "Круглая плюшевая игрушка «Акула», голубая, 7,5 см; из мягких, приятных на ощупь материалов, для бережного покусывания, переноски и объятий.", "tags": ["Плюш", "Мягкая"]}, "en": {"cat": "Plush toy", "name": "Round shark", "desc": "Round plush toy “Shark” in blue, 7.5 cm; made of soft, pleasant-to-touch materials for gentle chewing, carrying and cuddling.", "tags": ["Plush", "Soft"]}});
  add("misoko", "dogs", "latex", {"az": "Lateks heyvancıqlar və fiqurlar", "ru": "Латексные зверюшки и фигурки", "en": "Latex animals & figures"}, {"img": "assets/products/misoko-beimr01370.webp", "az": {"cat": "Lateks oyuncaq", "name": "Sun", "desc": "Səsli lateks/rezin oyuncaq «Günəş», sarı, 9 sm; yüngül və elastik, dişlərə və diş ətinə qayğı ilə yanaşır, asanlıqla yuyulur.", "tags": ["Lateks", "Səsli"]}, "ru": {"cat": "Латексная игрушка", "name": "Солнышко", "desc": "Латексная/резиновая игрушка-пищалка «Солнышко», жёлтая, 9 см; лёгкая и эластичная, бережна к зубам и дёснам, легко моется.", "tags": ["Латекс", "Пищалка"]}, "en": {"cat": "Latex toy", "name": "Sun", "desc": "Latex/rubber squeaky toy “Sun” in yellow, 9 cm; light and elastic, gentle on teeth and gums, and easy to rinse clean.", "tags": ["Latex", "Squeaky"]}});
  add("misoko", "dogs", "latex", {"az": "Lateks heyvancıqlar və fiqurlar", "ru": "Латексные зверюшки и фигурки", "en": "Latex animals & figures"}, {"img": "assets/products/misoko-beirj06665.webp", "az": {"cat": "Lateks oyuncaq", "name": "Large shark", "desc": "Böyük lateks oyuncaq «Köpəkbalığı», mavi, 29,5 sm; elastik və möhkəm, asan təmizlənir və nəmə davamlıdır, evdə və çöldə oyun üçün.", "tags": ["Lateks", "Böyük"]}, "ru": {"cat": "Латексная игрушка", "name": "Большая акула", "desc": "Большая латексная игрушка «Акула», голубая, 29,5 см; эластичная и прочная, легко моется и не боится влаги, для игр дома и на улице.", "tags": ["Латекс", "Большая"]}, "en": {"cat": "Latex toy", "name": "Large shark", "desc": "Large latex toy “Shark” in blue, 29.5 cm; elastic and durable, easy to clean and moisture-resistant, for play at home and outdoors.", "tags": ["Latex", "Large"]}});
  add("misoko", "dogs", "latex", {"az": "Lateks heyvancıqlar və fiqurlar", "ru": "Латексные зверюшки и фигурки", "en": "Latex animals & figures"}, {"img": "assets/products/misoko-beimr01528.webp", "az": {"cat": "Lateks oyuncaq", "name": "Egg", "desc": "Yumurta formalı lateks oyuncaq; gözlənilməz istiqamətlərə sıçrayır və tutma, gətirmə oyunlarında iti diqqətli saxlayır. Çəhrayı 11,5 sm və ya bənövşəyi 11 sm.", "tags": ["Lateks", "Gətirmə"]}, "ru": {"cat": "Латексная игрушка", "name": "Яйцо", "desc": "Латексная игрушка в форме яйца; отскакивает в неожиданных направлениях и держит собаку в тонусе в играх «апорт» и «лови». Розовая 11,5 см или фиолетовая 11 см.", "tags": ["Латекс", "Апорт"]}, "en": {"cat": "Latex toy", "name": "Egg", "desc": "Egg-shaped latex toy; bounces in unexpected directions and keeps the dog alert in fetch and catch games. Pink 11.5 cm or purple 11 cm.", "tags": ["Latex", "Fetch"]}});
  add("misoko", "dogs", "balls", {"az": "Səsli lateks toplar", "ru": "Латексные мячики с пищалкой", "en": "Squeaky latex balls"}, {"img": "assets/products/misoko-beixj00258.webp", "az": {"cat": "Lateks oyuncaq", "name": "Spiky rugby ball", "desc": "Rezin və lateksdən tikanlı reqbi topu, yaşıl-narıncı, 9 sm; oval forması gözlənilməz sıçrayır, rezin möhkəmlik verir. Kiçik və orta cinslər üçün.", "tags": ["Lateks", "Rezin"]}, "ru": {"cat": "Латексная игрушка", "name": "Мяч для регби с шипами", "desc": "Мяч для регби с шипами из резины и латекса, зелёно-оранжевый, 9 см; овальная форма отскакивает непредсказуемо, резина добавляет прочности. Для мелких и средних пород.", "tags": ["Латекс", "Резина"]}, "en": {"cat": "Latex toy", "name": "Spiky rugby ball", "desc": "Spiky rubber-and-latex rugby ball, green and orange, 9 cm; the oval shape bounces unpredictably, rubber adds strength. For small and medium breeds.", "tags": ["Latex", "Rubber"]}});
  add("tpl", "both", "accessories", {"az": "Qruminq çantaları", "ru": "Груминг-сумки", "en": "Grooming bags"}, {"img": "assets/products/tpl-acc-bag.webp", "az": {"cat": "Aksesuar", "name": "Grooming Bag", "desc": "Universal qruminq çantası, 25×30,5×18,5 sm; bir neçə cib, tənzimlənən çiyin qayışı və tutacaq; tük maşını, alətlər və qulluq vasitələri üçün. İki dizayn.", "tags": ["Çanta", "Qruminq"]}, "ru": {"cat": "Аксессуар", "name": "Grooming Bag", "desc": "Универсальная груминг-сумка 25×30,5×18,5 см с несколькими карманами, регулируемым плечевым ремнём и ручкой; для машинки, инструментов и средств ухода. Два дизайна.", "tags": ["Сумка", "Груминг"]}, "en": {"cat": "Accessory", "name": "Grooming Bag", "desc": "Universal grooming bag, 25×30.5×18.5 cm, with several pockets, an adjustable shoulder strap and a handle; holds clippers, tools and care products. Two designs.", "tags": ["Bag", "Grooming"]}});
  add("tpl", "both", "coat", {"az": "Pure Nature", "ru": "Pure Nature", "en": "Pure Nature"}, {"img": "assets/products/tpl-pn-elixir1.webp", "az": {"cat": "Eliksir", "name": "Nourishing Hair Elixir No. 1", "desc": "17 təbii aktiv komponentli qidalandırıcı tük eliksiri — arqan, itburnu və çətənə yağları, aloe vera; sağlam, sıx və möhkəm tük üçün. 30 ml.", "tags": ["Eliksir", "Qidalandırma"]}, "ru": {"cat": "Эликсир", "name": "Nourishing Hair Elixir No. 1", "desc": "Питательный эликсир для шерсти с 17 натуральными активными компонентами — масла арганы, шиповника и конопли, алоэ вера; для здоровой, густой и крепкой шерсти. 30 мл.", "tags": ["Эликсир", "Питание"]}, "en": {"cat": "Elixir", "name": "Nourishing Hair Elixir No. 1", "desc": "Nourishing coat elixir with 17 natural active ingredients — argan, rosehip and hemp oils, aloe vera; for a healthy, thick and strong coat. 30 ml.", "tags": ["Elixir", "Nourish"]}});
  add("tpl", "both", "coat", {"az": "Pure Nature", "ru": "Pure Nature", "en": "Pure Nature"}, {"img": "assets/products/tpl-pn-elixir2.webp", "az": {"cat": "Eliksir", "name": "Repairing Hair Elixir No. 2", "desc": "18 təbii aktiv komponentli bərpaedici tük eliksiri — arqan, çətənə, kopaiba və düyü kəpəyi yağları; quru, zəifləmiş tükə dərin nəm və parıltı verir. 30 ml.", "tags": ["Eliksir", "Bərpa"]}, "ru": {"cat": "Эликсир", "name": "Repairing Hair Elixir No. 2", "desc": "Восстанавливающий эликсир с 18 натуральными активными компонентами — масла арганы, конопли, копайбы и рисовых отрубей; увлажняет и придаёт блеск сухой шерсти. 30 мл.", "tags": ["Эликсир", "Восстановление"]}, "en": {"cat": "Elixir", "name": "Repairing Hair Elixir No. 2", "desc": "Repairing coat elixir with 18 natural active ingredients — argan, hemp, copaiba and rice bran oils; deep hydration and shine for a dry, weakened coat. 30 ml.", "tags": ["Elixir", "Repair"]}});
  add("tpl", "both", "coat", {"az": "Pure Nature", "ru": "Pure Nature", "en": "Pure Nature"}, {"img": "assets/products/tpl-pn-elixir3.webp", "az": {"cat": "Eliksir", "name": "Calming Hair Elixir No. 3", "desc": "18 təbii aktiv komponentli sakitləşdirici eliksir — lavanda, nanə, çay ağacı və hindqozu yağları; qaşınan, qıcıqlanmış dərini sakitləşdirir və tükü nəmləndirir. 30 ml.", "tags": ["Eliksir", "Sakitləşdirici"]}, "ru": {"cat": "Эликсир", "name": "Calming Hair Elixir No. 3", "desc": "Успокаивающий эликсир с 18 натуральными активными компонентами — масла лаванды, мяты, чайного дерева и кокоса; снимает зуд и раздражение кожи, увлажняет шерсть. 30 мл.", "tags": ["Эликсир", "Успокаивающий"]}, "en": {"cat": "Elixir", "name": "Calming Hair Elixir No. 3", "desc": "Calming elixir with 18 natural active ingredients — lavender, peppermint, tea tree and coconut oils; soothes itchy, irritated skin and moisturises the coat. 30 ml.", "tags": ["Elixir", "Calming"]}});
  add("tpl", "both", "coat", {"az": "Pure Nature", "ru": "Pure Nature", "en": "Pure Nature"}, {"img": "assets/products/tpl-pn-elixir4.webp", "az": {"cat": "Eliksir", "name": "Energizing Hair Elixir No. 4", "desc": "16 təbii aktiv komponentli enerji verən eliksir — lavanda, sidr ağacı, evkalipt və rozmarin yağları; daha möhkəm və sıx tükün böyüməsini stimullaşdırır. 30 ml.", "tags": ["Eliksir", "Tük böyüməsi"]}, "ru": {"cat": "Эликсир", "name": "Energizing Hair Elixir No. 4", "desc": "Тонизирующий эликсир с 16 натуральными активными компонентами — масла лаванды, кедра, эвкалипта и розмарина; стимулирует рост более крепкой и густой шерсти. 30 мл.", "tags": ["Эликсир", "Рост шерсти"]}, "en": {"cat": "Elixir", "name": "Energizing Hair Elixir No. 4", "desc": "Energizing elixir with 16 natural active ingredients — lavender, cedarwood, eucalyptus and rosemary oils; stimulates the growth of a stronger, thicker coat. 30 ml.", "tags": ["Elixir", "Fur growth"]}});
  add("tpl", "both", "coat", {"az": "Ultra Natural Care", "ru": "Ultra Natural Care", "en": "Ultra Natural Care"}, {"img": "assets/products/tpl-un-keratin.webp", "az": {"cat": "Şampun · Step 2", "name": "Keratin & Gloss Shampoo", "desc": "Bütün tük tipləri üçün keratinli şampun; solğun və zədələnmiş tükə elastiklik və parıltı qaytarır, qırılmanın qarşısını alır. Keratin, pantenol və 7 bitki ilə, 96% təbii.", "tags": ["Şampun", "Keratin"]}, "ru": {"cat": "Шампунь · Step 2", "name": "Keratin & Gloss Shampoo", "desc": "Кератиновый шампунь для всех типов шерсти; возвращает эластичность и блеск тусклой, повреждённой шерсти, предотвращает ломкость. С кератином, пантенолом и 7 травами, 96% натуральных компонентов.", "tags": ["Шампунь", "Кератин"]}, "en": {"cat": "Shampoo · Step 2", "name": "Keratin & Gloss Shampoo", "desc": "Keratin shampoo for all coat types; restores elasticity and shine to a dull, damaged coat and prevents breakage. With keratin, panthenol and 7 herbs, 96% natural.", "tags": ["Shampoo", "Keratin"]}});
  add("tpl", "both", "coat", {"az": "Gil maska — Ultimate Repair", "ru": "Глиняная маска — Ultimate Repair", "en": "Clay mask — Ultimate Repair"}, {"img": "assets/products/tpl-un-claymask.webp", "az": {"cat": "Maska · Gil", "name": "Ultimate Repair Clay Mask", "desc": "Bütün tük tipləri üçün seolit və təbii gillərlə maska; çirki və artıq yağı təmizləyir, zədələnmiş dərini canlandırır, solğun tükü bərpa edir. 450 q.", "tags": ["Maska", "Gil"]}, "ru": {"cat": "Маска · Глина", "name": "Ultimate Repair Clay Mask", "desc": "Глиняная маска с цеолитом и натуральными глинами для всех типов шерсти; удаляет загрязнения и излишки жира, оживляет повреждённую кожу и тусклую шерсть. 450 г.", "tags": ["Маска", "Глина"]}, "en": {"cat": "Mask · Clay", "name": "Ultimate Repair Clay Mask", "desc": "Clay mask with zeolite and natural clays for all coat types; removes impurities and excess oil, revitalises damaged skin and restores a dull coat. 450 g.", "tags": ["Mask", "Clay"]}});
  add("tpl", "both", "coat", {"az": "Gündəlik qulluq", "ru": "Ежедневный уход", "en": "Daily care"}, {"img": "assets/products/tpl-pn-powder.webp", "az": {"cat": "Toz", "name": "Skin Care Powder", "desc": "100% mikronlaşdırılmış seolitdən Pure Nature tozu; kiçik kəsik və cızıqlar üçün, məsələn dırnaq kəsimindən sonra; nəmi və dəri yağını hopdurur. Ələkli qapaq, 30 q.", "tags": ["Toz", "Dəri qulluğu"]}, "ru": {"cat": "Пудра", "name": "Skin Care Powder", "desc": "Пудра Pure Nature из 100% микронизированного цеолита для мелких порезов и царапин, например после стрижки когтей; впитывает влагу и кожный жир. С ситом-дозатором, 30 г.", "tags": ["Пудра", "Уход за кожей"]}, "en": {"cat": "Powder", "name": "Skin Care Powder", "desc": "Pure Nature powder of 100% micronised zeolite for minor cuts and scratches, e.g. after nail trimming; absorbs moisture and skin oil. With a sifter cap, 30 g.", "tags": ["Powder", "Skin care"]}});
  add("tpl", "both", "coat", {"az": "Gündəlik qulluq", "ru": "Ежедневный уход", "en": "Daily care"}, {"img": "assets/products/tpl-pn-wipes.webp", "az": {"cat": "Nəm salfetlər", "name": "Wet Wipes with Aloe Vera", "desc": "İt və pişiklərin tükünü və dərisini təmizləmək üçün aloe veralı Pure Nature nəm salfetləri; yaxalamaq lazım deyil, spirtsiz və boyasız, bağlanan qablaşdırma. 40 əd.", "tags": ["Salfet", "Aloe vera"]}, "ru": {"cat": "Влажные салфетки", "name": "Wet Wipes with Aloe Vera", "desc": "Влажные салфетки Pure Nature с алоэ вера для очищения шерсти и кожи собак и кошек; без смывания, без спирта и красителей, закрывающаяся упаковка. 40 шт.", "tags": ["Салфетки", "Алоэ вера"]}, "en": {"cat": "Wet wipes", "name": "Wet Wipes with Aloe Vera", "desc": "Pure Nature wet wipes with aloe vera for cleaning the coat and skin of dogs and cats; no rinsing, alcohol- and dye-free, resealable pack. 40 pcs.", "tags": ["Wipes", "Aloe vera"]}});
})();
