/* MedTayanch — 30 ta 3D Klinik Amaliyot Muolajalari va Interaktiv Simulyatorlar Bazasi */
window.MED_DATA = window.MED_DATA || {};

window.MED_DATA.practice3dCategories = [
  { id: "all", label: "Barchasi (30)" },
  { id: "inyeksiya", label: "Inyeksiya va Tomir (6)" },
  { id: "olchov", label: "Hayotiy o‘lchovlar (6)" },
  { id: "korik", label: "Ko‘rik va Refleks (6)" },
  { id: "shoshilinch", label: "Shoshilinch yordam (6)" },
  { id: "jarrohlik", label: "Jarrohlik va Muolaja (6)" }
];

window.MED_DATA.practice3dProcedures = [
  // ==================== 1. INYEKSIYA VA TOMIR (6) ====================
  {
    id: "im-gluteal",
    num: 1,
    cat: "inyeksiya",
    title: "Mushak ichiga ukol (Dumba)",
    latin: "Injectio intramuscularis · M. gluteus medius",
    rig: "gluteal_im",
    summary: "Dumba sohasining yuqori-tashqi kvadrantiga 90° burchak ostida chuqur mushak ichiga dori yuborish.",
    control: { label: "Igna burchagi", min: 15, max: 90, step: 5, def: 45, unit: "°", okMin: 85, okMax: 90 },
    targets: [
      { id: "uoq", label: "Yuqori-tashqi kvadrant", pos: [1.15, 0.72, 0.85], correct: true, hint: "To‘g‘ri! Bu hududda yirik tomir va quymich nervi yo‘q." },
      { id: "li", label: "Pastki-ichki kvadrant", pos: [0.38, -0.55, 0.92], correct: false, hint: "Xavfli! Quymich nervi (n. ischiadicus) va yirik tomirlarga tegish xavfi bor." },
      { id: "ui", label: "Yuqori-ichki kvadrant", pos: [0.38, 0.72, 0.88], correct: false, hint: "Noto‘g‘ri: dumg‘aza suyagi va yuqori dumba arteriyasiga yaqin." }
    ],
    steps: [
      { title: "Kvadrantlarga bo‘lish", detail: "Dumba sohasini xayolan 4 kvadrantga bo‘ling va yuqori-tashqi qismini aniqlang.", phase: 0 },
      { title: "Teri antiseptikasi", detail: "70% spirtli salfetka bilan markazdan chetga qarab tozalang va quriting.", phase: 1 },
      { title: "90° da tez sanchish", detail: "Teri cho‘zilib, shprisni 90° burchakda mushak qatlamigacha tez kiriting.", phase: 2 },
      { title: "Aspiratsiya va yuborish", detail: "Porshenni biroz tortib qon yo‘qligiga ishonch hosil qiling, so‘ng dorini sekin yuboring.", phase: 3 }
    ],
    clinicalTip: "Quymich nervini shikastlamaslik uchun doimo yuqori-tashqi kvadrant (yoki Venterogluteal soha) tanlanadi."
  },
  {
    id: "im-deltoid",
    num: 2,
    cat: "inyeksiya",
    title: "Mushak ichiga ukol (Yelka)",
    latin: "Injectio intramuscularis · M. deltoideus",
    rig: "arm_deltoid",
    summary: "Vaksinalar va kichik hajmdagi (≤2 ml) dorilarni yelkaning deltasimon mushagiga yuborish.",
    control: { label: "Igna burchagi", min: 15, max: 90, step: 5, def: 60, unit: "°", okMin: 85, okMax: 90 },
    targets: [
      { id: "deltoid-mid", label: "Akromiondan 3 barmoq pastda", pos: [0.0, 0.95, 0.62], correct: true, hint: "To‘g‘ri! Deltasimon mushakning eng qalin markaziy qismi." },
      { id: "acromion", label: "Akromion suyagi usti", pos: [0.0, 1.55, 0.45], correct: false, hint: "Noto‘g‘ri: bu yerda suyak va bo‘g‘im xaltasi joylashgan." },
      { id: "radial-groove", label: "Yelka pastki-yon qismi", pos: [0.18, 0.15, 0.56], correct: false, hint: "Xavfli! Bilak nervi (n. radialis) shikastlanishi mumkin." }
    ],
    steps: [
      { title: "Akromion o‘simtasini topish", detail: "Yelka bo‘g‘imi tepasidagi suyak chetidan 2–3 barmoq (3–5 sm) pastga tushing.", phase: 0 },
      { title: "Mushakni bo‘shashtirish", detail: "Bemor qo‘lini bo‘sh qo‘yib, tirsagini biroz buksin.", phase: 1 },
      { title: "90° burchakda kiritish", detail: "25 mm li ignani 90° burchak ostida mushakka kiriting.", phase: 2 },
      { title: "Sekin yuborish va bosish", detail: "Dorini (≤2 ml) yuborib, ignani chiqarib steril salfetka bosing.", phase: 3 }
    ],
    clinicalTip: "Deltasimon mushakka 2 ml dan ortiq dori yuborish tavsiya etilmaydi; kattaroq hajm uchun dumba yoki son mushagi ishlatiladi."
  },
  {
    id: "iv-cubital",
    num: 3,
    cat: "inyeksiya",
    title: "Vena ichiga ukol (IV)",
    latin: "Injectio intravenosa · V. mediana cubiti",
    rig: "arm_iv",
    summary: "Tirsak chuqurchasidagi venaga jgut yordamida 15°–30° burchakda kirish va qon olish/dori yuborish.",
    control: { label: "Igna burchagi", min: 5, max: 60, step: 5, def: 45, unit: "°", okMin: 15, okMax: 30 },
    targets: [
      { id: "med-cub", label: "Vena mediana cubiti", pos: [0.0, 0.05, 0.54], correct: true, hint: "To‘g‘ri! Tirsak chuqurchasidagi eng yirik va barqaror vena." },
      { id: "brachial-art", label: "Yelka arteriyasi (pulsli)", pos: [-0.28, 0.08, 0.48], correct: false, hint: "Xavfli! Puls urayotgan joy — arteriya, venepunksiya qilinmaydi!" },
      { id: "forearm-muscle", label: "Mushak qalinligi", pos: [0.35, -0.75, 0.46], correct: false, hint: "Noto‘g‘ri: bu yerda yirik yuzaki vena ko‘rinmaydi." }
    ],
    steps: [
      { title: "Jgut bog‘lash", detail: "Tirsakdan 8–10 sm yuqoriga jgut bog‘lang, bemor mushtini qissin.", phase: 0 },
      { title: "Venani paypaslash", detail: "Elastik «prujinasimon» venani palpatsiya qiling (puls yo‘qligiga qarang).", phase: 1 },
      { title: "15°–30° da venaga kirish", detail: "Igna kesimini yuqoriga qaratib 15°–30° burchakda venaga kiring.", phase: 2 },
      { title: "Jgutni yechib yuborish", detail: "Shprisda qon ko‘ringach jgutni yeching va dorini sekin yuboring.", phase: 3 }
    ],
    clinicalTip: "Dori yuborishdan oldin jgutni yechish majburiy! Aks holda bosim oshib vena yorilishi (gematoma) mumkin."
  },
  {
    id: "sc-abdomen",
    num: 4,
    cat: "inyeksiya",
    title: "Teri ostiga ukol (SC)",
    latin: "Injectio subcutanea · Tela subcutanea",
    rig: "skin_sc",
    summary: "Insulin, geparin va vaksinalarni teri osti yog‘ kletchatkasiga 45° burchakda yuborish.",
    control: { label: "Igna burchagi", min: 5, max: 90, step: 5, def: 20, unit: "°", okMin: 40, okMax: 50 },
    targets: [
      { id: "sc-fat", label: "Teri osti yog‘ qatlami (45°)", pos: [0.0, 0.25, 0.65], correct: true, hint: "To‘g‘ri! Teri burmasi ko‘tarilib yog‘ qatlamiga kiriladi." },
      { id: "umbilicus-ring", label: "Kindik halqasi (2 sm ichida)", pos: [-0.95, 0.25, 0.65], correct: false, hint: "Noto‘g‘ri: kindikdan kamida 3–5 sm chetroqqa qilinadi." },
      { id: "deep-muscle", label: "Chuqur mushak qavati", pos: [0.85, -0.45, 0.55], correct: false, hint: "Noto‘g‘ri: insulin mushakka tushsa juda tez so‘rilib gipoglikemiya beradi." }
    ],
    steps: [
      { title: "Teri burmasi hosil qilish", detail: "Bosh va ko‘rsatkich barmoq bilan teri + yog‘ qatlamini chimchilab ko‘taring.", phase: 0 },
      { title: "45° burchak tanlash", detail: "Ingichka ignani burma asosiga 45° (juda qisqa insulin ignasi 90°) tuting.", phase: 1 },
      { title: "Yog‘ qatlamiga kiritish", detail: "Ignani teri osti yog‘ to‘qimasiga kiritib dorini sekin yuboring.", phase: 2 },
      { title: "5–10 soniya kutish", detail: "Dori oqib chiqmasligi uchun ignani darhol tortmang, uqalamang.", phase: 3 }
    ],
    clinicalTip: "Geparin va insulin inyeksiyasidan keyin joyini ishqalash mumkin emas — ko‘karish yoki tez so‘rilish chaqiradi."
  },
  {
    id: "id-mantoux",
    num: 5,
    cat: "inyeksiya",
    title: "Teri ichiga ukol (Mantu / Allergo)",
    latin: "Injectio intradermalis · Dermis",
    rig: "skin_id",
    summary: "Bilak ichki yuzasining derma qatlamiga 5°–15° burchakda 0.1 ml eritma yuborib papula hosil qilish.",
    control: { label: "Igna burchagi", min: 5, max: 60, step: 5, def: 35, unit: "°", okMin: 5, okMax: 15 },
    targets: [
      { id: "dermis-mid", label: "Bilak ichki yuzasi (o‘rta 1/3)", pos: [0.0, 0.52, 0.62], correct: true, hint: "To‘g‘ri! Tuklarsiz, tomirsiz bilak oldingi yuzasi." },
      { id: "subcutis-deep", label: "Teri osti chuqur qavati", pos: [0.85, 0.15, 0.55], correct: false, hint: "Noto‘g‘ri: chuqur tushsa papula («limon po‘stlog‘i») hosil bo‘lmaydi." },
      { id: "wrist-tendon", label: "Bilak bo‘g‘imi paylari", pos: [-0.9, 0.5, 0.6], correct: false, hint: "Noto‘g‘ri: pay va nervlarga yaqin." }
    ],
    steps: [
      { title: "Bilak ichki yuzasini tanlash", detail: "Tirsak va kaft orasidagi o‘rta uchlikning silliq terisini tanlang.", phase: 0 },
      { title: "5°–15° deyarli parallel tutish", detail: "Ignaning kesik uchi yuqoriga qarab teriga deyarli parallel (5°–15°) kiring.", phase: 1 },
      { title: "Derma ichida to‘xtatish", detail: "Faqat igna teshigi yopilguncha (2–3 mm) kirib to‘xtang.", phase: 2 },
      { title: "«Limon po‘stlog‘i» papulasi", detail: "0.1 ml yuborilganda oqish bo‘rtma pufakcha paydo bo‘lishi kerak.", phase: 3 }
    ],
    clinicalTip: "Agar pufakcha chiqmasa va dori oson kirib ketsa, demak igna teri ostiga o‘tib ketgan."
  },
  {
    id: "iv-cannula",
    num: 6,
    cat: "inyeksiya",
    title: "Periferik venoz kateter (Kanula)",
    latin: "Catheterisatio venae periphericae",
    rig: "arm_cannula",
    summary: "Uzoq muddatli infuziya uchun bilak yoki qo‘l orqasi venasiga plastik kateter o‘rnatish.",
    control: { label: "Kirish burchagi", min: 5, max: 45, step: 5, def: 35, unit: "°", okMin: 15, okMax: 30 },
    targets: [
      { id: "cephalic-vein", label: "Vena cephalica (bilak)", pos: [0.18, -0.35, 0.5], correct: true, hint: "To‘g‘ri! To‘g‘ri yo‘nalishli, bo‘g‘imdan uzoq vena." },
      { id: "joint-crease", label: "Tirsak bukilishi usti", pos: [0.0, 0.08, 0.54], correct: false, hint: "Noto‘g‘ri: kateter qo‘l bukilganda sinib qolishi mumkin (infuziya uchun chetroq yaxshi)." },
      { id: "artery-puls", label: "Bilak arteriyasi", pos: [-0.25, -1.05, 0.42], correct: false, hint: "Xavfli! Arteriyaga kateter qo‘yilmaydi." }
    ],
    steps: [
      { title: "O‘lcham va vena tanlash", detail: "To‘g‘ri va harakatsiz sohaga mos kanula (masalan, 20G pushti yoki 18G yashil) tanlang.", phase: 0 },
      { title: "15°–30° da birinchi qon", detail: "Venaga kirib kamerada qon ko‘ringach burchakni 10° gacha pasaytiring.", phase: 1 },
      { title: "Plastik naychani surish", detail: "Temir ignani joyida ushlab, faqat plastik kateterni venaga suring.", phase: 2 },
      { title: "Mandrenni olish va yopish", detail: "Venani barmoq bilan bosib ignani chiqaring, qopqoq va plaster bilan mahkamlang.", phase: 3 }
    ],
    clinicalTip: "Hech qachon chiqarilgan po‘lat mandrenni kateter ichiga qayta tiqmang — plastik naychani kesib emboliya chaqirishi mumkin!"
  },

  // ==================== 2. HAYOTIY O'LCHOVLAR (6) ====================
  {
    id: "bp-measure",
    num: 7,
    cat: "olchov",
    title: "Arterial qon bosimini o‘lchash (3D)",
    latin: "Tonometria · Arteria brachialis",
    rig: "arm_bp",
    summary: "Yelkaga manjeta bog‘lab, tirsak chuqurchasida Korotkov tovushlari orqali sistolik/diastolik bosimni aniqlash.",
    control: { label: "Manjeta bosimi", min: 0, max: 220, step: 10, def: 0, unit: " mmHg", okMin: 140, okMax: 180 },
    targets: [
      { id: "brachial-fossa", label: "Yelka arteriyasi (medial tirsak)", pos: [-0.14, 0.06, 0.52], correct: true, hint: "To‘g‘ri! Fonendoskop membranasi aynan yelka arteriyasi ustiga qo‘yiladi." },
      { id: "shoulder-top", label: "Yelka bo‘g‘imi tepasi", pos: [0.0, 1.35, 0.5], correct: false, hint: "Noto‘g‘ri: manjeta yelka o‘rtasiga, tirsakdan 2–3 sm yuqoriga bog‘lanadi." },
      { id: "wrist-back", label: "Bilak orqa yuzasi", pos: [0.1, -0.95, -0.4], correct: false, hint: "Noto‘g‘ri: bu yerda yelka arteriyasi yo‘q." }
    ],
    steps: [
      { title: "Manjetani yurak sathida bog‘lash", detail: "Manjeta pastki cheti tirsak bukilishidan 2–3 sm yuqorida bo‘lsin.", phase: 0 },
      { title: "Bilak pulsini tekshirish", detail: "Bilak pulsi yo‘qolguncha damlab, +20–30 mmHg qo‘shing (masalan 150 mmHg).", phase: 1 },
      { title: "Fonendoskopni qo‘yish", detail: "Membranani tirsak chuqurchasi ichki qismidagi yelka arteriyasiga qo‘ying.", phase: 2 },
      { title: "Sekin tushirish (2 mm/s)", detail: "Birinchi «TUK» — sistolik (120), oxirgi tovush — diastolik (80 mmHg).", phase: 3 }
    ],
    clinicalTip: "Fonendoskop boshchasini manjeta ichiga qistirmang — ortiqcha shovqin berib ko‘rsatkichni buzadi."
  },
  {
    id: "temp-measure",
    num: 8,
    cat: "olchov",
    title: "Tana haroratini o‘lchash (Termometriya)",
    latin: "Thermometria · Axilla / Sublingualis / Tympanica",
    rig: "head_temp",
    summary: "Qo‘ltiq osti, til osti, quloq pardasi va peshona sohalarida haroratni o‘lchash va baholash.",
    control: { label: "O‘lchash vaqti / joyi", min: 1, max: 10, step: 1, def: 1, unit: " daq", okMin: 5, okMax: 10 },
    targets: [
      { id: "axilla-pt", label: "Qo‘ltiq osti (norma 36.2–36.9°C)", pos: [1.05, -0.85, 0.15], correct: true, hint: "To‘g‘ri! Quruq qo‘ltiq ostida simobli termometr 5–10 daqiqa ushlanadi." },
      { id: "cheek-pt", label: "Yonoq yuzasi", pos: [0.55, 0.12, 0.72], correct: false, hint: "Noto‘g‘ri: tashqi havo ta’sirida noto‘g‘ri past natija beradi." },
      { id: "hair-pt", label: "Sochli bosh qismi", pos: [0.0, 1.12, 0.1], correct: false, hint: "Noto‘g‘ri: harorat peshonaning ochiq terisidan o‘lchanadi." }
    ],
    steps: [
      { title: "Termometrni tayyorlash", detail: "Simobli termometrni 35°C dan pastga silkiting yoki raqamli termometrni yoqing.", phase: 0 },
      { title: "Quruq sohaga joylashtirish", detail: "Qo‘ltiq ostini artib quriting, datchikni chuqurcha markaziga qo‘ying.", phase: 1 },
      { title: "Qo‘lni ko‘krakka bosish", detail: "Tirsakni tanaga zich bosib, havo kirmasligini ta’minlang (5–10 daq).", phase: 2 },
      { title: "Natijani baholash", detail: "36.0–36.9°C norma; 37.0–38.0°C subfebril; >38.0°C isitma.", phase: 3 }
    ],
    clinicalTip: "Til ostida harorat qo‘ltiq ostiga qaraganda ~0.4°C yuqori bo‘ladi; issiq choy ichgandan 15 daqiqa o‘tmay o‘lchanmaydi."
  },
  {
    id: "pulse-radial",
    num: 9,
    cat: "olchov",
    title: "Pulsni paypaslash (Bilak / Uyqu)",
    latin: "Palpatio pulsus · A. radialis",
    rig: "arm_pulse",
    summary: "Bilak arteriyasida 3 barmoq yostiqchasi bilan puls chastotasi, ritmi va to‘liqligini aniqlash.",
    control: { label: "Barmoq bosimi", min: 1, max: 10, step: 1, def: 2, unit: " birlik", okMin: 4, okMax: 7 },
    targets: [
      { id: "radial-pt", label: "Bilak arteriyasi (bosh barmoq tomon)", pos: [0.24, -1.08, 0.38], correct: true, hint: "To‘g‘ri! Bilak suyagining bigizsimon o‘simtasi yonida aniq seziladi." },
      { id: "thumb-pt", label: "Bosh barmoq bilan bosish", pos: [0.42, -1.35, 0.45], correct: false, hint: "Noto‘g‘ri: bosh barmoqda o‘zingizning pulsingiz urib turadi!" },
      { id: "elbow-back", label: "Tirsak orqa suyagi (Olecranon)", pos: [0.0, 0.05, -0.48], correct: false, hint: "Noto‘g‘ri: bu yerda arteriya paypaslanmaydi." }
    ],
    steps: [
      { title: "Anatomik nuqtani topish", detail: "Bilakning oldingi-tashqi (bosh barmoq) chetidagi chuqurchaga barmoq qo‘ying.", phase: 0 },
      { title: "2–3 barmoq bilan bosish", detail: "Ko‘rsatkich, o‘rta va nomsiz barmoqlar bilan bilak suyagiga yengil bosing.", phase: 1 },
      { title: "Ritm va simmetriyani solishtirish", detail: "Ikkala qo‘lda bir vaqtda puls tengligini tekshiring.", phase: 2 },
      { title: "1 daqiqa davomida sanash", detail: "Normal puls kattalarda 60–100 zarba/daq; aritmiyada to‘liq 60 soniya sanaladi.", phase: 3 }
    ],
    clinicalTip: "Hech qachon bosh barmog‘ingiz bilan bemor pulsini tekshirmang — bosh barmoq arteriyasi sizni chalg‘itadi."
  },
  {
    id: "pulse-oximetry",
    num: 10,
    cat: "olchov",
    title: "Pulsoksimetriya (SpO₂ o‘lchash)",
    latin: "Pulsoksimetria · Saturatio O₂",
    rig: "arm_oximeter",
    summary: "Barmoq uchiga optik datchik taqib qonning kislorod bilan to‘yinganligini (SpO₂) o‘lchash.",
    control: { label: "Datchik joylashuvi", min: 0, max: 100, step: 10, def: 20, unit: "%", okMin: 80, okMax: 100 },
    targets: [
      { id: "index-finger", label: "Ko‘rsatkich barmoq tirnog‘i", pos: [0.2, -1.55, 0.35], correct: true, hint: "To‘g‘ri! Qizil/infraqizil nur tirnoq o‘rnidan yaxshi o‘tadi." },
      { id: "wrist-band", label: "Bilak bo‘g‘imi", pos: [0.0, -1.05, 0.38], correct: false, hint: "Noto‘g‘ri: pulsoksimetr barmoq uchiga taqiladi." },
      { id: "cuff-arm", label: "AQB manjetasi taqilgan qo‘l", pos: [-0.1, 0.65, 0.5], correct: false, hint: "Noto‘g‘ri: manjeta damlanganda qon oqimini to‘sib xato ko‘rsatadi." }
    ],
    steps: [
      { title: "Tirnoq va qo‘lni tekshirish", detail: "To‘q rangli lakni oling, sovuq qo‘lni isiting (vazospazm xato beradi).", phase: 0 },
      { title: "Datchikni barmoqqa kiygizish", detail: "Yorug‘lik diodi tirnoq ustiga tushadigan qilib oxirigacha kiriting.", phase: 1 },
      { title: "To‘lqin barqarorlashishini kutish", detail: "10–15 soniya qimirlatmay turing, pletizmogramma to‘lqini tekislansin.", phase: 2 },
      { title: "Natijani o‘qish", detail: "95–100% norma; <90% gipoksemiya (kislorod terapiyasi kerak!).", phase: 3 }
    ],
    clinicalTip: "Is gazi (CO) zaharlanishida pulsoksimetr yolg‘on 98–100% ko‘rsatishi mumkin!"
  },
  {
    id: "ecg-leads",
    num: 11,
    cat: "olchov",
    title: "12-kanalli EKG elektrodlarini qo‘yish",
    latin: "Electrocardiographia · V1–V6",
    rig: "thorax_ecg",
    summary: "Ko‘krak qafasidagi aniq qovurg‘a oraliqlariga V1–V6 elektrodlarini va oyoq-qo‘l qisqichlarini o‘rnatish.",
    control: { label: "V4/V5 qovurg‘a oralig‘i", min: 2, max: 7, step: 1, def: 2, unit: "-qovurg‘a orasi", okMin: 5, okMax: 5 },
    targets: [
      { id: "v4-pt", label: "V4: Chap 5-qovurg‘a orasi (o‘rta-o‘mrov)", pos: [0.58, 0.05, 0.88], correct: true, hint: "To‘g‘ri! V4 chap 5-qovurg‘a oralig‘ida o‘rta-o‘mrov chizig‘ida turadi." },
      { id: "clavicle-err", label: "O‘mrov suyagi usti (1-qovurg‘a)", pos: [0.45, 0.92, 0.72], correct: false, hint: "Noto‘g‘ri: ko‘krak elektrodlari 4 va 5-qovurg‘a oraliqlariga qo‘yiladi." },
      { id: "abdomen-err", label: "Qorin sohasi", pos: [0.25, -0.95, 0.78], correct: false, hint: "Noto‘g‘ri: bu yerda yurak potensiali juda sust yoziladi." }
    ],
    steps: [
      { title: "Oyoq-qo‘l elektrodlari («Svetofor»)", detail: "O‘ng qo‘l — QIZIL, Chap qo‘l — SARIQ, Chap oyoq — YASHIL, O‘ng oyoq — QORA.", phase: 0 },
      { title: "V1 va V2 (4-qovurg‘a orasi)", detail: "V1 to‘shning o‘ng cheti, V2 to‘shning chap chetida 4-qovurg‘a oralig‘iga.", phase: 1 },
      { title: "V4 → V3 → V5 → V6", detail: "V4 chap 5-qovurg‘a orasi o‘rta-o‘mrov chizig‘i; V3 — V2 va V4 o‘rtasi.", phase: 2 },
      { title: "Yozuvni olish", detail: "V5 oldingi, V6 o‘rta qo‘ltiq chizig‘ida 5-oraliqda qo‘yilib EKG bosiladi.", phase: 3 }
    ],
    clinicalTip: "Eslab qolish qoidasi: O‘ng qo‘ldan soat yo‘nalishi bo‘yicha «Qizil – Sariq – Yashil – Qora» (svetofor + asfalt)."
  },
  {
    id: "glucometer",
    num: 12,
    cat: "olchov",
    title: "Glyukometr bilan qon qandini o‘lchash",
    latin: "Glucometria · Sanguis capillaris",
    rig: "arm_glucose",
    summary: "Barmoq yostiqchasining yon chetidan kapillyar qon olib glyukoza darajasini aniqlash.",
    control: { label: "Lanset chuqurligi", min: 1, max: 5, step: 1, def: 1, unit: " daraja", okMin: 2, okMax: 4 },
    targets: [
      { id: "finger-side", label: "Barmoq yostiqchasi YON cheti", pos: [0.34, -1.52, 0.32], correct: true, hint: "To‘g‘ri! Yon chetda nerv oxirlari kamroq (og‘riqsiz) va qon yaxshi chiqadi." },
      { id: "finger-center", label: "Barmoq yostiqchasi MARKAZI", pos: [0.2, -1.55, 0.42], correct: false, hint: "Noto‘g‘ri: markazda sezgi nervlari juda ko‘p — og‘riqli va qadoq bo‘ladi." },
      { id: "nail-bed", label: "Tirnoq plastinkasi usti", pos: [0.2, -1.54, 0.25], correct: false, hint: "Noto‘g‘ri: tirnoq ustidan qon olinmaydi." }
    ],
    steps: [
      { title: "Qo‘lni yuvish va quritish", detail: "Bemor qo‘lini iliq suvda yuvsin (spirt to‘liq qurisin, shirin qoldiq xato beradi).", phase: 0 },
      { title: "Yon chetdan teshish", detail: "O‘rta yoki nomsiz barmoqning yon chetiga lanset bilan teshik oching.", phase: 1 },
      { title: "Birinchi tomchini artish", detail: "Birinchi tomchini quruq paxta bilan artib, ikkinchi tomchini test-poloskaga bering.", phase: 2 },
      { title: "Natijani o‘qish", detail: "Och qoringa norma 3.3–5.5 mmol/l; <3.9 — gipoglikemiya xavfi, <3.0 — xavfli gipoglikemiya.", phase: 3 }
    ],
    clinicalTip: "Barmoqni kuch bilan siqib ezish to‘qima suyuqligini aralashtirib natijani pasaytirib yuboradi."
  },

  // ==================== 3. KO'RIK VA REFLEKSLAR (6) ====================
  {
    id: "ausc-heart-3d",
    num: 13,
    cat: "korik",
    title: "Yurak auskultatsiyasi (3D Ko‘krak)",
    latin: "Auscultatio cordis · 5 nuqta",
    rig: "thorax_heart_ausc",
    summary: "Ko‘krak qafasi 3D modelida aorta, o‘pka, Erb-Botkin, trikuspid va mitral klapan nuqtalarini eshitish.",
    control: { label: "Nafas fazasi", min: 0, max: 100, step: 25, def: 25, unit: "%", okMin: 0, okMax: 100 },
    targets: [
      { id: "mitral-3d", label: "Mitral nuqta (Chap 5-qovurg‘a orasi)", pos: [0.58, -0.02, 0.88], correct: true, hint: "To‘g‘ri! Yurak cho‘qqisi — I tovush (S1) eng baland eshitiladi." },
      { id: "aortic-3d", label: "Aorta nuqtasi (O‘ng 2-qovurg‘a orasi)", pos: [-0.24, 0.56, 0.84], correct: true, hint: "To‘g‘ri! II tovushning aorta komponenti (S2) eshitiladi." },
      { id: "liver-err", label: "O‘ng qovurg‘a osti (Jigar)", pos: [-0.52, -0.68, 0.8], correct: false, hint: "Noto‘g‘ri: bu yerda yurak emas, jigar joylashgan." }
    ],
    steps: [
      { title: "Aorta nuqtasi (O‘ng 2-oraliq)", detail: "To‘shning o‘ng cheti, 2-qovurg‘a oralig‘ida S2 tovushini eshiting.", phase: 0 },
      { title: "O‘pka va Erb–Botkin nuqtasi", detail: "Chap 2-oraliq (o‘pka) va chap 3-oraliq (Erb-Botkin) nuqtalarini tekshiring.", phase: 1 },
      { title: "Trikuspid nuqtasi", detail: "Xanjarsimon o‘simta asosida uch tavaqali klapanni eshiting.", phase: 2 },
      { title: "Mitral nuqta (Yurak cho‘qqisi)", detail: "Chap 5-qovurg‘a oralig‘ida S1 tovushi va shovqinlarni baholang.", phase: 3 }
    ],
    clinicalTip: "Aorta va o‘pka klapanlari jismonan chapda joylashgan bo‘lsa ham, tovush oqim bo‘ylab 2-qovurg‘a oralig‘iga uzatiladi."
  },
  {
    id: "ausc-lung-3d",
    num: 14,
    cat: "korik",
    title: "O‘pka auskultatsiyasi va Perkussiya",
    latin: "Auscultatio pulmonum",
    rig: "thorax_lung_ausc",
    summary: "O‘pkaning yuqori, o‘rta va pastki bo‘laklarini o‘ng-chap simmetrik solishtirib nafas tovushlarini eshitish.",
    control: { label: "Nafas chuqurligi", min: 20, max: 100, step: 20, def: 40, unit: "%", okMin: 60, okMax: 100 },
    targets: [
      { id: "lung-sym", label: "Simmetrik o‘pka maydoni (3–4-oraliq)", pos: [0.64, 0.25, 0.82], correct: true, hint: "To‘g‘ri! O‘ng va chap tomon har doim juft-juft solishtiriladi." },
      { id: "scapula-bone", label: "Kurak suyagi qirrasi usti", pos: [0.55, 0.45, -0.78], correct: false, hint: "Noto‘g‘ri: suyak ustidan tovush o‘tmaydi — bemor qo‘llarini oldinga chalishtirsin." },
      { id: "sternum-mid", label: "To‘sh suyagi markazi", pos: [0.0, 0.25, 0.88], correct: false, hint: "Noto‘g‘ri: to‘sh suyagi ustida bronxial shovqin va yurak tovushi aralashadi." }
    ],
    steps: [
      { title: "Bemor holati", detail: "Bemor og‘zini biroz ochib chuqur nafas olsin (orqa ko‘rikda qo‘llar oldinga).", phase: 0 },
      { title: "Yuqoridan pastga simmetrik", detail: "O‘mrov ustidan boshlab o‘ng va chap tomonlarni navbatma-navbat solishtiring.", phase: 1 },
      { title: "Bir to‘liq nafas sikli", detail: "Har bir nuqtada kamida 1 to‘liq nafas olish va chiqarishni eshiting.", phase: 2 },
      { title: "Xirillashlarni farqlash", detail: "Vezikulyar (norma), hushtaksimon quruq (astma), nam krepitatsiya (pnevmoniya).", phase: 3 }
    ],
    clinicalTip: "Hech qachon faqat bitta tomonni pastgacha eshitib keyin ikkinchisiga o‘tmang — simmetrik solishtirish shart!"
  },
  {
    id: "patellar-reflex",
    num: 15,
    cat: "korik",
    title: "Tizza pay refleksini tekshirish",
    latin: "Reflexus patellaris · Segment L2–L4",
    rig: "leg_reflex",
    summary: "Nevrologik bolg‘acha bilan tizza qopqog‘i ostidagi payga yengil urib boldir yozilishini baholash.",
    control: { label: "Bolg‘acha zarb kuchi", min: 1, max: 10, step: 1, def: 2, unit: " N", okMin: 4, okMax: 7 },
    targets: [
      { id: "patellar-tendon", label: "Ligamentum patellae (qopqoq osti)", pos: [0.0, 0.05, 0.54], correct: true, hint: "To‘g‘ri! Tizza qopqog‘i va katta boldir do‘mbog‘i orasidagi pay." },
      { id: "patella-bone", label: "Tizza qopqog‘i suyagi (Patella)", pos: [0.0, 0.36, 0.56], correct: false, hint: "Noto‘g‘ri: suyakka urish og‘riq beradi va refleks chiqarmaydi." },
      { id: "shin-bone", label: "Katta boldir old qirrasi", pos: [0.0, -0.65, 0.44], correct: false, hint: "Noto‘g‘ri: bu suyak usti pardasi, pay emas." }
    ],
    steps: [
      { title: "Oyoqni bo‘shashtirish", detail: "Bemor oyog‘ini erkin osiltirib o‘tirsin (chalg‘itish uchun Yendrassik usuli).", phase: 0 },
      { title: "Payni paypaslash", detail: "Tizza qopqog‘ining pastki chetidan pastdagi yumshoq pay chuqurchasini toping.", phase: 1 },
      { title: "Bilak bilan qisqa zarb", detail: "Bolg‘achani yelka bilan emas, faqat bilak harakati bilan urib qaytaring.", phase: 2 },
      { title: "Javob reaksiyasi", detail: "Quadriceps qisqarib boldir oldinga yoziladi (L2–L4 refleks yoyi butun).", phase: 3 }
    ],
    clinicalTip: "Agar bemor oyog‘ini tarang tutsa, ikki qo‘l barmoqlarini ilgak qilib tortishni so‘rang (Yendrassik usuli)."
  },
  {
    id: "otoscopy",
    num: 16,
    cat: "korik",
    title: "Otoskopiya (Quloq va nog‘ora parda ko‘rigi)",
    latin: "Otoscopia · Membrana tympani",
    rig: "head_oto",
    summary: "Tashqi eshitish yo‘lini to‘g‘rilab, otoskop yordamida nog‘ora pardaning rang va yorug‘lik konusini ko‘rish.",
    control: { label: "Quloq suprasini tortish burchagi", min: -30, max: 45, step: 5, def: 0, unit: "°", okMin: 20, okMax: 45 },
    targets: [
      { id: "ear-canal", label: "Tashqi eshitish yo‘li (yuqori-orqaga tortib)", pos: [0.85, 0.1, 0.08], correct: true, hint: "To‘g‘ri! Kattalarda yuqoriga-orqaga tortilganda yo‘l to‘g‘rilanadi." },
      { id: "mastoid", label: "So‘rg‘ichsimon o‘simta (quloq orqasi)", pos: [0.76, -0.02, -0.34], correct: false, hint: "Noto‘g‘ri: bu quloq orqasi suyagi (mastoiditda palpatsiya qilinadi)." },
      { id: "tmj-joint", label: "Chakka-pastki jag‘ bo‘g‘imi", pos: [0.74, 0.04, 0.36], correct: false, hint: "Noto‘g‘ri: quloq oldidagi jag‘ bo‘g‘imi." }
    ],
    steps: [
      { title: "Quloq suprasini tortish", detail: "Kattalarda quloqni YUQORIGA va ORQAGA, bolalarda PASTGA va ORQAGA torting.", phase: 0 },
      { title: "Otoskopni qalamdek ushlash", detail: "Qo‘l chetini bemor yonoq/boshiga tayab qo‘ying (tasodifiy harakatda jarohatlanmasin).", phase: 1 },
      { title: "Suyak qismiga tegmaslik", detail: "Voronkani yumshoq tog‘ay qismigacha kiriting, chuqur itarmang.", phase: 2 },
      { title: "Nog‘ora pardani baholash", detail: "Normada marvarid-kulrang, yaltiroq yorug‘lik konusi ko‘rinadi.", phase: 3 }
    ],
    clinicalTip: "Bemor boshini keskin bursa qo‘lingiz ham birga harakatlanishi uchun jimgiloq barmoq bilan yuzga tayanib oling."
  },
  {
    id: "throat-exam",
    num: 17,
    cat: "korik",
    title: "Tomoq va bodomsimon bezlar ko‘rigi",
    latin: "Pharyngoscopia · Tonsillae palatinae",
    rig: "head_throat",
    summary: "Shpatel bilan tilning oldingi 2/3 qismini bosib, tanglay ravog‘i, tilcha va bodomsimon bezlarni ko‘rish.",
    control: { label: "Shpatel bosim nuqtasi", min: 10, max: 95, step: 5, def: 90, unit: "% til uzunligi", okMin: 40, okMax: 65 },
    targets: [
      { id: "tongue-mid", label: "Tilning oldingi-o‘rta 2/3 qismi", pos: [0.0, -0.18, 0.85], correct: true, hint: "To‘g‘ri! Qusish refleksini qo‘zg‘amasdan halqumni to‘liq ochadi." },
      { id: "tongue-root", label: "Til ildizi (orqa 1/3)", pos: [0.0, -0.15, 0.55], correct: false, hint: "Xato: til ildiziga tegish kuchli qusish (faringeal) refleksini chaqiradi!" },
      { id: "upper-teeth", label: "Yuqori tishlar", pos: [0.0, -0.02, 0.92], correct: false, hint: "Noto‘g‘ri: shpatel tilni pastga bosishi kerak." }
    ],
    steps: [
      { title: "Yoritish va og‘iz ochish", detail: "Bemor og‘zini keng ochib «A-a-a» desin (tilni tashqariga chiqarmasin!).", phase: 0 },
      { title: "Shpatelni qo‘yish", detail: "Shpatelni tilning oldingi 2/3 qismiga qo‘yib pastga muloyim bosing.", phase: 1 },
      { title: "Halqumni baholash", detail: "Tilcha (uvula) o‘rtada ekanligi, halqum orqa devori rangini ko‘ring.", phase: 2 },
      { title: "Bodomsimon bezlar", detail: "Kattalashish, qizarish yoki yiringli karash (angina) bor-yo‘qligini tekshiring.", phase: 3 }
    ],
    clinicalTip: "Agar bemor tilini tashqariga chiqarib yuborsa, til ildizi ko‘tarilib tomoqni to‘sib qo‘yadi."
  },
  {
    id: "abdomen-palpation",
    num: 18,
    cat: "korik",
    title: "Qorin palpatsiyasi va Mak-Burney nuqtasi",
    latin: "Palpatio abdominis · Punctum McBurneyi",
    rig: "abdomen_palp",
    summary: "Qorinning 4 kvadranti, jigar cheti va o‘tkir appenditsitda Mak-Burney nuqtasini tekshirish.",
    control: { label: "Palpatsiya chuqurligi", min: 1, max: 6, step: 1, def: 1, unit: " sm", okMin: 2, okMax: 4 },
    targets: [
      { id: "mcburney", label: "Mak-Burney nuqtasi (o‘ng yonbosh)", pos: [-0.62, -0.45, 0.85], correct: true, hint: "To‘g‘ri! Kindik va o‘ng yonbosh suyagi old-yuqori qirrasi chizig‘ining tashqi 1/3 qismi." },
      { id: "epigastrium", label: "Epigastriy (to‘sh osti)", pos: [0.0, 0.38, 0.88], correct: false, hint: "Bu me’da va oshqozon osti bezi sohasi (appenditsitda og‘riq bu yerdan ko‘chishi mumkin)." },
      { id: "left-iliac", label: "Chap yonbosh sohasi", pos: [0.62, -0.45, 0.85], correct: false, hint: "Bu yerda sigmasimon ichak joylashgan (Mak-Burney o‘ng tomonda!)." }
    ],
    steps: [
      { title: "Bemor holati", detail: "Chalancha yotib tizzalarini biroz buksin (qorin mushaklari bo‘shashadi).", phase: 0 },
      { title: "Og‘rimaydigan joydan boshlash", detail: "Avval og‘riqsiz sohaning barcha 4 kvadrantini iliq qo‘llar bilan paypaslang.", phase: 1 },
      { title: "Mak-Burney nuqtasini bosish", detail: "Kindikdan o‘ng yonbosh suyagi o‘simtasigacha chiziqning tashqi 1/3 qismini bosing.", phase: 2 },
      { title: "Shchetkin–Blyumberg belgisi", detail: "Sekin bosib qo‘lni birdan oling — qo‘l olinganda og‘riq kuchaysa peritonit belgisi.", phase: 3 }
    ],
    clinicalTip: "Palpatsiyani hech qachon eng og‘riqli nuqtadan boshlamang — bemor qornini tarang qilib tekshiruvni qiyinlashtiradi."
  },

  // ==================== 4. SHOSHILINCH YORDAM (6) ====================
  {
    id: "cpr-3d",
    num: 19,
    cat: "shoshilinch",
    title: "Yurak-o‘pka reanimatsiyasi (CPR / YOR)",
    latin: "Resuscitatio cardiopulmonalis · 30:2",
    rig: "thorax_cpr",
    summary: "To‘sh suyagining pastki yarmiga 5–6 sm chuqurlikda, daqiqasiga 100–120 tezlikda ko‘krak kompressiyasi.",
    control: { label: "Bosish chuqurligi", min: 1, max: 9, step: 0.5, def: 2, unit: " sm", okMin: 5, okMax: 6 },
    targets: [
      { id: "sternum-low", label: "To‘sh suyagi pastki yarmi (ko‘krak markazi)", pos: [0.0, 0.05, 0.9], correct: true, hint: "To‘g‘ri! Yurak qorinchalari ustida samarali qon haydash nuqtasi." },
      { id: "xiphoid-tip", label: "Xanjarsimon o‘simta uchi", pos: [0.0, -0.38, 0.88], correct: false, hint: "Xavfli! Xanjarsimon o‘simta sinib jigarni jarohatlashi mumkin." },
      { id: "left-ribs", label: "Chap qovurg‘alar cheti", pos: [0.65, 0.05, 0.8], correct: false, hint: "Xavfli! Qovurg‘alar sinishi va yurak samarali bosilmasligi mumkin." }
    ],
    steps: [
      { title: "Hush va nafasni tekshirish", detail: "10 soniya ichida nafas va uyqu arteriyasi pulsini tekshiring, 103 ni chaqiring.", phase: 0 },
      { title: "Qo‘llarni to‘sh markaziga qo‘yish", detail: "Bir kaft asosini ko‘krak markaziga qo‘yib, barmoqlarni qulflang, tirsaklar bukilmasin.", phase: 1 },
      { title: "5–6 sm chuqurlik · 100–120/daq", detail: "Har bosishdan keyin ko‘krak to‘liq ko‘tarilishiga ruxsat bering (30 marta).", phase: 2 },
      { title: "30:2 nisbatda nafas", detail: "30 kompressiya : 2 sun’iy nafas (yoki uzluksiz kompressiya) AED kelguncha davom eting.", phase: 3 }
    ],
    clinicalTip: "Bosishdan keyin ko‘krak qafasiga suyanib qolmang — to‘liq qayta kengaymasa yurak qon bilan to‘lmaydi."
  },
  {
    id: "aed-defib",
    num: 20,
    cat: "shoshilinch",
    title: "Defibrillyatsiya (AED elektrodlarini qo‘yish)",
    latin: "Defibrillatio · Anterolateralis",
    rig: "thorax_aed",
    summary: "Qorincha fibrillyatsiyasida AED yostiqchalarini to‘g‘ri qo‘yish va xavfsiz razryad berish.",
    control: { label: "Energiya (Bifazik)", min: 50, max: 360, step: 50, def: 100, unit: " J", okMin: 150, okMax: 200 },
    targets: [
      { id: "aed-apex", label: "Chap qo‘ltiq osti (5–6-qovurg‘a) + O‘ng o‘mrov osti", pos: [0.85, -0.1, 0.62], correct: true, hint: "To‘g‘ri! Tok vektor chizig‘i to‘g‘ri yurak mushagi orqali o‘tadi." },
      { id: "aed-close", label: "Ikkala elektrod bir-biriga yaqin (to‘sh usti)", pos: [0.1, 0.25, 0.9], correct: false, hint: "Xavfli! Tok teri yuzasidan o‘tib yurakka kirmaydi va kuyish beradi." },
      { id: "aed-neck", label: "Bo‘yin sohasi", pos: [0.0, 1.15, 0.45], correct: false, hint: "Xavfli! Bo‘yinga elektrod qo‘yilmaydi." }
    ],
    steps: [
      { title: "Ko‘krakni quritish va ochish", detail: "Ho‘l terini artib quriting (metall/plastirlarni oling), AED ni yoqing.", phase: 0 },
      { title: "O‘ng va chap elektrodlarni yopishtirish", detail: "1-si o‘ng o‘mrov ostiga, 2-si chap ko‘krak osti-yon (qo‘ltiq osti) sohasiga.", phase: 1 },
      { title: "Ritm tahlili: «Tegmang!»", detail: "Tahlil paytida bemorga hech kim tegmasin.", phase: 2 },
      { title: "Xavfsiz razryad va CPR", detail: "«Hamma chetga!» deb razryad tugmasini bosing va darhol CPR ni davom ettiring.", phase: 3 }
    ],
    clinicalTip: "Razryaddan darhol keyin puls tekshirishga vaqt yo‘qotmang — zudlik bilan 2 daqiqa CPR bajaring."
  },
  {
    id: "heimlich-3d",
    num: 21,
    cat: "shoshilinch",
    title: "Geymlix usuli (Bo‘g‘ilishda yordam)",
    latin: "Manoeuvre Heimlich · Epigastrium",
    rig: "abdomen_heimlich",
    summary: "Nafas yo‘liga yot jism tiqilganda diafragmani yuqoriga siqib havo bosimi bilan chiqarib yuborish.",
    control: { label: "Turtish yo‘nalishi burchagi", min: 0, max: 90, step: 10, def: 0, unit: "° yuqoriga", okMin: 40, okMax: 70 },
    targets: [
      { id: "heimlich-pt", label: "Kindik usti, xanjarsimon o‘simta osti", pos: [0.0, 0.28, 0.9], correct: true, hint: "To‘g‘ri! Bosh barmoq tomoni ichkariga qarab epigastriyga qo‘yiladi." },
      { id: "chest-sternum", label: "To‘sh suyagi uchi", pos: [0.0, 0.55, 0.88], correct: false, hint: "Xavfli! Qovurg‘a va xanjarsimon o‘simta sinishi mumkin (homiladorlarda ko‘krak markazi ishlatiladi)." },
      { id: "pelvis-low", label: "Kindikdan past qorin", pos: [0.0, -0.45, 0.85], correct: false, hint: "Noto‘g‘ri: diafragmaga bosim yetib bormaydi." }
    ],
    steps: [
      { title: "To‘liq obstruktsiyani aniqlash", detail: "Bemor gapira olmasa, yo‘tala olmasa va bo‘ynini ushlasa — tezkor yordam kerak.", phase: 0 },
      { title: "5 marta kuraklar orasiga urish", detail: "Oldinga engashtirib kuraklar o‘rtasiga kaft asosi bilan 5 zarb bering.", phase: 1 },
      { title: "Mushtni epigastriyga qo‘yish", detail: "Orqasidan quchoqlab, kindikdan 2 barmoq yuqoriga musht qo‘ying, ikkinchi qo‘l bilan ushlang.", phase: 2 },
      { title: "Ichkariga va YUQORIGA turtish", detail: "«J» harfi shaklida keskin ichkari-yuqoriga 5 marta bosing.", phase: 3 }
    ],
    clinicalTip: "Homilador ayollar va juda semiz bemorlarda qorin emas, ko‘krak qafasi markazi (sternum o‘rtasi) bosiladi."
  },
  {
    id: "tourniquet-bleed",
    num: 22,
    cat: "shoshilinch",
    title: "Arterial qon ketishda jgut qo‘yish",
    latin: "Haemostasis · Arteria femoralis / brachialis",
    rig: "arm_tourniquet",
    summary: "Otilib chiqayotgan alvon qizil arterial qon ketishni to‘xtatish uchun jarohatdan yuqoriga jgut bog‘lash.",
    control: { label: "Jgut tarangligi", min: 20, max: 100, step: 10, def: 30, unit: "%", okMin: 80, okMax: 100 },
    targets: [
      { id: "proximal-tq", label: "Jarohatdan PROKSIMAL (5–7 sm yuqorida)", pos: [0.0, 0.92, 0.52], correct: true, hint: "To‘g‘ri! Yurak va jarohat orasida, bitta suyakli qismga (yelka/son) qo‘yiladi." },
      { id: "wound-on", label: "To‘g‘ridan-to‘g‘ri jarohat usti", pos: [0.0, -0.25, 0.48], correct: false, hint: "Xato: jgut jarohat ustiga emas, 5–7 sm proksimalga (kiyim/mato ustidan) qo‘yiladi." },
      { id: "distal-tq", label: "Jarohatdan DISTAL (pastda)", pos: [0.0, -0.95, 0.44], correct: false, hint: "Noto‘g‘ri: arterial qon yurakdan keladi, pastda bog‘lash qonni to‘xtatmaydi!" }
    ],
    steps: [
      { title: "To‘g‘ridan-to‘g‘ri bosim", detail: "Darhol steril salfetka bilan jarohatni bosing va qo‘l-oyoqni ko‘taring.", phase: 0 },
      { title: "Mato ustidan jgut o‘rash", detail: "Yalang‘och teriga emas, kiyim yoki bintlarga jarohatdan 5–7 sm yuqoriga qo‘ying.", phase: 1 },
      { title: "Qon to‘xtaguncha tortish", detail: "Birinchi o‘ram eng qattiq, qon to‘xtashi va distal puls yo‘qolishi shart.", phase: 2 },
      { title: "Aniq vaqtni yozib qo‘yish", detail: "Qog‘oz yoki peshonaga jgut qo‘yilgan soat va daqiqani yozing (max 1–1.5 soat).", phase: 3 }
    ],
    clinicalTip: "Jgutni yashirib qo‘ymang va vaqtini yozishni unutmang — 2 soatdan oshsa qo‘l-oyoq nekrozi yuz beradi."
  },
  {
    id: "airway-safar",
    num: 23,
    cat: "shoshilinch",
    title: "Nafas yo‘lini ochish (Safar uchligi)",
    latin: "Apertio viae respiratoriae",
    rig: "head_airway",
    summary: "Hushsiz bemorda til orqaga ketib nafas yo‘lini to‘sishini bartaraf etish uchun boshni orqaga egish va jag‘ni ko‘tarish.",
    control: { label: "Boshni orqaga tashlash", min: 0, max: 45, step: 5, def: 0, unit: "°", okMin: 25, okMax: 40 },
    targets: [
      { id: "chin-lift", label: "Pastki jag‘ qirrasini oldinga-yuqoriga ko‘tarish", pos: [0.0, -0.45, 0.78], correct: true, hint: "To‘g‘ri! Jag‘ ko‘tarilganda til ildizi halqumdan ko‘tarilib nafas yo‘li ochiladi." },
      { id: "throat-press", label: "Bo‘yin oldini (hiqildoqni) bosish", pos: [0.0, -0.78, 0.45], correct: false, hint: "Xavfli! Yumshoq to‘qimalarni bosish nafas yo‘lini yanada toraytiradi." },
      { id: "pillow-head", label: "Bosh ostiga baland yostiq qo‘yish", pos: [0.0, 0.1, -0.72], correct: false, hint: "Noto‘g‘ri: bosh oldinga bukilib nafas yo‘lini yopib qo‘yadi." }
    ],
    steps: [
      { title: "Bo‘yin jarohatini baholash", detail: "Travma shubhasi bo‘lsa boshni egmay faqat pastki jag‘ni oldinga suring (Jaw thrust).", phase: 0 },
      { title: "Peshonani orqaga bosish", detail: "Bir qo‘lni peshonaga qo‘yib boshni muloyim orqaga egib bering.", phase: 1 },
      { title: "Jag‘ni ko‘tarish", detail: "Ikkinchi qo‘lning 2 barmog‘i bilan pastki jag‘ suyagini yuqoriga ko‘taring.", phase: 2 },
      { title: "Nafasni tekshirish", detail: "Ko‘krak ko‘tarilishini ko‘ring, nafasni eshiting va sezing (10 soniya).", phase: 3 }
    ],
    clinicalTip: "Hushsiz bemorda til mushaklari bo‘shashib orqaga tushadi — eng tez va ko‘p uchraydigan bo‘g‘ilish sababi shu."
  },
  {
    id: "thoracocentesis",
    num: 24,
    cat: "shoshilinch",
    title: "Plevra punktsiyasi (Torakotsentez)",
    latin: "Thoracocentesis · Margo superior costae",
    rig: "thorax_puncture",
    summary: "Plevra bo‘shlig‘idan suyuqlik/havoni olishda tomir-nerv dastasidan saqlanib qovurg‘aning YUQORI chetidan kirish.",
    control: { label: "Igna kirish joyi (qovurg‘aga nisbatan)", min: -10, max: 10, step: 2, def: -6, unit: " mm", okMin: 4, okMax: 10 },
    targets: [
      { id: "upper-rib", label: "Pastki qovurg‘aning YUQORI cheti (7–8-oraliq)", pos: [0.82, -0.34, 0.56], correct: true, hint: "To‘g‘ri! Qovurg‘aning yuqori chetida tomir-nerv dastasi yo‘q." },
      { id: "lower-rib", label: "Yuqori qovurg‘aning PASTKI cheti", pos: [0.82, -0.14, 0.56], correct: false, hint: "XAVFLI! Qovurg‘aning pastki egatida arteriya, vena va nerv (VAN) o‘tadi!" },
      { id: "too-low-liver", label: "10–11-qovurg‘a oralig‘i (juda past)", pos: [0.82, -0.82, 0.52], correct: false, hint: "Xavfli! Diafragmadan o‘tib jigar yoki taloqni teshib qo‘yish mumkin." }
    ],
    steps: [
      { title: "O‘tirgan holat", detail: "Bemor stulga teskari o‘tirib qo‘llarini oldinga suyanadi (qovurg‘a oralig‘i ochiladi).", phase: 0 },
      { title: "7–8-qovurg‘a oralig‘ini topish", detail: "Kurak burchagi osti yoki o‘rta-orqa qo‘ltiq chizig‘ida perkussiya bilan to‘mtoqlik chegarasini belgilang.", phase: 1 },
      { title: "Mahalliy anesteziya", detail: "Qatlam-ba-qatlam novokain/lidokain yuboring.", phase: 2 },
      { title: "Qovurg‘a YUQORI chetidan kirish", detail: "Igna doimo pastki qovurg‘aning yuqori qirrasini sirpanib o‘tib plevraga kiradi.", phase: 3 }
    ],
    clinicalTip: "Esda tuting: VAN (Vena–Arteriya–Nerv) qovurg‘aning PASTKI chetida yotadi, shuning uchun doimo YUQORI chetdan kiriladi!"
  },

  // ==================== 5. JARROHLIK VA MUOLAJA (6) ====================
  {
    id: "ng-tube",
    num: 25,
    cat: "jarrohlik",
    title: "Nazogastral zond (NGT) kiritish",
    latin: "Intubatio nasogastrica",
    rig: "head_ngt",
    summary: "Zond uzunligini (NEX) o‘lchab, burun yo‘li va qizilo‘ngach orqali me’daga tushirish.",
    control: { label: "Zond kiritish chuqurligi", min: 0, max: 60, step: 5, def: 10, unit: " sm", okMin: 45, okMax: 55 },
    targets: [
      { id: "nostril-floor", label: "Burun bo‘shlig‘i PASTKI yo‘li (gorizontal)", pos: [0.06, -0.05, 0.92], correct: true, hint: "To‘g‘ri! Burun tubi bo‘ylab orqaga-pastga gorizontal yo‘naltiriladi." },
      { id: "nostril-up", label: "Burun gumbaziga qarab yuqoriga", pos: [0.06, 0.18, 0.88], correct: false, hint: "Xavfli! Yuqoriga yo‘naltirish g‘alvirsimon suyakka urilib qonash chaqiradi." },
      { id: "ear-err", label: "Quloq yo‘li", pos: [0.85, 0.1, 0.08], correct: false, hint: "Noto‘g‘ri: quloq chig‘anog‘igacha faqat uzunlikni o‘lchash uchun tutiladi." }
    ],
    steps: [
      { title: "NEX masofasini o‘lchash", detail: "Burun uchi → Quloq solinchagi → Xanjarsimon o‘simta (o‘rtacha 50–55 sm).", phase: 0 },
      { title: "Gel surtish va boshni tutish", detail: "Zond uchiga suvda eriydigan gel surtib, gorizontal burun tubidan kiriting.", phase: 1 },
      { title: "Yutish bilan surish", detail: "Halqumga yetganda bemor boshini oldinga egib suv ho‘plab yutsin.", phase: 2 },
      { title: "Me’dada ekanligini tekshirish", detail: "Me’da shirasini tortib pH (<4) yoki rentgen bilan tasdiqlang.", phase: 3 }
    ],
    clinicalTip: "Zond kiritishda bemor qattiq yo‘talsa yoki ovozi o‘zgarsa, zond traxeyaga kirgan — darhol tortib oling!"
  },
  {
    id: "foley-catheter",
    num: 26,
    cat: "jarrohlik",
    title: "Siydik pufagi kateterizatsiyasi (Foley)",
    latin: "Catheterisatio vesicae urinariae",
    rig: "pelvis_foley",
    summary: "Steril sharoitda Foley kateterini siydik pufagiga kiritib ballonni steril suv bilan shishirish.",
    control: { label: "Ballon hajmi (steril suv)", min: 0, max: 15, step: 5, def: 0, unit: " ml", okMin: 10, okMax: 10 },
    targets: [
      { id: "bladder-inside", label: "Siydik pufagi bo‘shlig‘i (siydik kelgandan keyin)", pos: [0.0, -0.35, 0.32], correct: true, hint: "To‘g‘ri! Siydik kelgandan keyin yana 2–3 sm ichkariga surib ballon shishiriladi." },
      { id: "urethra-mid", label: "Siydik chiqarish kanali o‘rtasi", pos: [0.0, -0.95, 0.35], correct: false, hint: "XAVFLI! Kateter uchi uretrada turganda ballon shishirilsa uretra yoriladi!" },
      { id: "rectum-err", label: "To‘g‘ri ichak sohasi", pos: [0.0, -0.55, -0.38], correct: false, hint: "Noto‘g‘ri: anatomik yo‘l adashmasligi kerak." }
    ],
    steps: [
      { title: "Steril tayyorgarlik", detail: "Steril qo‘lqop kiyib tashqi teshik atrofini antiseptik bilan tozalang.", phase: 0 },
      { title: "Gel bilan kiritish", detail: "Kateter uchiga steril lidokainli gel surtib muloyim kiriting.", phase: 1 },
      { title: "Siydik kelishini kutish + 3 sm", detail: "Siydik oqib chiqa boshlagach yana 2–3 sm ichkariga suring (ballon ham pufakka kirsin).", phase: 2 },
      { title: "10 ml steril suv bilan fiksatsiya", detail: "Fiziologik eritma emas, STERIL SUV bilan 10 ml shishirib yengil tortib tekshiring.", phase: 3 }
    ],
    clinicalTip: "Siydik kelmasdan turib ballonni shishirish qat’iyan taqiqlanadi! Ballon uretrada ochilsa og‘ir travma beradi."
  },
  {
    id: "lumbar-puncture",
    num: 27,
    cat: "jarrohlik",
    title: "Lyumbal punksiya (Orqa miya suyuqligi)",
    latin: "Punctio lumbalis · Spatium L3–L4 / L4–L5",
    rig: "spine_lp",
    summary: "Kattalarda orqa miya L1–L2 da tugashini hisobga olib, L3–L4 yoki L4–L5 oralig‘idan likvor olish.",
    control: { label: "Igna yo‘nalishi (kindik tomonga)", min: -20, max: 30, step: 5, def: -15, unit: "°", okMin: 5, okMax: 15 },
    targets: [
      { id: "l3-l4", label: "L3–L4 yoki L4–L5 oralig‘i (Tuffier chizig‘i)", pos: [0.0, -0.35, -0.52], correct: true, hint: "To‘g‘ri! Orqa miya L1–L2 da tugaydi, bu yerda faqat «ot dumi» ildizchalari bor." },
      { id: "t12-l1", label: "Ko‘krak-bel chegarasi (Th12–L1)", pos: [0.0, 0.72, -0.52], correct: false, hint: "XAVFLI! Bu sathda orqa miya konusi joylashgan — falajlik xavfi!" },
      { id: "sacrum-bone", label: "Dumg‘aza suyagi (Os sacrum)", pos: [0.0, -1.05, -0.45], correct: false, hint: "Noto‘g‘ri: dumg‘aza umurtqalari birikib ketgan, suyakdan o‘tib bo‘lmaydi." }
    ],
    steps: [
      { title: "«Embrion» holati", detail: "Bemor yonbosh yotib tizzalarini qorniga tortib, iyagini ko‘kragiga bosadi.", phase: 0 },
      { title: "Tuffier chizig‘ini topish", detail: "Ikkala yonbosh suyagi qirrasini birlashtiruvchi chiziq L4 umurtqadan o‘tadi.", phase: 1 },
      { title: "L3–L4 / L4–L5 ga kirish", detail: "Ignani o‘rta chiziqdan biroz yuqoriga (kindik tomon 10°) yo‘naltirib kiring.", phase: 2 },
      { title: "Likvor bosimi va tahlil", detail: "Mandrenni olib rangsiz likvor tomchilashini ko‘ring, bosimini o‘lchang.", phase: 3 }
    ],
    clinicalTip: "Punksiya qilgandan oldin kalla ichki bosimi keskin oshmaganligiga (ko‘z tubi / KT) ishonch hosil qiling."
  },
  {
    id: "wound-suture",
    num: 28,
    cat: "jarrohlik",
    title: "Jarohatni tikish (Oddiy tugunli chok)",
    latin: "Sutura nodosa simplex",
    rig: "wound_suture",
    summary: "Igna tutgich yordamida teri chetlariga 90° kirib simmetrik chiqish va jarrohlik tuguni bog‘lash.",
    control: { label: "Igna kirish burchagi", min: 15, max: 90, step: 15, def: 30, unit: "°", okMin: 80, okMax: 90 },
    targets: [
      { id: "edge-5mm", label: "Jarohat chetidan 4–5 mm masofada (90°)", pos: [0.42, 0.25, 0.56], correct: true, hint: "To‘g‘ri! Ikkala tomondan teng 4–5 mm masofada 90° kirilganda chetlar tekis birikadi." },
      { id: "edge-1mm", label: "Jarohat chetiga juda yaqin (1 mm)", pos: [0.12, 0.25, 0.54], correct: false, hint: "Noto‘g‘ri: ip terini yirtib yuboradi (kesib ketadi)." },
      { id: "wound-inside", label: "To‘g‘ridan-to‘g‘ri jarohat tubi", pos: [0.0, 0.1, 0.45], correct: false, hint: "Noto‘g‘ri: igna teri tashqi yuzasidan 90° da kirishi kerak." }
    ],
    steps: [
      { title: "Anesteziya va tozalash", detail: "Jarohatni fiziologik eritma bilan yuvib, chetlariga lidokain qiling.", phase: 0 },
      { title: "90° burchakda kirish", detail: "Chetdan 4–5 mm uzoqdan egri ignani teriga perpendikulyar (90°) kiriting.", phase: 1 },
      { title: "Simmetrik chiqish", detail: "Qarama-qarshi devordan xuddi shunday chuqurlik va masofada chiqing.", phase: 2 },
      { title: "Tugun va chetlarni moslash", detail: "2–1–1 tugunni ipni tortib yubormay, jarohat yoniga qo‘ying (iz qolmasin).", phase: 3 }
    ],
    clinicalTip: "Tugunni hech qachon jarohat chizig‘i ustiga qo‘ymang — chokning bir chetiga suring."
  },
  {
    id: "forearm-splint",
    num: 29,
    cat: "jarrohlik",
    title: "Bilak sinishida shina qo‘yish",
    latin: "Immobilisatio · Radius et Ulna",
    rig: "arm_splint",
    summary: "Bilak suyaklari sinishida tirsak va kaft bo‘g‘imlarini qamrab oluvchi shina qo‘yish qoidasi.",
    control: { label: "Tirsak bukilish burchagi", min: 0, max: 120, step: 15, def: 15, unit: "°", okMin: 85, okMax: 95 },
    targets: [
      { id: "two-joints", label: "Tirsak + Kaft bo‘g‘imlarini to‘liq qamrash", pos: [0.0, -0.55, 0.52], correct: true, hint: "To‘g‘ri! Siniqdan yuqori va pastki 2 ta bo‘g‘im qimirlamaydigan qilinadi." },
      { id: "only-fracture", label: "Faqat siniq joyini o‘zi (kalta shina)", pos: [0.0, -0.65, 0.48], correct: false, hint: "Noto‘g‘ri: bo‘g‘imlar qimirlab suyak bo‘laklari siljishda davom etadi." },
      { id: "straight-hang", label: "Qo‘lni to‘g‘ri osiltirib bog‘lash", pos: [0.22, -1.25, 0.42], correct: false, hint: "Noto‘g‘ri: tirsak 90° bukilib ro‘molcha (kosinka) ga osilishi kerak." }
    ],
    steps: [
      { title: "Neyrovaskulyar tekshiruv", detail: "Shina qo‘yishdan OLDIN barmoqlarda puls, sezgi va harakatni tekshiring.", phase: 0 },
      { title: "Tirsakni 90° bukish", detail: "Barmoqlar biroz bukilgan fiziologik holatda kaft ichiga paxta qo‘ying.", phase: 1 },
      { title: "2 bo‘g‘imni qamrab shina qo‘yish", detail: "Kramer shinasi barmoq uchidan yelka o‘rtasigacha yetsin.", phase: 2 },
      { title: "Bog‘lash va qayta tekshiruv", detail: "Bintlab ro‘molcha osing, puls va barmoq rangini yana tekshiring.", phase: 3 }
    ],
    clinicalTip: "Shina bog‘langandan keyin barmoqlar ko‘karsa yoki uvishsa — bog‘lam juda qattiq, darhol bo‘shating!"
  },
  {
    id: "epistaxis-aid",
    num: 30,
    cat: "jarrohlik",
    title: "Burundan qon ketishni to‘xtatish",
    latin: "Epistaxis · Locus Kiesselbachii",
    rig: "head_nose",
    summary: "Boshni oldinga egib, burunning yumshoq qanotlarini 10 daqiqa to‘siqqa bosib qonni to‘xtatish.",
    control: { label: "Bosh egilish holati", min: -30, max: 35, step: 5, def: -25, unit: "° (+ oldinga)", okMin: 15, okMax: 35 },
    targets: [
      { id: "nose-ala", label: "Burunning yumshoq qanotlari (pastki qism)", pos: [0.0, -0.04, 0.94], correct: true, hint: "To‘g‘ri! Kisselbax chigal tomir chigali aynan shu yumshoq qismda bosiladi." },
      { id: "nasal-bridge", label: "Burun qirrasi suyagi (yuqori qism)", pos: [0.0, 0.14, 0.88], correct: false, hint: "Noto‘g‘ri: suyak bosilmaydi, qon tomiri yumshoq tog‘ay qismda!" },
      { id: "head-back-err", label: "Boshni orqaga tashlash", pos: [0.0, 0.45, -0.65], correct: false, hint: "XAVFLI! Qon tomoq va oshqozonga oqib qusish hamda aspiratsiya chaqiradi." }
    ],
    steps: [
      { title: "O‘tirish va boshni OLDINGA egish", detail: "Bemor boshini oldinga egsin — qon tomoqqa ketmasin (og‘izdan nafas olsin).", phase: 0 },
      { title: "Yumshoq qanotlarni qisish", detail: "Bosh va ko‘rsatkich barmoq bilan burun qanotlarini to‘siqqa zich bosing.", phase: 1 },
      { title: "Burun qirrasiga sovuq qo‘yish", detail: "Muz xaltachasini matoga o‘rab burun ustiga qo‘ying (tomirlarni toraytiradi).", phase: 2 },
      { title: "10–15 daqiqa uzluksiz bosish", detail: "Laxta hosil bo‘lishi uchun soatga qarab qo‘yib yubormay turing.", phase: 3 }
    ],
    clinicalTip: "Keng tarqalgan xato: «Boshni orqaga tashla» — bu qonni to‘xtatmaydi, aksincha yutish va bo‘g‘ilish xavfini tug‘diradi!"
  }
];
