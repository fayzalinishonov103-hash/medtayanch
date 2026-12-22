/* MedTayanch — Muhim tana a'zolari bo'limlari va to'liq Odam anatomiyasi darsligi */
window.MED_DATA = window.MED_DATA || {};

window.MED_DATA.organSections = [
  {
    id: "yurak",
    title: "Yurak (Cor)",
    system: "yurak",
    searchKey: "",
    badge: "23 ta 3D qism · Puls animatsiyasi",
    summary: "Qonni katta va kichik qon aylanish doiralariga haydovchi 4 kamerali mushakli a’zo.",
    facts: [
      "Kameralar: o‘ng va chap bo‘lmachalar (atria), o‘ng va chap qorinchalar (ventriculi).",
      "Klapanlar: uch tavaqali (trikuspid), ikki tavaqali (mitral), o‘pka va aorta yarimoysimon klapanlari.",
      "Vazni erkaklarda ~300 g, ayollarda ~250 g; daqiqasiga 60–80 marta qisqaradi."
    ]
  },
  {
    id: "opka",
    title: "O‘pka va Nafas yo‘llari (Pulmones)",
    system: "opka",
    searchKey: "",
    badge: "108 ta 3D qism · Nafas animatsiyasi",
    summary: "Tashqi muhitdan kislorod qabul qilib, karbonat angidridni chiqaruvchi juft a’zo.",
    facts: [
      "O‘ng o‘pka 3 bo‘lakli (yuqori, o‘rta, pastki), chap o‘pka 2 bo‘lakli va yurak o‘yig‘iga ega.",
      "Asosiy bronxlar shoxlanib bronx daraxtini hosil qiladi; gaz almashinuvi alveolalarda kechadi.",
      "Traxeya 16–20 ta tog‘ay yarim halqadan iborat bo‘lib, Th4–Th5 darajasida bifurkatsiya qiladi."
    ]
  },
  {
    id: "tish",
    title: "Tishlar va Milk (Dentes et Gingiva)",
    system: "tish",
    searchKey: "",
    badge: "30 ta 3D qism · Yangi bo‘lim",
    summary: "Ovqatni tishlash, uzish va maydalash hamda nutq talaffuzida qatnashuvchi tuzilmalar.",
    facts: [
      "Kattalarda 32 ta doimiy tish: har chorakda 2 kesuvchi, 1 qoziq, 2 kichik oziq, 3 katta oziq tish.",
      "Sut tishlari 20 ta bo‘ladi (6 oylikdan chiqa boshlaydi, kichik oziq tishlar bo‘lmaydi).",
      "Tish qismlari: toj (corona), bo‘yin (cervix) va ildiz (radix); emal, dentin va pulpadan tuzilgan."
    ]
  },
  {
    id: "miya",
    title: "Bosh miya va Nervlar (Encephalon)",
    system: "miya",
    searchKey: "",
    badge: "119 ta 3D qism",
    summary: "Oliy nerv faoliyati, sezgi, harakat, xotira va ichki a’zolarni boshqaruvchi markaz.",
    facts: [
      "Bo‘limlari: katta miya yarim sharlari, oraliq miya (talamus, gipotalamus), o‘rta miya, ko‘prik, uzunchoq miya va miyacha.",
      "Po‘stloqda peshona, tepa, chakka va ensa bo‘laklari pushtalar (gyri) bilan ajralib turadi.",
      "4 ta miya qorinchasida orqa miya suyuqligi (likvor) ishlab chiqariladi."
    ]
  },
  {
    id: "jigar",
    title: "Jigar va O‘t pufagi (Hepar et Vesica biliaris)",
    system: "azo",
    searchKey: "liver|hepat|gallbladder",
    badge: "Ichki a’zolar · 3D fokus",
    summary: "Organizmdagi eng katta bez (~1.5 kg); moddalar almashinuvi, detoksikatsiya va o‘t ishlab chiqarish markazi.",
    facts: [
      "O‘ng qovurg‘a ostida joylashgan; o‘ng, chap, kvadrat va dumli bo‘laklarga (8 ta segmentga) bo‘linadi.",
      "Darvoza venasi (v. portae) orqali ichaklardan kelgan moddalarni tozalaydi.",
      "O‘t pufagi jigarda hosil bo‘lgan o‘tni to‘playdi va hazmda 12-barmoqli ichakka chiqaradi."
    ]
  },
  {
    id: "meda",
    title: "Me’da va Qizilo‘ngach (Gaster et Esophagus)",
    system: "azo",
    searchKey: "stomach|esophagus",
    badge: "Ichki a’zolar · 3D fokus",
    summary: "Ovqatni qizilo‘ngach orqali qabul qilib, xlorid kislota va fermentlar bilan hazm qilish boshlanadigan a’zo.",
    facts: [
      "Qizilo‘ngach uzunligi ~25 sm, halqumni me’daning kardiya qismi bilan bog‘laydi.",
      "Me’da qismlari: kardiya, tubi (fundus), tanasi (corpus) va pilorik (chiqish) qismi.",
      "Shilliq qavat parietal hujayralari HCl va Kasl omilini, bosh hujayralar pepsinogenni ajratadi."
    ]
  },
  {
    id: "buyrak",
    title: "Buyraklar (Renes)",
    system: "azo",
    searchKey: "kidney",
    badge: "Ichki a’zolar · 3D fokus",
    summary: "Qonni filtrlab, siydik hosil qiluvchi hamda arterial bosim va suv-tuz balansini boshqaruvchi juft a’zo.",
    facts: [
      "O‘ng buyrak jigar bosimi tufayli chap buyrakdan biroz pastroqda (Th12–L3 sathida) joylashgan.",
      "Po‘stloq va mag‘iz qavatdan iborat; har birida ~1 million nefron bor.",
      "Buyrak darvozasidan arteriya, vena va siydik nayi (ureter) o‘tadi."
    ]
  },
  {
    id: "ichak",
    title: "Ingichka va Yo‘g‘on ichaklar (Intestina)",
    system: "azo",
    searchKey: "duoden|jejunum|ileum|colon|mesentery",
    badge: "Ichki a’zolar · 3D fokus",
    summary: "Oziq moddalar, vitaminlar va suvning asosiy so‘rilish maydoni.",
    facts: [
      "Ingichka ichak (5–6 m): 12-barmoqli (duodenum), och (jejunum) va yonbosh (ileum) ichaklar.",
      "Yo‘g‘on ichak (1.5 m): ko‘r ichak + chuvalchangsimon o‘simta, chambar ichak (ko‘tariluvchi, ko‘ndalang, tushuvchi, sigmasimon) va to‘g‘ri ichak.",
      "Vorsinkalar (villilar) so‘rilish yuzasini yuzlab marta kengaytiradi."
    ]
  },
  {
    id: "taloq",
    title: "Taloq va Me’da osti bezi (Lien et Pancreas)",
    system: "azo",
    searchKey: "spleen|pancreas",
    badge: "Ichki a’zolar · 3D fokus",
    summary: "Immun himoya, qon hujayralarini saralash hamda hazm fermentlari va insulin ishlab chiqarish a’zolari.",
    facts: [
      "Taloq chap qovurg‘a ostida (IX–XI qovurg‘alar proyektsiyasida) joylashgan eng yirik limfoid a’zo.",
      "Me’da osti bezi bosh, tana va dum qismlaridan iborat; 12-barmoqli ichakka Virsung yo‘li bilan ochiladi.",
      "Langergans orolchalari insulin (beta) va glyukagon (alfa) gormonlarini qonga chiqaradi."
    ]
  },
  {
    id: "skelet",
    title: "Skelet tizimi (Systema skeletale)",
    system: "skelet",
    searchKey: "",
    badge: "203 ta 3D suyak",
    summary: "Tayanch, harakat va ichki a’zolarni himoyalash vazifasini bajaruvchi suyaklar majmuasi.",
    facts: [
      "Katta odamda 206 ta suyak: o‘q skelet (kalla, umurtqa, ko‘krak) va qo‘shimcha skelet (qo‘l-oyoq).",
      "Suyaklar uzun naysimon, kalta g‘ovak, yassi, aralash va havo saqlovchi turlarga bo‘linadi.",
      "Suyak ko‘migida qon hujayralari (gemopoez) hosil bo‘ladi."
    ]
  },
  {
    id: "mushak",
    title: "Mushaklar tizimi (Systema musculare)",
    system: "mushak",
    searchKey: "",
    badge: "341 ta 3D mushak",
    summary: "600 dan ortiq skelet mushaklari bo‘lib, bo‘g‘imlar orqali barcha tana harakatlarini ta’minlaydi.",
    facts: [
      "Turlari: ko‘ndalang-targ‘il skelet mushagi (ixtiyoriy), silliq mushak va yurak mushagi (miokard).",
      "Mushak qorincha (qisqaruvchi qism) va paylardan (tendo) iborat.",
      "Asosiy nafas mushagi — diafragma ko‘krak va qorin bo‘shliqlarini ajratib turadi."
    ]
  },
  {
    id: "tomir",
    title: "Qon tomirlari (Vasa sanguinea)",
    system: "tomir",
    searchKey: "",
    badge: "1 021 ta 3D tomir",
    summary: "Arteriyalar (qizil), venalar (ko‘k) va kapillyarlardan iborat yopiq tashish tarmog‘i.",
    facts: [
      "Arteriyalar yurakdan qonni olib chiqadi (aorta — eng yirigi); venalar yurakka qaytaradi (kovak venalar).",
      "Klinika uchun muhim arteriyalar: uyqu (carotis), yelka (brachialis — AQB), bilak (radialis — puls), son (femoralis).",
      "Vena devorlarida qonning orqaga oqishini to‘suvchi klapanlar mavjud."
    ]
  }
];

window.MED_DATA.anatomyBook = [
  {
    id: "bob-1",
    number: "1-bob",
    title: "Kirish, Anatomik tekisliklar va Yo‘nalishlar",
    latin: "Norma anatomica, plana et axes",
    readTime: "4 daqiqa",
    atlasSystem: "skelet",
    atlasQuery: "",
    intro: "Odam anatomiyasi — organizmning shakl va tuzilishini, a’zolarning o‘zaro joylashuvini hamda funksional bog‘liqligini o‘rganuvchi fundamental tibbiyot fanidir. Barcha tavsiflar yagona «standart anatomik holat»ga nisbatan beriladi.",
    sections: [
      {
        heading: "Standart anatomik holat",
        body: "Odam tik turgan, nigohi to‘g‘riga qaratilgan, qo‘llari tanasi yonida tushirilgan va kaftlari oldinga qaratilgan (bosh barmoqlar tashqariga qaragan) holat anatomik holat deb qabul qilinadi.",
        bullets: [
          "Sagittal tekislik (planum sagittale) — tanani o‘ng va chap qismlarga ajratadi (o‘rtadan o‘tsa — median).",
          "Frontal tekislik (planum frontale) — tanani oldingi (ventral) va orqa (dorsal) qismlarga ajratadi.",
          "Gorizontal tekislik (planum horizontale) — tanani yuqori (kranial) va pastki (kaudal) qismlarga ajratadi."
        ]
      },
      {
        heading: "Asosiy yo‘nalish atamalari",
        body: "Tibbiy xulosalar va jarrohlikda xato qilmaslik uchun xalqaro lotincha yo‘nalish atamalaridan foydalaniladi:",
        bullets: [
          "Anterior / Posterior — oldingi / orqa; Ventralis / Dorsalis — qorin / orqa tomondagi.",
          "Medialis / Lateralis — o‘rta chiziqqa yaqin / tashqi (yon) tomondagi.",
          "Proximalis / Distalis — qo‘l-oyoqda tanaga yaqin / uchki qismga yaqin.",
          "Superficialis / Profundus — yuza / chuqur joylashgan."
        ]
      }
    ],
    table: {
      headers: ["Tekislik", "O‘qi", "Ajratishi", "Klinik misol (MRT/KT)"],
      rows: [
        ["Sagittal", "Vertikal-frontal", "O‘ng va chap", "Miya o‘rta kesimi (corpus callosum)"],
        ["Frontal (koronar)", "Vertikal-sagittal", "Oldingi va orqa", "Ko‘krak qafasi oldingi rentgeni"],
        ["Gorizontal (aksial)", "Transversal", "Yuqori va pastki", "Qorin bo‘shlig‘i KT kesimi"]
      ]
    },
    clinicalNote: "Kompyuter tomografiyasida (KT) odatda bemorning oyoq tomonidan qaraladi, shuning uchun tasvirning chap tomonida bemorning o‘ng a’zolari (masalan, jigar) ko‘rinadi.",
    chapterQuiz: [
      ["Tanani o‘ng va chap qismlarga ajratuvchi tekislik qaysi?", ["Sagittal tekislik", "Frontal tekislik", "Gorizontal tekislik", "Aksial tekislik"], "Sagittal tekislik oldindan orqaga o‘tib o‘ng va chapga bo‘ladi."],
      ["Anatomik holatda qo‘l kaftlari qayerga qaragan bo‘ladi?", ["Oldinga", "Orqaga", "Sonlarga", "Pastga"], "Kaftlar oldinga, bosh barmoqlar tashqariga qaragan bo‘ladi."],
      ["«Proximalis» atamasi nimani bildiradi?", ["Tanaga yaqin", "Uchki qismga yaqin", "Tashqi tomonda", "Yuza qatlamda"], "Masalan, yelka bilakka nisbatan proksimal joylashgan."],
      ["Tanani oldingi va orqa qismga ajratuvchi tekislik?", ["Frontal tekislik", "Sagittal tekislik", "Gorizontal tekislik", "Median tekislik"], "Frontal tekislik peshonaga parallel o‘tadi."]
    ]
  },
  {
    id: "bob-2",
    number: "2-bob",
    title: "Osteologiya I — Umurtqa pog‘onasi va Ko‘krak qafasi",
    latin: "Osteologia · Columna vertebralis et Thorax",
    readTime: "6 daqiqa",
    atlasSystem: "skelet",
    atlasQuery: "vertebra",
    intro: "Suyak tizimi (systema skeletale) katta odamda 206 ta suyakdan iborat bo‘lib, o‘q skelet (80 ta) va qo‘shimcha skeletga (126 ta) bo‘linadi. Gavda skeletini umurtqa pog‘onasi va ko‘krak qafasi tashkil qiladi.",
    sections: [
      {
        heading: "Suyaklarning tasnifi va tuzilishi",
        body: "Shakliga ko‘ra suyaklar 5 guruhga bo‘linadi: uzun naysimon (femur, humerus), kalta g‘ovak (kaft usti, umurtqa tanasi), yassi (kurak, to‘sh, tepa), aralash (chakka, ponasimon) va havo saqlovchi (peshona, yuqori jag‘ — sinuslar).",
        bullets: [
          "Naysimon suyak qismlari: o‘rta qism — diafiz (diaphysis), ikki uchi — epifiz (epiphysis), o‘sish zonasi — metafiz.",
          "Suyak usti pardasi (periosteum) nerv va qon tomirlarga boy bo‘lib, suyakning eniga o‘sishi va sinish bitishini ta’minlaydi."
        ]
      },
      {
        heading: "Umurtqa pog‘onasi va Ko‘krak qafasi",
        body: "Umurtqa pog‘onasida 33–34 ta umurtqa (vertebrae) bo‘lib, 4 ta fiziologik egrilik (bo‘yin va bel lordozi, ko‘krak va dumg‘aza kifozi) hosil qiladi:",
        bullets: [
          "Bo‘yin (7 ta, C1–C7): C1 — atlant (tanasi yo‘q, boshni ko‘taradi), C2 — aksis (tishsimon o‘simtasi bor); ko‘ndalang o‘simtasida umurtqa arteriyasi o‘tadigan teshik mavjud.",
          "Ko‘krak (12 ta, Th1–Th12): tanasi va ko‘ndalang o‘simtasida qovurg‘a chuqurchalari (foveae costales) bor.",
          "Bel (5 ta, L1–L5): tanasi eng yirik va loviyasimon; o‘simtalari sagital yo‘nalgan.",
          "Ko‘krak qafasi: to‘sh suyagi (manubrium, corpus, processus xiphoideus) va 12 juft qovurg‘a (1–7 chin, 8–10 soxta, 11–12 yetim)."
        ]
      }
    ],
    table: {
      headers: ["Umurtqa / Qovurg‘a bo‘limi", "Soni", "Asosiy belgisi"],
      rows: [
        ["Bo‘yin umurtqalari (C1–C7)", "7 ta", "Foramen transversarium; C1 atlant, C2 aksis"],
        ["Ko‘krak umurtqalari (Th1–Th12)", "12 ta", "Qovurg‘a chuqurchalari va uzun qiyshiq qirrali o‘simta"],
        ["Bel umurtqalari (L1–L5)", "5 ta", "Yirik tanali; L3–L4 da lyumbal punksiya qilinadi"],
        ["Qovurg‘alar (Costae)", "12 juft", "1–7 chin, 8–10 soxta, 11–12 yetim qovurg‘a"]
      ]
    },
    clinicalNote: "Qovurg‘aning pastki ichki yuzasida qovurg‘a egati (sulcus costae) joylashib, undan tomir-nerv dastasi (VAN) o‘tadi; shuning uchun plevra punktsiyasi qovurg‘aning YUQORI chetidan qilinadi.",
    chapterQuiz: [
      ["Bo‘yinning 1-umurtqasi qanday ataladi?", ["Atlant", "Aksis", "Prominens", "Dumg‘aza"], "Atlant tanaga ega emas va kalla suyagi bilan bo‘g‘im hosil qiladi."],
      ["Suyakning eniga o‘sishi va sinish bitishini nima ta’minlaydi?", ["Suyak usti pardasi", "Epifiz tog‘ayi", "Sariq ilik", "Bo‘g‘im xaltasi"], "Periosteum osteoblastlarga va qon tomirlarga boy."],
      ["Qaysi qovurg‘alar to‘sh suyagiga bevosita birikadi?", ["1–7 juft", "8–10 juft", "11–12 juft", "Faqat 1-juft"], "8–10 soxta, 11–12 yetim qovurg‘alardir."],
      ["Umurtqa pog‘onasida nechta bel umurtqasi bor?", ["5 ta", "7 ta", "12 ta", "4 ta"], "Bel umurtqalari eng yirik tanaga ega."]
    ]
  },
  {
    id: "bob-3",
    number: "3-bob",
    title: "Osteologiya II — Kalla suyagi (Cranium)",
    latin: "Cranium cerebrale et viscerale",
    readTime: "6 daqiqa",
    atlasSystem: "skelet",
    atlasQuery: "frontal|parietal|mandible",
    intro: "Kalla suyagi bosh miyani, ko‘rish, eshitish, muvozanat, hid va ta’m bilish a’zolarini hamda nafas va hazm yo‘llarining boshlang‘ich qismlarini saqlaydi. U 22 ta suyakdan iborat (8 miya qutisi + 14 yuz suyagi).",
    sections: [
      {
        heading: "Miya qutisi suyaklari (Neurocranium)",
        body: "Toq va juft suyaklardan tashkil topib, gumbaz (calvaria) va kalla asosini (basis cranii) hosil qiladi:",
        bullets: [
          "Toq suyaklar (4 ta): peshona (os frontale), ensa (os occipitale — foramen magnum joylashgan), ponasimon (os sphenoidale — turk egarida gipofiz yotadi) va g‘alvirsimon (os ethmoidale).",
          "Juft suyaklar (2 juft = 4 ta): tepa suyagi (os parietale) va chakka suyagi (os temporale — ichida o‘rta va ichki quloq joylashgan)."
        ]
      },
      {
        heading: "Yuz suyaklari (Viscerocranium) va Kalla choklari",
        body: "Yuz skeletini 6 ta juft (yuqori jag‘, yonoq, burun, ko‘z yoshi, tanglay, pastki burun chig‘anog‘i) va 2 ta toq (dimog‘ — vomer va pastki jag‘ — mandibula) suyaklar tashkil qiladi.",
        bullets: [
          "Pastki jag‘ (mandibula) — kalladagi yagona harakatchan suyak bo‘lib, chakka suyagi bilan bo‘g‘im hosil qiladi.",
          "Asosiy kalla choklari: toj choki (sutura coronalis), sagital chok (sutura sagittalis) va lambdasimon chok (sutura lambdoidea).",
          "Til osti suyagi (os hyoideum) — boshqa suyakka birikmaydigan bo‘yin suyagi."
        ]
      }
    ],
    table: {
      headers: ["Kalla chuqurchasi / Suyak", "Asosiy teshik / Tuzilma", "Undan o‘tadigan tuzilma"],
      rows: [
        ["Oldingi kalla chuqurchasi (Os ethmoidale)", "Lamina cribrosa", "Hidlov nervlari (I juft)"],
        ["O‘rta kalla chuqurchasi (Os sphenoidale)", "Sella turcica, canalis opticus", "Gipofiz bezi; Ko‘ruv nervi (II juft)"],
        ["Orqa kalla chuqurchasi (Os occipitale)", "Foramen magnum", "Uzunchoq miya, umurtqa arteriyalari"]
      ]
    },
    clinicalNote: "Chaqaloqlarda kalla choklari o‘rnida biriktiruvchi to‘qimali liqildoqlar (fonticulus anterior — 1–1.5 yoshda bitadi) bo‘lib, tug‘ruqda kalla suyaklari siljishi va miya o‘sishini ta’minlaydi.",
    chapterQuiz: [
      ["Kalladagi yagona harakatchan suyak qaysi?", ["Pastki jag‘", "Yuqori jag‘", "Yonoq suyagi", "Ponasimon suyak"], "Mandibula chakka-pastki jag‘ bo‘g‘imi orqali harakatlanadi."],
      ["Turk egari (sella turcica) qaysi suyakda joylashgan?", ["Ponasimon suyak", "Chakka suyagi", "Peshona suyagi", "Ensa suyagi"], "Turk egarida endokrin tizimning markaziy bezi — gipofiz yotadi."],
      ["Katta ensa teshigi (foramen magnum) qaysi suyakda?", ["Ensa suyagi", "Tepa suyagi", "Chakka suyagi", "G‘alvirsimon suyak"], "Bu teshik orqali bosh miya orqa miyaga davom etadi."],
      ["Boshqa suyak bilan bevosita birikmaydigan suyak?", ["Til osti suyagi", "Burun suyagi", "Yonoq suyagi", "Tanglay suyagi"], "Mushak va boylamlar orasida osilib turadi."]
    ]
  },
  {
    id: "bob-4",
    number: "4-bob",
    title: "Osteologiya III — Qo‘l va Oyoq skeleti",
    latin: "Ossa membri superioris et inferioris",
    readTime: "6 daqiqa",
    atlasSystem: "skelet",
    atlasQuery: "humerus|femur",
    intro: "Qo‘l va oyoq skeleti kamar suyaklari hamda erkin qo‘l-oyoq suyaklaridan iborat. Qo‘l skeleti nozik va keng harakatga, oyoq skeleti esa tana og‘irligini ko‘tarish va yurishga moslashgan.",
    sections: [
      {
        heading: "Yuqori mucha (Qo‘l) suyaklari — jami 64 ta",
        body: "Har bir qo‘lda 32 ta suyak bor:",
        bullets: [
          "Yelka kamari: o‘mrov suyagi (clavicula — S-simon) va kurak suyagi (scapula — akromion o‘simtasi bilan).",
          "Yelka suyagi (humerus): boshchasi, jarrohlik bo‘yni (eng ko‘p sinadigan joy), deltoid g‘adir-budurligi.",
          "Bilak suyaklari: lateral (bosh barmoq) tomonda bilak suyagi (radius), medial (jimjiloq) tomonda tirsak suyagi (ulna — olecranon o‘simtasi bilan).",
          "Qo‘l panjasi: 8 ta kaft usti (carpus), 5 ta kaft (metacarpus) va 14 ta barmoq falangasi."
        ]
      },
      {
        heading: "Pastki mucha (Oyoq) suyaklari — jami 62 ta",
        body: "Har bir oyoqda 31 ta suyak bor:",
        bullets: [
          "Chanoq suyagi (os coxae): 16–18 yoshgacha yonbosh (ilium), o‘tirg‘ich (ischium) va qov (pubis) suyaklari qo‘shilishidan hosil bo‘ladi.",
          "Son suyagi (femur): tanadagi eng uzun va baquvvat suyak; bo‘yni, katta va kichik ko‘stlari bor.",
          "Boldir va tizza: eng yirik sesamasimon suyak — tizza qopqog‘i (patella), ichki yuk ko‘taruvchi katta boldir (tibia) va tashqi ingichka kichik boldir (fibula).",
          "Oyoq panjasi: 7 ta kaft oldi (tarsus — eng yirigi tovon suyagi calcaneus), 5 ta kaft (metatarsus) va 14 ta falanga."
        ]
      }
    ],
    table: {
      headers: ["Bo‘lim", "Suyaklar soni", "Asosiy klinik mo‘ljallar"],
      rows: [
        ["Yelka kamari + Yelka", "3 × 2 = 6", "Akromion (deltoid IM ukol nuqtasi), humerus jarrohlik bo‘yni"],
        ["Bilak va Qo‘l panjasi", "29 × 2 = 58", "Radius (Kolles sinishi, puls nuqtasi), 8 ta kaft usti suyagi"],
        ["Chanoq va Son", "2 × 2 = 4", "Yonbosh qirrasi (L4 Tuffier chizig‘i), son suyagi bo‘yni"],
        ["Boldir va Oyoq panjasi", "29 × 2 = 58", "Patella, tibia tuberositas (pay refleksi), calcaneus"]
      ]
    },
    clinicalNote: "Keksalar va osteoporozda eng ko‘p sinadigan joylar: son suyagi bo‘yni, yelka suyagi jarrohlik bo‘yni va bilak suyagining pastki uchi (Kolles sinishi).",
    chapterQuiz: [
      ["Bilakning bosh barmoq tomonidagi suyagi qaysi?", ["Bilak suyagi", "Tirsak suyagi", "Yelka suyagi", "O‘mrov suyagi"], "Anatomik holatda radius lateral (tashqi) tomonda joylashgan."],
      ["Chanoq suyagi (os coxae) nechta suyak birikishidan hosil bo‘ladi?", ["3 ta", "2 ta", "4 ta", "5 ta"], "Ilium, ischium va pubis sirka kosachasi sohasida birikadi."],
      ["Tanadagi eng yirik sesamasimon suyak qaysi?", ["Tizza qopqog‘i", "No‘xatsimon suyak", "Tovon suyagi", "Oshiq suyagi"], "Patella sonning to‘rt boshli mushagi payi ichida joylashgan."],
      ["Bir qo‘lda nechta kaft usti (carpus) suyagi bor?", ["8 ta", "7 ta", "5 ta", "14 ta"], "2 qatorda joylashgan 8 ta kalta g‘ovak suyak."]
    ]
  },
  {
    id: "bob-5",
    number: "5-bob",
    title: "Artrologiya — Suyaklar birikishi va Bo‘g‘imlar",
    latin: "Arthrologia (Syndesmologia)",
    readTime: "5 daqiqa",
    atlasSystem: "skelet",
    atlasQuery: "humerus",
    intro: "Suyaklarning birikishi ikki asosiy turga bo‘linadi: uzluksiz (harakatsiz yoki kam harakatli — sinartrozlar) va uzlukli (bo‘g‘im bo‘shlig‘iga ega harakatchan — diartrozlar).",
    sections: [
      {
        heading: "Uzluksiz birikishlar (Sinartrozlar)",
        body: "Suyaklar orasida bo‘shliq bo‘lmaydi, ular biriktiruvchi to‘qima, tog‘ay yoki suyak to‘qimasi bilan tutashadi:",
        bullets: [
          "Sindesmoz — boylamlar va suyaklararo pardalar (masalan, bilak va tirsak orasidagi parda) hamda kalla choklari (suturae).",
          "Sinxondroz — tog‘ay orqali birikish (umurtqalararo disklar, qovurg‘a tog‘aylari); o‘rtasida tirqish bo‘lsa simfiz (qov simfizi) deyiladi.",
          "Sinostoz — suyak to‘qimasi bilan butunlay qo‘shilib ketish (dumg‘aza umurtqalari, chanoqning 3 suyagi)."
        ]
      },
      {
        heading: "Bo‘g‘imning (Articulatio) majburiy elementlari",
        body: "Har bir haqiqiy bo‘g‘imda 4 ta asosiy element bo‘ladi:",
        bullets: [
          "Bo‘g‘im yuzalari (facies articulares) — silliq gialin tog‘ay bilan qoplangan.",
          "Bo‘g‘im xaltasi (capsula articularis) — tashqi fibroz va ichki sinovial qavatdan iborat.",
          "Bo‘g‘im bo‘shlig‘i (cavitas articularis) — manfiy bosimli germetik tirqish.",
          "Sinovial suyuqlik (synovia) — ishqalanishni kamaytiradi va tog‘ayni oziqlantiradi."
        ]
      }
    ],
    table: {
      headers: ["Bo‘g‘im shakli", "O‘qlar soni", "Harakatlar", "Misol"],
      rows: [
        ["Sharsimon / Kosasimon", "3 o‘qli", "Bukish-yozish, uzoqlashtirish-yaqinlashtirish, aylanish", "Yelka va chanoq-son bo‘g‘imi"],
        ["Ellipssimon / Egarimon", "2 o‘qli", "2 yo‘nalishda harakat + sirkumduksiya", "Bilak-kaft usti, bosh barmoq kaft bo‘g‘imi"],
        ["G‘altaksimon / Silindrsimon", "1 o‘qli", "Faqat bukish-yozish yoki o‘z o‘qi atrofida aylanish", "Tirsak, barmoqlararo, atlant-aksis"]
      ]
    },
    clinicalNote: "Tizza bo‘g‘imida (articulatio genus) qo‘shimcha elementlar — medial va lateral menisklar hamda xochsimon boylamlar (ACL, PCL) barqarorlikni ta’minlaydi.",
    chapterQuiz: [
      ["Suyaklarning bo‘shliqqa ega harakatchan birikishi nima deyiladi?", ["Diartroz", "Sinartroz", "Sinxondroz", "Sinostoz"], "Diartrozlarda bo‘g‘im bo‘shlig‘i va sinovial suyuqlik bo‘ladi."],
      ["Yelka bo‘g‘imi nechta o‘qli bo‘g‘im?", ["3 o‘qli", "1 o‘qli", "2 o‘qli", "Harakatsiz"], "Sharsimon bo‘g‘im eng keng harakat diapazoniga ega."],
      ["Qov simfizi qaysi birikish turiga kiradi?", ["Yarim harakatchan", "Uzlukli sharsimon", "Sinostoz", "Sindesmoz"], "Tog‘ay ichida kichik tirqish bo‘lgan birikish simfiz deyiladi."],
      ["Bo‘g‘im yuzalarini nima qoplaydi?", ["Gialin tog‘ay", "Fibroz parda", "Suyak usti pardasi", "Mushak payi"], "Silliq gialin tog‘ay ishqalanishni kamaytiradi."]
    ]
  },
  {
    id: "bob-6",
    number: "6-bob",
    title: "Miologiya I — Bosh, Bo‘yin va Gavda mushaklari",
    latin: "Myologia · Musculi capitis, colli et trunci",
    readTime: "6 daqiqa",
    atlasSystem: "mushak",
    atlasQuery: "pectoralis|trapezius|rectus abdominis",
    intro: "Mushaklar harakat apparatining faol qismidir. Katta odam tana vaznining taxminan 40% ini ko‘ndalang-targ‘il skelet mushaklari tashkil qiladi. Bosh, bo‘yin va gavda mushaklari nafas olish, yuz mimikasi, chaynash va umurtqani tik tutishda qatnashadi.",
    sections: [
      {
        heading: "Bosh va Bo‘yin mushaklari",
        body: "Bosh mushaklari 2 guruhga bo‘linadi:",
        bullets: [
          "Mimika mushaklari (yuz nervi — VII innervatsiya qiladi): bir uchi suyakka, ikkinchi uchi teriga birikadi (m. orbicularis oculi, m. orbicularis oris, m. buccinator, m. zygomaticus major).",
          "Chaynash mushaklari (uch shoxli nerv — V innervatsiya qiladi): m. masseter, m. temporalis, lateral va medial qanotsimon mushaklar.",
          "Bo‘yin mushaklari: teri osti platizma, to‘sh-o‘mrov-so‘rg‘ichsimon mushak (m. sternocleidomastoideus) va narvonsimon mushaklar."
        ]
      },
      {
        heading: "Ko‘krak, Qorin va Orqa mushaklari",
        body: "Gavda mushaklari ko‘krak va qorin devorlarini mustahkamlab, nafas aktini ta’minlaydi:",
        bullets: [
          "Ko‘krak: katta va kichik ko‘krak mushaklari (m. pectoralis major/minor), tashqi va ichki qovurg‘alararo mushaklar.",
          "Diafragma (diaphragma): asosiy nafas mushagi; unda aorta, qizilo‘ngach va pastki kovak vena o‘tuvchi 3 ta yirik teshik bor.",
          "Orqa: trapetsiyasimon (m. trapezius), orqaning serbar mushagi (m. latissimus dorsi) va umurtqani to‘g‘rilovchi chuqur mushak (m. erector spinae).",
          "Qorin pressi: to‘g‘ri mushak (m. rectus abdominis), tashqi/ichki qiyshiq va ko‘ndalang mushaklar (chov kanali va oq chiziqni hosil qiladi)."
        ]
      }
    ],
    table: {
      headers: ["Mushak", "Joylashuvi", "Vazifasi", "Innervatsiya / Klinika"],
      rows: [
        ["M. orbicularis oris / oculi", "Og‘iz va ko‘z atrofi", "Og‘iz va ko‘zni yumadi", "N. facialis (VII) falajida yuz qiyshayadi"],
        ["M. masseter", "Yonoq-pastki jag‘", "Pastki jag‘ni kuch bilan ko‘taradi", "N. trigeminus (V)"],
        ["M. sternocleidomastoideus", "Bo‘yin yon yuzasi", "Boshni buradi va egadi", "N. accessorius (XI)"],
        ["Diaphragma", "Ko‘krak-qorin chegarasi", "Nafas olishda pastga tushadi", "N. phrenicus (C3–C5)"]
      ]
    },
    clinicalNote: "Qorin old devorining «oq chizig‘i» (linea alba), kindik halqasi va chov kanali (canalis inguinalis) qorin churralari (grija) eng ko‘p chiqadigan zaif nuqtalardir.",
    chapterQuiz: [
      ["Mimika mushaklarini qaysi nerv innervatsiya qiladi?", ["Yuz nervi (VII juft)", "Uch shoxli nerv (V)", "Sayyor nerv (X)", "Til osti nervi (XII)"], "VII nerv zararlanganda Bell falaji (yuz assimetriyasi) kuzatiladi."],
      ["Chaynash mushaklarini qaysi nerv boshqaradi?", ["Uch shoxli nerv (V)", "Yuz nervi (VII)", "Ko‘ruv nervi (II)", "Qo‘shimcha nerv (XI)"], "V nervning 3-shoxi chaynash mushaklariga boradi."],
      ["Asosiy nafas olish mushagi qaysi?", ["Diafragma", "Katta dumba mushagi", "To‘g‘ri qorin mushagi", "Tikuvchilar mushagi"], "Diafragma qisqarib ko‘krak bo‘shlig‘ini kengaytiradi."],
      ["Diafragma orqali qaysi yirik vena o‘tadi?", ["Pastki kovak vena", "Yuqori kovak vena", "Darvoza venasi", "O‘pka venasi"], "Foramen venae cavae orqali pastki kovak vena yurakka boradi."]
    ]
  },
  {
    id: "bob-7",
    number: "7-bob",
    title: "Miologiya II — Qo‘l va Oyoq mushaklari",
    latin: "Myologia · Musculi membri superioris et inferioris",
    readTime: "6 daqiqa",
    atlasSystem: "mushak",
    atlasQuery: "deltoid|biceps|quadriceps|gluteus",
    intro: "Qo‘l va oyoq mushaklari antagonist juftliklar (bukuvchi/yozuvchi, yaqinlashtiruvchi/uzoqlashtiruvchi) shaklida ishlab, barcha nozik va kuchli harakatlarni bajaradi.",
    sections: [
      {
        heading: "Yelka kamari va Qo‘l mushaklari",
        body: "Qo‘l mushaklari yelka bo‘g‘imi, tirsak va panja harakatlarini boshqaradi:",
        bullets: [
          "Deltasimon mushak (m. deltoideus): qo‘lni gorizontal darajagacha uzoqlashtiradi — vaksina va kichik hajmli IM ukollar joyi.",
          "Yelka oldi: ikki boshli mushak (m. biceps brachii — tirsakni bukadi va supinatsiya qiladi), m. brachialis.",
          "Yelka orqasi: uch boshli mushak (m. triceps brachii — tirsakni yozadi).",
          "Bilak va panja: oldingi yuzada bukuvchilar va pronatorlar, orqa yuzada yozuvchilar va supinatorlar."
        ]
      },
      {
        heading: "Chanoq va Oyoq mushaklari",
        body: "Tanani tik tutish, yurish, yugurish va sakrashda ishtirok etadi:",
        bullets: [
          "Dumba mushaklari: katta dumba (m. gluteus maximus — sonni yozadi), o‘rta va kichik dumba mushaklari (yuqori-tashqi kvadrantda IM ukol qilinadi).",
          "Son oldi: to‘rt boshli mushak (m. quadriceps femoris — tizzani yozadi) va tanadagi eng uzun tikuvchilar mushagi (m. sartorius).",
          "Son orqasi: ikki boshli (biceps femoris), yarim payli va yarim pardali mushaklar (tizzani bukadi).",
          "Boldir: uch boshli mushak (gastrocnemius + soleus) Axill payi orqali tovonga birikadi."
        ]
      }
    ],
    table: {
      headers: ["Mushak", "Joylashuvi", "Asosiy vazifasi", "Klinik ahamiyati"],
      rows: [
        ["M. deltoideus", "Yelka sohasi", "Yelkani uzoqlashtiradi", "Mushak ichiga (IM) ukol joyi (≤2 ml)"],
        ["M. biceps brachii", "Yelka oldi", "Tirsakni bukadi va supinatsiya", "Biceps pay refleksi (C5–C6)"],
        ["M. gluteus medius / maximus", "Dumba sohasi", "Sonni yozadi va uzoqlashtiradi", "Yuqori-tashqi kvadrant (IM ukol)"],
        ["M. quadriceps femoris", "Son oldi", "Tizzani yozadi", "Tizza pay refleksi (L2–L4)"],
        ["M. gastrocnemius", "Boldir orqasi", "Oyoq panjasini pastga bukadi", "Axill payi refleksi (S1–S2)"]
      ]
    },
    clinicalNote: "Dumba sohasida quymich nervini (n. ischiadicus) shikastlamaslik uchun inyeksiya faqat yuqori-tashqi kvadrantga qilinadi.",
    chapterQuiz: [
      ["Tanadagi eng uzun mushak qaysi?", ["Tikuvchilar mushagi", "Katta dumba mushagi", "Boldir mushagi", "Yelkaning ikki boshli mushagi"], "Sartorius yonbosh suyagidan katta boldirgacha qiyshiq o‘tadi."],
      ["Tizzani yozuvchi asosiy kuchli mushak?", ["Sonning to‘rt boshli mushagi", "Biceps femoris", "Gastrocnemius", "Tibialis anterior"], "To‘rt boshli mushak payi patellani o‘rab katta boldirga birikadi."],
      ["Axill (tovon) payini qaysi mushaklar hosil qiladi?", ["Gastrocnemius va Soleus", "Quadriceps femoris", "Tibialis anterior", "Sartorius"], "Boldirning uch boshli mushagi tovon suyagiga birikadi."],
      ["Yelkani tirsakda yozuvchi mushak qaysi?", ["M. triceps brachii", "M. biceps brachii", "M. deltoideus", "M. brachialis"], "Yelkaning orqa yuzasida joylashgan."]
    ]
  },
  {
    id: "bob-8",
    number: "8-bob",
    title: "Og‘iz bo‘shlig‘i, Tishlar va Hazm tizimi",
    latin: "Systema digestorium et Dentes",
    readTime: "7 daqiqa",
    atlasSystem: "tish",
    atlasQuery: "",
    intro: "Hazm tizimi ovqatni qabul qilish, maydalash, fermentativ parchalash, qon va limfaga so‘rish hamda qoldiqlarni chiqarish vazifasini bajaradi. Tishlar mexanik ishlov berishning birinchi bosqichidir.",
    sections: [
      {
        heading: "Tishlar tuzilishi va Tish formulasi",
        body: "Har bir tish toj (corona), bo‘yin (cervix) va ildiz (radix) qismlaridan iborat. Tashqi qavati emal (tanadagi eng qattiq to‘qima), asosi dentin, ichki bo‘shlig‘i qon tomir va nervlarga boy pulpa bilan to‘lgan.",
        bullets: [
          "Doimiy tishlar (32 ta) formulasi (har yarim jag‘da): 2 kesuvchi (I), 1 qoziq (C), 2 kichik oziq (P), 3 katta oziq (M) — 2·1·2·3.",
          "Sut tishlari (20 ta) formulasi: 2 kesuvchi, 1 qoziq, 2 oziq — 2·1·0·2 (premolyarlar bo‘lmaydi)."
        ]
      },
      {
        heading: "Hazm nayi va Yirik hazm bezlari",
        body: "Ovqat luqmasi halqum va 25 sm li qizilo‘ngach orqali me’daga tushadi, so‘ng ingichka va yo‘g‘on ichaklardan o‘tadi:",
        bullets: [
          "Me’da (gaster): kislotali muhit (pH 1.5–2) va pepsin oqsillarni parchalaydi.",
          "12-barmoqli ichak (duodenum): unga jigar o‘ti (o‘t pufagidan) va me’da osti bezi fermentlari (amilaza, lipaza, tripsin) quyiladi.",
          "Jigar (hepar): darvoza venasi (v. portae) orqali kelgan moddalarni zararsizlantiradi, glikogen to‘playdi va o‘t ishlab chiqaradi.",
          "Och (jejunum) va yonbosh (ileum) ichaklar oziq moddalarni so‘radi; yo‘g‘on ichak (colon) suv va elektrolitlarni so‘rib najas shakllantiradi."
        ]
      }
    ],
    table: {
      headers: ["Tish turi", "Soni (jami 32)", "Ildizlar soni", "Asosiy vazifasi"],
      rows: [
        ["Kesuvchi (Incisivi)", "8 ta (4 yuqori, 4 pastki)", "1 ta", "Ovqatni kesib olish"],
        ["Qoziq (Canini)", "4 ta", "1 ta (eng uzun)", "Qattiq ovqatni uzish"],
        ["Kichik oziq (Premolares)", "8 ta", "1–2 ta", "Ezish va maydalash"],
        ["Katta oziq (Molares)", "12 ta (3-si aql tishi)", "2–3 ta", "Asosiy chaynov va maydalash"]
      ]
    },
    clinicalNote: "O‘ng pastki yonbosh chuqurchada (Mak-Burney nuqtasi) og‘riq paydo bo‘lishi ko‘r ichakning chuvalchangsimon o‘simtasi (appenditsit) yallig‘lanishining klassik belgisidir.",
    chapterQuiz: [
      ["Sut tishlarida qaysi tish turi bo‘lmaydi?", ["Kichik oziq tishlar", "Kesuvchi tishlar", "Qoziq tishlar", "Katta oziq tishlar"], "Sut tishlari formulasida 2·1·0·2 = 20 ta tish bor."],
      ["Tishning eng qattiq tashqi qavati?", ["Emal", "Dentin", "Sement", "Pulpa"], "Emal 96% noorganik mineral tuzlardan iborat."],
      ["O‘t pufagi qaysi a’zo ishlab chiqargan o‘tni to‘playdi?", ["Jigar", "Me’da osti bezi", "Taloq", "Me’da"], "Jigar hujayralari (gepatotsitlar) o‘t ishlab chiqaradi."],
      ["B12 vitamini va o‘t tuzlari asosan qayerda so‘riladi?", ["Yonbosh ichakda", "Me’dada", "Qizilo‘ngachda", "To‘g‘ri ichakda"], "Ileum ingichka ichakning yakuniy qismidir."]
    ]
  },
  {
    id: "bob-9",
    number: "9-bob",
    title: "Nafas olish tizimi",
    latin: "Systema respiratorium",
    readTime: "5 daqiqa",
    atlasSystem: "opka",
    atlasQuery: "",
    intro: "Nafas tizimi havo o‘tkazuvchi yo‘llar va gaz almashinuvi amalga oshadigan o‘pkalardan tashkil topgan. Tinch holatda katta odam daqiqasiga 12–20 marta nafas oladi.",
    sections: [
      {
        heading: "Havo o‘tkazuvchi yo‘llar",
        body: "Burun bo‘shlig‘i havoni isitadi, namlaydi, tukchalar va shilliq yordamida changdan tozalaydi hamda hid bilishni ta’minlaydi.",
        bullets: [
          "Hiqildoq (larynx): qalqonsimon, uzuksimon, cho‘michsimon tog‘aylar va hiqildoq usti qopqog‘i (epiglottis)dan iborat; ovoz boylamlari shu yerda.",
          "Traxeya (10–12 sm): C-simon tog‘ay yarim halqalaridan tuzilgan (orqa devori membranali — qizilo‘ngach kengayishi uchun).",
          "Asosiy bronxlar: o‘ng bronx kengroq va tikroq (yot jism ko‘pincha o‘ng tomonga tushadi), chap bronx ingichkaroq va yotiqroq."
        ]
      },
      {
        heading: "O‘pkalar va Plevra",
        body: "O‘pkalar ko‘krak qafasining o‘ng va chap tomonida joylashib, ikki qavatli seroz parda — plevra bilan o‘ralgan.",
        bullets: [
          "O‘ng o‘pka: 3 bo‘lak (yuqori, o‘rta, pastki) va 10 ta bronx-o‘pka segmenti.",
          "Chap o‘pka: 2 bo‘lak (yuqori, pastki), tilcha (lingula) va yurak o‘yig‘i.",
          "Alveolalar: taxminan 300–400 million alveola gaz almashinuvi uchun ~70–100 m² yuza hosil qiladi."
        ]
      }
    ],
    clinicalNote: "Plevra bo‘shlig‘ida manfiy bosim mavjud; unga havo kirishi pnevmotoraks, qon to‘planishi gemotoraks deyiladi.",
    chapterQuiz: [
      ["Yutish paytida nafas yo‘lini qaysi tog‘ay yopadi?", ["Hiqildoq usti qopqog‘i", "Uzuksimon tog‘ay", "Qalqonsimon tog‘ay", "Traxeya halqasi"], "Epiglottis ovqatning hiqildoqqa tushishini to‘sadi."],
      ["Qaysi asosiy bronx kengroq va tikroq joylashgan?", ["O‘ng asosiy bronx", "Chap asosiy bronx", "Ikkalasi bir xil", "Segmentar bronx"], "Shuning uchun yot jismlar ko‘proq o‘ng o‘pkaga tushadi."],
      ["O‘ng o‘pka nechta bo‘lakdan iborat?", ["3 bo‘lakdan", "2 bo‘lakdan", "4 bo‘lakdan", "1 bo‘lakdan"], "Yuqori, o‘rta va pastki bo‘laklar."],
      ["Gaz almashinuvi aynan qayerda sodir bo‘ladi?", ["Alveolalarda", "Traxeyada", "Hiqildoqda", "Burun bo‘shlig‘ida"], "Alveola devori yupqa 1 qavatli epiteliy va kapillyardan tuzilgan."]
    ]
  },
  {
    id: "bob-10",
    number: "10-bob",
    title: "Siydik ajratish va Endokrin tizimlar",
    latin: "Systema urinarium et Glandulae endocrinae",
    readTime: "5 daqiqa",
    atlasSystem: "azo",
    atlasQuery: "kidney",
    intro: "Siydik ajratish tizimi qondagi moddalar almashinuvi chiqindilarini (mochevina, kreatinin, ortiqcha tuz va suvni) chiqarib, ichki muhit doimiyligini (gomeostaz) saqlaydi. Endokrin bezlar esa gormonlar orqali boshqaruvni amalga oshiradi.",
    sections: [
      {
        heading: "Buyrak va Siydik yo‘llari",
        body: "Buyraklar qorin parda orti bo‘shlig‘ida (retroperitoneal) umurtqa pog‘onasining ikki yonida joylashgan.",
        bullets: [
          "Nefron — buyrakning tuzilish va funksiya birligi: Boumen kapsulasi + kapillyar koptokcha (filtratsiya) hamda kanalchalar tizimi (reabsorbsiya va sekretsiya).",
          "Siydik harakati: buyrak kosachalari → buyrak jomi (pelvis renalis) → siydik nayi (ureter, 25–30 sm) → siydik pufagi → uretra."
        ]
      },
      {
        heading: "Asosiy endokrin bezlar",
        body: "Chiqarish yo‘llarisiz gormonlarni to‘g‘ridan-to‘g‘ri qonga ajratadigan bezlar:",
        bullets: [
          "Gipofiz (turk egarida): boshqa endokrin bezlarni boshqaruvchi «oliy dirijyor» (STG, TTG, AKTG, prolaktin, oksitotsin).",
          "Qalqonsimon bez (traxeya oldida): tiroksin (T4) va triyodtironin (T3) — asosiy moddalar almashinuvini tezlashtiradi.",
          "Buyrak usti bezlari: po‘stloq qavati kortizol va aldosteron, mag‘iz qavati adrenalin va noradrenalin ishlab chiqaradi."
        ]
      }
    ],
    clinicalNote: "Siydik nayining 3 ta fiziologik torayishi (chiqish joyi, chanoq chegarasi, siydik pufagiga kirish joyi) buyrak toshlari tiqilib qoladigan asosiy nuqtalardir.",
    chapterQuiz: [
      ["Buyrakning tuzilish va funksiya birligi?", ["Nefron", "Alveola", "Gepatotsit", "Neyron"], "Har bir buyrakda ~1 million nefron bor."],
      ["Buyrak usti bezining mag‘iz qavati qaysi gormonni ajratadi?", ["Adrenalin va noradrenalin", "Insulin", "Tiroksin", "Oksitotsin"], "Stress reaksiyasida tez ajraladi."],
      ["Qalqonsimon bez gormonlari tarkibida qaysi element zarur?", ["Yod", "Temir", "Kalsiy", "Magniy"], "T3 va T4 gormonlari yod atomlarini saqlaydi."],
      ["Siydikni buyrakdan siydik pufagiga o‘tkazuvchi nay?", ["Siydik nayi", "Uretra", "Genle qovuzlog‘i", "Darvoza venasi"], "Ureter peristaltika yordamida siydikni pastga haydaydi."]
    ]
  },
  {
    id: "bob-11",
    number: "11-bob",
    title: "Yurak-qon tomir tizimi (Angiologiya)",
    latin: "Systema cardiovasculare",
    readTime: "6 daqiqa",
    atlasSystem: "yurak",
    atlasQuery: "",
    intro: "Yurak-qon tomir tizimi barcha hujayralarga kislorod, oziq moddalar va gormonlarni yetkazib, CO₂ hamda modda almashinuvi mahsulotlarini olib ketadi.",
    sections: [
      {
        heading: "Yurak devori, Kameralari va Klapanlari",
        body: "Yurak devori 3 qavatdan iborat: ichki endokard, o‘rta kuchli mushak — miokard (chap qorinchada eng qalin) va tashqi epikard (perikard xaltasi bilan o‘ralgan).",
        bullets: [
          "O‘ng bo‘lmachaga yuqori va pastki kovak venalar hamda yurakning toj sinusi quyiladi.",
          "O‘ng qorinchadan o‘pka poyasi (kichik doira), chap qorinchadan aorta (katta doira) chiqadi.",
          "O‘tkazuvchi tizim: SA tuguni → AV tuguni → Gis tutami → o‘ng va chap oyoqchalar → Purkinye tolalari."
        ]
      },
      {
        heading: "Katta va Kichik qon aylanish doiralari",
        body: "Qon tomirlari ikkita uzviy bog‘langan doirani hosil qiladi:",
        bullets: [
          "Katta doira: Chap qorincha → Aorta → A’zolar kapillyarlari → Kovak venalar → O‘ng bo‘lmacha.",
          "Kichik doira: O‘ng qorincha → O‘pka arteriyalari (venoz qon!) → Alveola kapillyarlari → 4 ta o‘pka venasi (arterial qon!) → Chap bo‘lmacha."
        ]
      }
    ],
    table: {
      headers: ["Klapan nomi", "Joylashuvi", "Tavaqalar soni", "Eshitish nuqtasi"],
      rows: [
        ["Mitral (ikki tavaqali)", "Chap bo‘lmacha — Chap qorincha", "2 ta", "Yurak cho‘qqisi (5-qovurg‘a orasi)"],
        ["Trikuspid (uch tavaqali)", "O‘ng bo‘lmacha — O‘ng qorincha", "3 ta", "To‘sh suyagi xanjarsimon o‘simtasi asosi"],
        ["Aorta klapani", "Chap qorincha — Aorta", "3 ta yarimoysimon", "O‘ng 2-qovurg‘a orasi to‘sh cheti"],
        ["O‘pka klapani", "O‘ng qorincha — O‘pka poyasi", "3 ta yarimoysimon", "Chap 2-qovurg‘a orasi to‘sh cheti"]
      ]
    },
    clinicalNote: "Yurakning o‘zini qon bilan ta’minlovchi o‘ng va chap toj (koronar) arteriyalar aorta piyozchasidan chiqadi va asosan diastola (bo‘shashish) fazasida to‘ladi.",
    chapterQuiz: [
      ["Yurakning qaysi kamerasi devori eng qalin?", ["Chap qorincha", "O‘ng qorincha", "Chap bo‘lmacha", "O‘ng bo‘lmacha"], "Chap qorincha qonni butun katta doiraga yuqori bosim bilan haydaydi."],
      ["O‘pka venalari yurakning qaysi kamerasiga qanday qon olib keladi?", ["Chap bo‘lmachaga arterial qon", "O‘ng bo‘lmachaga venoz qon", "O‘ng qorinchaga arterial qon", "Chap qorinchaga venoz qon"], "O‘pka venalari kislorodli (arterial) qon tashiydigan venalardir."],
      ["Mitral klapan nechta tavaqadan iborat?", ["2 ta", "3 ta", "4 ta", "1 ta"], "Ikki tavaqali (bikuspid / mitral) klapan chap tomonda joylashgan."],
      ["Yurakning asosiy ritm boshqaruvchisi?", ["SA tuguni", "AV tuguni", "Purkinye tolalari", "Gis tutami"], "SA tuguni o‘ng bo‘lmacha devorida joylashgan."]
    ]
  },
  {
    id: "bob-12",
    number: "12-bob",
    title: "Nerv tizimi va Sezgi a’zolari",
    latin: "Systema nervosum et Organa sensuum",
    readTime: "7 daqiqa",
    atlasSystem: "miya",
    atlasQuery: "",
    intro: "Nerv tizimi tashqi va ichki muhitdan kelayotgan signallarni qabul qiladi, tahlil qiladi va organizmning javob reaksiyalarini boshqaradi. Tuzilish birligi — neyron (tana + dendritlar + akson).",
    sections: [
      {
        heading: "Bosh miya bo‘limlari va Orqa miya",
        body: "Katta miya po‘stlog‘i (kulrang modda) peshona (harakat, nutq, tafakkur), tepa (umumiy sezgi), chakka (eshitish, xotira) va ensa (ko‘rish) bo‘laklaridan iborat.",
        bullets: [
          "Oraliq miya: Talamus (sezgilar kollektori) va Gipotalamus (harorat, ochlik, vegetativ va endokrin boshqaruv).",
          "Miya ustuni (o‘rta miya, ko‘prik, uzunchoq miya): nafas, yurak-tomir va yutish hayotiy markazlari hamda bosh miya nervlari o‘zaklari.",
          "Orqa miya (40–45 sm): C1 dan L1–L2 umurtqalarigacha cho‘ziladi; 31 ta segmentdan 31 juft aralash nerv chiqadi."
        ]
      },
      {
        heading: "Vegetativ (Avtonom) nerv tizimi",
        body: "Ichki a’zolar, bezlar va tomirlarni ixtiyordan tashqari boshqaradi:",
        bullets: [
          "Simpatik bo‘lim («ur yoki qoch»): yurak urishini tezlatadi, bronxlarni kengaytiradi, qon bosimini oshiradi, hazmni sekinlashtiradi.",
          "Parasimpatik bo‘lim («dam ol va hazm qil»): yurak urishini sekinlashtiradi, hazm va bezlar sekretsiyasini kuchaytiradi (asosiy o‘tkazuvchi — X juft sayyor nerv)."
        ]
      }
    ],
    table: {
      headers: ["№", "Bosh miya nervi (Lotincha)", "Turi", "Asosiy vazifasi"],
      rows: [
        ["I", "N. olfactorius", "Sezuvchi", "Hid bilish"],
        ["II", "N. opticus", "Sezuvchi", "Ko‘rish"],
        ["III, IV, VI", "Oculomotorius, Trochlearis, Abducens", "Harakat", "Ko‘z olmasini harakatlantirish"],
        ["V", "N. trigeminus (uch shoxli)", "Aralash", "Yuz sezgisi va chaynash mushaklari"],
        ["VII", "N. facialis (yuz nervi)", "Aralash", "Mimika mushaklari va til oldi ta’m bilishi"],
        ["VIII", "N. vestibulocochlearis", "Sezuvchi", "Eshitish va muvozanat"],
        ["IX, X", "Glossopharyngeus, Vagus", "Aralash", "Yutish, ovoz, ichki a’zolar parasimpatik boshqaruvi"],
        ["XI, XII", "Accessorius, Hypoglossus", "Harakat", "Bo‘yin burish (XI) va til harakati (XII)"]
      ]
    },
    clinicalNote: "Bosh miya qon aylanishining o‘tkir buzilishi (insult) da chap yarim shar zararlansa, tananing o‘ng tomonida harakat va sezgi yo‘qoladi (piramidal yo‘llar kesishuvi sababli).",
    chapterQuiz: [
      ["Sezgi impulslarini (hidlashdan tashqari) po‘stloqqa o‘tkazuvchi darvoza?", ["Talamus", "Miyacha", "Gipofiz", "Uzunchoq miya"], "Talamus barcha sezgilarni saralab po‘stloqqa uzatadi."],
      ["Ko‘rish markazi bosh miya po‘stlog‘ining qaysi bo‘lagida?", ["Ensa bo‘lagida", "Peshona bo‘lagida", "Chakka bo‘lagida", "Tepa bo‘lagida"], "Ensa bo‘lagi ko‘ruv axborotini qayta ishlaydi."],
      ["Orqa miyadan nechta juft nerv chiqadi?", ["31 juft", "12 juft", "24 juft", "7 juft"], "12 juft bosh miya, 31 juft orqa miya nervi bor."],
      ["Parasimpatik tizim yurak urishiga qanday ta’sir qiladi?", ["Sekinlashtiradi", "Tezlashtiradi", "Ta’sir qilmaydi", "Bosimni keskin oshiradi"], "Sayyor nerv (n. vagus) yurak ritmini pasaytiradi."]
    ]
  }
];
