/* MedTayanch — Odam anatomiyasi darsligi: qo‘shimcha boblar (13–17) */
window.MED_DATA = window.MED_DATA || {};
window.MED_DATA.anatomyBook = (window.MED_DATA.anatomyBook || []).concat([
  {
    id: "bob-13",
    number: "13-bob",
    title: "Periferik nerv tizimi — Bosh va orqa miya nervlari",
    latin: "Systema nervosum periphericum",
    readTime: "7 daqiqa",
    atlasSystem: "miya",
    atlasQuery: "nerve",
    intro: "Periferik nerv tizimi bosh va orqa miyani (markaziy nerv tizimini) tananing barcha a’zolari bilan bog‘laydi. U 12 juft bosh miya nervi, 31 juft orqa miya nervi, ularning chigallari hamda vegetativ (avtonom) nerv tizimidan iborat.",
    sections: [
      {
        heading: "12 juft bosh miya nervlari",
        body: "Bosh miya nervlari miya asosidan chiqadi va rim raqamlari bilan belgilanadi. Vazifasiga ko‘ra ular sezuvchi, harakatlantiruvchi va aralash nervlarga bo‘linadi.",
        bullets: [
          "Faqat sezuvchi: I (hid bilish), II (ko‘rish), VIII (dahliz-chig‘anoq).",
          "Faqat harakatlantiruvchi: III (ko‘zni harakatlantiruvchi), IV (g‘altak), VI (uzoqlashtiruvchi), XI (qo‘shimcha), XII (til osti).",
          "Aralash: V (uch shoxli), VII (yuz), IX (til-halqum), X (adashgan).",
          "Parasimpatik tolalar tutadi: III, VII, IX va X nervlar."
        ]
      },
      {
        heading: "Orqa miya nervlari va chigallar",
        body: "31 juft orqa miya nervi bor: 8 juft bo‘yin (C), 12 juft ko‘krak (Th), 5 juft bel (L), 5 juft dumg‘aza (S) va 1 juft dum (Co). Har bir nerv oldingi (harakat) va orqa (sezgi) ildizlarning qo‘shilishidan hosil bo‘ladi.",
        bullets: [
          "Bo‘yin chigali (plexus cervicalis, C1–C4): bo‘yin terisi va mushaklari; eng muhim shoxi — diafragma nervi (n. phrenicus, C3–C5).",
          "Yelka chigali (plexus brachialis, C5–Th1): qo‘l nervlari — mushak-teri, o‘rta, tirsak, bilak va qo‘ltiq osti nervlari.",
          "Ko‘krak nervlari (Th1–Th12) chigal hosil qilmaydi; qovurg‘alararo nervlar sifatida segmentar yo‘l oladi.",
          "Bel chigali (plexus lumbalis, L1–L4): eng yirik shoxi — son nervi (n. femoralis).",
          "Dumg‘aza chigali (plexus sacralis, L4–S4): tanadagi eng yo‘g‘on nerv — quymich nervi (n. ischiadicus)."
        ]
      },
      {
        heading: "Vegetativ (avtonom) nerv tizimi",
        body: "Ichki a’zolar, tomirlar va bezlar faoliyatini ongsiz ravishda boshqaradi. Ikki qismdan iborat bo‘lib, ular ko‘pincha bir-biriga qarama-qarshi ta’sir ko‘rsatadi.",
        bullets: [
          "Simpatik qism: markazlari orqa miyaning Th1–L2 segmentlarida; «kurash yoki qoch» reaksiyasi — puls tezlashadi, qorachiq kengayadi, bronxlar kengayadi.",
          "Parasimpatik qism: markazlari miya ustunida (III, VII, IX, X nervlar) va S2–S4 segmentlarda; «dam olish va hazm» — puls sekinlashadi, hazm kuchayadi.",
          "Adashgan nerv (n. vagus) parasimpatik tolalarning qariyb 75 foizini tashiydi va ko‘krak hamda qorin a’zolarigacha yetib boradi."
        ]
      }
    ],
    table: {
      headers: ["Nerv", "Lotincha nomi", "Asosiy vazifasi"],
      rows: [
        ["I", "n. olfactorius", "Hid bilish"],
        ["II", "n. opticus", "Ko‘rish"],
        ["III", "n. oculomotorius", "Ko‘z harakati, qorachiqni toraytirish"],
        ["IV", "n. trochlearis", "Ko‘zning yuqori qiyshiq mushagi"],
        ["V", "n. trigeminus", "Yuz sezgisi, chaynov mushaklari"],
        ["VI", "n. abducens", "Ko‘zni tashqariga burish"],
        ["VII", "n. facialis", "Mimika mushaklari, ta’m (tilning oldingi 2/3 qismi)"],
        ["VIII", "n. vestibulocochlearis", "Eshitish va muvozanat"],
        ["IX", "n. glossopharyngeus", "Ta’m (tilning orqa 1/3 qismi), yutish"],
        ["X", "n. vagus", "Ichki a’zolarning parasimpatik boshqaruvi"],
        ["XI", "n. accessorius", "To‘sh-o‘mrov-so‘rg‘ichsimon va trapetsiyasimon mushaklar"],
        ["XII", "n. hypoglossus", "Til mushaklari"]
      ]
    },
    clinicalNote: "Yuz nervi (VII) shikastlanganda (Bell falaji) yuzning bir tomoni osilib qoladi, bemor ko‘zini yumolmaydi va peshonasini burishtira olmaydi. Quymich nervi esa dumbaning pastki-ichki kvadrantiga noto‘g‘ri ukol qilinganda shikastlanishi mumkin.",
    chapterQuiz: [
      ["Nechta juft orqa miya nervi bor?", ["31 juft", "12 juft", "33 juft", "24 juft"], "8 bo‘yin, 12 ko‘krak, 5 bel, 5 dumg‘aza va 1 dum — jami 31 juft."],
      ["Diafragmani qaysi nerv innervatsiya qiladi?", ["Diafragma nervi", "Adashgan nerv", "Qovurg‘alararo nervlar", "Son nervi"], "N. phrenicus bo‘yin chigalidan (C3–C5) chiqadi: «C3, 4, 5 diafragmani tirik saqlaydi»."],
      ["Yelka chigali qaysi segmentlardan hosil bo‘ladi?", ["C5–Th1", "C1–C4", "L1–L4", "L4–S4"], "Plexus brachialis C5–Th1 oldingi shoxlaridan tuziladi."],
      ["Qaysi bosh miya nervi parasimpatik tolalarning eng ko‘p qismini tashiydi?", ["X — adashgan nerv", "V — uch shoxli nerv", "XII — til osti nervi", "II — ko‘rish nervi"], "N. vagus ko‘krak va qorin a’zolarining parasimpatik boshqaruvini ta’minlaydi."]
    ]
  },
  {
    id: "bob-14",
    number: "14-bob",
    title: "Sezgi a’zolari — Ko‘rish, Eshitish, Hid va Ta’m",
    latin: "Organa sensuum",
    readTime: "7 daqiqa",
    atlasSystem: "sezgi",
    atlasQuery: "",
    intro: "Sezgi a’zolari tashqi muhitdan keladigan ta’sirotlarni qabul qilib, ularni nerv impulsiga aylantiradi. I.P. Pavlov ta’limotiga ko‘ra har bir sezgi a’zosi analizatorning periferik qismi bo‘lib, analizator retseptor, o‘tkazuvchi yo‘l va po‘stloq markazidan iborat.",
    sections: [
      {
        heading: "Ko‘rish a’zosi (organum visus)",
        body: "Ko‘z olmasi (bulbus oculi) uch qavatli devor va ichki yadrodan tashkil topgan. Yordamchi apparatiga qovoqlar, ko‘z yoshi apparati va 6 ta ko‘z harakatlantiruvchi mushak kiradi.",
        bullets: [
          "Tashqi fibroz qavat: oldinda shaffof shox parda (cornea), orqada oq zich sklera.",
          "O‘rta tomirli qavat: rangdor parda (iris) — markazida qorachiq (pupilla), kiprikli tana (corpus ciliare) va xususiy tomirli parda (choroidea).",
          "Ichki qavat — to‘r parda (retina): ~120 mln tayoqcha (qorong‘ida ko‘rish) va ~6–7 mln kolbacha (rangli ko‘rish).",
          "Sariq dog‘ (macula lutea) markazidagi chuqurcha — eng aniq ko‘rish joyi; ko‘rish nervi chiqadigan joyda retseptor yo‘q — «ko‘r dog‘».",
          "Ichki yadro: ko‘z gavhari (lens), shishasimon tana va old hamda orqa kameralardagi suvsimon suyuqlik."
        ]
      },
      {
        heading: "Eshitish va muvozanat a’zosi (organum vestibulocochleare)",
        body: "Quloq tashqi, o‘rta va ichki qismlarga bo‘linadi. Tovush to‘lqini nog‘ora pardani tebratadi, eshitish suyakchalari tebranishni kuchaytirib ichki quloqqa uzatadi.",
        bullets: [
          "Tashqi quloq: quloq suprasi va tashqi eshitish yo‘li (~2,5 sm); nog‘ora parda tashqi va o‘rta quloq chegarasida turadi.",
          "O‘rta quloq: nog‘ora bo‘shlig‘idagi 3 ta suyakcha — bolg‘acha (malleus), sandon (incus), uzangi (stapes). Eshitish (Yevstaxiy) nayi bo‘shliqni halqum bilan bog‘laydi.",
          "Ichki quloq — chig‘anoq (cochlea): 2,5 o‘ram; ichidagi Korti a’zosi tovushni qabul qiladi.",
          "Muvozanat apparati: dahliz qopchalari va 3 ta yarim doira kanal — boshning holati va aylanma harakatini sezadi."
        ]
      },
      {
        heading: "Hid va ta’m bilish a’zolari",
        body: "Hid bilish retseptorlari burun bo‘shlig‘ining yuqori qismidagi shilliq qavatda, ta’m bilish retseptorlari esa til so‘rg‘ichlaridagi ta’m kurtaklarida joylashgan.",
        bullets: [
          "Hid bilish sohasi (regio olfactoria) yuqori burun chig‘anog‘i sohasida; impuls I juft nerv orqali o‘tadi.",
          "Til so‘rg‘ichlari: ipsimon (eng ko‘p, ta’m kurtagi yo‘q), qo‘ziqorinsimon, bargsimon va novsimon (eng yirik, 7–12 ta, «V» shaklida joylashgan).",
          "Ta’mning 5 asosiy turi: shirin, sho‘r, nordon, achchiq va umami.",
          "Tilning oldingi 2/3 qismidan ta’m VII juft, orqa 1/3 qismidan IX juft nerv orqali o‘tadi."
        ]
      }
    ],
    table: {
      headers: ["Analizator", "Retseptor", "Po‘stloq markazi"],
      rows: [
        ["Ko‘rish", "To‘r pardadagi tayoqcha va kolbachalar", "Ensa bo‘lagi (pixsimon egat atrofi)"],
        ["Eshitish", "Korti a’zosining tukli hujayralari", "Chakka bo‘lagi (yuqori chakka pushtasi)"],
        ["Muvozanat", "Dahliz va yarim doira kanallar", "Chakka-tepa sohasi, miyacha bilan bog‘liq"],
        ["Hid bilish", "Burun shilliq qavatining hid hujayralari", "Chakka bo‘lagining ichki yuzasi"],
        ["Ta’m bilish", "Til so‘rg‘ichlaridagi ta’m kurtaklari", "Markaz orti pushtasining pastki qismi"]
      ]
    },
    clinicalNote: "Ko‘z ichi bosimi oshib ketsa (glaukoma) ko‘rish nervi asta-sekin shikastlanadi va ko‘rish maydoni torayadi. Bolalarda eshitish nayi kalta va keng bo‘lgani uchun burun-halqum infeksiyasi o‘rta quloqqa (otit) tez o‘tadi.",
    chapterQuiz: [
      ["Rangli ko‘rishni qaysi retseptorlar ta’minlaydi?", ["Kolbachalar", "Tayoqchalar", "Korti a’zosi hujayralari", "Hid hujayralari"], "Kolbachalar sariq dog‘da ko‘p bo‘lib, rang va aniq ko‘rishni ta’minlaydi."],
      ["O‘rta quloq suyakchalarining to‘g‘ri tartibi qaysi?", ["Bolg‘acha → sandon → uzangi", "Sandon → bolg‘acha → uzangi", "Uzangi → sandon → bolg‘acha", "Bolg‘acha → uzangi → sandon"], "Bolg‘acha nog‘ora pardaga, uzangi esa dahliz darchasiga tutashadi."],
      ["Nog‘ora bo‘shlig‘ini halqum bilan qaysi tuzilma bog‘laydi?", ["Eshitish nayi", "Tashqi eshitish yo‘li", "Chig‘anoq", "Yarim doira kanal"], "Eshitish nayi nog‘ora parda ikki tomonidagi bosimni tenglashtiradi."],
      ["Ko‘z olmasining tashqi shaffof qobig‘i qanday ataladi?", ["Shox parda (cornea)", "Sklera", "Rangdor parda (iris)", "To‘r parda (retina)"], "Shox parda nurni sindiradi va ko‘zning eng kuchli optik muhitidir."]
    ]
  },
  {
    id: "bob-15",
    number: "15-bob",
    title: "Jinsiy a’zolar tizimi",
    latin: "Organa genitalia",
    readTime: "6 daqiqa",
    atlasSystem: "jinsiy",
    atlasQuery: "",
    intro: "Jinsiy a’zolar nasl qoldirish vazifasini bajaradi va jinsiy gormonlar ishlab chiqaradi. Ular ichki va tashqi jinsiy a’zolarga bo‘linadi. Erkak va ayol jinsiy bezlari bir vaqtning o‘zida aralash (ekzo- va endokrin) bezlardir.",
    sections: [
      {
        heading: "Erkak jinsiy a’zolari (organa genitalia masculina)",
        body: "Ichki a’zolarga moyak, moyak ortig‘i, urug‘ chiqaruvchi yo‘l, urug‘ pufakchalari, prostata va bulbouretral bezlar kiradi. Tashqi a’zolar — olat va yorg‘oq.",
        bullets: [
          "Moyak (testis): yorg‘oqda joylashgan juft bez; egri urug‘ kanalchalarida spermatozoidlar, Leydig hujayralarida testosteron hosil bo‘ladi.",
          "Moyak ortig‘i (epididymis): spermatozoidlar yetiladigan va to‘planadigan joy.",
          "Urug‘ chiqaruvchi yo‘l (ductus deferens): ~50 sm; chov kanali orqali kichik chanoqqa o‘tadi.",
          "Prostata bezi: siydik pufagi ostida, siydik chiqarish kanalining boshlang‘ich qismini o‘rab turadi; to‘g‘ri ichak orqali paypaslanadi."
        ]
      },
      {
        heading: "Ayol jinsiy a’zolari (organa genitalia feminina)",
        body: "Ichki a’zolarga tuxumdonlar, bachadon naylari, bachadon va qin kiradi. Tashqi a’zolar umumiy nom bilan «pudendum femininum» deyiladi.",
        bullets: [
          "Tuxumdon (ovarium): juft bez; follikulalarda tuxum hujayra yetiladi, estrogen va progesteron ishlab chiqariladi.",
          "Bachadon nayi (tuba uterina): 10–12 sm; urug‘lanish odatda uning kengaygan ampula qismida sodir bo‘ladi.",
          "Bachadon (uterus): noksimon, tub, tana va bo‘yin qismlari bor; devori endometriy, miometriy va perimetriydan iborat.",
          "Qin (vagina): 8–10 sm uzunlikdagi mushak-shilliq nay."
        ]
      }
    ],
    table: {
      headers: ["Erkak a’zosi", "Ayol a’zosi", "Umumiy vazifa"],
      rows: [
        ["Moyak", "Tuxumdon", "Jinsiy hujayra va gormon ishlab chiqarish"],
        ["Moyak ortig‘i, urug‘ yo‘li", "Bachadon nayi", "Jinsiy hujayralarni o‘tkazish"],
        ["Prostata, urug‘ pufakchalari", "Bachadon", "Urug‘lanish va homila rivojini ta’minlash"]
      ]
    },
    clinicalNote: "Bachadondan tashqari (ektopik) homiladorlik ko‘pincha bachadon nayida rivojlanadi va nay yorilib ichki qon ketishiga olib kelishi mumkin. Keksa erkaklarda prostata bezi kattalashib (adenoma) siydik chiqarishni qiyinlashtiradi.",
    chapterQuiz: [
      ["Urug‘lanish odatda qayerda sodir bo‘ladi?", ["Bachadon nayining ampula qismida", "Bachadon bo‘yni kanalida", "Tuxumdonning po‘stloq qismida", "Bachadon tubi devorida"], "Tuxum hujayra nayga tushadi va ampulada spermatozoid bilan uchrashadi."],
      ["Testosteronni moyakning qaysi hujayralari ishlab chiqaradi?", ["Leydig hujayralari", "Sertoli hujayralari", "Spermatogoniyalar", "Kupfer hujayralari"], "Leydig hujayralari egri urug‘ kanalchalari orasida joylashgan."],
      ["Bachadon devorining mushak qavati qanday ataladi?", ["Miometriy", "Endometriy", "Perimetriy", "Parametriy"], "Miometriy — silliq mushakli o‘rta qavat; tug‘ruqda qisqaradi."],
      ["Prostata bezi qaysi a’zo ostida joylashgan?", ["Siydik pufagi", "To‘g‘ri ichak", "Buyrak", "Moyak"], "Prostata siydik pufagi bo‘ynining ostida, siydik kanalini o‘rab turadi."]
    ]
  },
  {
    id: "bob-16",
    number: "16-bob",
    title: "Limfa tizimi va Immun a’zolar",
    latin: "Systema lymphoideum",
    readTime: "5 daqiqa",
    atlasSystem: "azo",
    atlasQuery: "thymus|spleen",
    intro: "Limfa tizimi to‘qimalardan ortiqcha suyuqlikni (limfani) qonga qaytaradi, yog‘larni ichakdan tashiydi va organizmni infeksiyalardan himoya qiladi. U limfa kapillyarlari, tomirlari, tugunlari, yo‘llari hamda immun a’zolardan iborat.",
    sections: [
      {
        heading: "Markaziy va periferik immun a’zolar",
        body: "Markaziy a’zolarda limfotsitlar hosil bo‘ladi va yetiladi, periferik a’zolarda esa ular antigen bilan uchrashib immun javob beradi.",
        bullets: [
          "Markaziy: qizil suyak ko‘migi (B-limfotsitlar) va ayrisimon bez — timus (T-limfotsitlar). Timus bolalikda katta, balog‘atdan keyin yog‘ to‘qimasiga aylanadi.",
          "Taloq (lien): chap qovurg‘a ostida, IX–XI qovurg‘alar sohasida; vazni 150–200 g; eskirgan eritrotsitlarni parchalaydi va qonni filtrlaydi.",
          "Limfa tugunlari: limfa yo‘lidagi «filtrlar»; asosiy guruhlari bo‘yin, qo‘ltiq osti va chov sohasida.",
          "Shilliq qavatdagi limfoid to‘qima: bodomcha bezlar (Pirogov-Valdeyer halqasi), ichakdagi Peyer to‘plamlari va appendiks."
        ]
      },
      {
        heading: "Limfa yo‘llari",
        body: "Butun tanadagi limfa ikki yirik yo‘l orqali venoz qonga quyiladi.",
        bullets: [
          "Ko‘krak limfa yo‘li (ductus thoracicus): L1–L2 darajasidagi kengaygan sut sisternasidan (cisterna chyli) boshlanadi, uzunligi 30–40 sm; chap venoz burchakka quyiladi. Tananing taxminan 3/4 qismidan limfa yig‘adi.",
          "O‘ng limfa yo‘li (ductus lymphaticus dexter): kalta (1–1,5 sm); bosh, bo‘yin va ko‘krakning o‘ng yarmi hamda o‘ng qo‘ldan limfa yig‘ib, o‘ng venoz burchakka quyiladi.",
          "Venoz burchak — ichki bo‘yinturuq va o‘mrov osti venalarining qo‘shilish joyi."
        ]
      }
    ],
    table: {
      headers: ["A’zo", "Joylashuvi", "Asosiy vazifasi"],
      rows: [
        ["Qizil suyak ko‘migi", "Yassi suyaklar, uzun suyak epifizlari", "Qon hujayralari va B-limfotsitlar hosil bo‘lishi"],
        ["Timus", "Ko‘krak qafasi, to‘sh suyagi orqasida", "T-limfotsitlarning yetilishi"],
        ["Taloq", "Chap qovurg‘a osti", "Qonni filtrlash, immun javob"],
        ["Limfa tugunlari", "Bo‘yin, qo‘ltiq osti, chov", "Limfani filtrlash"]
      ]
    },
    clinicalNote: "Taloq qorin jarohatida eng ko‘p yoriladigan a’zo bo‘lib, kuchli ichki qon ketishiga sabab bo‘ladi. Kattalashgan, og‘riqsiz va qattiq limfa tugunlari xavfli o‘sma belgisi bo‘lishi mumkin, shuning uchun ularni albatta tekshirish kerak.",
    chapterQuiz: [
      ["T-limfotsitlar qaysi a’zoda yetiladi?", ["Timusda", "Taloqda", "Jigarda", "Limfa tugunlarida"], "Timus (ayrisimon bez) markaziy immun a’zo bo‘lib, T-limfotsitlarni «o‘rgatadi»."],
      ["Ko‘krak limfa yo‘li qayerga quyiladi?", ["Chap venoz burchakka", "O‘ng bo‘lmachaga", "Pastki kovak venaga", "O‘ng venoz burchakka"], "Ductus thoracicus chap ichki bo‘yinturuq va o‘mrov osti venalarining qo‘shilish joyiga quyiladi."],
      ["Taloq qaysi qovurg‘alar sohasida joylashgan?", ["IX–XI qovurg‘alar", "I–III qovurg‘alar", "V–VII qovurg‘alar", "XII qovurg‘a ostida"], "Taloq chap qovurg‘a ostida, IX–XI qovurg‘alar bo‘ylab yotadi."],
      ["Peyer to‘plamlari qayerda joylashgan?", ["Ingichka ichak devorida", "Yo‘g‘on ichak lentasida", "Taloqning qizil pulpasida", "Me’da tubi devorida"], "Peyer to‘plamlari asosan yonbosh ichak shilliq qavatidagi limfoid to‘qimadir."]
    ]
  },
  {
    id: "bob-17",
    number: "17-bob",
    title: "Teri va uning hosilalari",
    latin: "Integumentum commune",
    readTime: "5 daqiqa",
    atlasSystem: "teri",
    atlasQuery: "",
    intro: "Teri — tananing eng katta a’zosi: kattalarda uning maydoni 1,5–2 m², vazni (teri osti yog‘ qatlami bilan) tana vaznining taxminan 16 foizini tashkil qiladi. Teri himoya, harorat boshqarish, sezgi, ajratish va D vitaminini hosil qilish vazifalarini bajaradi.",
    sections: [
      {
        heading: "Teri qavatlari",
        body: "Teri ikki asosiy qavatdan — epidermis va dermadan iborat; uning ostida teri osti yog‘ kletchatkasi (gipoderma) joylashgan.",
        bullets: [
          "Epidermis — ko‘p qavatli yassi muguzlanuvchi epiteliy; 5 qavati bor: bazal, tikanli, donador, yaltiroq va shox qavat. Bazal qavatda melanotsitlar teri rangini beradi.",
          "Derma (xususiy teri): so‘rg‘ichli qavat (kapillyarlar va sezgi tanachalari) va to‘rsimon qavat (kollagen tolalar, bezlar, soch ildizlari).",
          "Gipoderma: yog‘ to‘qimasi — energiya zaxirasi, issiqlik izolyatsiyasi va zarbani yumshatish vazifasini bajaradi."
        ]
      },
      {
        heading: "Teri hosilalari",
        body: "Teri hosilalariga sochlar, tirnoqlar hamda ter, yog‘ va sut bezlari kiradi.",
        bullets: [
          "Ter bezlari: ekkrin (butun tanada, haroratni boshqaradi) va apokrin (qo‘ltiq osti, chov sohasi; balog‘atdan keyin faollashadi).",
          "Yog‘ bezlari: soch follikulasiga ochiladi va teri hamda sochni moylaydi; kaft va tovonda bo‘lmaydi.",
          "Soch: ildiz, soch so‘g‘oni va tanadan iborat; har bir sochda uni ko‘taruvchi kichik mushak bor («g‘oz terisi»).",
          "Tirnoq: muguzlangan plastinka; tirnoq ildizidagi matriks hisobiga haftasiga taxminan 0,5–1 mm o‘sadi."
        ]
      }
    ],
    table: {
      headers: ["Kuyish darajasi", "Shikastlangan qavat", "Belgilari"],
      rows: [
        ["I daraja", "Epidermis", "Qizarish, og‘riq, shish"],
        ["II daraja", "Epidermis va dermaning bir qismi", "Pufakchalar, kuchli og‘riq"],
        ["III daraja", "Teri to‘liq qalinligi", "Oq yoki qora qatqaloq, og‘riq sezilmaydi"],
        ["IV daraja", "Teri osti, mushak, suyak", "Ko‘mirlanish"]
      ]
    },
    clinicalNote: "Kuyish maydonini baholashda «to‘qqizlar qoidasi» qo‘llanadi: bosh va bo‘yin — 9%, har bir qo‘l — 9%, tananing oldi — 18%, orqasi — 18%, har bir oyoq — 18%, oraliq — 1%. Bemorning kafti (barmoqlari bilan) tana yuzasining taxminan 1 foiziga teng.",
    chapterQuiz: [
      ["Epidermisning qaysi qavatida melanotsitlar joylashgan?", ["Bazal qavatda", "Shox qavatda", "Yaltiroq qavatda", "Donador qavatda"], "Melanotsitlar bazal qavatda melanin pigmentini ishlab chiqaradi."],
      ["«To‘qqizlar qoidasi» bo‘yicha bitta qo‘l tana yuzasining necha foizini tashkil qiladi?", ["9%", "18%", "1%", "4,5%"], "Har bir qo‘l 9%, har bir oyoq 18% deb hisoblanadi."],
      ["Haroratni boshqarishda asosiy rol o‘ynaydigan bezlar qaysi?", ["Ekkrin ter bezlari", "Apokrin ter bezlari", "Yog‘ bezlari", "Sut bezlari"], "Ekkrin bezlar butun tanada joylashgan va ter bug‘lanishi orqali tanani sovutadi."],
      ["III darajali kuyishning o‘ziga xos belgisi nima?", ["Og‘riq sezilmaydi", "Faqat qizarish", "Kichik pufakchalar", "Faqat qichishish"], "Teri to‘liq qalinligida kuyganda nerv uchlari ham nobud bo‘ladi."]
    ]
  }
]);
