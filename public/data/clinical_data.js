/* MedTayanch — Klinik holatlar, EKG, Auskultatsiya va Qon tahlili ma'lumotlari */
window.MED_DATA = window.MED_DATA || {};

window.MED_DATA.clinicalCases = [
  {
    id: "case-appendicitis",
    title: "1-holat: O‘ng pastki qorinda o‘tkir og‘riq",
    patient: "22 yoshli yigit, shoshilinch bo‘limga keltirildi.",
    complaint: "6 soat oldin kindik atrofida boshlanib, hozir o‘ng yonbosh sohasiga ko‘chgan kuchli og‘riq, ko‘ngil aynishi, ishtaha yo‘qligi.",
    vitals: { AQB: "115/75 mmHg", Puls: "98 /daq", Harorat: "37.8 °C", Leykotsit: "14.2 × 10⁹/l" },
    exam: "Mak-Burney nuqtasida keskin og‘riq va muskul tarangligi, Shchetkin-Blyumberg belgisi musbat.",
    diagnoses: ["O‘tkir appenditsit", "O‘tkir pankreatit", "O‘ng buyrak sanchig‘i", "Me’da yarasi perforatsiyasi"],
    correctDx: 0,
    actions: [
      "Shoshilinch jarroh maslahati, ovqat/suv bermaslik (NPO), vena ichiga suyuqlik va analgetikni jarroh ko‘rigidan keyin berish",
      "Qoringa issiq grelka qo‘yib uyga javob berish",
      "Kuchli og‘riq qoldiruvchi berib, 2 kun kuzatish",
      "Tozalovchi huqna (klizma) qilish"
    ],
    correctAction: 0,
    explanation: "Kindikdan o‘ng yonboshga ko‘chuvchi og‘riq (Koxer belgisi), subfebril harorat, leykotsitoz va musbat peritonit belgilari o‘tkir appenditsitga xos. Issiq qo‘yish va huqna yorilish xavfini oshiradi!"
  },
  {
    id: "case-mi",
    title: "2-holat: Ko‘krak ortida bosuvchi og‘riq",
    patient: "59 yoshli erkak, tez yordam chaqirgan.",
    complaint: "40 daqiqadan beri to‘sh suyagi ortida yonuvchi-bosuvchi og‘riq, chap qo‘l va pastki jag‘ga tarqalmoqda, sovuq ter, qo‘rquv hissi.",
    vitals: { AQB: "145/90 mmHg", Puls: "106 /daq", SpO2: "94%", EKG: "V2–V4 da ST ko‘tarilishi" },
    exam: "Terisi oqargan va nam, nafas olishi tezlashgan (22/daq).",
    diagnoses: ["O‘tkir miokard infarkti (STEMI)", "Qovurg‘alararo nevralgiya", "O‘tkir bronxit", "Gastrit xuruji"],
    correctDx: 0,
    actions: [
      "Tinch yotqizish, 103/kardiologiya brigadasini chaqirish, aspirin (150–300 mg chaynash) va nitroglitserin (AQB > 90 bo‘lsa)",
      "Bemor bilan tez yurib mashq qildirish",
      "Ko‘p miqdorda sovuq suv ichirish",
      "Faqat isitgich malham surtib qo‘yish"
    ],
    correctAction: 0,
    explanation: "20 daqiqadan uzoq davom etuvchi retrosternal og‘riq + chap qo‘lga irradiatsiya + ST segment ko‘tarilishi — O‘tkir miokard infarkti. Har bir daqiqa miokardni saqlab qolish uchun hal qiluvchi."
  },
  {
    id: "case-hypo",
    title: "3-holat: Qandli diabetli bemorda hushdan ketish",
    patient: "34 yoshli ayol, 1-tip qandli diabet bilan og‘riydi.",
    complaint: "Ertalab insulin qilgan, lekin nonushta qilmagan. Hozir keskin holsizlik, qaltirash, sovuq ter va ong chalg‘ishi boshlandi.",
    vitals: { AQB: "105/65 mmHg", Puls: "112 /daq", Harorat: "36.4 °C", Glyukoza: "2.1 mmol/l" },
    exam: "Terisi nam (sovuq ter), qo‘llarida tremor, savollarga sekin javob beradi.",
    diagnoses: ["Gipoglikemik holat / koma", "Diabetik ketoatsidoz", "Insult", "Gipertonik kriz"],
    correctDx: 0,
    actions: [
      "Hushi bor bo‘lsa tezda shirin choy/glyukoza berish; hushi xira/yo‘q bo‘lsa vena ichiga 40% glyukoza yuborish",
      "Qo‘shimcha insulin yuborish",
      "Faqat qon bosimini tushiruvchi dori berish",
      "Bemor uxlashi uchun qoldirish"
    ],
    correctAction: 0,
    explanation: "Glyukoza < 3.0 mmol/l, sovuq ter va taxikardiya — gipoglikemiya! Insulin yuborish qat’iyan taqiqlanadi; miya hujayralari uchun zudlik bilan glyukoza kerak."
  },
  {
    id: "case-anaphylaxis",
    title: "4-holat: Antibiotikdan keyingi shoshilinch reaksiya",
    patient: "28 yoshli bemor, muolaja xonasida.",
    complaint: "Vena ichiga seftriakson yuborilgandan 3 daqiqa o‘tib nafas qisishi, xirillash, butun tanada qichishuvchi toshma va bosh aylanishi boshlandi.",
    vitals: { AQB: "75/45 mmHg", Puls: "132 /daq", SpO2: "86%", NOS: "28 /daq" },
    exam: "Lab va qovoqlarda shish (Kvinke shishi), terida eshakemi, o‘pkada hushtaksimon xirillashlar.",
    diagnoses: ["Anafilaktik shok", "Oddiy hushdan ketish (vazovagal)", "O‘tkir pnevmoniya", "Giperglikemiya"],
    correctDx: 0,
    actions: [
      "Preparatni darhol to‘xtatish, sonning o‘rta-tashqi mushagiga Epinefrin (Adrenalin) yuborish, oyoqlarni ko‘tarib yotqizish va O₂ berish",
      "Avval 1 soat kutib toshma ketishini kuzatish",
      "Bemorni tik turg‘izib toza havoga olib chiqish",
      "Faqat tabletka antigistamin berish bilan cheklanish"
    ],
    correctAction: 0,
    explanation: "Anafilaktik shokda birinchi va eng muhim hayotni saqlovchi dori — mushak ichiga Epinefrin (Adrenalin) dir. Keyin kislorod, infuziya va glyukokortikoidlar beriladi."
  },
  {
    id: "case-asthma",
    title: "5-holat: Tungi bo‘g‘ilish xuruji",
    patient: "19 yoshli talaba, bolalikdan allergik rinit bor.",
    complaint: "Changli xonani tozalagandan keyin nafas chiqarish keskin qiyinlashdi, uzoqdan eshitiladigan hushtaksimon xirillash paydo bo‘ldi.",
    vitals: { AQB: "125/80 mmHg", Puls: "110 /daq", SpO2: "91%", NOS: "26 /daq" },
    exam: "Bemor o‘tirib olgan (ortopnoe), qo‘llari bilan stulga tayangan, nafas chiqarish fazasi cho‘zilgan.",
    diagnoses: ["Bronxial astma xuruji", "O‘tkir miokard infarkti", "O‘ng qorincha yetishmovchiligi", "Pnevmoniya"],
    correctDx: 0,
    actions: [
      "Qisqa ta’sirli β₂-agonist ingalyatori (Salbutamol) qo‘llash, o‘tirgan qulay holat va kislorod nazorati",
      "Nafasni susaytiruvchi tinchlantiruvchi (morfin) berish",
      "Bemorni chalqancha yotqizib boshini pastga tushirish",
      "Beta-blokator (propranolol) berish"
    ],
    correctAction: 0,
    explanation: "Bronxospazmda nafas chiqarish qiyinlashadi (ekspirator hansirash). Salbutamol bronxlarni tez kengaytiradi; no-selektiv beta-blokatorlar esa bronxospazmni og‘irlashtiradi!"
  },
  {
    id: "case-htn",
    title: "6-holat: Keskin bosh og‘rig‘i va yuqori bosim",
    patient: "64 yoshli ayol, gipertoniya dorilarini 1 hafta ichmagan.",
    complaint: "Ensa sohasida kuchli lo‘qillovchi bosh og‘rig‘i, ko‘z oldida «chivinlar» uchishi, ko‘ngil aynishi.",
    vitals: { AQB: "210/120 mmHg", Puls: "88 /daq", SpO2: "97%", Harorat: "36.6 °C" },
    exam: "Nutqi va qo‘l-oyoq harakatlari saqlangan, ko‘krak og‘rig‘i yo‘q, yuzi qizargan.",
    diagnoses: ["Gipertonik kriz", "Gipotenziya", "O‘tkir pnevmotoraks", "Gipoglikemiya"],
    correctDx: 0,
    actions: [
      "Tinch o‘tqazish, tez ta’sirli gipotenziv dori (masalan, kaptopril/moksonidin shifokor ko‘rsatmasiga ko‘ra) bilan bosimni asta-sekin (1 soatda ≤25%) tushirish",
      "Bosimni 5 daqiqada 90/60 gacha keskin tushirib yuborish",
      "Kuchli jismoniy mashq qildirish",
      "Kofeinli issiq qahva ichirish"
    ],
    correctAction: 0,
    explanation: "Gipertonik krizda bosimni juda keskin tushirish bosh miya va buyrak ishemiyasiga olib kelishi mumkin; dastlabki 1–2 soatda 20–25% gacha asta pasaytirish xavfsiz."
  }
];

window.MED_DATA.ecgModes = [
  {
    id: "normal",
    name: "Normal sinus ritmi",
    bpm: 72,
    summary: "YuQS: 60–100 zarba/daq. Har bir QRS kompleksidan oldin ijobiy P tishchasi keladi, R-R oraliqlari teng.",
    irregular: false,
    pWave: true,
    pvc: false
  },
  {
    id: "tachy",
    name: "Sinus taxikardiyasi",
    bpm: 128,
    summary: "YuQS > 100 zarba/daq. Ritm muntazam, P tishchasi saqlangan, lekin R-R oraliqlari qisqargan (isitma, stress, og‘riq, anemiya).",
    irregular: false,
    pWave: true,
    pvc: false
  },
  {
    id: "brady",
    name: "Sinus bradikardiyasi",
    bpm: 44,
    summary: "YuQS < 60 zarba/daq. Ritm muntazam, P tishchasi bor, R-R oraliqlari uzaygan (sportchilar, uyqu, gipotireoz, vagotoniya).",
    irregular: false,
    pWave: true,
    pvc: false
  },
  {
    id: "afib",
    name: "Bo‘lmacha fibrillyatsiyasi",
    bpm: 96,
    summary: "P tishchalari yo‘q (o‘rniga mayda f-to‘lqinlar), R-R oraliqlari mutlaqo tartibsiz («tartibsiz tartibsizlik»). Tromboemboliya xavfi!",
    irregular: true,
    pWave: false,
    pvc: false
  },
  {
    id: "pvc",
    name: "Qorincha ekstrasistolasi",
    bpm: 74,
    summary: "Asosiy sinus ritmi fonida vaqtidan oldin kengaygan, deformatsiyalangan QRS kompleksi va undan keyin kompensator pauza kuzatiladi.",
    irregular: false,
    pWave: true,
    pvc: true
  }
];

window.MED_DATA.auscultationPoints = [
  {
    id: "aortic",
    name: "Aorta klapani nuqtasi",
    loc: "To‘shning o‘ng cheti, 2-qovurg‘a oralig‘i",
    x: 162, y: 102,
    kind: "heart",
    desc: "Bu yerda II yurak tovushining aorta komponenti (S2) eng aniq eshitiladi. Aorta stenozida bu nuqtada uyqu arteriyalariga tarqaladigan sistolik shovqin paydo bo‘ladi."
  },
  {
    id: "pulmonic",
    name: "O‘pka klapani nuqtasi",
    loc: "To‘shning chap cheti, 2-qovurg‘a oralig‘i",
    x: 218, y: 102,
    kind: "heart",
    desc: "O‘pka poyasi klapani proyektsiyasi. Nafas olishda S2 tovushining fiziologik ikkilanishini eshitish mumkin."
  },
  {
    id: "erb",
    name: "Erb–Botkin nuqtasi",
    loc: "To‘shning chap cheti, 3-qovurg‘a oralig‘i",
    x: 214, y: 126,
    kind: "heart",
    desc: "Aorta yetishmovchiligining diastolik shovqinini eshitish uchun eng yaxshi qo‘shimcha nuqta."
  },
  {
    id: "tricuspid",
    name: "Trikuspid (uch tavaqali) klapan",
    loc: "To‘shning xanjarsimon o‘simtasi asosi (4–5-qovurg‘a)",
    x: 194, y: 158,
    kind: "heart",
    desc: "O‘ng bo‘lmacha va o‘ng qorincha orasidagi klapan tovushi (S1)."
  },
  {
    id: "mitral",
    name: "Mitral klapan (Yurak cho‘qqisi)",
    loc: "Chap 5-qovurg‘a oralig‘i, o‘rta-o‘mrov chizig‘idan 1–1.5 sm ichkarida",
    x: 244, y: 170,
    kind: "heart",
    desc: "I yurak tovushi (S1) eng baland eshitiladi. Mitral yetishmovchilikda chap qo‘ltiq ostiga tarqaladigan sistolik shovqin eshitiladi."
  },
  {
    id: "lung-normal",
    name: "O‘pka (Normal vezikulyar nafas)",
    loc: "O‘ng o‘rta-o‘mrov chizig‘i, 3–4-qovurg‘a oralig‘i",
    x: 126, y: 132,
    kind: "lung-ok",
    desc: "Yumshoq, mayin nafas olish shovqini (nafas olish fazasida yaxshiroq, chiqarishning boshida qisqa eshitiladi)."
  },
  {
    id: "lung-wheeze",
    name: "O‘pka (Hushtaksimon quruq xirillash)",
    loc: "Chap yon bo‘lim (bronxospazm zonasi)",
    x: 256, y: 136,
    kind: "lung-wheeze",
    desc: "Toraygan bronxlardan havo o‘tishida (masalan, bronxial astma, SOOK) nafas chiqarishda cho‘zilgan hushtaksimon tovush eshitiladi."
  }
];

window.MED_DATA.cbcRefs = [
  ["Gemoglobin (Hb)", "120–160 g/l (ayol 120–145, erkak 130–160)", "<120 — anemiya; >170 — eritrotsitoz / suvsizlanish."],
  ["Eritrotsitlar (RBC)", "3.9–5.5 × 10¹² / l", "Kislorod tashish; kamayishi anemiyani ko‘rsatadi."],
  ["Leykotsitlar (WBC)", "4.0–9.0 × 10⁹ / l", ">9.0 — leykotsitoz (bakterial infeksiya/yallig‘lanish); <4.0 — leykopeniya."],
  ["Trombotsitlar (PLT)", "150–400 × 10⁹ / l", "<150 — trombotsitopeniya (qonash xavfi)."],
  ["ECHT (SOE)", "2–15 mm/soat", "Yallig‘lanish, infeksiya va to‘qima shikastlanishida ko‘tariladi."],
  ["Glyukoza (och qoringa)", "3.3–5.5 mmol/l", "<3.9 — gipoglikemiya xavfi, <3.0 — xavfli gipoglikemiya; ≥7.0 — qandli diabet mezonlaridan biri."]
];
