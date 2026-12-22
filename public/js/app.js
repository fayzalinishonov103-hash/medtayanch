/* MedTayanch — asosiy ilova: o‘quv yo‘li, kitob, amaliyot, mashq, imtihon, profil va o‘qituvchi paneli */
(() => {
const D = window.MED_DATA, app = document.getElementById("app"), ic = window.ic;
const $ = id => document.getElementById(id);
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const store = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const today = () => iso(new Date());
const touch = () => { const d = new Set(store("med_days", [])); d.add(today()); save("med_days", [...d]); };
const streak = () => { const d = new Set(store("med_days", [])); let n = 0; const t = new Date(); if (!d.has(iso(t))) t.setDate(t.getDate() - 1); while (d.has(iso(t))) { n++; t.setDate(t.getDate() - 1); } return n; };
const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const plain = t => String(t).toLowerCase().replace(/[‘’ʻʼ'`]/g, "");
const BOOK = D.anatomyBook, SKILLS = D.skills || [], PROCS = D.practice3dProcedures, CASES = D.clinicalCases;
const chapterIndex = i => { const n = BOOK.findIndex(c => c.id === i); return n >= 0 ? n : +i; };
const DARS = D.darslar || [], AZO = D.azolar || [];
const allChapterQuiz = () => BOOK.flatMap(c => c.chapterQuiz || []);
const darsQuiz = () => DARS.flatMap(d => d.quiz), azoQuiz = () => AZO.flatMap(a => a.quiz);
const OCHIQ = D.ochiq || [], ochiqQuiz = () => OCHIQ.flatMap(u => u.c.flatMap(c => c.q));
const ALLQ = () => [...new Map([...ochiqQuiz(), ...D.mainQuiz, ...D.boneQuiz, ...allChapterQuiz(), ...D.speedQuizCases, ...darsQuiz(), ...azoQuiz()].map(q => [q[0], q])).values()];
/* Darslardagi atamalar umumiy lug‘atga qo‘shiladi: [lotincha, o‘zbekcha, turi, izoh, dars] */
const BOL = { suyak: ["Suyaklar", "bone", "t-amber"], bogim: ["Bo‘g‘imlar", "route", "t-blue"], mushak: ["Mushaklar", "activity", "t-rose"] };
{ const have = new Set(D.terms.map(t => t[0].toLowerCase())); DARS.forEach(d => d.terms.forEach(t => { const k = t[0].toLowerCase(); if (!have.has(k)) { have.add(k); D.terms.push([t[0], t[1], BOL[d.bolim][0], t[2], d.id]); } })); }
/* Fayl saqlash: Claude ichida downloads, oddiy brauzerda havola */
let dlApi = null; if (window.claude?.use) window.claude.use("downloads").then(x => { dlApi = x; }).catch(() => {});
async function saveFile(name, data, type) {
  const blob = data instanceof Blob ? data : new Blob([data], { type });
  if (dlApi) { try { await dlApi.save({ filename: name, data: blob }); return true; } catch { return false; } }
  if (window.claude?.use) return false;
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); return true;
}
/* Sahifa ichidagi tasdiqlash oynasi (brauzer confirm oynasi ayrim joylarda ishlamaydi) */
function ask(text, yes, onYes) {
  const d = document.createElement("dialog"); d.className = "ask";
  d.innerHTML = `<p>${esc(text)}</p><div class="cta"><button class="btn" value="y">${esc(yes)}</button><button class="btn ghost" value="n">Bekor qilish</button></div>`;
  d.onclick = e => { const v = e.target.closest("button")?.value; if (!v) return; d.close(); d.remove(); if (v === "y") onYes(); };
  document.body.append(d); d.showModal();
}
const title = (h, s) => `<h1>${h}</h1>${s ? `<p class="mu">${s}</p>` : ""}`;
const bosh = (icon, h, p, more = "") => `<div class="empty">${tile(icon)}<h3>${h}</h3><p>${p}</p>${more}</div>`;
const back = (href, text) => `<a class="back" href="#${href}">${ic("left")} ${text}</a>`;
const tile = (icon, cls = "") => `<span class="tile ${cls}">${ic(icon)}</span>`;
let modelCount = 0;
fetch("models/royxat.json").then(r => r.json()).then(l => { modelCount = l.length; document.querySelectorAll("[data-mc]").forEach(e => e.textContent = fmt(modelCount)); }).catch(() => {});

/* ============ Profil ============ */
const profile = () => store("med_profile", { name: "", group: "", college: "" });
const initials = n => (n || "?").trim().split(/\s+/).map(w => w[0]).slice(0, 2).join("").toUpperCase() || "?";

/* ============ O‘quv yo‘li ============ */
// Har bob uchun: o‘qish → test → 3D (modelda qism tanlash) → amaliyot
const PRACTICE = {
  "bob-1": ["konikma", "qol-gigiyena"], "bob-2": ["trenajyor", "cpr-3d"], "bob-3": ["trenajyor", "airway-safar"], "bob-4": ["trenajyor", "forearm-splint"],
  "bob-5": ["trenajyor", "patellar-reflex"], "bob-6": ["trenajyor", "im-deltoid"], "bob-7": ["konikma", "im-ukol"], "bob-8": ["holat", "case-appendicitis"],
  "bob-9": ["holat", "case-asthma"], "bob-10": ["trenajyor", "foley-catheter"], "bob-11": ["holat", "case-mi"], "bob-12": ["holat", "case-htn"],
  "bob-13": ["trenajyor", "lumbar-puncture"], "bob-14": ["trenajyor", "otoscopy"], "bob-15": ["holat", "case-hypo"], "bob-16": ["trenajyor", "throat-exam"], "bob-17": ["konikma", "qon-toxtatish"]
};
const practiceInfo = ([type, id]) => {
  if (type === "konikma") { const s = SKILLS.find(x => x.id === id); return { href: `konikma/${id}`, name: s?.title || id, icon: "hand", done: (store("med_skills", {})[id] || 0) >= 70 }; }
  if (type === "holat") { const c = CASES.find(x => x.id === id); return { href: `holat/${id}`, name: c?.title.replace(/^\d+-holat:\s*/, "") || id, icon: "siren", done: (store("med_cases", {})[id] || 0) >= 50 }; }
  const p = PROCS.find(x => x.id === id); return { href: `trenajyor/${id}`, name: p?.title || id, icon: "syringe", done: store("med_p3d_done", []).includes(id) };
};
function moduleTasks(c) {
  const read = store("med_read_chapters", []), qs = store("med_chapter_quiz", {}), seen = store("med_atlas_seen", []);
  const pr = practiceInfo(PRACTICE[c.id] || ["konikma", SKILLS[0].id]);
  return [
    { k: "O‘qish", icon: "book", href: `kitob/${c.id}`, done: read.includes(c.id), what: `${c.number}ni o‘qing` },
    { k: "Test", icon: "check", href: `kitob/${c.id}/test`, done: (qs[c.id] || 0) >= Math.ceil((c.chapterQuiz?.length || 4) * .75), what: `${c.number} testini yeching` },
    { k: "3D ko‘rish", icon: "bone", href: `kitob/${c.id}`, done: seen.includes(c.id), what: `${c.number}: 3D modelda qism tanlang` },
    { k: "Amaliyot", icon: pr.icon, href: pr.href, done: pr.done, what: pr.name }
  ];
}
function pathState() {
  let done = 0, total = 0, next = null, nextMod = null;
  BOOK.forEach((c, n) => moduleTasks(c).forEach(t => { total++; if (t.done) done++; else if (!next) { next = t; nextMod = n; } }));
  return { done, total, pct: Math.round(done / total * 100), next, nextMod };
}

/* Kitob boblari uchun 3D sahna va tegishli darslar */
const BOB3D = {
  "bob-1": ["d-mushak"], "bob-2": ["d-umurtqa", "side"], "bob-3": ["d-kalla-top", "", 1], "bob-4": ["d-osish"], "bob-5": ["d-oyoq-bogim"], "bob-6": ["d-kokrak-mushak"], "bob-7": ["d-son-mushak", "", 1], "bob-8": ["a-ichak"], "bob-9": ["a-opka"],
  "bob-10": ["a-buyrak"], "bob-11": ["a-toj"], "bob-12": ["a-miya", "side", 1], "bob-13": ["a-miya-ichki", "side", 1], "bob-14": ["a-koz"], "bob-15": ["a-jinsiy"], "bob-16": ["a-taloq"], "bob-17": ["a-teri"]
};
const BOBDARS = { "bob-2": ["suyak-tuzilishi", "umurtqa", "kokrak-qafasi"], "bob-3": ["miya-qutisi", "yuz-suyaklari", "kalla-butun"], "bob-4": ["yelka-suyaklari", "bilak-suyaklari", "qol-panjasi", "chanoq", "son-boldir", "oyoq-panjasi"], "bob-5": ["birikish-turlari", "chakka-jag-bogimi", "gavda-bogimlari", "qol-bogimlari", "oyoq-bogimlari"], "bob-6": ["mushak-tuzilishi", "bosh-mushaklari", "boyin-mushaklari", "orqa-mushaklari", "kokrak-mushaklari", "qorin-mushaklari"], "bob-7": ["yelka-mushaklari", "bilak-mushaklari", "qol-panja-mushaklari", "chanoq-mushaklari", "son-mushaklari", "boldir-mushaklari", "oyoq-panja-mushaklari"] };
const XIRA = { "a-opka": "lobe of lung", "a-koz": "sclera|vitreous|choroid|retina|cornea", "a-tish": "gingiva", "a-toj": "" };
const markSeen = id => { const s = new Set(store("med_atlas_seen", [])); if (!s.has(id)) { s.add(id); save("med_atlas_seen", [...s]); touch(); renderDock(); } };
const markMax = (key, id, v) => { const o = store(key, {}); if (!(o[id] >= v)) { o[id] = v; save(key, o); } touch(); };
const thumb = id => `<span class="th"><img src="img/${id}.webp" alt="" loading="lazy" width="320" height="240"></span>`;
/* Bir nechta savoldan iborat kichik test (dars, a’zo, bob uchun bitta kod) */
function miniQuiz(box, bank, done) {
  let answered = 0, right = 0;
  bank.forEach(item => {
    const [q, opts, why] = item, el = document.createElement("div");
    el.className = "q"; el.innerHTML = `<p>${esc(q)}</p>`; box.append(el);
    optionButtons(el, opts, 0, ok => { record(item, ok); answered++; if (ok) right++; el.insertAdjacentHTML("beforeend", `<p class="mu rise">${esc(why)}</p>`); if (answered === bank.length) done(right, answered); });
  });
}

/* ============ Test dvigateli ============ */
const record = (item, ok) => { touch(); const w = store("med_wrong", []).filter(x => x[0] !== item[0]); if (!ok) w.push(item); save("med_wrong", w); };
function optionButtons(box, opts, correct, onAnswer) {
  const L = "ABCDEF";
  const bs = shuffle(opts.map((o, k) => [o, k])).map(([o, k], n) => {
    const b = document.createElement("button");
    b.className = "opt"; b.innerHTML = `<span>${L[n]}</span>${esc(o)}`; b.dataset.k = k; box.append(b);
    b.onclick = () => {
      const ok = k === correct;
      bs.forEach(x => { x.disabled = true; if (+x.dataset.k === correct) x.classList.add("ok"); });
      if (!ok) b.classList.add("no");
      onAnswer(ok);
    };
    return b;
  });
  return bs;
}
function runQuiz(bank, name, size = 10, backTo = "mashq") {
  const list = shuffle(bank).slice(0, size);
  let n = 0, score = 0;
  const next = () => {
    if (n === list.length) {
      const pct = Math.round(score / list.length * 100);
      if (pct > store("med_best_quiz", 0)) save("med_best_quiz", pct);
      app.innerHTML = `<div class="narrow">${back(backTo, "Orqaga")}<div class="card" style="text-align:center;padding:34px">
        <div class="ring" style="--p:${pct};width:120px;height:120px;margin:auto;font-size:1.6rem">${pct}%</div>
        <h1 style="margin-top:14px">${score} / ${list.length}</h1><p class="mu">${name}</p>
        <div class="cta" style="justify-content:center"><button class="btn" id="again">${ic("redo")} Qayta</button><a class="btn ghost" href="#xatolar">${ic("target")} Xatolar ustida ishlash</a></div></div></div>`;
      $("again").onclick = () => runQuiz(bank, name, size, backTo); Fx.kir(app);
      return;
    }
    const item = list[n], [q, opts, why] = item;
    app.innerHTML = `<div class="narrow" id="qz">${back(backTo, "Orqaga")}<div class="between"><span class="chip">${name}</span><span class="mu">${n + 1} / ${list.length}</span></div><div class="bar" style="margin:10px 0 18px"><i style="width:${n / list.length * 100}%"></i></div><h2 style="font-size:1.35rem;margin:0 0 10px">${esc(q)}</h2></div>`;
    const box = $("qz"); if (n) Fx.almash(box);
    optionButtons(box, opts, 0, ok => {
      record(item, ok); if (ok) score++;
      box.insertAdjacentHTML("beforeend", `<div class="note rise ${ok ? "good" : "bad"}">${ic(ok ? "circleok" : "bulb")}<span>${esc(why)}</span></div><div class="flex" id="aix"></div><button class="btn" id="nx" style="margin-top:12px">Davom etish ${ic("right")}</button>`); AI.explain($("aix"), item, ok);
      $("nx").onclick = () => { n++; next(); }; $("nx").focus();
    });
  };
  next();
}

/* ============ Sahifalar ============ */
const pages = {};
const fold = (t, body) => `<details class="row"><summary>${t}</summary>${body}</details>`;
const list = (h, sub, items) => () => { app.innerHTML = `<div class="narrow">${title(h, sub)}${items().join("")}</div>`; };
const topic = x => fold(esc(x.title), `<p>${x.summary || x.intro || ""}</p>${x.details ? `<p>${x.details}</p>` : ""}${x.facts ? `<ul>${x.facts.map(f => `<li>${f}</li>`).join("")}</ul>` : ""}`);

/* ---- Bosh sahifa ---- */
pages[""] = () => {
  const p = profile(), st = pathState(), read = store("med_read_chapters", []);
  const nm = BOOK[st.nextMod ?? 0];
  const term = D.terms[Math.floor(Date.now() / 864e5) % D.terms.length];
  const stat = (u, icon, cls, v, s) => `<a class="card stat" href="#${u}">${tile(icon, cls)}<div><strong>${v}</strong><span>${s}</span></div></a>`;
  const exams = store("med_exams", []);
  app.innerHTML = `<section class="hero"><div>
      <p class="eyebrow">${ic("cross")} Tibbiyot kollejlari va talabalar uchun</p>
      <h1>${p.name ? `Salom, ${esc(p.name.split(" ")[0])}!<br>` : ""}<em>Ko‘rib, bajarib</em> o‘rganing</h1>
      <p class="mu">Har bir a’zoni 3D’da aylantiring, muolajani bosqichma-bosqich bajaring, o‘zingizni imtihonda sinang. Hammasi o‘zbek tilida.</p>
      <div class="cta"><a class="btn" href="#${st.next ? st.next.href : "yol"}">${ic("play")} ${st.done ? "Davom etish" : "O‘qishni boshlash"}</a><a class="btn ghost" href="#atlas">${ic("bone")} 3D atlas</a></div>
    </div><img src="hero.webp" alt="" width="354" height="927" decoding="async"></section>
    ${st.next ? `<a class="card next" href="#${st.next.href}"><div class="ring" style="--p:${st.pct}">${st.pct}%</div><div><span class="eyebrow">${ic("route")} Keyingi qadam · ${nm.number}</span><h3 style="margin-top:4px">${esc(st.next.what)}</h3><span class="mu">O‘quv yo‘li: ${st.done} / ${st.total} vazifa bajarildi</span></div><span class="btn sm">${ic("right")}</span></a>` : ""}
    <h2>Nimadan boshlaymiz?</h2>
    <div class="grid">
      <a class="card" href="#yol">${tile("route")}<h3>O‘quv yo‘li</h3><span class="mu">${BOOK.length} modul: o‘qing → test → 3D → amaliyot</span></a>
      <a class="card" href="#dars">${tile("book", "t-amber")}<h3>3D darslar</h3><span class="mu">${DARS.length} dars: suyak, bo‘g‘im va mushaklar</span></a>
      <a class="card" href="#azolar">${tile("heart", "t-rose")}<h3>Tana a’zolari</h3><span class="mu">${AZO.length} a’zo: aylantiring, yoying, kesib ko‘ring</span></a>
      <a class="card" href="#atlas">${tile("bone", "t-blue")}<h3>3D atlas</h3><span class="mu"><span data-mc>${modelCount ? fmt(modelCount) : "2 000+"}</span> ta 3D model</span></a>
      <a class="card" href="#amaliyot">${tile("syringe", "t-rose")}<h3>Amaliyot</h3><span class="mu">${PROCS.length} ta 3D muolaja · ${SKILLS.length} OSKE · ${CASES.length} klinik holat</span></a>
      <a class="card" href="#yordamchi">${tile("spark")}<h3>AI yordamchi</h3><span class="mu">Tushunmagan joyingizni so‘rang, yangi test tuzdiring</span></a>
      <a class="card" href="#adabiyot">${tile("library", "t-blue")}<h3>Kutubxona</h3><span class="mu">28 bobli ochiq darslik va tavsiya etilgan kitoblar</span></a>
      <a class="card" href="#imtihon">${tile("cap", "t-violet")}<h3>Imtihon</h3><span class="mu">20 savol · 15 daqiqa · 5 ballik baho</span></a>
    </div>
    <div class="between"><h2>Tana a’zolari 3D’da</h2><a class="mu" href="#azolar"><b>Hammasi ${ic("right")}</b></a></div>
    <div class="strip">${AZO.slice(0, 10).map(azoCard).join("")}</div>
    <h2>Mening natijalarim</h2>
    <div class="stats">
      ${stat("profil", "flame", "t-amber", streak(), "kun ketma-ket")}
      ${stat("kitob", "book", "", `${read.length}/${BOOK.length}`, "bob o‘qildi")}
      ${stat("amaliyot", "syringe", "t-rose", `${store("med_p3d_done", []).length}/${PROCS.length}`, "muolaja")}
      ${stat("dars", "bone", "t-blue", `${Object.keys(store("med_dars", {})).length}/${DARS.length}`, "3D dars")}
      ${stat("azolar", "heart", "t-rose", `${Object.keys(store("med_azo", {})).length}/${AZO.length}`, "a’zo")}
      ${stat("adabiyot", "library", "t-blue", store("med_ochiq_read", []).length, "kutubxona bo‘limi")}
      ${stat("kartochka", "cards", "t-violet", dueTerms().length, "kartochka bugun")}
      ${stat("imtihon", "cap", "", exams.length ? exams[exams.length - 1].grade : "—", "oxirgi baho")}
    </div>
    <h2>Kun atamasi</h2>
    <a class="card flex" href="#kartochka" style="max-width:620px">${tile("lang", "t-amber")}<div style="flex:1"><b style="font-size:1.15rem">${esc(term[0])}</b> <span class="chip">${esc(term[1])}</span><p class="mu" style="margin:.3em 0 0">${esc(term[3])}</p></div></a>`;
};

/* ---- O‘quv yo‘li ---- */
pages.yol = () => {
  const st = pathState();
  app.innerHTML = `<div class="narrow">${title("O‘quv yo‘li", "Har modul 4 qadamdan iborat: o‘qing, test yeching, 3D’da ko‘ring va amalda bajaring.")}
    <div class="card flex">${`<div class="ring" style="--p:${st.pct}">${st.pct}%</div>`}<div style="flex:1"><b>${st.done} / ${st.total} vazifa bajarildi</b><div class="bar" style="margin-top:8px"><i style="width:${st.pct}%"></i></div></div>${st.next ? `<a class="btn" href="#${st.next.href}">Davom etish ${ic("right")}</a>` : `<a class="btn" href="#profil">${ic("award")} Sertifikat</a>`}</div>` +
    BOOK.map((c, n) => {
      const t = moduleTasks(c), d = t.filter(x => x.done).length;
      return `<div class="card mod ${d === 4 ? "done" : ""}"><span class="num">${d === 4 ? ic("ok") : n + 1}</span><div><span class="mu" style="font-size:.85rem">${c.number} · ${d}/4</span><h3>${esc(c.title)}</h3>
        <div class="tasks">${t.map(x => `<a class="task ${x.done ? "done" : ""}" href="#${x.href}">${ic(x.done ? "circleok" : x.icon)} ${x.k}</a>`).join("")}</div></div></div>`;
    }).join("") + "</div>";
};

/* ---- Kitob ---- */
pages.kitob = (i, sub) => {
  if (i == null || i === "") {
    const read = store("med_read_chapters", []), qs = store("med_chapter_quiz", {});
    app.innerHTML = `<div class="narrow">${title("Odam anatomiyasi", `${BOOK.length} bob · har bob oxirida test va 3D ko‘rinish`)}<div class="bar"><i style="width:${read.length / BOOK.length * 100}%"></i></div><p class="mu">${read.length} / ${BOOK.length} bob o‘qildi</p>` +
      BOOK.map(c => `<a class="row flex" href="#kitob/${c.id}">${tile(read.includes(c.id) ? "circleok" : "book", read.includes(c.id) ? "" : "t-blue")}<div style="flex:1;min-width:0"><span class="mu" style="font-size:.84rem">${c.number} · ${c.readTime || ""}</span>${qs[c.id] != null ? ` <span class="chip ok">test ${qs[c.id]}/${(c.chapterQuiz || []).length}</span>` : ""}<b style="display:block">${esc(c.title)}</b><i class="mu">${esc(c.latin)}</i></div>${ic("chev")}</a>`).join("") + "</div>";
    return;
  }
  const n = chapterIndex(i), c = BOOK[n];
  if (!c) return pages.kitob();
  save("med_last_chapter", c.id); touch();
  const isRead = store("med_read_chapters", []).includes(c.id), scn = BOB3D[c.id];
  const t = c.table, prev = BOOK[n - 1], nxt = BOOK[n + 1], pr = practiceInfo(PRACTICE[c.id] || ["konikma", SKILLS[0].id]);
  app.innerHTML = `<article class="narrow chapter">${back("kitob", "Boblar")}
    <div class="chapter-head"><span class="eyebrow">${ic("book")} ${c.number} · ${c.readTime || ""}</span>${title(esc(c.title), `<i>${esc(c.latin)}</i>`)}
      <div class="flex"><a class="btn sm" href="#kitob/${c.id}/test">${ic("check")} Test</a><a class="btn sm ghost" href="#${pr.href}">${ic(pr.icon)} Amaliyot</a></div></div>
    <p>${c.intro}</p>${scn ? `<div id="k3"></div><p class="k3-more"><a href="#atlas/${c.id}">${ic("bone")} To‘liq 3D atlasda ochish</a></p>` : ""}` +
    c.sections.map(s => `<h2>${s.heading}</h2>${s.body ? `<p>${s.body}</p>` : ""}${s.bullets ? `<ul class="facts">${s.bullets.map(b => `<li>${ic("ok")}<span>${b}</span></li>`).join("")}</ul>` : ""}`).join("") +
    (t ? `<h2>Jadval</h2><div class="scroll"><table><tr>${t.headers.map(h => `<th>${h}</th>`).join("")}</tr>${t.rows.map(row => `<tr>${row.map(x => `<td>${x}</td>`).join("")}</tr>`).join("")}</table></div>` : "") +
    (c.clinicalNote ? `<div class="note warn">${ic("siren")}<span><b>Klinik eslatma.</b> ${c.clinicalNote}</span></div>` : "") +
    `<div class="cta"><button class="btn ${isRead ? "ghost" : ""}" id="rd" ${isRead ? "disabled" : ""}>${ic("ok")} ${isRead ? "Bu bob o‘qilgan" : "O‘qib bo‘ldim"}</button></div>` +
    (BOBDARS[c.id] ? `<h2>${ic("bone")} Shu mavzudagi 3D darslar</h2><div class="grid sm">${BOBDARS[c.id].map(i => DARS.find(d => d.id === i)).filter(Boolean).map(darsCard).join("")}</div>` : "") +
    (c.chapterQuiz?.length ? `<h2 id="test">${ic("check")} O‘zingizni tekshiring</h2><div id="cq"></div><div id="cqr"></div>` : "") +
    `<div class="two">${prev ? `<a class="row" href="#kitob/${prev.id}">${ic("left")} ${prev.number}</a>` : "<span></span>"}${nxt ? `<a class="row" href="#kitob/${nxt.id}" style="text-align:right">${nxt.number}: ${esc(nxt.title)} ${ic("right")}</a>` : ""}</div></article>`;
  if (sub === "test") setTimeout(() => $("test")?.scrollIntoView({ behavior: "smooth" }), 50);
  if (scn) Ko3D.mount($("k3"), { id: scn[0], view: scn[1], rang: scn[2], xira: XIRA[scn[0]], onPick: () => markSeen(c.id), nom: c.title, royxat: c.sections.map(x => x.heading.replace(/<[^>]+>/g, "")).slice(0, 6) });
  $("rd").onclick = e => { const r = new Set(store("med_read_chapters", [])); r.add(c.id); save("med_read_chapters", [...r]); touch(); e.currentTarget.disabled = true; e.currentTarget.classList.add("ghost"); e.currentTarget.innerHTML = `${ic("ok")} Bu bob o‘qilgan`; renderDock(); };
  if (!c.chapterQuiz?.length) return;
  miniQuiz($("cq"), c.chapterQuiz, (right, answered) => {
    markMax("med_chapter_quiz", c.id, right);
    const good = right >= Math.ceil(answered * .75);
    $("cqr").innerHTML = `<div class="note ${good ? "good" : "warn"}">${ic(good ? "trophy" : "redo")}<span><b>Natija: ${right} / ${answered}.</b> ${good ? "Bob o‘zlashtirildi!" : "Xato savollar «Xatolar» bo‘limiga tushdi. Bobni qayta ko‘rib chiqing."}</span></div>`;
    renderDock();
  });
};

/* ---- 3D darslar ---- */
const darsCard = d => { const v = store("med_dars", {})[d.id]; return `<a class="card pic" href="#dars/${d.id}">${thumb(d.v)}<div><h3>${esc(d.t)}</h3><span class="mu">${v != null ? `<b class="okt">${ic("circleok")} ${v}%</b>` : esc(d.lat)}</span></div></a>`; };
pages.dars = id => {
  const n = DARS.findIndex(d => d.id === id), d = DARS[n];
  if (!d) {
    const res = store("med_dars", {}), k = Object.keys(res).length;
    app.innerHTML = title("3D darslar", `${DARS.length} ta dars: suyaklar, bo‘g‘imlar va mushaklar. Har birida aylanadigan 3D model, qisqa tushuntirish, atamalar va test bor.`) +
      `<div class="card flex">${tile("book", "t-amber")}<div style="flex:1 1 260px"><b>${k} / ${DARS.length} dars tugatildi</b><div class="bar" style="margin-top:8px"><i style="width:${k / DARS.length * 100}%"></i></div></div><a class="btn" href="#dars/${(DARS.find(x => res[x.id] == null) || DARS[0]).id}">${k ? "Davom etish" : "Boshlash"} ${ic("right")}</a></div>` +
      Object.entries(BOL).map(([b, [t]]) => `<h2>${t}</h2><div class="grid sm">${DARS.filter(x => x.bolim === b).map(darsCard).join("")}</div>`).join("") +
      `<p class="mu src">Darslar matni mustaqil yozilgan. Mavzular ketma-ketligi M. R. Sapinning «Атлас анатомии человека» kitobi (1-jild, 2006) bilan mos, har darsda kitobdagi betlar ko‘rsatilgan.</p>`;
    return;
  }
  const nx = DARS[n + 1], pv = DARS[n - 1];
  app.innerHTML = `<article class="lesson">${back("dars", "3D darslar")}<span class="eyebrow">${BOL[d.bolim][0]} · ${n + 1}-dars</span>${title(esc(d.t), `<i>${esc(d.lat)}</i> · Sapin atlasi, 1-jild: ${esc(d.bet)}-betlar`)}
    <div class="split"><div id="k3" class="sticky"></div><div>
      <p class="lead">${esc(d.intro)}</p>
      ${d.points.map(([h, t]) => `<div class="pt2"><h3>${esc(h)}</h3><p>${esc(t)}</p></div>`).join("")}
      <div class="note warn">${ic("siren")}<span><b>Amaliyotda.</b> ${esc(d.clin)}</span></div></div></div>
    <h2>Atamalar</h2><div class="terms">${d.terms.map(t => `<div><b>${esc(t[0])}</b><span>${esc(t[1])}</span><small>${esc(t[2])}</small></div>`).join("")}</div>
    <h2>O‘zingizni tekshiring</h2><div class="narrow"><div id="cq"></div><div id="cqr"></div></div>
    <div class="two">${pv ? `<a class="row" href="#dars/${pv.id}">${ic("left")} ${esc(pv.t)}</a>` : "<span></span>"}${nx ? `<a class="row" href="#dars/${nx.id}" style="text-align:right">${esc(nx.t)} ${ic("right")}</a>` : ""}</div></article>`;
  Ko3D.mount($("k3"), { id: d.v, view: d.view, rang: d.rang, xira: d.xira, nom: d.t, royxat: d.terms.slice(0, 8).map(t => [t[1], t[0]]) });
  miniQuiz($("cq"), d.quiz, (right, all) => {
    markMax("med_dars", d.id, Math.round(right / all * 100));
    $("cqr").innerHTML = `<div class="note ${right === all ? "good" : "warn"}">${ic(right === all ? "trophy" : "redo")}<span><b>Natija: ${right} / ${all}.</b> ${right === all ? "Dars o‘zlashtirildi!" : "Xato savollar «Xatolar» bo‘limiga tushdi."}</span></div>${nx ? `<a class="btn" href="#dars/${nx.id}">Keyingi dars ${ic("right")}</a>` : ""}`;
  });
};

/* ---- Tana a’zolari ---- */
const azoCard = a => { const v = store("med_azo", {})[a.id]; return `<a class="card pic" href="#azolar/${a.id}">${thumb(a.sahna[0][0])}<div><h3>${esc(a.t)}</h3><span class="mu">${v != null ? `<b class="okt">${ic("circleok")} ${v}%</b>` : esc(a.lat)}</span></div></a>`; };
pages.azolar = id => {
  const n = AZO.findIndex(a => a.id === id), a = AZO[n];
  if (!a) {
    const res = store("med_azo", {}), k = Object.keys(res).length;
    app.innerHTML = title("Tana a’zolari", `A’zoni tanlang: 3D modelini aylantiring, qismlarga ajrating, kesib ichini ko‘ring. ${k ? `O‘rganildi: ${k} / ${AZO.length}.` : ""}`) +
      [...new Set(AZO.map(x => x.guruh))].map(g => `<h2>${esc(g)}</h2><div class="grid sm">${AZO.filter(x => x.guruh === g).map(azoCard).join("")}</div>`).join("");
    return;
  }
  const nx = AZO[(n + 1) % AZO.length];
  app.innerHTML = `<article class="lesson">${back("azolar", "Tana a’zolari")}<span class="eyebrow">${esc(a.guruh)}</span>${title(esc(a.t), `<i>${esc(a.lat)}</i>`)}
    <div class="split"><div class="sticky">${a.sahna.length > 1 ? `<div class="tabs" id="sc">${a.sahna.map((x, i) => `<button type="button" data-i="${i}" aria-selected="${!i}">${esc(x[1])}</button>`).join("")}</div>` : ""}<div id="k3"></div></div><div>
      <div class="nums">${a.raqam.map(([v, t]) => `<div><b>${esc(v)}</b><span>${esc(t)}</span></div>`).join("")}</div>
      <div class="pt2"><h3>Qayerda joylashgan</h3><p>${esc(a.joy)}</p></div>
      <div class="pt2"><h3>Tuzilishi</h3><ul class="facts">${a.tuz.map(x => `<li>${ic("ok")}<span>${esc(x)}</span></li>`).join("")}</ul></div>
      <div class="pt2"><h3>Qanday ishlaydi</h3><ol class="flow">${a.ish.map(x => `<li>${esc(x)}</li>`).join("")}</ol></div>
      <div class="note warn">${ic("siren")}<span><b>Amaliyotda.</b> ${esc(a.kasal)}</span></div>
      <div class="flex">${a.amal.map(([h, t]) => `<a class="btn sm ghost" href="#${h}">${esc(t)}</a>`).join("")}<a class="btn sm ghost" href="#kitob/${a.bob}">${ic("book")} Kitobda o‘qish</a></div></div></div>
    <h2>O‘zingizni tekshiring</h2><div class="narrow"><div id="cq"></div><div id="cqr"></div></div>
    <a class="row between" href="#azolar/${nx.id}"><span class="mu">Keyingi a’zo</span><b>${esc(nx.t)} ${ic("right")}</b></a></article>`;
  const show = i => Ko3D.mount($("k3"), { id: a.sahna[i][0], view: a.view, rang: a.rang, xira: a.xira, jon: a.jon, nom: a.t, royxat: a.tuz.slice(0, 6) });
  if ($("sc")) $("sc").onclick = e => { const b = e.target.closest("button"); if (!b) return; $("sc").querySelectorAll("button").forEach(x => x.setAttribute("aria-selected", x === b)); show(+b.dataset.i); };
  show(0);
  miniQuiz($("cq"), a.quiz, (right, all) => {
    markMax("med_azo", a.id, Math.round(right / all * 100));
    $("cqr").innerHTML = `<div class="note ${right === all ? "good" : "warn"}">${ic(right === all ? "trophy" : "redo")}<span><b>Natija: ${right} / ${all}.</b> ${right === all ? "A’zo o‘zlashtirildi!" : "Xato savollar «Xatolar» bo‘limiga tushdi."}</span></div>`;
  });
};

/* ---- 3D atlas va trenajyor: sahifaning o‘ziga o‘rnatiladi (iframe’siz) ---- */
const OYNA = location.pathname;
let ichki = null, navbat = 0;
const ichkiYop = () => { navbat++; ichki?.stop(); ichki = null; };
const kutish = t => `<div class="f3"><span class="sk h"></span><span class="sk b" style="width:min(420px,80%)"></span><p>${t}</p></div>`;
pages.atlas = i => {
  const c = i ? BOOK[chapterIndex(i)] : null;
  app.innerHTML = (c ? `<div class="wide-bar">${ic("left")}<a href="#kitob/${c.id}">${c.number}: ${esc(c.title)}</a></div>` : "") + `<div class="full${c ? " b" : ""}" id="i3"></div>`;
  const box = $("i3");
  const boshla = async () => {
    ichkiYop(); const my = navbat; box.innerHTML = kutish("3D atlas tayyorlanmoqda…");
    try {
      await MedYukla.uch(true); await MedYukla.skript("js/atlas3d.js"); if (my !== navbat) return;
      const h = document.createElement("div"); box.replaceChildren(h);
      ichki = MedAtlas(h, { ...(c ? { system: c.atlasSystem, query: c.atlasQuery || "" } : {}), onUse: () => { if (c) markSeen(c.id); }, onFail: xato }); await ichki.ready;
    } catch (e) { if (my === navbat) xato(); }
  };
  const xato = () => { ichkiYop(); if (box.isConnected) MedYukla.karta(box, { nom: "3D atlas", royxat: D.systemTopics.slice(0, 6).map(x => x.title), havola: OYNA + "#atlas", qayta: boshla }); };
  boshla();
};

/* ---- Amaliyot ---- */
const CAT_ICON = { inyeksiya: ["syringe", "t-rose"], olchov: ["activity", "t-blue"], korik: ["eye", "t-violet"], shoshilinch: ["ambulance", "t-amber"], jarrohlik: ["cross", ""] };
pages.amaliyot = () => {
  const done = store("med_p3d_done", []), best = store("med_skills", {}), cs = store("med_cases", {});
  const tabs = [["trenajyor", "syringe", "3D muolajalar"], ["osk", "hand", "OSKE ko‘nikmalar"], ["holatlar", "siren", "Klinik holatlar"], ["vizual", "activity", "EKG va tinglash"]];
  const cur = store("med_amal_tab", "trenajyor");
  app.innerHTML = title("Amaliyot", "Qo‘l bilan bajarib o‘rganing. Har bir mashq bosqichma-bosqich olib boradi.") +
    `<div class="tabs" role="tablist">${tabs.map(([k, i, n]) => `<button role="tab" data-t="${k}" aria-selected="${k === cur}">${ic(i)} ${n}</button>`).join("")}</div><div id="am"></div>`;
  let tayyor = false;
  const show = k => {
    save("med_amal_tab", k); if (tayyor) queueMicrotask(() => { Fx.almash($("am")); Fx.qator($("am")); });
    app.querySelectorAll(".tabs button").forEach(b => b.setAttribute("aria-selected", b.dataset.t === k));
    const am = $("am");
    if (k === "trenajyor") am.innerHTML = `<p class="mu">Bemor tanasini aylantiring, joyini toping, asbobni to‘g‘ri burchakda ushlang va muolajani qadamma-qadam bajaring.</p>` + D.practice3dCategories.filter(c => c.id !== "all").map(cat => `<h2>${cat.label.replace(/\s*\(\d+\)/, "")}</h2><div class="grid sm">` +
      PROCS.filter(p => p.cat === cat.id).map(p => `<a class="card pic" href="#trenajyor/${p.id}">${thumb("p-" + p.id)}<div><h3>${esc(p.title.replace(/ \(3D[^)]*\)/, ""))}</h3><span class="mu" style="font-size:.85rem">${done.includes(p.id) ? `<b class="okt">${ic("circleok")} O‘zlashtirildi</b>` : "3D mashq"}</span></div></a>`).join("") + "</div>").join("");
    if (k === "osk") am.innerHTML = `<p class="mu">OSKE — amaliy imtihon. Avval qadamlarni o‘rganing, keyin tartibini tiklab o‘zingizni sinang.</p><div class="grid sm">` + SKILLS.map(s => `<a class="card" href="#konikma/${s.id}">${tile(best[s.id] >= 70 ? "circleok" : "hand", best[s.id] >= 70 ? "" : "t-violet")}<h3>${esc(s.title)}</h3><span class="mu" style="font-size:.85rem">${s.time} · ${s.steps.length} qadam${best[s.id] != null ? ` · <b>${best[s.id]}%</b>` : ""}</span></a>`).join("") + "</div>";
    if (k === "holatlar") am.innerHTML = casesGrid(cs);
    if (k === "vizual") am.innerHTML = `<div class="grid"><a class="card" href="#ekg">${tile("activity", "t-rose")}<h3>Jonli EKG</h3><span class="mu">5 ta ritmni ko‘rib o‘rganing va o‘yinda taniting</span></a><a class="card" href="#tinglash">${tile("steth", "t-blue")}<h3>Auskultatsiya xaritasi</h3><span class="mu">Ko‘krakdagi nuqtalarni bosing va tovushini eshiting</span></a><a class="card" href="#trenajyor/ausc-heart-3d">${tile("heart", "t-rose")}<h3>3D auskultatsiya</h3><span class="mu">Fonendoskopni ko‘krakda klapan nuqtalariga qo‘ying</span></a><a class="card" href="#meyorlar">${tile("calc", "t-amber")}<h3>Me’yorlar va kalkulyator</h3><span class="mu">Hayotiy ko‘rsatkichlar, qon tahlili, BMI</span></a></div>`;
  };
  app.querySelectorAll(".tabs button").forEach(b => b.onclick = () => show(b.dataset.t));
  show(cur); tayyor = true;
};
pages.trenajyor = id => {
  app.innerHTML = `<div class="wide-bar">${ic("left")}<a href="#amaliyot">Amaliyot</a><span class="mu">· 3D muolaja</span></div><div class="full b" id="i3"></div>`;
  const box = $("i3");
  const boshla = async id => {
    ichkiYop(); const my = navbat; box.innerHTML = kutish("Muolaja xonasi tayyorlanmoqda…");
    try {
      for (const f of ["data/amal3d_nuqta.js", "data/amal3d.js", "js/amal3d.js", "js/amal_ui.js"]) await MedYukla.skript(f);
      if (my !== navbat) return;
      const h = document.createElement("div"); box.replaceChildren(h);
      ichki = MedAmal(h, id, { onProgress: renderDock, onRetry: boshla, onOpen: x => { try { if (location.hash !== "#trenajyor/" + x) history.replaceState(null, "", "#trenajyor/" + x); } catch {} } });
    } catch (e) { if (my === navbat) { ichkiYop(); MedYukla.karta(box, { nom: "Muolaja trenajyori", royxat: PROCS.slice(0, 6).map(x => x.title.replace(/ \(3D[^)]*\)/, "")), havola: OYNA + "#amaliyot", qayta: () => boshla(id) }); } }
  };
  boshla(id);
};

/* OSKE ko‘nikmasi → 3D muolaja; klinik holat → 3D a’zo */
const SK3D = { aqb: "bp-measure", "im-ukol": "im-deltoid", "vena-kateter": "iv-cannula", yor: "cpr-3d", geymlix: "heimlich-3d", ekg: "ecg-leads", glyukometr: "glucometer", "qon-toxtatish": "tourniquet-bleed" };
const CASE3D = { "case-appendicitis": ["a-ichak", "Og‘riq manbai: ko‘r ichak o‘simtasi (qizil)."], "case-mi": ["a-toj", "Tiqilgan tomirni toping: oldingi qorinchalararo shox."], "case-hypo": ["a-pankreas", "Insulin me’da osti bezida ishlab chiqariladi."], "case-anaphylaxis": ["a-opka", "Allergik shishda bronxlar torayadi."], "case-asthma": ["a-opka", "Xurujda mayda bronxlar torayadi."], "case-htn": ["a-tomir", "Yuqori bosim aorta, yurak va buyrakka zarar yetkazadi."] };

/* ---- OSKE ko‘nikma ---- */
pages.konikma = id => {
  const n = Math.max(0, SKILLS.findIndex(s => s.id === id)), s = SKILLS[n];
  if (!s) return pages.amaliyot();
  const nxt = SKILLS[n + 1];
  app.innerHTML = `<div class="narrow">${back("amaliyot", "Amaliyot")}<span class="eyebrow">${ic("hand")} OSKE · ${s.cat} · ${s.time}</span>${title(esc(s.title), esc(s.goal))}` +
    (SK3D[s.id] ? `<p><a class="btn sm" href="#trenajyor/${SK3D[s.id]}">${ic("bone")} 3D’da bajarish</a></p>` : "") +
    `<div class="flex" style="gap:4px">${s.tools.map(t => `<span class="chip gray">${esc(t)}</span>`).join("")}</div>` +
    `<div class="tabs" role="tablist"><button role="tab" aria-selected="true" data-m="learn">${ic("book")} O‘rganish</button><button role="tab" aria-selected="false" data-m="exam">${ic("target")} O‘zimni sinash</button></div><div id="sk"></div>` +
    (nxt ? `<a class="row between" href="#konikma/${nxt.id}"><span class="mu">Keyingi ko‘nikma</span><b>${esc(nxt.title)} ${ic("right")}</b></a>` : "") + "</div>";
  const box = $("sk");
  const learn = () => {
    box.innerHTML = `<p class="mu" id="cnt"></p><ol class="steps">${s.steps.map(([t, w], k) => `<li><input type="checkbox" id="st${k}"><label for="st${k}"><b>${k + 1}. ${esc(t)}</b><small>${esc(w)}</small></label></li>`).join("")}</ol>` +
      `<div class="note bad">${ic("x")}<span><b>Ko‘p uchraydigan xatolar:</b> ${s.mistakes.map(esc).join("; ")}.</span></div><button class="btn" id="toexam">${ic("target")} Endi o‘zimni sinayman</button>`;
    const upd = () => { $("cnt").textContent = `Belgilangan: ${box.querySelectorAll("input:checked").length} / ${s.steps.length} qadam`; };
    box.querySelectorAll("input").forEach(x => x.onchange = () => { x.closest("li").classList.toggle("done", x.checked); upd(); });
    $("toexam").onclick = () => app.querySelector('[data-m="exam"]').click();
    upd();
  };
  const exam = () => {
    let placed = 0, errors = 0;
    box.innerHTML = `<div class="note">${ic("target")}<span>Qadamlarni <b>to‘g‘ri tartibda</b> bosing. Har bir xato ball kamaytiradi.</span></div><ol class="steps" id="done"></ol><div id="pool"></div>`;
    shuffle(s.steps.map((x, k) => k)).forEach(k => {
      const b = document.createElement("button"); b.className = "opt"; b.innerHTML = `<span>${ic("mouse")}</span>${esc(s.steps[k][0])}`; $("pool").append(b);
      b.onclick = () => {
        if (k !== placed) { errors++; b.classList.remove("shake"); void b.offsetWidth; b.classList.add("no", "shake"); setTimeout(() => b.classList.remove("no"), 600); return; }
        placed++; b.remove(); touch();
        $("done").insertAdjacentHTML("beforeend", `<li class="done"><span style="color:var(--ok)">${ic("circleok")}</span><span><b>${placed}. ${esc(s.steps[k][0])}</b><small>${esc(s.steps[k][1])}</small></span></li>`);
        if (placed === s.steps.length) {
          const pct = Math.max(0, Math.round((s.steps.length - errors) / s.steps.length * 100));
          const best = store("med_skills", {}); best[s.id] = Math.max(best[s.id] || 0, pct); save("med_skills", best);
          box.insertAdjacentHTML("beforeend", `<div class="note ${pct >= 70 ? "good" : "warn"}">${ic(pct >= 70 ? "trophy" : "redo")}<span><b>Natija: ${pct}%</b> · xatolar: ${errors}. ${pct >= 70 ? "Ko‘nikma o‘zlashtirildi!" : "Yana bir bor o‘rganib, qayta urinib ko‘ring."}</span></div><button class="btn ghost" id="re">${ic("redo")} Qayta sinash</button>`);
          $("re").onclick = exam; renderDock();
        }
      };
    });
  };
  app.querySelectorAll(".tabs button").forEach(b => b.onclick = () => {
    app.querySelectorAll(".tabs button").forEach(x => x.setAttribute("aria-selected", x === b));
    (b.dataset.m === "learn" ? learn : exam)();
  });
  learn();
};

/* ---- Klinik holatlar (interaktiv) ---- */
const casesGrid = cs => `<p class="mu">Bemorni ko‘ring, tashxis qo‘ying va birinchi yordamni tanlang.</p><div class="grid sm">` + CASES.map(c => `<a class="card" href="#holat/${c.id}">${tile(cs[c.id] != null ? "circleok" : "siren", cs[c.id] != null ? "" : "t-blue")}<h3>${esc(c.title.replace(/^\d+-holat:\s*/, ""))}</h3><span class="mu" style="font-size:.85rem">${esc(c.patient.split(",")[0])}${cs[c.id] != null ? ` · <b>${cs[c.id]}%</b>` : ""}</span></a>`).join("") + "</div>";
pages.holatlar = () => { app.innerHTML = title("Klinik holatlar", "Haqiqiy vaziyatlar: o‘ylang, tanlang, o‘rganing.") + casesGrid(store("med_cases", {})); };
pages.holat = id => {
  const n = Math.max(0, CASES.findIndex(c => c.id === id)), c = CASES[n], nxt = CASES[(n + 1) % CASES.length];
  let pts = 0; Ko3D.unmount();
  app.innerHTML = `<div class="narrow">${back("holatlar", "Klinik holatlar")}<span class="eyebrow">${ic("siren")} Klinik holat ${n + 1} / ${CASES.length}</span>${title(esc(c.title.replace(/^\d+-holat:\s*/, "")))}
    <div class="card"><div class="patient"><span class="av">${ic("user")}</span><div><b>${esc(c.patient)}</b><p>${esc(c.complaint)}</p></div></div>
    <div class="vitals">${Object.entries(c.vitals || {}).map(([k, v]) => `<div class="vital"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join("")}</div>
    <div class="note">${ic("steth")}<span><b>Ko‘rik:</b> ${esc(c.exam)}</span></div></div>
    <h2>${ic("brain")} 1. Taxminiy tashxisingiz?</h2><div id="dx"></div><div id="s2"></div></div>`;
  optionButtons($("dx"), c.diagnoses, c.correctDx, ok => {
    if (ok) pts += 50;
    $("dx").insertAdjacentHTML("beforeend", `<div class="note ${ok ? "good" : "bad"}">${ic(ok ? "circleok" : "x")}<span>${ok ? "To‘g‘ri tashxis!" : `To‘g‘ri javob: <b>${esc(c.diagnoses[c.correctDx])}</b>.`}</span></div>`);
    $("s2").innerHTML = `<h2>${ic("ambulance")} 2. Birinchi navbatda nima qilasiz?</h2><div id="ac"></div><div id="s3"></div>`;
    optionButtons($("ac"), c.actions, c.correctAction, ok2 => {
      if (ok2) pts += 50;
      touch();
      const cs = store("med_cases", {}); cs[c.id] = Math.max(cs[c.id] || 0, pts); save("med_cases", cs);
      $("s3").innerHTML = `<div class="note ${ok2 ? "good" : "bad"}">${ic(ok2 ? "circleok" : "x")}<span>${ok2 ? "To‘g‘ri tanlov!" : `To‘g‘ri javob: <b>${esc(c.actions[c.correctAction])}</b>.`}</span></div>
        <div class="card" style="margin-top:14px"><div class="between"><h3>${ic("bulb")} Izoh</h3><span class="chip ${pts >= 50 ? "ok" : "rose"}">Natija: ${pts}%</span></div><p>${esc(c.explanation)}</p></div>${CASE3D[c.id] ? `<h2>${ic("bone")} 3D’da ko‘ring</h2><p class="mu">${CASE3D[c.id][1]}</p><div id="k3"></div>` : ""}
        <div class="cta"><a class="btn" href="#holat/${nxt.id}">Keyingi holat ${ic("right")}</a><button class="btn ghost" id="re">${ic("redo")} Qayta</button></div>`;
      $("re").onclick = () => pages.holat(c.id);
      if (CASE3D[c.id]) { const v = CASE3D[c.id][0]; Ko3D.mount($("k3"), { id: v, xira: XIRA[v], nom: "A’zo modeli" }); }
      renderDock();
    });
  });
};

/* ---- Jonli EKG ---- */
function ecgPath(m, w = 900, h = 180, seed = 1) {
  let rnd = seed; const r = () => (rnd = (rnd * 9301 + 49297) % 233280) / 233280;
  const base = h * .58, pxPerSec = 150, rr = 60 / m.bpm * pxPerSec;
  let x = 0, d = `M0 ${base}`, beat = 0;
  const L = (dx, dy) => { x += dx; d += ` L${x.toFixed(1)} ${(base - dy).toFixed(1)}`; };
  while (x < w + 50) {
    let gap = rr; if (m.irregular) gap = rr * (0.6 + r() * 0.8);
    const pvc = m.pvc && beat % 4 === 3;
    const flat = Math.max(4, gap - 90);
    if (!m.pWave) { for (let k = 0; k < flat / 6; k++) L(6, (r() - .5) * 8); } else L(flat * .55, 0);
    if (m.pWave && !pvc) { L(6, 6); L(6, 10); L(6, 6); L(6, 0); L(10, 0); } else if (m.pWave) L(34, 0);
    if (pvc) { L(8, -10); L(14, 70); L(14, -40); L(14, 0); L(20, -18); L(20, 0); x += 30; d += ` L${x} ${base}`; }
    else { L(4, -8); L(5, 72); L(6, -18); L(5, 0); L(14, 0); L(10, 12); L(10, 16); L(10, 6); L(8, 0); }
    if (m.pWave) L(flat * .45, 0);
    beat++;
  }
  return d;
}
const ecgSvg = (m, seed) => `<div class="ecg"><svg viewBox="0 0 900 180" role="img" aria-label="${esc(m.name)} EKG">
  <defs><pattern id="g1" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M10 0H0V10" fill="none" stroke="#0e3a3f" stroke-width=".6"/></pattern><pattern id="g5" width="50" height="50" patternUnits="userSpaceOnUse"><rect width="50" height="50" fill="url(#g1)"/><path d="M50 0H0V50" fill="none" stroke="#145058" stroke-width="1.2"/></pattern></defs>
  <rect width="900" height="180" fill="url(#g5)"/><path class="line" pathLength="1000" d="${ecgPath(m, 900, 180, seed)}"/></svg></div>`;
pages.ekg = () => {
  const M = D.ecgModes;
  app.innerHTML = `<div class="narrow">${back("amaliyot", "Amaliyot")}${title("Jonli EKG", "Ritmni tanlang va chiziqni kuzating. Keyin o‘yinda o‘zingizni sinang.")}
    <div class="tabs">${M.map((m, k) => `<button data-k="${k}" aria-selected="${k === 0}">${esc(m.name)}</button>`).join("")}</div><div id="ev"></div>
    <a class="card flex" href="#ekgoyin" style="margin-top:16px">${tile("target", "t-rose")}<div style="flex:1"><h3>EKG o‘yini</h3><span class="mu">Chiziqqa qarab ritmni toping — 10 savol</span></div>${ic("right")}</a></div>`;
  const show = k => {
    const m = M[k];
    app.querySelectorAll(".tabs button").forEach(b => b.setAttribute("aria-selected", +b.dataset.k === k));
    $("ev").innerHTML = ecgSvg(m, k + 3) + `<div class="card" style="margin-top:12px"><div class="between"><h3>${esc(m.name)}</h3><span class="chip rose">${ic("heart")} ${m.bpm} /daq</span></div><p>${esc(m.summary)}</p>
      <div class="flex">${[["P tishcha", m.pWave], ["Muntazam ritm", !m.irregular], ["Ekstrasistola", m.pvc]].map(([n, v]) => `<span class="chip ${v ? "ok" : "gray"}">${ic(v ? "ok" : "x")} ${n}</span>`).join("")}</div></div>`;
  };
  app.querySelectorAll(".tabs button").forEach(b => b.onclick = () => show(+b.dataset.k));
  show(0);
};
pages.ekgoyin = () => {
  const M = D.ecgModes; let n = 0, score = 0; const N = 10;
  const next = () => {
    if (n === N) { touch(); const pct = score * 10; if (pct > store("med_best_ecg", 0)) save("med_best_ecg", pct); app.innerHTML = `<div class="narrow">${back("ekg", "EKG")}<div class="card" style="text-align:center;padding:34px"><div class="ring" style="--p:${pct};width:120px;height:120px;margin:auto;font-size:1.6rem">${pct}%</div><h1>${score} / ${N}</h1><p class="mu">EKG o‘yini</p><button class="btn" id="again">${ic("redo")} Qayta o‘ynash</button></div></div>`; $("again").onclick = pages.ekgoyin; return; }
    const k = Math.floor(Math.random() * M.length), m = M[k];
    app.innerHTML = `<div class="narrow" id="eg">${back("ekg", "EKG")}<div class="between"><span class="chip rose">${ic("activity")} EKG o‘yini</span><span class="mu">${n + 1} / ${N} · ball: ${score}</span></div><h2>Bu qaysi ritm?</h2>${ecgSvg(m, Math.floor(Math.random() * 999))}<div id="eo" style="margin-top:12px"></div></div>`;
    optionButtons($("eo"), M.map(x => x.name), k, ok => {
      if (ok) score++;
      $("eo").insertAdjacentHTML("beforeend", `<div class="note ${ok ? "good" : "bad"}">${ic(ok ? "circleok" : "bulb")}<span>${esc(m.summary)}</span></div><button class="btn" id="nx">Keyingi ${ic("right")}</button>`);
      $("nx").onclick = () => { n++; next(); };
    });
  };
  next();
};

/* ---- Auskultatsiya xaritasi ---- */
let actx, aTimer;
const stopSound = () => { clearInterval(aTimer); aTimer = null; };
function playSound(kind) {
  stopSound();
  try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); } catch { return; }
  const thump = (f, dur, at, vol) => { const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = f; o.type = "sine"; g.gain.setValueAtTime(0, actx.currentTime + at); g.gain.linearRampToValueAtTime(vol, actx.currentTime + at + .01); g.gain.exponentialRampToValueAtTime(.001, actx.currentTime + at + dur); o.connect(g).connect(actx.destination); o.start(actx.currentTime + at); o.stop(actx.currentTime + at + dur + .05); };
  const breath = wheeze => { const len = actx.sampleRate * 1.6, buf = actx.createBuffer(1, len, actx.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.sin(Math.PI * i / len) * .25; const s = actx.createBufferSource(); s.buffer = buf; const f = actx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = wheeze ? 900 : 380; f.Q.value = wheeze ? 12 : .8; s.connect(f).connect(actx.destination); s.start(); if (wheeze) thump(620, 1.2, .3, .05); };
  if (kind === "heart") { const b = () => { thump(70, .09, 0, .5); thump(90, .07, .25, .4); }; b(); aTimer = setInterval(b, 850); }
  else { breath(kind === "lung-wheeze"); aTimer = setInterval(() => breath(kind === "lung-wheeze"), 2200); }
}
const torso = pts => `<div class="torso card"><svg viewBox="0 0 380 300" role="img" aria-label="Ko‘krak qafasi">
  <path d="M160 20 h60 v22 q60 6 92 30 q14 40 10 120 q-4 60 -20 100 h-224 q-16 -40 -20 -100 q-4 -80 10 -120 q32 -24 92 -30z" fill="var(--card2)" stroke="var(--ln)" stroke-width="2"/>
  ${[0, 1, 2, 3, 4, 5].map(k => `<path d="M190 ${92 + k * 24} q-60 ${-8 + k} -${96 - k * 2} ${10 + k * 4}" fill="none" stroke="var(--ln)" stroke-width="5" stroke-linecap="round"/><path d="M190 ${92 + k * 24} q60 ${-8 + k} ${96 - k * 2} ${10 + k * 4}" fill="none" stroke="var(--ln)" stroke-width="5" stroke-linecap="round"/>`).join("")}
  <rect x="182" y="74" width="16" height="120" rx="7" fill="var(--ln)"/>
  <path d="M206 120 q40 -6 50 30 q4 30 -30 44 q-30 -4 -26 -40z" fill="var(--rose)" opacity=".14"/>
  <text x="190" y="290" text-anchor="middle" font-size="11" fill="var(--mu)">O‘ng ← bemor → Chap</text>
  ${pts.map((p, k) => `<g class="pt" data-k="${k}" tabindex="0" role="button" aria-label="${esc(p.name)}"><circle cx="${p.x}" cy="${p.y}" r="12" fill="${p.kind === "heart" ? "var(--rose)" : "var(--blue)"}" stroke="#fff" stroke-width="3"/><text x="${p.x}" y="${p.y + 4}" text-anchor="middle" fill="#fff" font-size="11" font-weight="800" pointer-events="none">${k + 1}</text></g>`).join("")}
  </svg></div>`;
pages.tinglash = () => {
  const P = D.auscultationPoints;
  app.innerHTML = `<div class="narrow">${back("amaliyot", "Amaliyot")}${title("Auskultatsiya xaritasi", "Nuqtani bosing — joyini, ma’nosini o‘qing va tovushini eshiting (ovozni yoqing).")}
    <div class="flex" style="align-items:flex-start"><div style="flex:1 1 320px">${torso(P)}</div><div style="flex:1 1 280px" id="ai"><div class="note">${ic("mouse")}<span>Chapdagi raqamli nuqtalardan birini bosing.</span></div></div></div>
    <a class="card flex" href="#tinglashoyin" style="margin-top:16px">${tile("target", "t-blue")}<div style="flex:1"><h3>Nuqtani top o‘yini</h3><span class="mu">Nomi berilgan nuqtani ko‘krakda toping</span></div>${ic("right")}</a></div>`;
  app.querySelectorAll(".pt").forEach(g => g.onclick = g.onkeydown = e => {
    if (e.type === "keydown" && e.key !== "Enter") return;
    const p = P[+g.dataset.k];
    app.querySelectorAll(".pt").forEach(x => x.classList.toggle("sel", x === g));
    $("ai").innerHTML = `<div class="card"><span class="chip ${p.kind === "heart" ? "rose" : "blue"}">${ic(p.kind === "heart" ? "heart" : "activity")} ${p.kind === "heart" ? "Yurak" : "O‘pka"}</span><h3 style="margin-top:8px">${esc(p.name)}</h3><p class="mu">${ic("target")} ${esc(p.loc)}</p><p>${esc(p.desc)}</p><div class="flex"><button class="btn sm" id="pl">${ic("play")} Tovushni eshitish</button><button class="btn sm ghost" id="st">To‘xtatish</button></div></div>`;
    $("pl").onclick = () => playSound(p.kind); $("st").onclick = stopSound; touch();
  });
};
pages.tinglashoyin = () => {
  const P = D.auscultationPoints; let n = 0, score = 0; const N = 7, order = shuffle(P.map((p, k) => k));
  const next = () => {
    if (n === N) { app.innerHTML = `<div class="narrow">${back("tinglash", "Xarita")}<div class="card" style="text-align:center;padding:34px"><h1>${score} / ${N}</h1><p class="mu">Nuqtani top o‘yini</p><button class="btn" id="again">${ic("redo")} Qayta</button></div></div>`; $("again").onclick = pages.tinglashoyin; touch(); return; }
    const t = P[order[n]];
    app.innerHTML = `<div class="narrow">${back("tinglash", "Xarita")}<div class="between"><span class="chip blue">${ic("steth")} ${n + 1} / ${N}</span><span class="mu">Ball: ${score}</span></div><h2>Toping: ${esc(t.name)}</h2>${torso(P)}<div id="fb"></div></div>`;
    let tried = false;
    app.querySelectorAll(".pt").forEach(g => g.onclick = () => {
      if (tried) return; tried = true;
      const ok = P[+g.dataset.k] === t; if (ok) score++;
      app.querySelector(`.pt[data-k="${order[n]}"]`).classList.add("sel");
      $("fb").innerHTML = `<div class="note ${ok ? "good" : "bad"}">${ic(ok ? "circleok" : "x")}<span>${ok ? "To‘g‘ri!" : "Noto‘g‘ri."} ${esc(t.loc)}</span></div><button class="btn" id="nx">Keyingi ${ic("right")}</button>`;
      $("nx").onclick = () => { n++; next(); };
    });
  };
  next();
};

/* ---- Ma’lumotnoma ---- */
pages.lugat = () => {
  const cats = [...new Set(D.terms.map(t => t[2]))]; let cat = "";
  app.innerHTML = `<div class="narrow">${title("Lotincha lug‘at", `${D.terms.length} ta atama. «3D» belgisi bor atamani modelda ko‘rish mumkin.`)}<input class="field" id="q" placeholder="Lotincha yoki o‘zbekcha yozing…" aria-label="Lug‘atdan qidirish"><div class="tabs" id="ct">${["", ...cats].map(c => `<button type="button" data-c="${esc(c)}" aria-selected="${!c}">${esc(c || "Hammasi")}</button>`).join("")}</div><div id="r"></div></div>`;
  const q = $("q"), r = $("r"); let max = 60;
  const draw = () => {
    const s = plain(q.value.trim()), hits = D.terms.filter(t => (!cat || t[2] === cat) && plain(t[0] + " " + t[1]).includes(s));
    r.innerHTML = `<p class="mu">${hits.length} ta</p>` + (hits.slice(0, max).map(t => `<div class="row term"><div><b>${esc(t[0])}</b> — ${esc(t[1])}<br><span class="mu">${esc(t[3])}</span></div>${t[4] ? `<a class="btn sm ghost" href="#dars/${t[4]}">3D</a>` : ""}</div>`).join("") || bosh("search", "Bunday atama topilmadi", "Imloni tekshiring yoki boshqa turkumni tanlang.")) + (hits.length > max ? `<button class="btn ghost" id="mr">Yana ko‘rsatish</button>` : "");
    if ($("mr")) $("mr").onclick = () => { max += 100; draw(); };
  };
  q.oninput = () => { max = 60; draw(); };
  $("ct").onclick = e => { const b = e.target.closest("button"); if (!b) return; cat = b.dataset.c; max = 60; $("ct").querySelectorAll("button").forEach(x => x.setAttribute("aria-selected", x === b)); draw(); };
  draw();
};
pages.suyaklar = list("Suyaklar", "Mavzuni oching.", () => D.boneTopics.map(topic));
pages.tizimlar = list("Tana tizimlari", "Mavzuni oching.", () => D.systemTopics.map(topic));
pages.tuzilmalar = list("Tuzilmalar", "3D atlasdagi tuzilmalar.", () => D.atlasStructures.filter(Boolean).map(x => fold(`${esc(x[1])} <span class="mu">${esc(x[2])}</span>`, `<p>${esc(x[3])}</p>`)));
pages.meyorlar = () => {
  const ref = r => `<div class="row"><div class="between"><b>${esc(r[0])}</b><span class="chip ok">${esc(r[1])}</span></div><span class="mu">${esc(r[2])}</span></div>`;
  app.innerHTML = `<div class="narrow">${back("amaliyot", "Amaliyot")}${title("Me’yorlar va kalkulyator", "Kattalar uchun asosiy ko‘rsatkichlar.")}<h2>${ic("heart")} Hayotiy ko‘rsatkichlar</h2>${D.vitalSigns.map(ref).join("")}<h2>${ic("droplet")} Umumiy qon tahlili</h2>${D.cbcRefs.map(ref).join("")}` +
    `<h2>${ic("calc")} Tana vazni indeksi (BMI)</h2><div class="two"><input class="field" id="w" type="number" inputmode="decimal" placeholder="Vazn, kg" aria-label="Vazn"><input class="field" id="h" type="number" inputmode="decimal" placeholder="Bo‘y, sm" aria-label="Bo‘y"></div><div id="o"></div>` +
    `<h2>${ic("pill")} Dori dozasi kalkulyatori</h2><div class="two"><input class="field" id="dw" type="number" inputmode="decimal" placeholder="Bemor vazni, kg" aria-label="Bemor vazni"><input class="field" id="dd" type="number" inputmode="decimal" placeholder="Doza, mg/kg" aria-label="Doza"></div><input class="field" id="dc" type="number" inputmode="decimal" placeholder="Eritma konsentratsiyasi, mg/ml (ixtiyoriy)" aria-label="Konsentratsiya" style="margin-top:10px"><div id="do"></div></div>`;
  const bmi = () => { const w = +$("w").value, h = $("h").value / 100; if (!(w > 0 && h > 0)) return $("o").innerHTML = ""; const b = w / h / h, [cls, t] = b < 18.5 ? ["kam vazn", "warn"] : b < 25 ? ["me’yor", "good"] : b < 30 ? ["ortiqcha vazn", "warn"] : ["semizlik", "bad"]; $("o").innerHTML = `<div class="note ${t}">${ic("calc")}<span><b>${b.toFixed(1)} kg/m²</b> — ${cls} (me’yor: 18,5–24,9)</span></div>`; };
  const dose = () => { const w = +$("dw").value, d = +$("dd").value, c = +$("dc").value; if (!(w > 0 && d > 0)) return $("do").innerHTML = ""; const mg = w * d; $("do").innerHTML = `<div class="note">${ic("pill")}<span>Bir martalik doza: <b>${+mg.toFixed(2)} mg</b>${c > 0 ? ` = <b>${+(mg / c).toFixed(2)} ml</b> eritma` : ""}. <i class="mu">Faqat o‘quv maqsadida — shifokor tayinlovini tekshiring.</i></span></div>`; };
  $("w").oninput = $("h").oninput = bmi; $("dw").oninput = $("dd").oninput = $("dc").oninput = dose;
};

/* ---- Mashq ---- */
const STEP = [0, 1, 3, 7, 14, 30];
const cards = () => store("med_cards", {});
const NEW_PER_DAY = 15;
const dueTerms = () => { const c = cards(), t = today(), used = Object.values(c).filter(x => x.n === t).length; const old = D.terms.filter(x => c[x[0]] && c[x[0]].due <= t), fresh = D.terms.filter(x => !c[x[0]]).slice(0, Math.max(0, NEW_PER_DAY - used)); return [...old, ...fresh]; };
pages.kartochka = () => {
  const due = shuffle(dueTerms());
  if (!due.length) { app.innerHTML = `<div class="narrow">${title("Kartochkalar")}${bosh("trophy", "Hammasi tayyor!", "Bugungi kartochkalar tugadi. Ertaga qaytib keling.", `<a class="btn" href="#mashq">Mashqqa o‘tish ${ic("right")}</a>`)}</div>`; return; }
  const x = due[0];
  app.innerHTML = `<div class="narrow">${title("Kartochkalar", `Bugun qoldi: ${due.length}`)}<div class="f3d"><button id="fc" aria-expanded="false"><span>${esc(x[0])}<small>${ic("mouse")} Bosib javobni ko‘ring</small></span><span aria-hidden="true"><i>${esc(x[0])}</i>${esc(x[1])}<small>${esc(x[3])}</small></span></button></div><div class="two hid" id="fr"><button class="btn ghost" id="no">${ic("redo")} Takrorlayman</button><button class="btn" id="yes">${ic("ok")} Bilaman</button></div></div>`;
  const f = $("fc"), [a, b] = f.children;
  f.onclick = () => { const on = f.classList.toggle("on"); f.setAttribute("aria-expanded", on); a.setAttribute("aria-hidden", on); b.setAttribute("aria-hidden", !on); $("fr").classList.remove("hid"); };
  const rate = ok => { const c = cards(), b = ok ? Math.min((c[x[0]]?.box || 0) + 1, 5) : 0, d = new Date(); d.setDate(d.getDate() + STEP[b]); c[x[0]] = { box: b, due: iso(d), n: c[x[0]] ? c[x[0]].n : today() }; save("med_cards", c); touch(); pages.kartochka(); const n = app.querySelector(".f3d"); if (n) Fx.almash(n); };
  $("yes").onclick = () => rate(true); $("no").onclick = () => rate(false);
};
pages.mashq = () => {
  const w = store("med_wrong", []).length;
  const t = (u, icon, cls, n, s) => `<a class="card" href="#${u}">${tile(icon, cls)}<h3>${n}</h3><span class="mu">${s}</span></a>`;
  app.innerHTML = title("Mashq", `Eng yaxshi test natijasi: ${store("med_best_quiz", 0)}% · ketma-ket ${streak()} kun`) + `<div class="grid">` +
    t("imtihon", "cap", "t-violet", "Imtihon rejimi", "20 savol · 15 daqiqa · baho") +
    t("test", "check", "", "Tezkor test", `${D.mainQuiz.length} ta savoldan 10 tasi`) +
    t("bobtest", "book", "t-blue", "Kitob testi", `${allChapterQuiz().length} ta bob savoli`) +
    t("ochiqtest", "library", "t-violet", "Anatomiya va fiziologiya", `${ochiqQuiz().length} ta savol, 28 bobdan`) +
    t("yordamchi", "spark", "", "AI testi", "Istalgan mavzudan yangi savollar") +
    t("darstest", "bone", "t-blue", "3D darslar testi", `${darsQuiz().length} ta savol`) +
    t("azotest", "heart", "t-rose", "A’zolar testi", `${azoQuiz().length} ta savol`) +
    t("suyaktest", "bone", "t-amber", "Suyak testi", `${D.boneQuiz.length} ta savol`) +
    t("tezkor", "zap", "t-rose", "Klinik vaziyatlar", `${D.speedQuizCases.length} ta savol`) +
    t("ekgoyin", "activity", "t-rose", "EKG o‘yini", "Ritmni chiziqdan toping") +
    t("tinglashoyin", "steth", "t-blue", "Auskultatsiya o‘yini", "Nuqtani ko‘krakda toping") +
    t("xatolar", "target", "t-amber", "Xatolar ustida ishlash", w ? `${w} ta savol` : "Hozircha xato yo‘q") +
    t("kartochka", "cards", "t-violet", "Kartochkalar", `${dueTerms().length} ta bugun`) + "</div>";
};
pages.test = () => runQuiz(D.mainQuiz, "Tezkor test");
pages.bobtest = () => runQuiz(allChapterQuiz(), "Kitob testi");
pages.ochiqtest = () => runQuiz(ochiqQuiz(), "Anatomiya va fiziologiya");
pages.suyaktest = () => runQuiz(D.boneQuiz, "Suyak testi");
pages.darstest = () => runQuiz(darsQuiz(), "3D darslar testi");
pages.azotest = () => runQuiz(azoQuiz(), "A’zolar testi");
pages.tezkor = () => runQuiz(D.speedQuizCases, "Klinik vaziyatlar");
pages.xatolar = () => {
  const w = store("med_wrong", []);
  if (!w.length) { app.innerHTML = `<div class="narrow">${title("Xatolar ustida ishlash")}${bosh("circleok", "Hozircha xato yo‘q", "Testda xato qilsangiz, savol shu yerga tushadi.", `<a class="btn" href="#test">Test ishlash ${ic("right")}</a>`)}</div>`; return; }
  runQuiz(w, "Xatolar", w.length);
};

/* ---- Imtihon rejimi ---- */
const grade5 = p => p >= 86 ? 5 : p >= 71 ? 4 : p >= 56 ? 3 : 2;
let examTimer = null, examOn = false;
pages.imtihon = () => {
  clearInterval(examTimer); examOn = false;
  const ex = store("med_exams", []);
  app.innerHTML = `<div class="narrow">${title("Imtihon rejimi", "Haqiqiy imtihon kabi: 20 ta tasodifiy savol, 15 daqiqa, javoblar oxirida ko‘rsatiladi.")}
    <div class="card"><div class="flex">${tile("cap", "t-violet")}<div style="flex:1"><h3>Baholash mezoni</h3><span class="mu">86–100% → 5 · 71–85% → 4 · 56–70% → 3 · 0–55% → 2</span></div></div>
    ${profile().name ? "" : `<div class="note warn">${ic("user")}<span>Natija sertifikatda chiqishi uchun avval <a href="#profil"><b>profilda ismingizni</b></a> yozing.</span></div>`}
    <div class="cta"><button class="btn" id="go">${ic("play")} Imtihonni boshlash</button></div></div>
    ${ex.length ? `<h2>Oldingi natijalar</h2>` + ex.slice(-8).reverse().map(e => `<div class="row between"><span>${e.date}</span><span><b>${e.pct}%</b> <span class="chip ${e.grade >= 4 ? "ok" : e.grade === 3 ? "amber" : "rose"}">baho: ${e.grade}</span></span></div>`).join("") : ""}</div>`;
  $("go").onclick = startExam;
};
function startExam() {
  const qs = shuffle(ALLQ()).slice(0, 20), ans = new Array(qs.length).fill(null);
  const opts = qs.map(q => shuffle(q[1])), until = Date.now() + 15 * 60e3;
  let n = 0, left = 15 * 60; examOn = true;
  const finish = () => {
    clearInterval(examTimer); examOn = false;
    const right = qs.filter((q, k) => ans[k] === q[1][0]).length, pct = Math.round(right / qs.length * 100), g = grade5(pct);
    const ex = store("med_exams", []); ex.push({ date: new Date().toLocaleString("uz-UZ"), pct, grade: g }); save("med_exams", ex); touch();
    qs.forEach((q, k) => record(q, ans[k] === q[1][0]));
    app.innerHTML = `<div class="narrow"><div class="card" style="text-align:center;padding:30px"><div class="ring" style="--p:${pct};width:130px;height:130px;margin:auto;font-size:1.7rem">${pct}%</div><h1>Baho: ${g}</h1><p class="mu">${right} / ${qs.length} to‘g‘ri javob</p>
      <div class="cta" style="justify-content:center">${g >= 4 ? `<a class="btn" href="#sertifikat">${ic("award")} Sertifikat olish</a>` : ""}<a class="btn ghost" href="#imtihon">${ic("redo")} Qayta topshirish</a></div></div>
      <h2>Javoblarni ko‘rib chiqish</h2>${qs.map((q, k) => `<div class="row"><b>${k + 1}. ${esc(q[0])}</b><br>${ans[k] === q[1][0] ? `<span class="chip ok">${ic("ok")} ${esc(q[1][0])}</span>` : `<span class="chip rose">${ic("x")} ${esc(ans[k] ?? "javob berilmagan")}</span> <span class="chip ok">${ic("ok")} ${esc(q[1][0])}</span>`}<p class="mu" style="margin:.3em 0 0">${esc(q[2])}</p></div>`).join("")}</div>`; Fx.kir(app); scrollTo({ top: 0, behavior: "instant" });
  };
  const draw = () => {
    const q = qs[n];
    app.innerHTML = `<div class="narrow"><div class="between"><span class="chip">${ic("cap")} Imtihon · ${n + 1} / ${qs.length}</span><span class="chip amber" id="tm">${ic("timer")} --:--</span></div><div class="bar" style="margin:10px 0 18px"><i style="width:${(n + 1) / qs.length * 100}%"></i></div><h2 style="font-size:1.3rem;margin:0 0 10px">${esc(q[0])}</h2><div id="eo"></div>
      <div class="between" style="margin-top:14px"><button class="btn ghost" id="pv" ${n ? "" : "disabled"}>${ic("left")} Oldingi</button>${n < qs.length - 1 ? `<button class="btn" id="nx">Keyingi ${ic("right")}</button>` : `<button class="btn" id="fin">${ic("ok")} Yakunlash</button>`}</div></div>`;
    opts[n].forEach((o, k) => { const b = document.createElement("button"); b.className = "opt" + (ans[n] === o ? " sel" : ""); b.innerHTML = `<span>${"ABCD"[k]}</span>${esc(o)}`; b.onclick = () => { ans[n] = o; $("eo").querySelectorAll(".opt").forEach(x => x.classList.toggle("sel", x === b)); }; $("eo").append(b); });
    $("pv").onclick = () => { n--; draw(); };
    if ($("nx")) $("nx").onclick = () => { n++; draw(); };
    if ($("fin")) $("fin").onclick = () => { const miss = ans.filter(a => a == null).length; if (!miss) finish(); else ask(`${miss} ta savolga javob berilmagan. Baribir yakunlaysizmi?`, "Yakunlash", finish); };
    tick(); Fx.almash($("eo"));
  };
  const tick = () => { const el = $("tm"); if (el) el.innerHTML = `${ic("timer")} ${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`; };
  examTimer = setInterval(() => { if (!examOn || !location.hash.startsWith("#imtihon")) return clearInterval(examTimer); left = Math.max(0, Math.round((until - Date.now()) / 1000)); tick(); if (!left) { document.querySelector("dialog.ask")?.remove(); finish(); } }, 1000);
  draw();
}

/* ---- Profil, yutuqlar, hisobot ---- */
function report() {
  const p = profile(), ex = store("med_exams", []), qs = store("med_chapter_quiz", {});
  const qv = Object.values(qs);
  return {
    app: "MedTayanch", v: 1, date: new Date().toISOString(), name: p.name, group: p.group, college: p.college,
    chapters: store("med_read_chapters", []).length, chapterTotal: BOOK.length,
    chapterQuizAvg: qv.length ? Math.round(qv.reduce((a, b) => a + b, 0) / (qv.length * 4) * 100) : 0,
    procedures: store("med_p3d_done", []).length, procedureTotal: PROCS.length,
    skills: Object.values(store("med_skills", {})).filter(x => x >= 70).length, skillTotal: SKILLS.length,
    cases: Object.keys(store("med_cases", {})).length, caseTotal: CASES.length,
    bestExam: ex.length ? Math.max(...ex.map(e => e.pct)) : 0, bestGrade: ex.length ? Math.max(...ex.map(e => e.grade)) : 0, exams: ex.length,
    lessons: Object.keys(store("med_dars", {})).length, lessonTotal: DARS.length, organs: Object.keys(store("med_azo", {})).length, organTotal: AZO.length,
    path: pathState().pct, streak: streak(), days: store("med_days", []).length
  };
}
const BADGES = r => [
  ["spark", "Birinchi qadam", "Birinchi bobni o‘qing", r.chapters >= 1],
  ["book", "Kitobxon", "5 ta bobni o‘qing", r.chapters >= 5],
  ["brain", "Anatom", "Barcha boblarni o‘qing", r.chapters >= r.chapterTotal],
  ["syringe", "Amaliyotchi", "5 ta muolajani o‘zlashtiring", r.procedures >= 5],
  ["hand", "OSKE ustasi", "5 ta ko‘nikmani o‘zlashtiring", r.skills >= 5],
  ["siren", "Diagnost", "3 ta klinik holatni yeching", r.cases >= 3],
  ["flame", "Olov", "3 kun ketma-ket o‘qing", r.streak >= 3],
  ["bone", "3D ustasi", "10 ta 3D darsni tugating", r.lessons >= 10],
  ["heart", "A’zolar bilimdoni", "8 ta a’zoni o‘rganing", r.organs >= 8],
  ["trophy", "A’lochi", "Imtihondan 5 baho oling", r.bestGrade >= 5]
];
pages.profil = () => {
  const p = profile(), r = report(), b = BADGES(r);
  app.innerHTML = `<div class="narrow">${title("Mening profilim", "Ma’lumotlar faqat shu qurilmada saqlanadi.")}
    <div class="card"><div class="flex"><span class="tile" style="width:60px;height:60px;border-radius:50%;font-size:1.3rem;font-weight:800">${esc(initials(p.name))}</span><div style="flex:1"><h3>${esc(p.name || "Ism kiritilmagan")}</h3><span class="mu">${esc([p.group, p.college].filter(Boolean).join(" · ") || "Guruh va o‘quv yurtini kiriting")}</span></div></div>
    <label class="lbl" for="pn">Ism-familiya</label><input class="field" id="pn" value="${esc(p.name)}" placeholder="Masalan: Aziza Karimova">
    <div class="two"><div><label class="lbl" for="pg">Guruh</label><input class="field" id="pg" value="${esc(p.group)}" placeholder="Masalan: HD-21"></div><div><label class="lbl" for="pc">O‘quv yurti</label><input class="field" id="pc" value="${esc(p.college)}" placeholder="Toshkent tibbiyot texnikumi"></div></div>
    <div class="cta"><button class="btn" id="ps">${ic("ok")} Saqlash</button></div></div>
    <h2>${ic("chart")} Statistika</h2><div class="stats">
      ${[["route", "", r.path + "%", "o‘quv yo‘li"], ["book", "t-blue", `${r.chapters}/${r.chapterTotal}`, "bob"], ["bone", "t-amber", `${r.lessons}/${r.lessonTotal}`, "3D dars"], ["heart", "t-rose", `${r.organs}/${r.organTotal}`, "a’zo"], ["syringe", "t-rose", `${r.procedures}/${r.procedureTotal}`, "muolaja"], ["hand", "t-violet", `${r.skills}/${r.skillTotal}`, "OSKE"], ["siren", "t-blue", `${r.cases}/${r.caseTotal}`, "holat"], ["cap", "t-amber", r.bestGrade || "—", "eng yaxshi baho"]].map(([i, c, v, s]) => `<div class="card stat">${tile(i, c)}<div><strong>${v}</strong><span>${s}</span></div></div>`).join("")}</div>
    <h2>${ic("trophy")} Yutuqlar</h2><div class="grid sm">${b.map(([i, n, s, ok]) => `<div class="card" style="${ok ? "" : "opacity:.55"}">${tile(ok ? i : "lock", ok ? "t-amber" : "")}<h3>${n}</h3><span class="mu" style="font-size:.85rem">${s}</span></div>`).join("")}</div>
    <h2>${ic("zap")} Tezlik</h2>
    <div class="card"><p><b>Yengil rejim</b> animatsiya va og‘ir effektlarni o‘chiradi, 3D atlasni soddaroq chizadi. Kompyuter qotsa yoki qizisa yoqing.</p>
    <div class="tabs" id="lite">${[["auto", "Avtomatik"], ["on", "Yoqilgan"], ["off", "O‘chirilgan"]].map(([k, t]) => `<button data-k="${k}" aria-selected="${(window.MED_LITE_MODE || "auto") === k}">${t}</button>`).join("")}</div>
    <span class="mu" style="display:block;font-size:.85rem">Hozir: ${window.MED_LITE ? "yengil rejim ishlayapti" : "to‘liq rejim"}</span></div>
    <h2>${ic("file")} O‘qituvchiga natija yuborish</h2>
    <div class="card"><p>Natija kodini nusxalab, o‘qituvchingizga Telegram yoki email orqali yuboring. U kodni <b>O‘qituvchi paneli</b>ga joylaydi. Xohlasangiz, fayl qilib ham saqlash mumkin.</p>
    <textarea class="field code" id="rc" readonly rows="3" aria-label="Natija kodi">${esc(JSON.stringify(r))}</textarea><p class="mu" id="rm" aria-live="polite"></p>
    <div class="cta"><button class="btn" id="cp">${ic("file")} Kodni nusxalash</button><button class="btn ghost" id="dl">${ic("download")} Fayl qilib saqlash</button><a class="btn ghost" href="#sertifikat">${ic("award")} Sertifikat</a></div></div></div>`;
  $("lite").onclick = (e) => { const k = e.target.closest("button")?.dataset.k; if (!k) return; try { localStorage.setItem("med_lite", k); } catch {} location.reload(); };
  $("ps").onclick = () => { save("med_profile", { name: $("pn").value.trim(), group: $("pg").value.trim(), college: $("pc").value.trim() }); renderMe(); pages.profil(); };
  const say = t => { $("rm").textContent = t; };
  $("cp").onclick = async () => { $("rc").select(); try { await navigator.clipboard.writeText($("rc").value); say("Kod nusxalandi. Endi uni o‘qituvchingizga yuboring."); } catch { say("Kod belgilandi — Ctrl+C bilan nusxalang."); } };
  $("dl").onclick = async () => { const ok = await saveFile(`medtayanch-${(p.name || "talaba").replace(/[^\p{L}\d]+/gu, "_")}-${today()}.json`, $("rc").value, "application/json"); say(ok ? "Fayl saqlandi." : "Fayl saqlanmadi. Kodni nusxalab yuboring."); };
};
async function certPng(p, r) {
  const c = document.createElement("canvas"); c.width = 1600; c.height = 1130; const x = c.getContext("2d");
  x.fillStyle = "#fff"; x.fillRect(0, 0, 1600, 1130); x.strokeStyle = "#0d9488"; x.lineWidth = 10; x.strokeRect(40, 40, 1520, 1050); x.lineWidth = 2; x.strokeRect(60, 60, 1480, 1010); x.textAlign = "center";
  const t = (s, y, size, col = "#0d2129", w = 500) => { x.fillStyle = col; let z = size; do { x.font = `${w} ${z}px Manrope, system-ui, sans-serif`; z -= 2; } while (x.measureText(s).width > 1380 && z > 16); x.fillText(s, 800, y); };
  t("MedTayanch", 170, 44, "#0d9488", 800); t("Sertifikat", 270, 72, "#0d2129", 800); t("Ushbu sertifikat", 370, 30, "#5d727b"); t(p.name, 460, 66, "#0d9488", 800); t([p.group && p.group + " guruh", p.college].filter(Boolean).join(", "), 520, 30, "#5d727b");
  t("«Odam anatomiyasi va klinik ko‘nikmalar» o‘quv dasturini", 610, 32); t("MedTayanch platformasida o‘zlashtirgani uchun berildi.", 656, 32);
  [[r.bestGrade || "—", "imtihon bahosi", 450], [r.path + "%", "o‘quv yo‘li", 800], [r.procedures + r.skills, "amaliy ko‘nikma", 1150]].forEach(([v, n, X]) => { x.fillStyle = "#0d9488"; x.font = "800 72px Manrope, system-ui, sans-serif"; x.fillText(String(v), X, 810); x.fillStyle = "#5d727b"; x.font = "500 26px Manrope, system-ui, sans-serif"; x.fillText(n, X, 855); });
  t("Sana: " + new Date().toLocaleDateString("uz-UZ"), 990, 28, "#5d727b"); return new Promise(ok => c.toBlob(ok, "image/png"));
}
pages.sertifikat = () => {
  const p = profile(), r = report();
  const ok = r.bestGrade >= 4 || r.path >= 80;
  if (!ok) { app.innerHTML = `<div class="narrow">${title("Sertifikat", "Sertifikat olish uchun imtihondan kamida 4 baho oling yoki o‘quv yo‘lining 80% ini bajaring.")}<div class="cta"><a class="btn" href="#imtihon">${ic("cap")} Imtihon topshirish</a><a class="btn ghost" href="#yol">${ic("route")} O‘quv yo‘li</a></div></div>`; return; }
  if (!p.name) { location.hash = "#profil"; return; }
  app.innerHTML = `<div class="cert" id="ct"><div class="brand" style="justify-content:center"><b>${ic("cross")}</b>MedTayanch</div>
    <p style="letter-spacing:.2em;text-transform:uppercase;color:#5d727b;margin-top:26px">Sertifikat</p><h1>Muvaffaqiyatli o‘zlashtirdi</h1>
    <p>Ushbu sertifikat</p><div class="name">${esc(p.name)}</div><p>${esc([p.group && p.group + " guruh", p.college].filter(Boolean).join(", "))}</p>
    <p style="max-width:560px;margin:14px auto">«Odam anatomiyasi va klinik ko‘nikmalar» o‘quv dasturini MedTayanch platformasida o‘zlashtirgani uchun berildi.</p>
    <div class="flex" style="justify-content:center;gap:28px;margin:22px 0"><div><div class="big" style="color:#0d9488">${r.bestGrade || "—"}</div><span style="color:#5d727b">imtihon bahosi</span></div><div><div class="big" style="color:#0d9488">${r.path}%</div><span style="color:#5d727b">o‘quv yo‘li</span></div><div><div class="big" style="color:#0d9488">${r.procedures + r.skills}</div><span style="color:#5d727b">amaliy ko‘nikma</span></div></div>
    <p style="color:#5d727b">Sana: ${new Date().toLocaleDateString("uz-UZ")}</p></div>
    <div class="cta noprint" style="justify-content:center"><button class="btn" id="cs">${ic("download")} Rasm qilib saqlash</button><a class="btn ghost" href="#profil">Profil</a></div><p class="mu" id="cm" style="text-align:center" aria-live="polite"></p>`;
  $("cs").onclick = async () => { const ok = await saveFile(`sertifikat-${today()}.png`, await certPng(p, r), "image/png"); $("cm").textContent = ok ? "Sertifikat saqlandi." : "Saqlanmadi. Ekran rasmini oling."; };
};

/* ---- O‘qituvchi paneli ---- */
// Boshqa odam yuborgan ma’lumot: raqamlar songa, matnlar cheklangan matnga aylantiriladi
const NUMS = ["chapters", "chapterTotal", "chapterQuizAvg", "procedures", "procedureTotal", "skills", "skillTotal", "cases", "caseTotal", "bestExam", "bestGrade", "exams", "path", "streak", "days", "lessons", "lessonTotal", "organs", "organTotal"];
const clean = r => { if (!r || typeof r !== "object" || r.app !== "MedTayanch") return null; const o = { app: "MedTayanch" }; ["name", "group", "college", "date"].forEach(k => o[k] = String(r[k] ?? "").slice(0, 120)); NUMS.forEach(k => { const v = Math.round(+r[k]); o[k] = Number.isFinite(v) ? Math.max(0, Math.min(9999, v)) : 0; }); return o; };
pages.oqituvchi = () => {
  const S = store("med_teacher", []).map(clean).filter(Boolean);
  const avg = k => S.length ? Math.round(S.reduce((a, s) => a + (+s[k] || 0), 0) / S.length) : 0;
  app.innerHTML = `${title("O‘qituvchi paneli", "Guruh natijalarini bir joyda ko‘ring. Talaba profilidagi natija kodini yoki faylini sizga yuboradi.")}
    <div class="card flex">${tile("upload", "t-blue")}<div style="flex:1"><h3>Talabalar fayllarini yuklash</h3><span class="mu">Bir nechta .json faylni birdaniga tanlash mumkin</span></div><label class="btn" for="fi">${ic("upload")} Fayl tanlash</label><input type="file" id="fi" accept=".json,application/json" multiple hidden></div>
    <div class="card" style="margin-top:14px"><label class="lbl" for="pc2" style="margin-top:0">Yoki talaba yuborgan kodni shu yerga joylang</label><textarea class="field code" id="pc2" rows="3" placeholder='{"app":"MedTayanch", …}'></textarea><div class="flex" style="margin-top:10px"><button class="btn sm" id="ad">${ic("ok")} Qo‘shish</button><span class="mu" id="tm2" aria-live="polite"></span></div></div>
    <div class="stats" style="margin-top:14px">${[["users", "", S.length, "talaba"], ["route", "t-blue", avg("path") + "%", "o‘rtacha yo‘l"], ["cap", "t-violet", avg("bestExam") + "%", "o‘rtacha imtihon"], ["syringe", "t-rose", avg("procedures"), "o‘rtacha muolaja"]].map(([i, c, v, s]) => `<div class="card stat">${tile(i, c)}<div><strong>${v}</strong><span>${s}</span></div></div>`).join("")}</div>
    ${S.length ? `<div class="between" style="margin-top:20px"><h2 style="margin:0">Guruh jadvali</h2><div class="flex"><button class="btn sm ghost" id="csv">${ic("download")} Excel (CSV)</button><button class="btn sm ghost" id="clr">${ic("x")} Tozalash</button></div></div>
    <div class="scroll"><table><tr><th>Talaba</th><th>Guruh</th><th>Yo‘l</th><th>Bob</th><th>Bob testi</th><th>Muolaja</th><th>OSKE</th><th>3D dars</th><th>A’zo</th><th>Holat</th><th>Imtihon</th><th>Baho</th><th>Sana</th></tr>
    ${S.sort((a, b) => (b.bestExam || 0) - (a.bestExam || 0)).map(s => `<tr><td><b>${esc(s.name || "—")}</b></td><td>${esc(s.group || "")}</td><td>${s.path}%</td><td>${s.chapters}/${s.chapterTotal}</td><td>${s.chapterQuizAvg}%</td><td>${s.procedures}</td><td>${s.skills}</td><td>${s.lessons}</td><td>${s.organs}</td><td>${s.cases}</td><td>${s.bestExam}%</td><td><span class="chip ${s.bestGrade >= 4 ? "ok" : s.bestGrade === 3 ? "amber" : "rose"}">${s.bestGrade || "—"}</span></td><td>${esc(s.date.slice(0, 10))}</td></tr>`).join("")}</table></div>` :
    `<div class="note" style="margin-top:16px">${ic("bulb")}<span><b>Qanday ishlaydi:</b> 1) Talaba <a href="#profil"><b>Profil</b></a> sahifasida «Kodni nusxalash»ni bosadi. 2) Kodni sizga yuboradi. 3) Siz uni yuqoridagi maydonga joylaysiz va butun guruhni ko‘rasiz. Natijalar talabaning o‘z qurilmasidan keladi, shuning uchun rasmiy baho uchun emas, o‘quv nazorati uchun ishlating.</span></div>`}`;
  const add = texts => {
    const cur = store("med_teacher", []).map(clean).filter(Boolean); let n = 0;
    texts.forEach(t => { let r = null; try { r = clean(JSON.parse(t)); } catch {} if (!r) return; n++; const k = cur.findIndex(s => s.name === r.name && s.group === r.group); if (k >= 0) cur[k] = r; else cur.push(r); });
    save("med_teacher", cur); if (n) pages.oqituvchi(); $("tm2").textContent = n ? `${n} ta natija qo‘shildi.` : "Bu MedTayanch natija kodi emas. Kodni to‘liq nusxalang.";
  };
  $("fi").onchange = async e => add(await Promise.all([...e.target.files].map(f => f.text())));
  $("ad").onclick = () => add($("pc2").value.match(/\{[^{}]*\}/g) || [""]);
  if ($("clr")) $("clr").onclick = () => ask("Jadvaldagi barcha talabalar ma’lumoti o‘chirilsinmi?", "O‘chirish", () => { save("med_teacher", []); pages.oqituvchi(); });
  if ($("csv")) $("csv").onclick = () => {
    const H = ["Talaba", "Guruh", "O‘quv yo‘li %", "Bob", "Bob testi %", "Muolaja", "OSKE", "3D dars", "A’zo", "Holat", "Imtihon %", "Baho", "Sana"];
    const rows = S.map(s => [s.name, s.group, s.path, s.chapters, s.chapterQuizAvg, s.procedures, s.skills, s.lessons, s.organs, s.cases, s.bestExam, s.bestGrade, (s.date || "").slice(0, 10)]);
    const csv = "\ufeff" + [H, ...rows].map(r => r.map(x => `"${String(x ?? "").replace(/^(?=[=+\-@])/, "'").replace(/"/g, '""')}"`).join(";")).join("\n");
    saveFile(`guruh-natijalari-${today()}.csv`, csv, "text/csv").then(ok => { $("tm2").textContent = ok ? "CSV fayl saqlandi." : "CSV fayl saqlanmadi."; });
  };
};

/* ============ AI yordamchi va kutubxona ============ */
const AI = MedAI({ app, ic, esc, title, runQuiz, busy: () => examOn, search: q => {
  const w = plain(q).split(/[^a-z0-9\u0400-\u04ff]+/).filter(x => x.length > 3).map(x => x.slice(0, 7));
  if (!w.length) return [];
  return index.map(x => { const t = plain(x[1]), b = plain(x[3]); return [w.reduce((s, k) => s + (t.includes(k) ? 4 : 0) + (b.includes(k) ? 1 : 0), 0), x]; }).filter(h => h[0] > 1).sort((a, b) => b[0] - a[0]).slice(0, 5)
    .map(([, x]) => [x[1], x[3].replace(/<[^>]+>|[{}\[\]"]/g, " ").replace(/\s+/g, " ").slice(0, 1500)]);
} });
const KUT = MedOchiq({ app, ic, esc, title, back, tile, store, save, touch, miniQuiz, AI });
Object.assign(pages, AI.pages, KUT.pages);

/* AI yordamchi faqat Claude ichida ishlaydi: boshqa hostda uning tugma va kartalari ko‘rsatilmaydi */
const AIBOR = !!window.claude?.use; if (!AIBOR) document.documentElement.classList.add("noai");

/* ============ Menyu va navigatsiya ============ */
const MENU = [
  ["", [["", "home", "Bosh sahifa"], ["yol", "route", "O‘quv yo‘li"], ["kitob", "book", "Kitob"], ["dars", "bone", "3D darslar"], ["azolar", "heart", "Tana a’zolari"], ["atlas", "scan", "3D atlas"], ["amaliyot", "syringe", "Amaliyot"], ["mashq", "check", "Mashq"], ["imtihon", "cap", "Imtihon"], ["yordamchi", "spark", "AI yordamchi"]]],
  ["Ma’lumotnoma", [["lugat", "lang", "Lug‘at"], ["kartochka", "cards", "Kartochkalar"], ["meyorlar", "calc", "Me’yorlar"], ["adabiyot", "library", "Kutubxona"]]],
  ["Kollej uchun", [["profil", "user", "Profil va sertifikat"], ["oqituvchi", "users", "O‘qituvchi paneli"]]]
];
if (!AIBOR) MENU[0][1] = MENU[0][1].filter(m => m[0] !== "yordamchi");
const ALIAS = { ochiq: "adabiyot", ochiqtest: "mashq", konikma: "amaliyot", trenajyor: "amaliyot", holat: "amaliyot", holatlar: "amaliyot", ekg: "amaliyot", tinglash: "amaliyot", suyaklar: "dars", tizimlar: "azolar", tuzilmalar: "atlas", darstest: "mashq", azotest: "mashq", ekgoyin: "mashq", tinglashoyin: "mashq", test: "mashq", bobtest: "mashq", suyaktest: "mashq", tezkor: "mashq", xatolar: "mashq", sertifikat: "profil" };
const nav = $("nav"), side = $("side");
nav.innerHTML = MENU.map(([g, a]) => (g ? `<small>${g}</small>` : "") + a.map(([u, i, n]) => `<a href="#${u}" data-p="${u}">${ic(i)}${n}</a>`).join("")).join("");
$("tabbar").innerHTML = [["", "home", "Bosh"], ["dars", "bone", "Darslar"], ["azolar", "heart", "A’zolar"], ["amaliyot", "syringe", "Amaliyot"], ["mashq", "check", "Mashq"]].map(([u, i, n]) => `<a href="#${u}" data-p="${u}">${ic(i)}${n}</a>`).join("");
const drawer = document.createElement("dialog"); drawer.id = "drawer"; drawer.setAttribute("aria-label", "Bo‘limlar");
drawer.innerHTML = `<div class="dh"><span class="brand"><b>${ic("cross")}</b><span>MedTayanch</span></span><button aria-label="Yopish">${ic("x")}</button></div><a class="me" href="#profil"></a><nav class="dnav">${nav.innerHTML}</nav>`;
document.body.append(drawer);
$("more").innerHTML = ic("menu");
$("more").onclick = () => drawer.showModal();
drawer.onclick = e => { if (e.target === drawer || e.target.closest("a,.dh button")) Fx.yop(drawer); };
drawer.oncancel = e => { e.preventDefault(); Fx.yop(drawer); };
function renderMe() { const p = profile(); document.querySelectorAll(".me").forEach(m => { m.innerHTML = `<span class="av">${esc(initials(p.name))}</span><div><b>${esc(p.name || "Profilni to‘ldiring")}</b><span>${esc(p.group || "Ism va guruh")}</span></div>`; }); }

/* Keyingi qadam paneli — foydalanuvchi hech qachon to‘xtab qolmaydi */
function renderDock() {
  const dock = $("dock"), page = location.hash.slice(1).split("/")[0];
  const st = pathState(), yoq = () => { dock.classList.remove("on"); document.body.classList.remove("has-dock"); };
  if (!st.next || ["mashq", "profil"].includes(ALIAS[page] ?? page) || ["", "yol", "imtihon", "sertifikat", "oqituvchi", "atlas", "trenajyor", "dars", "azolar", "yordamchi", "ochiq", "adabiyot"].includes(page)) return yoq();
  if (location.hash.slice(1) === st.next.href) return yoq();
  dock.innerHTML = `<a href="#${st.next.href}">${tile(st.next.icon)}<div><span>Keyingi qadam · ${st.pct}%</span><b>${esc(st.next.what)}</b></div><span class="btn sm">${ic("right")}</span></a>`;
  dock.classList.add("on"); document.body.classList.add("has-dock");
}

/* Qidiruv */
const index = [
  ...KUT.index,
  ...BOOK.map(c => ["Kitob", `${c.number}: ${c.title}`, `kitob/${c.id}`, c.intro + JSON.stringify(c.sections)]),
  ...DARS.map(d => ["3D dars", d.t, `dars/${d.id}`, d.lat + d.intro + JSON.stringify(d.points) + JSON.stringify(d.terms)]),
  ...AZO.map(a => ["A’zo", a.t, `azolar/${a.id}`, a.lat + a.joy + a.tuz + a.kasal]),
  ...PROCS.map(x => ["Trenajyor", x.title, `trenajyor/${x.id}`, x.summary]),
  ...SKILLS.map(s => ["OSKE", s.title, `konikma/${s.id}`, s.goal + JSON.stringify(s.steps)]),
  ...CASES.map(c => ["Klinik holat", c.title, `holat/${c.id}`, c.complaint + c.explanation]),
  ...D.terms.map(t => ["Atama", `${t[0]} — ${t[1]}`, t[4] ? `dars/${t[4]}` : "lugat", t[3]]),
  ...[["suyaklar", D.boneTopics], ["tizimlar", D.systemTopics]].flatMap(([u, a]) => a.map(x => ["Mavzu", x.title, u, x.summary || ""])),
  ...D.atlasStructures.filter(Boolean).map(x => ["Tuzilma", `${x[1]} (${x[2]})`, "tuzilmalar", x[3]])
];
/* Ctrl+K oynasi */
const find = $("find"), cmd = document.createElement("dialog"); cmd.id = "cmd"; cmd.setAttribute("aria-label", "Qidiruv");
cmd.innerHTML = `<div class="cmd-i">${ic("search")}<input type="text" placeholder="Atama, dars, a’zo yoki muolaja…" aria-label="Qidiruv" autocomplete="off" spellcheck="false" enterkeyhint="go"><button aria-label="Yopish">${ic("x")}</button></div><div class="cmd-r"></div><div class="cmd-f"><span>↑ ↓ tanlash</span><span>Enter ochish</span><span>Esc yopish</span></div>`;
document.body.append(cmd);
const ci = cmd.querySelector("input"), cr = cmd.querySelector(".cmd-r"); let cn = 0;
const IK = { Kitob: "book", "3D dars": "bone", "A’zo": "heart", Trenajyor: "syringe", OSKE: "hand", "Klinik holat": "siren", Atama: "lang", Mavzu: "list", Tuzilma: "scan", "Ochiq kitob": "library" };
const belgila = k => { const L = cr.querySelectorAll("a"); if (!L.length) return; cn = (k + L.length) % L.length; L.forEach((a, j) => a.classList.toggle("on", j === cn)); L[cn].scrollIntoView({ block: "nearest" }); };
const topish = () => {
  const q = plain(ci.value.trim());
  if (q.length < 2) cr.innerHTML = `<small>Bo‘limlar</small>` + MENU.flatMap(m => m[1]).map(([u, i, n]) => `<a href="#${u}">${ic(i)}<span>${n}</span></a>`).join("");
  else {
    const hit = index.map(x => [plain(x[1]).startsWith(q) ? 0 : plain(x[1]).includes(q) ? 1 : plain(x[3]).includes(q) ? 2 : 3, x]).filter(h => h[0] < 3).sort((a, b) => a[0] - b[0]);
    cr.innerHTML = hit.length ? `<small>${hit.length} ta natija${hit.length > 40 ? ", eng yaqin 40 tasi" : ""}</small>` + hit.slice(0, 40).map(([, x]) => `<a href="#${x[2]}">${ic(IK[x[0]] || "right")}<span class="chip gray">${x[0]}</span><span>${esc(x[1])}</span></a>`).join("") : bosh("search", "Hech narsa topilmadi", "Qisqaroq yozib ko‘ring, masalan: «yurak», «femur», «ukol».");
  }
  cr.scrollTop = 0; belgila(0);
};
const qidir = (harf = "") => { if (examOn || cmd.open) return; if (drawer.open) drawer.close(); ci.value = harf; cmd.showModal(); topish(); ci.focus(); };
find.onclick = () => qidir();
find.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); qidir(); } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); qidir(e.key); } };
ci.oninput = topish;
ci.onkeydown = e => { if (e.key === "ArrowDown") { e.preventDefault(); belgila(cn + 1); } else if (e.key === "ArrowUp") { e.preventDefault(); belgila(cn - 1); } else if (e.key === "Enter") { e.preventDefault(); cr.querySelectorAll("a")[cn]?.click(); } };
cmd.onclick = e => { if (e.target === cmd || e.target.closest("a,.cmd-i button")) Fx.yop(cmd); };
cmd.onclose = () => { if (matchMedia("(hover:none)").matches) find.blur(); };
cmd.oncancel = e => { e.preventDefault(); Fx.yop(cmd); };
document.addEventListener("click", e => { const a = e.target.closest("a.back,#nav a,#tabbar a,.dnav a,.cmd-r a"); if (a && a.hash && a.hash === location.hash && !examOn) { e.preventDefault(); route(); } });
addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); qidir(); } });

const hashParts = () => { try { return decodeURIComponent(location.hash.slice(1)).split("/"); } catch { return [""]; } };
function route() {
  stopSound();
  if (!location.hash.startsWith("#imtihon")) { clearInterval(examTimer); examOn = false; }
  Ko3D.unmount(); ichkiYop(); document.querySelector("dialog.ask")?.remove();
  const [p, i, j] = hashParts();
  const page = Object.hasOwn(pages, p) ? p : "";
  const sel = ALIAS[page] ?? page;
  document.querySelectorAll("#nav a,#tabbar a,.dnav a").forEach(a => a.toggleAttribute("aria-current", a.dataset.p === sel));
  document.body.classList.toggle("wide", page === "atlas" || page === "trenajyor");
  AI.onRoute(page); KUT.onRoute();
  pages[page](i, j);
  Fx.kir(app);
  const h1 = app.querySelector("h1");
  document.title = (h1 && page ? h1.textContent + " — " : "") + "MedTayanch";
  renderDock();
  if (!(page === "kitob" && j === "test")) scrollTo({ top: 0, behavior: "instant" });
}
addEventListener("hashchange", route);
addEventListener("storage", renderDock);
renderMe();
route();
})();
