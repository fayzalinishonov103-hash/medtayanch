/* MedTayanch — 30 ta muolajaning 3D ssenariysi (js/amal3d.js uchun).
   sahna: qol | gavda | bosh | chanoq | oyoq;  ich: ko‘rinadigan ichki qismlar;  teri: shaffoflik
   kam: [kamera yo‘nalishi, masofa, nuqta];  qadam: practice3d_data.js dagi 4 qadam bilan bir tartibda
   ctl: { kesim } — teri kesimida igna burchagi, yoki { boshi, set(S, qiymat) → izoh } */
(() => {
const F = [0, 0.05, 1], B = [0, 0.05, -1], LF = [0.75, 0.15, 1], LB = [0.7, 0.1, -1], SD = [1, 0.08, 0.15];
const UP = [0, 0, 1], DN = [0, 0, -1];
const VEN = { "v.cephalica": [0x3e6ef0, 1.9], "v.basilica": [0x3e6ef0, 1.9], "v.mediana": [0x3e6ef0, 2.3] }, ART = { "a.brachialis": [0xd8343f, 2.2], "a.radialis": [0xd8343f, 1.8] };
const QOLICH = "humerus|radius|ulna|clavicle|scapula|metacarpal|phalanx|scaphoid|lunate|triquetral|pisiform|trapezi|capitate|hamate";
const GAV = "rib$|costal|vertebra|sacrum|hip bone|clavicle|scapula|manubrium|sternum|xiphoid";
const KALLA = "bone$|ethmoid|maxilla|mandible|vomer|concha|atlas|axis|vertebra|tooth";
const iv = (a) => async (S) => { await S.put("sh", "shpris", { at: a, th: 25, d: 30, tan: DN }, 700, { v: 0.05, c: 0xb01f2e }); await S.mv("sh", { d: -22 }, 900); await S.plunge("sh", 0.35, 700); };

window.AMAL3D = {
"im-gluteal": { sahna: "chanoq", ich: "hip bone|sacrum|femur|gluteus|piriformis|lumbar", teri: 1, yol: { "n.ischiadicus": [0xf2d14b, 5] }, kam: [LB, 760, "uoq"], ctl: { kesim: { uz: 38, dori: 0x8fd6a8 } },
  qadam: [
    async (S) => { await S.skin(0.35); S.say("Quymich nervi", [66, -10, 800, 0, 1, 0]); await S.glow("ischiadicus"); S.say("Yuqori-tashqi kvadrant", "uoq"); await S.ring("uoq", 0x059669, 26); await S.wait(500); S.hush(); await S.skin(1); },
    async (S) => { await S.cam(LB, 480, "uoq"); await S.swab("uoq"); },
    async (S) => { await S.put("sh", "shpris", { at: "uoq", th: 90, d: 45 }, 700, { c: 0x8fd6a8 }); await S.mv("sh", { d: -34 }, 350); },
    async (S) => { if (!S.tools.sh) await S.put("sh", "shpris", { at: "uoq", th: 90, d: -34 }, 500, { c: 0x8fd6a8 }); await S.plunge("sh", 1.12, 600); S.say("Shprisda qon yo‘q", "uoq"); await S.wait(700); S.hush(); await S.plunge("sh", 0, 2000); await S.out("sh"); await S.put("sal", "salfetka", { at: "uoq" }, 400); }] },
"im-deltoid": { sahna: "qol", ich: QOLICH + "|deltoid|biceps", teri: 1, kam: [SD, 680, [235, -60, 1230]], ctl: { kesim: { uz: 36, dori: 0xf3c969 } },
  qadam: [
    async (S) => { await S.skin(0.3); await S.glow("scapula"); S.say("Akromion", "acromion"); await S.ring("acromion"); S.say("2–3 barmoq pastda", "deltoid-mid"); await S.ring("deltoid-mid", 0x059669, 18); await S.wait(400); S.hush(); await S.skin(1); },
    async (S) => { S.addBend("tirsak", { o: "z", a: 1070, b: 1000, c: [225, -75, 1035] }); await S.cam([0.9, 0.05, 0.6], 900, "radial-groove"); await S.bendTo("tirsak", -35, 1100); await S.cam([1, 0.12, 0.8], 520, "deltoid-mid"); await S.swab("deltoid-mid"); },
    async (S) => { await S.put("sh", "shpris", { at: "deltoid-mid", th: 90, d: 40 }, 700, { c: 0xf3c969, igna: 32, k: 0.75 }); await S.mv("sh", { d: -26 }, 350); },
    async (S) => { if (!S.tools.sh) await S.put("sh", "shpris", { at: "deltoid-mid", th: 90, d: -26 }, 500, { c: 0xf3c969, igna: 32, k: 0.75 }); await S.plunge("sh", 0, 1800); await S.out("sh"); await S.put("sal", "salfetka", { at: "deltoid-mid" }, 400); }] },
"iv-cubital": { sahna: "qol", ich: QOLICH, teri: 0.5, yol: { ...VEN, ...ART }, kam: [F, 420, "med-cub"], ctl: { kesim: { uz: 33, vena: 1, dori: 0xb01f2e } },
  qadam: [
    async (S) => { await S.band("jgut", 1130, 16, 0xc2662d); await S.sq("jgut", 0.92); await S.glow("^v\\."); },
    async (S) => { await S.cam(F, 420, "med-cub"); await S.put("qol", "kaft", { at: "med-cub", tan: [0.5, 0, -1], roll: 0 }, 700, { uch: true }); await S.press("med-cub", 5, 2, { r: 18, dp: 30, ms: 700 }); await S.out("qol"); await S.swab("med-cub"); },
    async (S) => { await S.cam([0.6, 0.1, 1], 420, "med-cub"); await iv("med-cub")(S); },
    async (S) => { if (!S.tools.sh) await iv("med-cub")(S); if (S.tools.jgut) { await S.sq("jgut", 1.6, 500); S.drop("jgut"); } S.say("Jgut yechildi", [205, -118, 1130, 0, -1, 0]); await S.wait(500); S.hush(); await S.plunge("sh", 0, 2200); await S.out("sh"); await S.put("sal", "salfetka", { at: "med-cub" }, 400); }] },
"sc-abdomen": { sahna: "gavda", ich: GAV, teri: 1, kam: [LF, 480, [40, -190, 990]], nom: { "sc-fat": "Kindikdan 5 sm chetda, qorin terisi", "umbilicus-ring": "Kindik yonida (2 sm ichida)", "deep-muscle": "Qovurg‘a ravog‘i ustida" }, hint: { "deep-muscle": "Noto‘g‘ri: bu yerda yog‘ qatlami yupqa, igna suyak yoki mushakka tegadi." }, ctl: { kesim: { uz: 20, dori: 0xbfe6f5 } },
  qadam: [
    async (S) => { await S.cam(LF, 260, "sc-fat"); S.say("Teri burmasi", "sc-fat"); S.addPress("burma", "sc-fat", 24, 40); await S.tween((e) => S.setDef("burma", -13 * e), 900); await S.wait(300); S.hush(); },
    async (S) => { if (!S.def.burma) { S.addPress("burma", "sc-fat", 24, 40); S.setDef("burma", -13); } await S.put("sh", "shpris", { at: "sc-fat", th: 45, d: 26, tan: UP }, 800, { igna: 16, k: 0.55 }); S.say("45°", "sc-fat"); await S.wait(600); S.hush(); },
    async (S) => { if (!S.tools.sh) await S.put("sh", "shpris", { at: "sc-fat", th: 45, d: 26, tan: UP }, 600, { igna: 16, k: 0.55 }); await S.mv("sh", { d: -13 }, 400); await S.plunge("sh", 0, 1800); },
    async (S) => { await S.count(10, 0, (v) => `Kuting: ${Math.ceil(v)} s`, 2000); S.hud(""); await S.out("sh"); if (S.def.burma) await S.tween((e) => S.setDef("burma", -13 * (1 - e)), 400); S.say("Uqalamang", "sc-fat"); await S.wait(700); S.hush(); }] },
"id-mantoux": { sahna: "qol", ich: QOLICH, teri: 1, yol: VEN, kam: [F, 640, "dermis-mid"], nom: { "subcutis-deep": "Tirsak bukilishi (venalar ustida)" }, hint: { "subcutis-deep": "Noto‘g‘ri: bu yerda yirik venalar bor, papulani baholash qiyin." }, ctl: { kesim: { uz: 20, dori: 0xeef6f8 } },
  qadam: [
    async (S) => { S.say("O‘rta uchlik", "dermis-mid"); await S.ring("dermis-mid", 0x059669, 16); S.hush(); await S.swab("dermis-mid"); },
    async (S) => { await S.cam([0.9, 0.05, 0.6], 210, "dermis-mid"); await S.put("sh", "shpris", { at: "dermis-mid", th: 12, d: 24 }, 800, { igna: 14, k: 0.45, c: 0xeef6f8 }); S.say("10°", "dermis-mid"); await S.wait(500); S.hush(); },
    async (S) => { if (!S.tools.sh) await S.put("sh", "shpris", { at: "dermis-mid", th: 12, d: 24 }, 600, { igna: 14, k: 0.45, c: 0xeef6f8 }); await S.mv("sh", { d: -4 }, 700); },
    async (S) => { const g = S.make("shar", { r: 6, c: 0xf8ece0, op: 1 }); S.tools.pap = { g, s: { at: "dermis-mid", d: -4.5 } }; S.place(S.tools.pap); const p = S.plunge("sh", 0, 1600); await S.tween((e) => { g.scale.setScalar(0.05 + e * 0.95); S.place(S.tools.pap); }, 1600); await p; S.say("Papula", "dermis-mid"); await S.out("sh"); await S.wait(400); S.hush(); }] },
"iv-cannula": { sahna: "qol", ich: QOLICH, teri: 0.5, yol: { ...VEN, ...ART }, kam: [F, 640, "cephalic-vein"], ctl: { kesim: { uz: 33, vena: 1, dori: 0xb01f2e } },
  qadam: [
    async (S) => { await S.band("jgut", 1010, 16, 0xc2662d); await S.sq("jgut", 0.92); await S.glow("cephalica"); await S.ring("cephalic-vein", 0x059669, 12); await S.swab("cephalic-vein"); },
    async (S) => { await S.cam([0.9, 0.1, 0.8], 330, "cephalic-vein"); await S.put("kan", "kanula", { at: "cephalic-vein", th: 20, d: 24 }, 700); await S.mv("kan", { d: -6 }, 700); S.say("Kamerada qon", "cephalic-vein"); const st = S.tools.kan.g.userData.st; st.children[1].material.color.setHex(0xb01f2e); await S.mv("kan", { th: 10 }, 600); S.hush(); },
    async (S) => { if (!S.tools.kan) await S.put("kan", "kanula", { at: "cephalic-vein", th: 10, d: -6 }, 500); const u = S.tools.kan.g.userData, a = u.pl.position.y; await S.tween((e) => { u.pl.position.y = a - 30 * e; }, 1200); },
    async (S) => { if (!S.tools.kan) await S.put("kan", "kanula", { at: "cephalic-vein", th: 10, d: -30 }, 500); if (S.tools.jgut) { await S.sq("jgut", 1.6, 400); S.drop("jgut"); } const u = S.tools.kan.g.userData; await S.tween((e) => { u.st.position.y = 130 * e; }, 900); u.st.visible = false; await S.put("pl", "plastir", { at: [259, -112, 918, 0, -1, 0], d: 6 }, 600); }] },

"bp-measure": { sahna: "qol", ich: QOLICH, teri: 0.75, yol: ART, kam: [F, 760, "brachial-fossa"],
  ctl: { async boshi(S) { await S.band("manj", 1150, 105, 0x24557a, 1, 5); await S.put("st", "steto", { at: "brachial-fossa", d: 1 }, 1); }, set(S, v) { const t = S.tools.manj; if (t) t.g.scale.set(1 + v / 1500, 1, 1 + v / 1500); S.hud(`${v} mm sim. ust.`); return v < 80 ? "Manjeta bo‘sh, arteriya ochiq." : v < 120 ? "Arteriya qisman qisilgan." : "Bilak pulsi yo‘qoldi, zaxira bosim qo‘shing."; } },
  qadam: [
    async (S) => { await S.band("manj", 1150, 105, 0x24557a, 900, 5); S.say("Tirsakdan 2–3 sm yuqori", [205, -122, 1096, 0, -1, 0]); await S.wait(900); S.hush(); },
    async (S) => { S.nuq.rad = [268, -128, 830, 0, -1, 0]; await S.cam(F, 700, [235, -100, 960]); await S.put("qol", "kaft", { at: "rad", tan: [1, 0, -0.5] }, 600, { uch: true }); const m = S.tools.manj; await S.tween((e) => { S.hud(`${Math.round(150 * e)} mm sim. ust.`); if (m) m.g.scale.set(1 + 0.1 * e, 1, 1 + 0.1 * e); }, 2000, (k) => k); await S.out("qol"); },
    async (S) => { await S.cam(F, 480, "brachial-fossa"); await S.put("st", "steto", { at: "brachial-fossa", d: 1 }, 800); await S.glow("brachialis"); },
    async (S) => { const m = S.tools.manj, down = (a, b, ms) => S.tween((e) => { const v = a + (b - a) * e; S.hud(`${Math.round(v)} mm sim. ust.`); if (m) m.g.scale.set(1 + v / 1500, 1, 1 + v / 1500); }, ms, (k) => k); await down(150, 120, 1500); S.say("Birinchi tovush: sistolik 120", "brachial-fossa"); S.ton("yurak", 3); await S.wait(700); S.hush(); await down(120, 80, 2200); S.say("Tovush yo‘qoldi: diastolik 80", "brachial-fossa"); await S.wait(1000); S.hush(); await down(80, 0, 700); S.hud("120 / 80"); }] },
"temp-measure": { sahna: "gavda", teri: 1, kam: [[0.45, 0.1, 1], 760, [120, -120, 1290]],
  ctl: { async boshi(S) { await S.put("t", "termometr", { at: "axilla-pt", th: 42, d: -26, tan: [0.2, -1, 0.7] }, 1); }, set(S, v) { const T = 36.6 - 2.6 * Math.exp(-v / 1.8); S.tools.t && S.tools.t.g.userData.set((T - 33) / 5); S.hud(`${v} daq · ${T.toFixed(1)} °C`); S.wake(); return v < 5 ? "Ko‘rsatkich hali ko‘tarilyapti." : "Ko‘rsatkich barqarorlashdi."; } },
  qadam: [
    async (S) => { S.nuq.old = [90, -330, 1330, 0, -1, 0]; await S.put("t", "termometr", { at: "old", th: 90, d: 0, tan: UP }, 500); for (let i = 0; i < 3; i++) await S.mv("t", { th: i % 2 ? 90 : 40 }, 230); S.hud("35 °C dan past"); await S.wait(400); },
    async (S) => { await S.put("sal", "salfetka", { at: "axilla-pt", tan: [0, -1, 0] }, 400); await S.wait(300); await S.out("sal", 300); if (!S.tools.t) await S.put("t", "termometr", { at: "axilla-pt", th: 42, d: 40, tan: [0.2, -1, 0.7] }, 400); S.tools.t.s.tan = [0.2, -1, 0.7]; await S.mv("t", { at: "axilla-pt", th: 42, d: -26 }, 1000); },
    async (S) => { if (!S.tools.t) await S.put("t", "termometr", { at: "axilla-pt", th: 42, d: -26, tan: [0.2, -1, 0.7] }, 400); S.say("Qo‘l tanaga zich", [215, -110, 1180, 0, -1, 0]); await S.count(0, 10, (v) => `${Math.round(v)} daqiqa`, 1800); S.hush(); },
    async (S) => { if (S.tools.t) await S.tween((e) => S.tools.t && S.tools.t.g.userData.set(0.72 * e), 1200); S.hud("36,6 °C — norma"); await S.wait(500); }] },
"pulse-radial": { sahna: "qol", ich: QOLICH, teri: 0.6, yol: ART, kam: [F, 480, "radial-pt"], nom: { "thumb-pt": "Kaft o‘rtasi" }, hint: { "thumb-pt": "Noto‘g‘ri: kaftda arteriya chuqur yotadi. Pulsni bosh barmoq bilan ham paypaslamang — o‘z pulsingizni sezasiz." },
  ctl: { async boshi(S) { await S.put("q", "kaft", { at: "radial-pt", tan: [1, 0, -0.45], d: 8 }, 1, { uch: true }); S.addPress("b", "radial-pt", 16, 40); }, set(S, v) { S.setDef("b", v * 1.1); if (S.tools.q) S.tools.q.s.d = 1; return v < 4 ? "Juda yengil: puls sezilmaydi." : v > 7 ? "Juda qattiq: arteriya yopilib qoldi." : "Puls aniq seziladi."; } },
  qadam: [
    async (S) => { await S.glow("radialis"); S.say("Bilak arteriyasi", "radial-pt"); await S.ring("radial-pt", 0x059669, 11); S.hush(); },
    async (S) => { await S.put("q", "kaft", { at: "radial-pt", tan: [1, 0, -0.45] }, 800, { uch: true }); await S.press("radial-pt", 5, 2, { r: 16, dp: 40, ms: 700 }); },
    async (S) => { S.say("Ikkala qo‘lda bir xilmi?", "radial-pt"); await S.wait(1000); S.hush(); },
    async (S) => { S.ton("tik", 4); for (let i = 1; i < 5; i++) { S.hud(`${i * 15} s · ${i * 18} zarba`); await S.press("radial-pt", -2.5, 1, { r: 10, dp: 30, ms: 420 }); await S.wait(200); } S.hud("72 zarba/daq — norma"); }] },
"pulse-oximetry": { sahna: "qol", ich: QOLICH, teri: 1, kam: [[0.5, 0.1, -1], 300, "index-finger"], nom: { "index-finger": "Ko‘rsatkich barmoq uchi (tirnoq tomon)" },
  ctl: { async boshi(S) { await S.put("o", "oksi", { at: "index-finger", d: 2, sh: 60 }, 1); }, set(S, v) { const t = S.tools.o; if (t) { t.s.sh = 62 - v * 0.62; S.place(t); } S.hud(v < 80 ? "SpO₂ — —" : "SpO₂ 98%"); S.wake(); return v < 80 ? "Barmoq datchik nuriga yetmagan." : "Barmoq oxirigacha kirdi."; } },
  qadam: [
    async (S) => { S.say("Lak olingan, qo‘l iliq", "index-finger"); await S.put("sal", "salfetka", { at: "index-finger" }, 400); await S.wait(500); await S.out("sal", 300); S.hush(); },
    async (S) => { await S.put("o", "oksi", { at: "index-finger", d: 2, sh: 60 }, 500); await S.mv("o", { sh: 0 }, 900); },
    async (S) => { if (!S.tools.o) await S.put("o", "oksi", { at: "index-finger", d: 2 }, 500); S.ton("tik", 4); await S.count(15, 0, (v) => `Kuting: ${Math.ceil(v)} s`, 1800); },
    async (S) => { await S.count(90, 98, (v) => `SpO₂ ${Math.round(v)}%`, 900); S.hud("SpO₂ 98% · puls 72"); }] },
"ecg-leads": { sahna: "gavda", ich: GAV + "|heart", teri: 0.6, kam: [F, 1150, [0, -150, 1130]],
  ctl: { async boshi(S) { S.nuq.sur = [72, -215, 1260, 0.1, -1, 0]; await S.put("e", "elektrod", { at: "sur" }, 1, { c: 0x8a4fc7 }); S.setCam([F, 700, "v4-pt"], 0); }, set(S, v) { const z = 1180 + (5 - v) * 27, x = 72, y = [0, 0, -206, -216, -222, -222, -212, -205][v] || -210; S.nuq.sur = [x, y, z, 0.12, -1, 0.05]; const t = S.tools.e; if (t) { t.s.at = "sur"; S.place(t); } S.wake(); return `Elektrod ${v}-qovurg‘alararo oraliqda.`; } },
  qadam: [
    async (S) => { await S.put("rq", "elektrod", { at: "rq" }, 450, { c: 0xd62839 }); S.say("O‘ng qo‘l: qizil", "rq"); await S.put("lq", "elektrod", { at: "lq" }, 450, { c: 0xf2c230 }); S.say("Chap qo‘l: sariq", "lq"); S.nuq.ro = [-95, -140, 670, 0, -1, 0]; S.nuq.lo = [95, -140, 670, 0, -1, 0]; await S.put("lo", "elektrod", { at: "lo" }, 450, { c: 0x2f9e44 }); S.say("Chap oyoq: yashil", "lo"); await S.put("ro", "elektrod", { at: "ro" }, 450, { c: 0x222222 }); S.say("O‘ng oyoq: qora", "ro"); await S.wait(1300); S.hush(); },
    async (S) => { await S.cam(F, 640, "v2"); await S.put("v1", "elektrod", { at: "v1" }, 500, { c: 0xd62839 }); S.say("V1", "v1"); await S.put("v2", "elektrod", { at: "v2" }, 500, { c: 0xf2c230 }); S.say("V2", "v2"); await S.wait(500); },
    async (S) => { for (const [k, c] of [["v4-pt", 0x8a5a2b], ["v3", 0x2f9e44], ["v5", 0x222222], ["v6", 0x8a4fc7]]) { await S.put(k, "elektrod", { at: k }, 450, { c }); S.say(k.slice(0, 2).toUpperCase(), k); } await S.cam([0.7, 0.05, 1], 700, "v4-pt"); await S.wait(300); },
    async (S) => { S.hush(); S.hud("25 mm/s · 10 mm/mV — yozilmoqda"); await S.glow("heart"); S.ton("tik", 4); await S.wait(1600); S.hud("EKG yozildi"); }] },
"glucometer": { sahna: "qol", ich: QOLICH, teri: 1, kam: [[0.6, 0.05, 1], 150, "finger-center"],
  ctl: { async boshi(S) { await S.put("l", "lanset", { at: "finger-side", d: 14 }, 1); }, set(S, v) { if (S.tools.l) { S.tools.l.s.d = 6 - v * 1.6; S.place(S.tools.l); } S.wake(); return v < 2 ? "Juda yuza: qon chiqmaydi." : v > 4 ? "Juda chuqur: ortiqcha og‘riq." : "Chuqurlik yetarli."; } },
  qadam: [
    async (S) => { await S.drops("finger-center", 8, 0x6cc5e8, { ms: 1300 }); await S.put("s", "salfetka", { at: "finger-center" }, 400); await S.wait(300); await S.out("s", 300); },
    async (S) => { await S.put("l", "lanset", { at: "finger-side", d: 12 }, 700); await S.mv("l", { d: -2.5 }, 160); await S.mv("l", { d: 14 }, 260); await S.out("l", 400); },
    async (S) => { await S.put("t1", "shar", { at: "finger-side", d: 1.5 }, 400, { r: 2.6, c: 0xb01f2e, op: 1 }); await S.put("p", "paxta", { at: "finger-side" }, 500); S.drop("t1"); await S.out("p", 400); await S.put("t2", "shar", { at: "finger-side", d: 1.5 }, 400, { r: 2.8, c: 0xb01f2e, op: 1 }); await S.put("g", "glyuko", { at: "finger-side", d: 3, tan: [0, -1, 0], sh: 8 }, 800); S.drop("t2"); },
    async (S) => { await S.cam([0.8, 0.3, 1], 420, "finger-side"); await S.count(5, 0, (v) => `${Math.ceil(v)} s`, 1300); S.hud("5,1 mmol/l — norma"); }] },

"ausc-heart-3d": { sahna: "gavda", ich: GAV + "|heart", teri: 0.55, kam: [F, 760, [10, -200, 1215]],
  ctl: { async boshi(S) { await S.put("st", "steto", { at: "mitral-3d", d: 1 }, 1); S.addPress("n", [0, -150, 1200, 0, -1, 0], 150, 260); }, set(S, v) { S.setDef("n", -v * 0.09); return v < 50 ? "Nafas chiqarilgan: yurak ko‘krak devoriga yaqin." : "Nafas olingan: o‘ng yurak shovqini kuchayadi."; } },
  qadam: [
    async (S) => { await S.glow("heart"); await S.put("st", "steto", { at: "aortic-3d", d: 1 }, 800); S.say("Aorta", "aortic-3d"); S.ton("yurak", 2); await S.wait(1200); },
    async (S) => { S.hush(); if (!S.tools.st) await S.put("st", "steto", { at: "pulm", d: 1 }, 600); await S.mv("st", { at: "pulm" }, 700); S.say("O‘pka klapani", "pulm"); S.ton("yurak", 1); await S.wait(800); S.hush(); await S.mv("st", { at: "erb" }, 600); S.say("Erb–Botkin", "erb"); await S.wait(800); },
    async (S) => { S.hush(); if (!S.tools.st) await S.put("st", "steto", { at: "tri", d: 1 }, 600); await S.mv("st", { at: "tri" }, 700); S.say("Uch tavaqali", "tri"); S.ton("yurak", 2); await S.wait(1200); },
    async (S) => { S.hush(); if (!S.tools.st) await S.put("st", "steto", { at: "mitral-3d", d: 1 }, 600); await S.mv("st", { at: "mitral-3d" }, 800); S.say("Mitral: yurak cho‘qqisi", "mitral-3d"); S.ton("yurak", 3); await S.wait(1700); S.hush(); }] },
"ausc-lung-3d": { sahna: "gavda", ich: GAV + "|lobe of lung|trachea", teri: 0.4, kam: [F, 960, [0, -180, 1240]],
  ctl: { async boshi(S) { await S.put("st", "steto", { at: "lung-sym", d: 1 }, 1); S.addPress("n", [0, -150, 1220, 0, -1, 0], 170, 260); }, set(S, v) { S.setDef("n", -v * 0.16); return v < 60 ? "Nafas yuza: pastki bo‘laklar eshitilmaydi." : "Chuqur nafas: tovush aniq."; } },
  qadam: [
    async (S) => { S.say("Og‘izdan chuqur nafas", [0, -190, 1458, 0, -1, 0]); await S.press([0, -150, 1220, 0, -1, 0], -14, 2, { r: 170, dp: 260, ms: 1500 }); S.hush(); },
    async (S) => { await S.put("st", "steto", { at: "r1", d: 1 }, 600); for (const k of ["l1", "r2", "lung-sym", "r3", "l3"]) { await S.mv("st", { at: k }, 520); await S.wait(260); } },
    async (S) => { if (!S.tools.st) await S.put("st", "steto", { at: "lung-sym", d: 1 }, 500); S.ton("opka", 1); S.say("Olish va chiqarish", "lung-sym"); await S.press([0, -150, 1220, 0, -1, 0], -14, 1, { r: 170, dp: 260, ms: 2400 }); S.hush(); },
    async (S) => { await S.glow("lobe of lung"); S.say("Vezikulyar: norma", "r2"); S.say("Hushtaksimon: astma", "lung-sym"); S.say("Nam xirillash: pnevmoniya", "r3"); await S.wait(1800); S.hush(); }] },
"patellar-reflex": { sahna: "oyoq", ich: "femur|patella|tibia|fibula|rectus|vastus|talus|calcaneus|navicular|cuboid|cuneiform|metatarsal|toe", teri: 0.6, poza: [-Math.PI / 2, 0.95], kam: [[0.1, 0.2, 1], 1150, [80, -100, 340]],
  boshi(S) { S.addBend("tizza", { o: "z", a: 405, b: 330, c: [80, -72, 372] }); S.setDef("tizza", 1.45); },
  ctl: { async boshi(S) { await S.put("b", "bolgacha", { at: "patellar-tendon", d: 40, tan: [1, 0, 0] }, 1); }, set(S, v) { if (S.tools.b) { S.tools.b.s.d = v * 12; S.place(S.tools.b); } S.wake(); return v < 4 ? "Zarb kuchsiz: pay cho‘zilmaydi." : v > 7 ? "Zarb qattiq: og‘ritadi." : "Yengil, qisqa zarb."; } },
  qadam: [
    async (S) => { S.say("Oyoq erkin osilgan", "shin-bone"); await S.bendTo("tizza", 74, 500); await S.bendTo("tizza", 88, 600); await S.bendTo("tizza", 83, 500); S.hush(); },
    async (S) => { await S.cam([0.2, 0.25, 1], 520, "patellar-tendon"); await S.glow("^patella$"); await S.ring("patellar-tendon", 0x059669, 14); await S.press("patellar-tendon", 6, 1, { r: 16, dp: 30 }); },
    async (S) => { await S.put("b", "bolgacha", { at: "patellar-tendon", d: 70, tan: [1, 0, 0] }, 600); await S.mv("b", { d: 1 }, 170); await S.mv("b", { d: 60 }, 260); },
    async (S) => { S.setCam([[0.1, 0.2, 1], 1150, [80, -100, 340]]); await S.glow("rectus|vastus"); if (S.tools.b) { await S.mv("b", { d: 1 }, 160); S.mv("b", { d: 70 }, 260).catch(() => {}); } await S.bendTo("tizza", 38, 260); await S.bendTo("tizza", 88, 520); await S.bendTo("tizza", 83, 400); S.hud("Refleks saqlangan (L2–L4)"); }] },
"otoscopy": { sahna: "bosh", ich: "temporal bone|mandible", teri: 1, kam: [[1, 0.1, 0.35], 330, "ear-canal"],
  ctl: { async boshi(S) { S.addPress("q", [92, -78, 1528, 0, 0.75, 0.65], 22, 60); await S.put("s", "strelka", { at: [94, -72, 1532, 0, 0.75, 0.65], d: 6 }, 1); }, set(S, v) { S.setDef("q", -Math.max(0, v) * 0.28); return v < 0 ? "Noto‘g‘ri tomonga: yo‘l yanada egiladi." : v < 20 ? "Eshitish yo‘li hali egri." : "Yo‘l to‘g‘rilandi."; } },
  qadam: [
    async (S) => { S.addPress("q", [92, -78, 1528, 0, 0.75, 0.65], 22, 60); await S.put("s", "strelka", { at: [94, -72, 1532, 0, 0.75, 0.65], d: 14 }, 500); await S.tween((e) => S.setDef("q", -9 * e), 900); S.say("Yuqoriga va orqaga", "ear-canal"); await S.wait(700); S.hush(); S.drop("s"); },
    async (S) => { await S.put("o", "otoskop", { at: "ear-canal", d: 40, tan: [0, 0.5, -1] }, 800); S.say("Qo‘l cheti yonoqqa tayanadi", "tmj-joint"); await S.wait(700); S.hush(); },
    async (S) => { if (!S.tools.o) await S.put("o", "otoskop", { at: "ear-canal", d: 40, tan: [0, 0.5, -1] }, 500); await S.mv("o", { d: -7 }, 900); },
    async (S) => { S.hud("Nog‘ora parda: marvarid-kulrang, yorug‘lik konusi bor"); await S.skin(0.35); await S.glow("temporal"); await S.wait(900); await S.skin(1); }] },
"throat-exam": { sahna: "bosh", ich: "maxilla|mandible|tongue|upper .*tooth|lower .*tooth|hyoid|zygomatic|nasal bone", teri: 0.12, kam: [[0.55, 0.3, 1], 420, [0, -160, 1460]],
  boshi(S) { S.meshes.filter((m) => /mandible|tongue|lower|hyoid/.test(m.userData.name)).forEach((m) => { const p = m.userData.p, n = m.userData.n, a = 0.36, c = Math.cos(a), s = Math.sin(a), Y = -92, Z = 1492, R = (o, i, y0, z0) => { const y = o[i + 1] - y0, z = o[i + 2] - z0; o[i + 1] = y0 + y * c - z * s; o[i + 2] = z0 + y * s + z * c; }; for (let i = 0; i < p.length; i += 3) { R(p, i, Y, Z); R(n, i, 0, 0); } m.geometry.attributes.position.array.set(p); m.geometry.attributes.normal.array.set(n); }); const t = (q) => { const y = q[1] + 92, z = q[2] - 1492, c = Math.cos(0.36), s = Math.sin(0.36); return [q[0], -92 + y * c - z * s, 1492 + y * s + z * c, 0, -0.55, 0.83]; }; S.nuq["tongue-mid"] = t([0, -152, 1466]); S.nuq["tongue-root"] = t([0, -120, 1462]); [[0, -108, 1472, 0xd8606a, 5], [17, -108, 1458, 0xc84a5a, 7.5], [-17, -108, 1458, 0xc84a5a, 7.5]].forEach(([x, y, z, c, r], i) => { const g = S.make("shar", { r, c, op: 1 }); S.tools["bez" + i] = { g, s: { at: [x, y, z, 0, -1, 0] } }; S.place(S.tools["bez" + i]); }); S.nuq.bez = [17, -112, 1458, 0, -1, 0]; S.nuq.tilcha = [0, -110, 1472, 0, -1, 0]; },
  ctl: { async boshi(S) { S.nuq.sp = S.nuq["tongue-mid"]; await S.put("s", "shpatel", { at: "sp", d: 0, tan: [0, -1, 0] }, 1); }, set(S, v) { const a = S.nuq["tongue-mid"], b = S.nuq["tongue-root"], k = (v - 45) / 45; S.nuq.sp = a.map((x, i) => i > 2 ? x : x + (b[i] - x) * k); if (S.tools.s) { S.tools.s.s.at = "sp"; S.place(S.tools.s); } S.wake(); return v > 65 ? "Til ildiziga tegdi: qusish refleksi!" : v < 40 ? "Juda oldinda: halqum ochilmaydi." : "Til pastga tushdi, halqum ko‘rinadi."; } },
  qadam: [
    async (S) => { S.say("«A-a-a» — til ichkarida", "tongue-mid"); await S.wait(1000); S.hush(); },
    async (S) => { await S.put("s", "shpatel", { at: "tongue-mid", d: 0, tan: [0, -1, 0] }, 900); await S.press("tongue-mid", 5, 1, { r: 26, dp: 40, ms: 900 }); },
    async (S) => { await S.cam([0.1, 0.12, 1], 300, "tilcha"); S.say("Tilcha", "tilcha"); await S.ring("tilcha", 0x0d9488, 9); S.hush(); },
    async (S) => { S.say("Bodomsimon bez", "bez"); await S.ring("bez", 0x0d9488, 11); await S.wait(400); S.hush(); }] },
"abdomen-palpation": { sahna: "gavda", ich: GAV + "|liver|stomach|colon|appendix|spleen", teri: 0.75, qol: 1, yot: 1, kam: [[0, 1, 0.55], 900, "navel"],
  ctl: { async boshi(S) { await S.put("q", "kaft", { at: "mcburney", tan: UP, d: 1 }, 1, { uch: 0.4 }); S.addPress("b", "mcburney", 40, 110); }, set(S, v) { S.setDef("b", v * 9); return v < 2 ? "Faqat teri bosildi." : v > 4 ? "Juda chuqur: og‘ritadi." : "Chuqur palpatsiya yetarli."; } },
  qadam: [
    async (S) => { S.say("Chalqancha, tizzalar bukilgan", "navel"); await S.press("navel", -7, 2, { r: 110, dp: 200, ms: 1300 }); S.hush(); },
    async (S) => { await S.put("q", "kaft", { at: "left-iliac", tan: UP, d: 1 }, 600, { uch: 0.4 }); await S.press("left-iliac", 20, 1, { r: 38, dp: 110 }); await S.mv("q", { at: "luq" }, 500); await S.press("luq", 20, 1, { r: 38, dp: 110 }); await S.mv("q", { at: "epigastrium" }, 500); await S.press("epigastrium", 16, 1, { r: 38, dp: 110 }); },
    async (S) => { S.say("Kindik", "navel"); S.say("Yonbosh o‘simtasi", "asis"); S.say("Mak-Burney", "mcburney"); await S.glow("appendix"); await S.ring("mcburney", 0x059669, 16); if (!S.tools.q) await S.put("q", "kaft", { at: "mcburney", tan: UP, d: 1 }, 500, { uch: 0.4 }); else await S.mv("q", { at: "mcburney" }, 600); await S.press("mcburney", 26, 1, { r: 38, dp: 110, ms: 1300 }); S.hush(); },
    async (S) => { if (!S.tools.q) await S.put("q", "kaft", { at: "mcburney", tan: UP, d: 1 }, 500, { uch: 0.4 }); S.addPress("bl", "mcburney", 38, 110); await S.tween((e) => S.setDef("bl", 28 * e), 1300); await S.wait(300); S.mv("q", { d: 90 }, 200).catch(() => {}); await S.tween((e) => S.setDef("bl", 28 * (1 - e)), 180); S.say("Og‘riq kuchaysa: peritonit belgisi", "mcburney"); await S.ring("mcburney", 0xe11d48, 26); S.hush(); }] },

"cpr-3d": { sahna: "gavda", ich: GAV + "|heart", teri: 0.7, qol: 1, yot: 1, kam: [[0.15, 0.75, 1], 1050, "sternum-low"], ritm: 2,
  ctl: { async boshi(S) { await S.put("q", "kaft", { at: "sternum-low", tan: [1, 0, 0], d: 0 }, 1, {}); await S.put("q2", "kaft", { at: "sternum-low", tan: [1, 0, 0], d: 17, roll: 14 }, 1, { oyna: 1 }); S.addPress("b", "sternum-low", 62, 190); S.setCam([[0, 0.12, 1], 720, "sternum-low"], 0); }, set(S, v) { S.setDef("b", v * 10); return v < 5 ? "Yuza: yurakdan qon chiqmaydi." : v > 6 ? "Juda chuqur: qovurg‘a va a’zo shikasti xavfi." : "Yurak to‘sh va umurtqa orasida yetarli siqildi."; } },
  bos(S) { return S.press("sternum-low", 55, 1, { r: 62, dp: 190, ms: 330 }); },
  qadam: [
    async (S) => { await S.cam([-0.5, 0.6, 1], 800, "carotid"); await S.put("q", "kaft", { at: "carotid", tan: [0.3, 0, -1] }, 700, { uch: 0.7 }); await S.count(10, 0, (v) => `Nafas va puls: ${Math.ceil(v)} s`, 1700); S.hud("Nafas yo‘q — 103 ga qo‘ng‘iroq"); await S.out("q", 400); await S.wait(500); S.hud(""); },
    async (S) => { await S.cam([0.15, 0.75, 1], 800, "sternum-low"); await S.glow("sternum"); await S.put("q", "kaft", { at: "sternum-low", tan: [1, 0, 0] }, 700, {}); await S.put("q2", "kaft", { at: "sternum-low", tan: [1, 0, 0], d: 17, roll: 14 }, 600, { oyna: 1 }); },
    async (S) => { if (!S.tools.q) { await S.put("q", "kaft", { at: "sternum-low", tan: [1, 0, 0] }, 400, {}); await S.put("q2", "kaft", { at: "sternum-low", tan: [1, 0, 0], d: 17, roll: 14 }, 300, { oyna: 1 }); } S.hud("100–120 /daq · 5–6 sm"); S.ton("tik", 4); await S.press("sternum-low", 55, 8, { r: 62, dp: 190, ms: 545 }); },
    async (S) => { S.hud("30 : 2"); S.drop("q2"); S.drop("q"); await S.cam([-0.6, 0.6, 1], 900, [0, -150, 1330]); S.say("2 ta sun’iy nafas", "mouth"); await S.press([0, -150, 1230, 0, -1, 0], -22, 2, { r: 150, dp: 260, ms: 1100 }); S.hush(); S.hud("AED kelguncha davom eting"); }] },
"aed-defib": { sahna: "gavda", ich: GAV + "|heart", teri: 0.7, yot: 1, kam: [[0.1, 1, 0.75], 1050, [0, -200, 1230]],
  ctl: { async boshi(S) { await S.put("p1", "aed", { at: "r" }, 1); await S.put("p2", "aed", { at: "aed-apex" }, 1); }, set(S, v) { S.hud(`${v} J`); return v < 150 ? "Energiya kam: ritm tiklanmasligi mumkin." : v > 200 ? "Bifazik apparat uchun ortiqcha." : "Bifazik defibrillyator uchun mos energiya."; } },
  qadam: [
    async (S) => { S.nuq.o = [0, -205, 1240, 0, -1, 0]; await S.put("s", "salfetka", { at: "o" }, 500); for (const x of [-50, 50, 0]) { S.nuq.o2 = [x, -212, 1240, 0, -1, 0]; await S.mv("s", { at: "o2" }, 350); } await S.out("s", 350); S.hud("AED yoqildi"); },
    async (S) => { await S.put("p1", "aed", { at: "r" }, 700); S.say("O‘ng o‘mrov osti", "r"); await S.put("p2", "aed", { at: "aed-apex" }, 700); S.say("Chap qo‘ltiq osti", "aed-apex"); await S.wait(800); S.hush(); },
    async (S) => { S.hud("Tahlil: bemorga TEGMANG"); await S.glow("heart"); S.ton("tik", 3); await S.wait(1600); },
    async (S) => { S.hud("Hamma chetga! Razryad"); await S.wait(500); await S.press([0, -200, 1220, 0, -1, 0], -16, 1, { r: 130, dp: 240, ms: 260 }); S.hud("Darhol YO‘R: 2 daqiqa"); await S.press([0, -212, 1205, 0, -1, 0], 50, 4, { r: 62, dp: 190, ms: 545 }); }] },
"heimlich-3d": { sahna: "gavda", ich: GAV + "|trachea|stomach|lobe of lung", teri: 0.55, qol: 1, kam: [[0.8, 0.1, 1], 1150, "heimlich-pt"],
  ctl: { async boshi(S) { await S.put("s", "strelka", { at: "heimlich-pt", th: 90, tan: DN, d: 2 }, 1); S.setCam([[1, 0.05, 0.25], 620, "heimlich-pt"], 0); }, set(S, v) { if (S.tools.s) { S.tools.s.s.th = 90 - v; S.place(S.tools.s); } S.wake(); return v < 40 ? "To‘g‘ri orqaga: diafragma kam ko‘tariladi." : v > 70 ? "Deyarli tik: kuch qovurg‘aga tushadi." : "Ichkariga va yuqoriga: diafragma ko‘tariladi."; } },
  qadam: [
    async (S) => { await S.cam([0.9, 0.1, 1], 620, [0, -110, 1370]); await S.put("j", "shar", { at: [0, -100, 1382, 0, -1, 0] }, 400, { r: 6, c: 0x7a4a21, op: 1 }); await S.glow("trachea"); S.say("Yot jism nafas yo‘lida", [0, -115, 1382, 0, -1, 0]); await S.wait(1100); S.hush(); },
    async (S) => { await S.cam([0.8, 0.15, -1], 1100, "back"); await S.put("q", "kaft", { at: "back", tan: UP, d: 60 }, 500, {}); for (let i = 1; i < 6; i++) { S.hud(`${i} / 5`); await S.mv("q", { d: 0 }, 130); S.press("back", 7, 1, { r: 50, dp: 80, ms: 200 }).catch(() => {}); await S.mv("q", { d: 60 }, 230); } await S.out("q", 300); S.hud(""); },
    async (S) => { await S.cam([0.8, 0.1, 1], 900, "heimlich-pt"); S.say("Kindik bilan to‘sh uchi orasi", "heimlich-pt"); await S.put("q", "kaft", { at: "heimlich-pt", tan: [-1, 0, 0], sh: -40 }, 700, {}); await S.put("q2", "kaft", { at: "heimlich-pt", tan: [1, 0, 0], sh: -40, d: 16 }, 600, { oyna: 1 }); S.hush(); },
    async (S) => { if (!S.tools.j) await S.put("j", "shar", { at: [0, -100, 1382, 0, -1, 0] }, 200, { r: 6, c: 0x7a4a21, op: 1 }); for (let i = 1; i < 6; i++) { S.hud(`${i} / 5`); await S.press([0, -190, 1050, 0, -0.75, -0.66], 42, 1, { r: 58, dp: 170, ms: 420 }); } const j = S.tools.j; if (j) { j.free = true; const y = j.g.position.clone(); S.setCam([[1, 0.05, 0.6], 700, [0, -160, 1430]]); await S.tween((e) => j.g.position.set(0, y.y - 190 * e, y.z + 78 * Math.min(1, e * 1.6)), 700); S.drop("j"); } S.hud("Nafas yo‘li ochildi"); }] },
"tourniquet-bleed": { sahna: "qol", ich: QOLICH, teri: 0.75, yol: { "a.brachialis": [0xd8343f, 2.4] }, kam: [F, 640, "wound-on"],
  boshi(S) { const g = S.make("jarohat"); S.tools.jar = { g, s: { at: "wound-on" } }; S.place(S.tools.jar); },
  ctl: { async boshi(S) { await S.band("jg", 1160, 28, 0xc2662d, 1); }, set(S, v) { if (S.tools.jg) S.tools.jg.g.scale.set(1.12 - v / 600, 1, 1.12 - v / 600); if (v < 80) S.drops("wound-on", 5, 0xc81e2e, { ms: 700, jet: 26 - v / 5 }).catch(() => {}); S.wake(); return v < 40 ? "Bo‘sh: arterial qon otilib chiqyapti." : v < 80 ? "Faqat venalar qisildi — qon ketish kuchayishi mumkin!" : "Arteriya yopildi, qon to‘xtadi."; } },
  qadam: [
    async (S) => { await S.drops("wound-on", 9, 0xc81e2e, { jet: 34, ms: 1300 }); await S.put("s", "salfetka", { at: "wound-on" }, 350); await S.put("q", "kaft", { at: "wound-on", tan: [1, 0, 0], d: 3, sh: -10 }, 500, {}); await S.press("wound-on", 6, 2, { r: 30, dp: 50, ms: 700 }); await S.out("q", 400); S.drop("s"); },
    async (S) => { await S.band("mato", 1160, 46, 0xdfe7ea, 600, 1); await S.band("jg", 1160, 28, 0xc2662d, 800, 4); S.say("Jarohatdan 5–7 sm yuqori", "proximal-tq"); await S.wait(700); S.hush(); },
    async (S) => { if (!S.tools.jg) await S.band("jg", 1160, 28, 0xc2662d, 500, 4); S.drops("wound-on", 7, 0xc81e2e, { jet: 22, ms: 1500 }).catch(() => {}); await S.sq("jg", 0.9, 1500); S.say("Qon to‘xtadi", "wound-on"); await S.wait(700); S.hush(); },
    async (S) => { S.say("Qo‘yildi: 14:35", "proximal-tq"); S.hud("Vaqtni yozib qo‘ying"); await S.wait(1200); }] },
"airway-safar": { sahna: "bosh", ich: KALLA + "|tongue|trachea|hyoid|cartilage", teri: 0.3, qol: 1, yot: 1, kam: [[-0.25, 0.25, 1], 820, [0, -100, 1470]],
  boshi(S) { S.addBend("bosh", { o: "z", a: 1395, b: 1465, c: [0, -60, 1425] }); S.addPress("til", [0, -165, 1462, 0, -1, 0.15], 22, 60); S.setDef("til", 9); S.setDef("bosh", 0.14); },
  ctl: { set(S, v) { S.setDef("bosh", 0.14 - v * Math.PI / 180); S.setDef("til", Math.max(0, 9 - v * 0.36)); return v < 25 ? "Til ildizi nafas yo‘lini to‘sib turibdi." : v > 40 ? "Ortiqcha egildi: bo‘yin zo‘riqadi." : "Nafas yo‘li ochildi."; } },
  qadam: [
    async (S) => { await S.glow("vertebra|atlas|axis"); S.say("Bo‘yin jarohati bormi?", [0, -15, 1440, 0, 1, 0]); await S.wait(1200); S.hush(); },
    async (S) => { await S.put("q", "kaft", { at: "forehead", tan: [-1, 0, 0.2], sh: -40 }, 700, {}); await S.bendTo("bosh", -28, 1200); },
    async (S) => { await S.put("q2", "kaft", { at: "chin-lift", tan: [-0.7, 0, -1] }, 700, { uch: 0.5, oyna: 1 }); await S.glow("mandible"); S.setDef("bosh", S.def.bosh.v); await S.tween((e) => S.setDef("til", 9 * (1 - e)), 900); S.say("Til ko‘tarildi, yo‘l ochiq", "chin-lift"); await S.wait(700); S.hush(); },
    async (S) => { await S.glow("trachea"); await S.count(10, 0, (v) => `Ko‘ring, eshiting, sezing: ${Math.ceil(v)} s`, 1900); S.hud("10 soniyagacha tekshiring"); }] },
"thoracocentesis": { sahna: "gavda", ich: "rib$|vertebra|scapula|lobe of lung", teri: 0.3, yol: { van: [0xd8343f, 1.8] }, kam: [[0.5, 0.05, -1], 250, [98, 20, 1165]],
  ctl: { async boshi(S) { S.nuq.ig = S.nuq["upper-rib"].slice(); await S.put("i", "shpris", { at: "ig", d: 4, tan: DN }, 1, { igna: 60, c: 0xf0d67a, v: 0.1 }); S.setCam([[1, 0.02, -0.55], 230, "upper-rib"], 0); }, set(S, v) { const u = S.nuq["upper-rib"]; S.nuq.ig = [u[0], u[1], u[2] + (v < 0 ? v - 3 : v < 4 ? v - 5 : 2 + (v - 4) * 0.35), u[3], u[4], u[5]]; if (S.tools.i) { S.tools.i.s.at = "ig"; S.place(S.tools.i); } S.wake(); return v < 0 ? "Qovurg‘a ostidan: keyingi oraliqdagi tomir-nerv dastasiga tegadi!" : v < 4 ? "Igna qovurg‘a suyagiga tegyapti." : "Pastki qovurg‘aning yuqori chetidan: xavfsiz."; } },
  qadam: [
    async (S) => { await S.cam([0.35, 0.05, -1], 1000, [40, 0, 1230]); S.say("O‘tirgan, oldinga suyangan", [0, 40, 1260, 0, 1, 0]); await S.wait(1000); S.hush(); },
    async (S) => { await S.glow("^(seventh|eighth) rib"); S.say("7–8-qovurg‘a oralig‘i", "upper-rib"); await S.cam([0.5, 0.05, -1], 430, "upper-rib"); await S.ring("upper-rib", 0x059669, 12); S.hush(); await S.swab("upper-rib"); },
    async (S) => { await S.put("a", "shpris", { at: "upper-rib", d: 30, tan: DN }, 600, { igna: 30, k: 0.7, c: 0xdff3f7 }); await S.mv("a", { d: -14 }, 700); await S.plunge("a", 0, 1300); await S.out("a", 400); },
    async (S) => { await S.glow("^van$"); S.say("Tomir-nerv dastasi", [100, 24, 1181, 0.3, 0.95, 0]); await S.put("i", "shpris", { at: "upper-rib", d: 40, tan: DN }, 700, { igna: 60, c: 0xf0d67a, v: 0 }); await S.mv("i", { d: -30 }, 1100); await S.plunge("i", 1, 1900); S.hush(); S.hud("Suyuqlik olindi"); }] },

"ng-tube": { sahna: "gavda", ich: "esophagus|stomach|trachea|bone$|maxilla|mandible|xiphoid", teri: 0.18, kam: [[1, 0.05, 0.75], 1050, [0, -130, 1310]], shaffof: "esoph|stomach|trachea", yoq: "^2:(temporal|parietal|zygomatic|maxilla)",
  boshi(S) { const Y = window.AMAL_YOL, e = Y.esophagus; S.zond = [[8, -260, 1440], [8, -225, 1465], [8, -206, 1484], [7, -170, 1484], [6, -135, 1482], [4, -108, 1468], [3, -96, 1440], [2, -90, 1412], ...e, ...Y.stomach]; },
  ctl: { async boshi(S) { await S.tubeGo("z", S.zond, 0x3aa0c9, 3, 0, 0.12, 1); }, set(S, v) { const m = S.tools.z; if (m) { const f = 0.12 + v / 50 * 0.8, n = m.g.geometry.index.count; m.g.geometry.setDrawRange(0, Math.floor(n * Math.min(1, f) / 60) * 60); } S.hud(`${v} sm`); S.wake(); return v < 15 ? "Zond burun-halqumda." : v < 45 ? "Zond qizilo‘ngachda, me’daga yetmadi." : v > 55 ? "Juda chuqur: zond me’dada buralishi mumkin." : "Zond uchi me’dada."; } },
  qadam: [
    async (S) => { S.nuq.q = [88, -84, 1490, 1, 0, 0]; S.say("Burun", "nostril-floor"); S.say("Quloq", "q"); S.say("Xanjarsimon o‘simta", "xiph"); await S.tubeGo("o", [[8, -212, 1484], [60, -165, 1484], [92, -88, 1488], [60, -170, 1330], [0, -218, 1160]], 0xe5b344, 3, 0, 1, 1700); S.hud("50–55 sm"); await S.wait(600); S.hush(); S.drop("o"); },
    async (S) => { await S.cam([1, 0.05, 0.6], 620, [0, -150, 1450]); await S.tubeGo("z", S.zond, 0x3aa0c9, 3, 0, 0.3, 1800); },
    async (S) => { S.setCam([[1, 0.05, 0.75], 1100, [0, -120, 1300]]); await S.glow("esophagus"); S.say("Yutsin", [0, -125, 1400, 0, -1, 0]); await S.tubeGo("z", S.zond, 0x3aa0c9, 3, 0.3, 1, 2600); S.hush(); },
    async (S) => { if (!S.tools.z) await S.tubeGo("z", S.zond, 0x3aa0c9, 3, 0, 1, 700); await S.glow("stomach"); await S.count(7, 3, (v) => `pH ${v.toFixed(1)}`, 1200); S.hud("pH 3 — zond me’dada"); }] },
"foley-catheter": { sahna: "chanoq", ich: "bladder|urethra|prostate|rectum|hip bone|sacrum", teri: 0.14, shaffof: "bladder|prostate|urethra", yoq: "^2:hip", kam: [[1, 0.1, 0.6], 480, [0, -120, 780]],
  boshi(S) { S.kat = [[0, -215, 660], [0, -200, 685], ...window.AMAL_YOL.urethra, [0, -92, 803], [0, -96, 814]]; },
  ctl: { async boshi(S) { await S.tubeGo("k", S.kat, 0xe8a33d, 2.4, 0, 1, 1); await S.put("b", "shar", { at: [0, -94, 808, 0, -1, 0] }, 1, { r: 10, c: 0xf6e08a }); }, set(S, v) { if (S.tools.b) S.tools.b.g.scale.setScalar(0.1 + Math.cbrt(v / 10)); S.hud(`${v} ml`); S.wake(); return v < 10 ? "Ballon kichik: kateter chiqib ketadi." : v > 10 ? "Ko‘rsatilgandan ortiq." : "Ballon pufak bo‘yniga tayandi."; } },
  qadam: [
    async (S) => { S.nuq.uch = [0, -186, 706, 0, -0.6, -0.8]; await S.put("p", "paxta", { at: "uch" }, 600); await S.ring("uch", 0x0d9488, 12); await S.out("p", 400); },
    async (S) => { await S.glow("urethra"); await S.tubeGo("k", S.kat, 0xe8a33d, 2.4, 0, 0.8, 2400); },
    async (S) => { S.say("Siydik keldi", [0, -215, 660, 0, -1, 0]); S.drops([0, -217, 656, 0, -0.3, -1], 7, 0xf0d048, { ms: 1700 }).catch(() => {}); await S.glow("bladder"); await S.tubeGo("k", S.kat, 0xe8a33d, 2.4, 0.8, 1, 1500); S.say("yana 2–3 sm", "bladder-inside"); await S.wait(700); S.hush(); },
    async (S) => { if (!S.tools.k) await S.tubeGo("k", S.kat, 0xe8a33d, 2.4, 0, 1, 600); await S.put("b", "shar", { at: [0, -94, 808, 0, -1, 0] }, 1, { r: 10, c: 0xf6e08a }); await S.tween((e) => { S.tools.b.g.scale.setScalar(0.1 + 0.95 * e); S.hud(`${Math.round(10 * e)} ml steril suv`); }, 1600); await S.wait(400); }] },
"lumbar-puncture": { sahna: "gavda", ich: "vertebra|sacrum|hip bone|rib$", teri: 0.4, shaffof: "hip bone", kam: [[0.55, 0.1, -1], 560, "l3-l4"],
  boshi(S) { S.path([[0, -62, 1300], [0, -40, 1200], [0, -48, 1100], [0, -58, 1035]], 0xf2d14b, 5); [-3, 0, 3].forEach((x) => S.path([[x, -58, 1035], [x * 1.3, -66, 985], [x * 1.6, -62, 930], [x * 1.8, -45, 880]], 0xf4dd7c, 1.2)); },
  ctl: { async boshi(S) { await S.put("i", "igna", { at: "l3-l4", th: 90, tan: DN, d: -8 }, 1, { n: 90 }); S.setCam([[1, 0.02, -0.08], 330, [0, -20, 965]], 0); }, set(S, v) { if (S.tools.i) { S.tools.i.s.th = 90 - v; S.tools.i.s.d = -(Math.max(0, 44 - Math.abs(v - 10) * 1.5)); S.place(S.tools.i); } S.wake(); return v < 5 ? "Igna pastki umurtqa qirrasiga tiraldi." : v > 15 ? "Igna yuqori umurtqa qirrasiga tiraldi." : "Igna qirrali o‘simtalar orasidan o‘tdi."; } },
  qadam: [
    async (S) => { S.say("Yonbosh, «g‘ujanak» holat", "l3-l4"); await S.glow("lumbar"); await S.wait(1000); S.hush(); },
    async (S) => { await S.tubeGo("t", [[-120, 0, 957], [-60, 14, 957], [0, 6, 957], [60, 14, 957], [120, 0, 957]], 0xe11d48, 1.6, 0, 1, 1400); S.say("Tuffier chizig‘i: L4", "crestL"); await S.ring("l3-l4", 0x059669, 12); S.hush(); await S.swab("l3-l4"); },
    async (S) => { S.drop("t"); await S.cam([1, 0.05, -0.35], 420, "l3-l4"); await S.put("i", "igna", { at: "l3-l4", th: 80, tan: DN, d: 20 }, 700, { n: 90 }); await S.mv("i", { d: -44 }, 1700); S.say("Boylamdan o‘tdi", "l3-l4"); await S.wait(600); S.hush(); },
    async (S) => { S.say("Likvor: tiniq, tomchilaydi", "l3-l4"); S.nuq.hub = [0, 72, 950, 0, 1, -0.2]; await S.drops("hub", 6, 0xdff3f7, { ms: 2200, r: 2.6 }); S.hush(); S.hud("Norma: 70–180 mm suv ust."); }] },
"wound-suture": { sahna: "qol", ich: QOLICH, teri: 1, kam: [F, 240, [235, -105, 920]], nom: { "edge-5mm": "Jarohat chetidan 4–5 mm", "edge-1mm": "Jarohat chetidan 1 mm", "wound-inside": "Jarohat tubi" },
  boshi(S) { const p = [235, -105, 920]; const f = S.meshes.find((m) => m.userData.skin).userData; let b = 1e9, i0 = 0; for (let i = 0; i < f.p.length; i += 3) { const d = (f.p[i] - 235) ** 2 + (f.p[i + 2] - 920) ** 2 + (f.n[i + 1] > 0 ? 1e6 : 0); if (d < b) { b = d; i0 = i; } } const y = f.p[i0 + 1]; Object.assign(S.nuq, { w: [235, y, 920, 0, -1, 0], "edge-5mm": [249, y + 1.5, 922, 0.15, -1, 0], "edge-1mm": [241.5, y, 908, 0, -1, 0], "wound-inside": [235, y, 934, 0, -1, 0], chap: [221, y + 1.5, 922, -0.15, -1, 0] }); const g = S.make("jarohat"); g.children[0].scale.set(24, 1.6, 5); S.tools.jar = { g, s: { at: "w" } }; S.place(S.tools.jar); S.setCam([F, 240, "w"], 0); },
  ctl: { kesim: { uz: 28, kesik: 1 } },
  qadam: [
    async (S) => { await S.drops("w", 7, 0x8fd3ea, { ms: 1200 }); await S.put("a", "shpris", { at: "edge-5mm", th: 35, d: 14, tan: [1, 0, 0] }, 600, { igna: 18, k: 0.45, c: 0xdff3f7 }); await S.mv("a", { d: -8 }, 500); await S.plunge("a", 0, 900); await S.out("a", 350); },
    async (S) => { await S.put("t", "tikuv", { at: "edge-5mm", th: 90, d: 12, tan: [-1, 0, 0] }, 700); await S.mv("t", { d: -4 }, 700); S.say("90°", "edge-5mm"); await S.wait(400); S.hush(); },
    async (S) => { const t = S.tools.t; if (t) { t.free = true; await S.tween((e) => { t.g.rotateZ(-0.05); t.g.position.x -= 0.55; }, 900); S.drop("t"); } S.say("Teng masofa, teng chuqurlik", "chap"); await S.tubeGo("ip", [S.nuq["edge-5mm"], [235, S.nuq.w[1] - 3, 922], S.nuq.chap], 0x1d3557, 0.9, 0, 1, 700); S.hush(); },
    async (S) => { const j = S.tools.jar; if (j) await S.tween((e) => { j.g.children[0].scale.z = 5 - 4.2 * e; }, 900); for (const z of [938, 922, 906]) await S.tubeGo("ip" + z, [[249, S.nuq.w[1] + 1, z], [240, S.nuq.w[1] - 3, z], [228, S.nuq.w[1] - 2.5, z], [221, S.nuq.w[1] + 1, z]], 0x1d3557, 0.9, 0, 1, 380); S.nuq.tug = [249, S.nuq.w[1] - 1, 922, 0, -1, 0]; await S.put("tg", "shar", { at: "tug" }, 300, { r: 2.2, c: 0x1d3557, op: 1 }); S.say("Tugun chetda", "tug"); await S.wait(600); S.hush(); }] },
"forearm-splint": { sahna: "qol", ich: QOLICH, teri: 0.55, poza: [0, 0.5], kam: [[0.3, 0.1, 1], 1150, [225, -100, 1010]],
  boshi(S) { S.addBend("tirsak", { o: "z", a: 1070, b: 1000, c: [225, -75, 1035] }); },
  ctl: { set(S, v) { S.setDef("tirsak", -v * Math.PI / 180); return v < 85 ? "Tirsak hali yetarli bukilmagan." : v > 95 ? "Ortiqcha bukildi: qon aylanishi qiyinlashadi." : "Fiziologik holat: 90°."; } },
  qadam: [
    async (S) => { S.nuq.pul = [268, -128, 830, 0, -1, 0]; S.say("Puls, sezgi, harakat", "straight-hang"); await S.ring("pul", 0x0d9488, 14); await S.ring("straight-hang", 0x0d9488, 16); S.hush(); },
    async (S) => { await S.bendTo("tirsak", -90, 1500); S.say("90°", [225, -110, 1040, 0, -1, 0]); await S.wait(500); S.hush(); },
    async (S) => { if (Math.abs(S.def.tirsak.v) < 1) await S.bendTo("tirsak", -90, 600); S.nuq.orqa = [245, -45, 880, 0, 1, 0]; await S.put("sh", "shina", { at: "orqa", d: -4, tan: DN }, 900); S.say("Ikkala bo‘g‘im qamrab olindi", "only-fracture"); await S.wait(800); S.hush(); },
    async (S) => { for (const z of [960, 900, 840]) { const g = S.make("salfetka"); g.children[0].scale.set(0.8, 1, 2.5); S.nuq["b" + z] = [240, z > 930 ? -118 : -124, z, 0, -1, 0]; S.tools["bn" + z] = { g, s: { at: "b" + z, d: 2 } }; S.place(S.tools["bn" + z]); await S.wait(350); } await S.ring("straight-hang", 0x059669, 16); S.hud("Barmoqlar iliq, pushti"); }] },
"epistaxis-aid": { sahna: "bosh", ich: "nasal bone|maxilla|mandible|cartilage", teri: 0.85, qol: 1, kam: [[0.75, 0.05, 1], 640, [0, -120, 1490]],
  boshi(S) { S.addBend("bosh", { o: "z", a: 1385, b: 1450, c: [0, -60, 1415] }); S.nuq.qon = [7, -203, 1478, 0, -0.5, -0.8]; },
  ctl: { set(S, v) { S.setDef("bosh", v * Math.PI / 180); S.drops("qon", 3, 0xc81e2e, { ms: 700 }).catch(() => {}); return v < 0 ? "Xavfli: qon tomoqqa oqadi!" : v < 15 ? "Oldinga ko‘proq eging." : "Qon tashqariga oqadi, tomoqqa ketmaydi."; } },
  qadam: [
    async (S) => { S.drops("qon", 7, 0xc81e2e, { ms: 1500 }).catch(() => {}); await S.bendTo("bosh", 22, 1300); },
    async (S) => { S.nuq.ong = [-13, -196, 1489, -0.8, -0.6, 0]; await S.put("q", "kaft", { at: "nose-ala", tan: [1, 0, -0.5] }, 800, { uch: 0.7 }); S.addPress("b1", "nose-ala", 9, 24); S.addPress("b2", "ong", 9, 24); await S.tween((e) => { S.setDef("b1", 5 * e); S.setDef("b2", 5 * e); }, 600); },
    async (S) => { await S.put("m", "muz", { at: "nasal-bridge" }, 800); S.say("Matoga o‘ralgan muz", "nasal-bridge"); await S.wait(700); S.hush(); },
    async (S) => { await S.count(0, 10, (v) => `${Math.round(v)} daqiqa — qo‘yib yubormang`, 2200); S.hud("Qon to‘xtadi"); }] }
};
})();
