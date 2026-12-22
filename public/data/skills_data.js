/* MedTayanch — Klinik ko‘nikmalar (OSKE uslubidagi bosqichma-bosqich tekshiruv varaqalari) */
window.MED_DATA = window.MED_DATA || {};
// Har bir qadam: [qadam, nega shunday qilinadi]
window.MED_DATA.skills = [
  {
    id: "qol-gigiyena",
    title: "Qo‘l gigiyenasi (JSST bo‘yicha)",
    cat: "Asosiy",
    time: "40–60 soniya",
    goal: "Shifoxona ichi infeksiyalarining oldini olish. Bemorga tegishdan oldin va keyin, aseptik muolajadan oldin, biologik suyuqlik bilan ishlagandan keyin bajariladi.",
    tools: ["Suyuq sovun", "Oqar suv", "Bir martalik sochiq", "Spirtli antiseptik (20–30 soniya)"],
    steps: [
      ["Uzuk, soat va bilaguzuklarni yeching, qo‘lni suv bilan ho‘llang", "Taqinchoqlar ostida mikroblar qoladi va yuvilmaydi."],
      ["Kaftga yetarli miqdorda sovun oling", "Sovun butun yuzani qoplashi kerak."],
      ["Kaftni kaftga ishqalang", "1-harakat: kaft yuzalari tozalanadi."],
      ["O‘ng kaft bilan chap qo‘l ustini barmoqlar orasini ochib ishqalang, so‘ng aksincha", "2-harakat: qo‘l orqasi va barmoqlararo sohalar."],
      ["Kaftlarni barmoqlarni kesishtirib ishqalang", "3-harakat: barmoqlarning yon yuzalari."],
      ["Barmoqlarning orqa yuzasini qarama-qarshi kaftga «qulf» qilib ishqalang", "4-harakat: barmoq bo‘g‘imlari ustki qismi."],
      ["Bosh barmoqni qarama-qarshi kaft bilan aylantirib ishqalang", "5-harakat: bosh barmoq eng ko‘p unutiladigan joy."],
      ["Barmoq uchlarini qarama-qarshi kaftda aylanma harakat bilan ishqalang", "6-harakat: tirnoq osti sohalari."],
      ["Qo‘lni suv bilan chayib, bir martalik sochiq bilan quriting", "Nam qo‘lda mikroblar tezroq ko‘payadi va ko‘chadi."],
      ["Jo‘mrakni o‘sha sochiq bilan yoping", "Toza qo‘l qayta ifloslanmasligi uchun."]
    ],
    mistakes: ["Bosh barmoq va barmoq uchlarini unutish", "Juda qisqa vaqt (10 soniyadan kam) yuvish", "Jo‘mrakni toza qo‘l bilan yopish"]
  },
  {
    id: "aqb",
    title: "Arterial qon bosimini o‘lchash",
    cat: "Asosiy",
    time: "5 daqiqa",
    goal: "Arterial qon bosimini Korotkov usuli (auskultativ) bilan aniq o‘lchash.",
    tools: ["Tonometr (mos o‘lchamdagi manjet)", "Fonendoskop", "Spirtli salfetka"],
    steps: [
      ["O‘zingizni tanishtiring, bemorning roziligini oling va qo‘lingizni tozalang", "Bemor bilan ishonchli muloqot va infeksiya xavfsizligi."],
      ["Bemorni 5 daqiqa tinch o‘tirgizing: oyoqlar polda, qo‘l yurak darajasida, tayanchda", "Jismoniy zo‘riqish va noto‘g‘ri holat natijani o‘zgartiradi."],
      ["Manjetni yalang‘och yelkaga, pastki cheti tirsak bukilmasidan 2–3 sm yuqori qilib taqing", "Manjet kiyim ustidan yoki pastda bo‘lsa, natija xato chiqadi."],
      ["Bilak arteriyasida pulsni paypaslab, puls yo‘qolguncha havo yuboring", "Taxminiy sistolik bosimni aniqlash — «auskultativ bo‘shliq»ni o‘tkazib yubormaslik uchun."],
      ["Fonendoskop boshchasini tirsak chuqurchasidagi yelka arteriyasi ustiga qo‘ying", "Korotkov tovushlari shu arteriyada eshitiladi."],
      ["Manjetni puls yo‘qolgan raqamdan 20–30 mm sim. ust. yuqoriroq damlang", "Sistolik bosimni aniq ushlash uchun zaxira."],
      ["Havoni sekundiga 2–3 mm sim. ust. tezlikda chiqaring", "Tez chiqarilsa, tovush boshlangan nuqta o‘tkazib yuboriladi."],
      ["Birinchi aniq tovush — sistolik, tovushning to‘liq yo‘qolishi — diastolik bosim", "Korotkovning I va V fazalari."],
      ["1–2 daqiqadan keyin o‘lchashni takrorlang va o‘rtachasini yozing", "Bitta o‘lchov tasodifiy bo‘lishi mumkin."],
      ["Natijani bemorga tushuntiring va hujjatga yozing", "Masalan: 120/80 mm sim. ust., o‘ng qo‘l, o‘tirgan holatda."]
    ],
    mistakes: ["Manjetni kiyim ustidan taqish", "Qo‘lni yurak darajasidan past ushlash (bosim yuqori chiqadi)", "Havoni juda tez chiqarish"]
  },
  {
    id: "im-ukol",
    title: "Mushak ichiga ukol",
    cat: "Muolajalar",
    time: "5–7 daqiqa",
    goal: "Dori vositasini mushak ichiga xavfsiz yuborish (dumbaning yuqori-tashqi kvadranti, ventrogluteal soha yoki deltasimon mushak).",
    tools: ["Steril shpris va igna (kattalarga 21–23G, 25–38 mm)", "Dori ampulasi", "70% spirtli salfetka", "Qo‘lqop", "O‘tkir chiqindilar idishi"],
    steps: [
      ["Shifokor tayinlovini tekshiring: bemor, dori, doza, yo‘l, vaqt («5 to‘g‘ri»)", "Dori xatolarining asosiy qismi shu bosqichda oldi olinadi."],
      ["O‘zingizni tanishtiring, bemorni identifikatsiya qiling va allergiyasini so‘rang", "Anafilaksiya xavfini oldindan bilish uchun."],
      ["Qo‘lni tozalang, qo‘lqop kiying, dorini shprisga torting va havoni chiqaring", "Havo emboliyasi va infeksiyaning oldini olish."],
      ["Ukol joyini aniqlang: dumbaning yuqori-tashqi kvadranti yoki deltasimon mushak (akromiondan 2–3 barmoq pastda)", "Quymich nervi va yirik tomirlarni chetlab o‘tish."],
      ["Terini markazdan chetga qarab spirtli salfetka bilan arting va quriting", "Spirt qurimasa, og‘riq kuchayadi."],
      ["Terini tarang tortib, ignani 90° burchakda tez kiriting", "Igna mushak qatlamiga yetishi kerak."],
      ["Dorini sekin (taxminan 10 soniyada 1 ml) yuboring", "Sekin yuborish og‘riq va to‘qima shikastini kamaytiradi."],
      ["Ignani tez chiqarib, quruq salfetka bilan bosing (ishqalamang)", "Gematoma hosil bo‘lishining oldini olish."],
      ["Ignani qopqog‘ini yopmasdan o‘tkir chiqindilar idishiga tashlang", "Igna sanchilib ketish jarohatining oldini olish."],
      ["Bemorni 15–30 daqiqa kuzating va muolajani hujjatga yozing", "Erta allergik reaksiyani o‘tkazib yubormaslik."]
    ],
    mistakes: ["Dumbaning pastki-ichki kvadrantiga ukol qilish", "Ishlatilgan igna qopqog‘ini qayta yopish", "Allergik anamnezni so‘ramaslik"]
  },
  {
    id: "vena-kateter",
    title: "Periferik vena kateterini o‘rnatish",
    cat: "Muolajalar",
    time: "10 daqiqa",
    goal: "Infuziya va dori yuborish uchun periferik venaga kateter (kanyula) o‘rnatish.",
    tools: ["Kateter (18–22G)", "Jgut", "Spirtli antiseptik", "Steril qo‘lqop", "Fiksatsiya plastiri", "Fiziologik eritmali shpris (0,9% NaCl)"],
    steps: [
      ["Bemorga muolajani tushuntiring, roziligini oling va qo‘lni tozalang", "Bemor xotirjam bo‘lsa, vena yaxshi to‘ladi."],
      ["Jgutni ukol joyidan 10–15 sm yuqoriga bog‘lang", "Venoz qaytishni to‘xtatib, venani to‘ldirish uchun."],
      ["Mos venani tanlang: avval qo‘l panjasi va bilakning distal qismidan boshlang", "Muvaffaqiyatsiz urinishda proksimalroq joydan qayta urinish imkoniyati qoladi."],
      ["Terini antiseptik bilan ishlang va to‘liq qurishini kuting", "Teri mikroflorasi kateter orqali qonga o‘tmasligi kerak."],
      ["Venani pastdan tortib mahkamlang, kateterni 15–30° burchakda, kesigini yuqoriga qaratib kiriting", "Vena qochib ketmaydi va devorining narigi tomoni teshilmaydi."],
      ["Kameraga qon kelganini ko‘rgach, burchakni pasaytirib kateterni 2–3 mm suring", "Plastik kanyula ham vena ichiga kirishi uchun."],
      ["Kanyulani ignadan venaga sirpantirib kiriting, igna esa joyida qoladi", "Igna bilan vena devorini teshib yubormaslik."],
      ["Jgutni yeching, venani kateter uchidan yuqorida bosib, ignani chiqaring", "Qon oqib chiqmasligi uchun."],
      ["Tiqin yoki infuziya tizimini ulab, 0,9% NaCl bilan yuving", "O‘tkazuvchanlikni tekshirish: shish va og‘riq bo‘lmasligi kerak."],
      ["Steril plastir bilan mahkamlang, sana va vaqtni yozing", "Kateter joyini kuzatish va o‘z vaqtida almashtirish."]
    ],
    mistakes: ["Jgutni yechmasdan ignani chiqarish", "Ignani kanyulaga qayta kiritish (kateter kesilib ketishi mumkin)", "Antiseptik qurishini kutmaslik"]
  },
  {
    id: "yor",
    title: "Yurak-o‘pka reanimatsiyasi (kattalar, BLS)",
    cat: "Shoshilinch",
    time: "Darhol",
    goal: "Yurak to‘xtaganda miya va yurakka qon oqimini tiklash. Har bir daqiqa kechikish yashash ehtimolini sezilarli kamaytiradi.",
    tools: ["Qattiq tekis yuza", "Avtomatik tashqi defibrillyator (AED), bo‘lsa", "Nafas uchun niqob, bo‘lsa"],
    steps: [
      ["Xavfsizlikni tekshiring: o‘zingiz, atrofdagilar va bemor uchun", "Qutqaruvchi ikkinchi jabrlanuvchiga aylanmasligi kerak."],
      ["Yelkasidan silkitib, baland ovozda chaqiring: «Sizga nima bo‘ldi?»", "Hushini tekshirish."],
      ["Yordamga chaqiring, 103 ga qo‘ng‘iroq qildiring va AED olib kelishni so‘rang", "Erta chaqiruv va erta defibrillyatsiya — yashash zanjirining asosi."],
      ["Nafas yo‘lini oching (boshni orqaga egib, iyakni ko‘taring) va 10 soniyagacha nafasni tekshiring", "Agonal (vaqti-vaqti bilan xirillash) nafas — normal nafas emas."],
      ["Qo‘llarni to‘sh suyagining pastki yarmiga, ko‘krak markaziga qo‘ying", "Yurakni to‘sh va umurtqa orasida siqish uchun eng samarali nuqta."],
      ["Daqiqasiga 100–120 marta, 5–6 sm chuqurlikda tik qo‘llar bilan bosing", "Ko‘krak har gal to‘liq qaytishi kerak — yurak qon bilan to‘ladi."],
      ["30 ta bosishdan keyin 2 ta sun’iy nafas bering (har biri ~1 soniya)", "30:2 nisbati; o‘rgatilmagan bo‘lsangiz, faqat uzluksiz bosing."],
      ["AED kelishi bilan uni yoqing va ovozli ko‘rsatmalarga amal qiling", "Shokdan oldin hech kim bemorga tegmasligi kerak."],
      ["Shokdan keyin darhol bosishni davom ettiring; to‘xtashlarni 10 soniyadan kam qiling", "Uzilishlar koronar perfuziya bosimini pasaytiradi."],
      ["Tez yordam kelguncha yoki bemor nafas olguncha davom eting", "Bemor nafas olsa — tiklanish holatiga yotqizing."]
    ],
    mistakes: ["Puls qidirishga 10 soniyadan ko‘p vaqt sarflash", "Juda yuza yoki juda sekin bosish", "Bosishlar orasida ko‘krakni to‘liq qo‘yib yubormaslik"]
  },
  {
    id: "geymlix",
    title: "Nafas yo‘liga yot jism tushganda (Geymlix usuli)",
    cat: "Shoshilinch",
    time: "Darhol",
    goal: "Hushidagi katta odamda nafas yo‘lini to‘sib qo‘ygan yot jismni chiqarish.",
    tools: ["Maxsus jihoz kerak emas"],
    steps: [
      ["So‘rang: «Bo‘g‘ilyapsizmi?» Gapira olmasa, yo‘tala olmasa — og‘ir obstruksiya", "Samarali yo‘tal bo‘lsa, faqat yo‘talishga undash kifoya."],
      ["Bemorning yon tomoniga, sal orqaroqqa turing va uni oldinga egdiring", "Jism tashqariga, og‘izga qarab chiqishi uchun."],
      ["Kurak suyaklari orasiga kaft asosi bilan 5 marta keskin uring", "Birinchi bosqich — orqaga zarbalar."],
      ["Natija bo‘lmasa, orqasiga o‘tib, qo‘llaringizni bemor beliga o‘rang", "Qorin turtkilariga tayyorgarlik."],
      ["Mushtni kindik bilan to‘sh suyagi uchi orasiga qo‘ying va ikkinchi qo‘l bilan ushlang", "To‘sh xanjarsimon o‘simtasini bosmaslik kerak."],
      ["Ichkariga va yuqoriga 5 marta keskin torting", "Diafragma ko‘tarilib, havo bosimi jismni itarib chiqaradi."],
      ["Jism chiqquncha 5 zarba va 5 turtkini almashtirib takrorlang", "Ikki usulni birga qo‘llash samaraliroq."],
      ["Bemor hushini yo‘qotsa — 103 ni chaqiring va YO‘R boshlang", "Ko‘krakni bosish ham jismni siljitishi mumkin."]
    ],
    mistakes: ["Yaxshi yo‘talayotgan bemorga zarba berish", "Mushtni to‘sh suyagi ustiga qo‘yish", "Homilador va semiz bemorda qorin turtkisi qilish (ularga ko‘krak turtkisi qilinadi)"]
  },
  {
    id: "ekg",
    title: "12 tarmoqli EKG yozish",
    cat: "Diagnostika",
    time: "10 daqiqa",
    goal: "Elektrodlarni to‘g‘ri joylashtirib, sifatli 12 tarmoqli elektrokardiogramma yozish.",
    tools: ["Elektrokardiograf", "10 ta elektrod", "Elektrod geli yoki bir martalik elektrodlar", "Spirtli salfetka"],
    steps: [
      ["Bemorni tanishtiring, roziligini oling, ko‘krak va oyoq-qo‘llarini ochishni so‘rang", "Elektrodlar teriga to‘g‘ridan-to‘g‘ri tegishi kerak."],
      ["Bemorni chalqancha yotqizing, tinch nafas olishini va qimirlamasligini so‘rang", "Mushak titrashi EKGda shovqin beradi."],
      ["Oyoq-qo‘l elektrodlarini taqing: qizil — o‘ng qo‘l, sariq — chap qo‘l, yashil — chap oyoq, qora — o‘ng oyoq", "Rang tartibi aralashsa, tishlar noto‘g‘ri yo‘nalishda chiqadi."],
      ["V1 — to‘sh suyagining o‘ng chetida, 4-qovurg‘alararo oraliqda", "Ko‘krak elektrodlari uchun birinchi tayanch nuqta."],
      ["V2 — to‘sh suyagining chap chetida, 4-qovurg‘alararo oraliqda", "V1 ga simmetrik."],
      ["V4 — 5-qovurg‘alararo oraliqda, o‘mrov o‘rta chizig‘i bo‘ylab", "V3 ni joylashtirishdan oldin V4 topiladi."],
      ["V3 — V2 va V4 ning o‘rtasida", "Oldingi devorni ko‘rsatadi."],
      ["V5 — oldingi qo‘ltiq osti chizig‘ida, V6 — o‘rta qo‘ltiq osti chizig‘ida (V4 darajasida)", "Chap qorinchaning yon devorini ko‘rsatadi."],
      ["Tezlik 25 mm/s, kuchaytirish 10 mm/mV ekanini tekshirib, yozuvni boshlang", "Standart sozlama — tahlil qilishda xato bo‘lmasligi uchun."],
      ["Lentaga bemorning ism-familiyasi, sana va vaqtni yozing, elektrodlarni yeching", "Hujjat qonuniy va keyingi solishtirish uchun kerak."]
    ],
    mistakes: ["V1–V2 ni 2-3-qovurg‘alararo oraliqqa juda baland qo‘yish", "Qo‘l elektrodlarini almashtirib qo‘yish", "Bemor gapirib yoki qimirlab turganda yozish"]
  },
  {
    id: "glyukometr",
    title: "Glyukometr bilan qandni o‘lchash",
    cat: "Diagnostika",
    time: "3 daqiqa",
    goal: "Kapillyar qondagi glyukoza miqdorini aniqlash. Och qoringa me’yor: 3,3–5,5 mmol/l.",
    tools: ["Glyukometr", "Test-poloska", "Lanset", "Spirtli salfetka va quruq paxta", "Qo‘lqop"],
    steps: [
      ["Bemorni identifikatsiya qiling, qo‘lni tozalang va qo‘lqop kiying", "Qon bilan ishlashda infeksiya xavfsizligi."],
      ["Test-poloskaning yaroqlilik muddatini tekshirib, glyukometrga joylang", "Muddati o‘tgan poloska xato natija beradi."],
      ["Barmoq uchining yon tomonini tanlang (4- yoki 3-barmoq)", "Yon tomonda og‘riq retseptorlari kamroq."],
      ["Terini spirt bilan arting va to‘liq qurishini kuting", "Spirt qoni bilan aralashsa, natija o‘zgaradi."],
      ["Lanset bilan teshing va birinchi tomchini quruq paxta bilan arting", "Birinchi tomchida to‘qima suyuqligi bo‘ladi."],
      ["Ikkinchi tomchini poloskaga tekkizing (barmoqni qattiq siqmang)", "Siqish qonni to‘qima suyuqligi bilan suyultiradi."],
      ["Teshilgan joyga quruq paxta qo‘ying", "Qon to‘xtashi uchun."],
      ["Natijani o‘qing, bemorga ayting va hujjatga yozing", "Gipoglikemiya xavfi (<3,9 mmol/l) bo‘lsa — darhol 15–20 g tez so‘riladigan uglevod bering."]
    ],
    mistakes: ["Spirt qurimasdan teshish", "Barmoqni qattiq siqib qon chiqarish", "Barmoq yostiqchasining o‘rtasini teshish"]
  },
  {
    id: "abcde",
    title: "Og‘ir bemorni ABCDE bo‘yicha baholash",
    cat: "Shoshilinch",
    time: "3–5 daqiqa",
    goal: "Hayotga xavf soladigan holatlarni muhimlik tartibida aniqlash va darhol bartaraf etish.",
    tools: ["Pulsoksimetr", "Tonometr", "Fonendoskop", "Glyukometr", "Termometr", "Fonar"],
    steps: [
      ["Xavfsizlikni tekshiring, qo‘lqop kiying va bemorga murojaat qiling", "Bemor normal gapirsa — nafas yo‘li ochiq va miya perfuziyasi yetarli."],
      ["A (Airway) — nafas yo‘li: xirillash, stridor, yot jism bormi? Zarur bo‘lsa boshni egib, iyakni ko‘taring", "Nafas yo‘li berk bo‘lsa, boshqa hamma narsa ikkinchi darajali."],
      ["B (Breathing) — nafas: soni, SpO₂, ko‘krak harakati, auskultatsiya. Kerak bo‘lsa kislorod bering", "Nafas soni >25 yoki SpO₂ <94% — og‘ir holat belgisi."],
      ["C (Circulation) — qon aylanishi: puls, AQB, kapillyar to‘lish vaqti (<2 soniya), teri rangi; vena yo‘lini oching", "Shok belgilarini erta aniqlash."],
      ["D (Disability) — nevrologik holat: AVPU yoki Glazgo shkalasi, qorachiqlar, qondagi glyukoza", "Hushning o‘zgarishi gipoglikemiya bilan ham bog‘liq bo‘lishi mumkin."],
      ["E (Exposure) — bemorni to‘liq ko‘zdan kechiring: toshma, qon ketish, jarohat, harorat", "Yashirin sabablarni topish; tanani sovqotishdan saqlang."],
      ["Har bir bosqichda topilgan muammoni darhol hal qiling, keyin keyingisiga o‘ting", "«Topdingmi — tuzat» tamoyili."],
      ["Holatni qayta baholang, yordam chaqiring va SBAR bo‘yicha ma’lumot bering", "Bemor holati tez o‘zgarishi mumkin."]
    ],
    mistakes: ["Tartibni buzish (masalan, A hal qilinmasdan C ga o‘tish)", "Glyukozani tekshirishni unutish", "Qayta baholamaslik"]
  },
  {
    id: "qon-toxtatish",
    title: "Tashqi qon ketishni to‘xtatish",
    cat: "Shoshilinch",
    time: "Darhol",
    goal: "Kuchli tashqi qon ketishni to‘xtatib, gemorragik shokning oldini olish.",
    tools: ["Qo‘lqop", "Steril bint yoki toza mato", "Turniket (jgut)", "Marker yoki ruchka"],
    steps: [
      ["Xavfsizlikni ta’minlang va qo‘lqop kiying", "Qon orqali yuqadigan infeksiyalardan himoya."],
      ["103 ni chaqiring yoki chaqirtiring", "Kuchli qon ketishda tibbiy yordam zarur."],
      ["Yarani steril bint bilan qattiq bevosita bosing", "Bevosita bosish ko‘pchilik qon ketishlarini to‘xtatadi."],
      ["Bint qonga to‘ysa, olib tashlamang — ustidan yangisini qo‘yib bosishni davom ettiring", "Olib tashlansa, hosil bo‘lgan qon laxtasi buziladi."],
      ["Bosuvchi bog‘lam qo‘ying", "Qo‘lni bo‘shatib, bosimni saqlab qolish uchun."],
      ["Oyoq-qo‘ldan hayotga xavfli qon ketsa, turniketni yaradan 5–7 sm yuqoriga qo‘ying", "Bosish yordam bermaganda yoki pulsatsiyali kuchli qon ketishda."],
      ["Qon to‘xtaguncha turniketni qattiq torting va qo‘yilgan vaqtni yozib qo‘ying", "Vaqt to‘qimalar ishemiyasini nazorat qilish uchun muhim."],
      ["Bemorni yotqizing, issiq o‘rang va shok belgilarini kuzating", "Sovuq ter, tez puls, rangparlik — shok belgilari."]
    ],
    mistakes: ["Qonga to‘ygan bintni olib tashlash", "Turniketni bo‘sh qo‘yish (venoz qon ketishni kuchaytiradi)", "Turniket vaqtini yozmaslik"]
  }
];
