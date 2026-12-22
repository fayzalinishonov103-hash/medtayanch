/* MedTayanch — kutubxona va ochiq kitob o‘quvchisi (OpenStax, Anatomy and Physiology 2e, CC BY 4.0) */
window.MedOchiq = X => {
  const { app, ic, esc, title, back, tile, store, save, touch, miniQuiz, AI } = X, U = window.MED_DATA.ochiq;
  const CH = U.flatMap(u => u.c), MODS = CH.flatMap(c => c.m.map((m, k) => ({ id: m[0], en: m[1], uz: m[2], n: m[3], q: m[4], c, k })));
  const URL0 = "https://openstax.org/books/anatomy-and-physiology-2e/pages/1-introduction";
  const ext = (u, t, cls = "") => `<a class="${cls}" href="${u}" target="_blank" rel="noopener">${t}</a>`;
  const SRC = `<p class="mu src">Manba: J. G. Betts va boshqalar, <i>Anatomy and Physiology 2e</i>, OpenStax (Rice University), 2022. Litsenziya: ${ext("https://creativecommons.org/licenses/by/4.0/", "<u>CC BY 4.0</u>")}. Access for free at ${ext(URL0, `<u>${URL0}</u>`)}. O‘zgartirishlar: sahifalar qayta bezatildi, sarlavhalar o‘zbekchaga o‘girildi, rasmlar kichraytirildi, huquqi alohida himoyalangan mikrofotosuratlar olib tashlandi. OpenStax bu saytni tasdiqlamagan.</p>`;
  const num = m => m.k ? `${m.c.n}.${m.k}` : `${m.c.n}`;
  const nQ = CH.reduce((s, c) => s + c.q.length, 0), nE = MODS.reduce((s, m) => s + m.q, 0), nR = MODS.reduce((s, m) => s + m.n, 0);
  let ctl = null, off = 0;
  const packs = new Map(), getPack = f => { if (!packs.has(f)) { if (packs.size > 5) packs.delete(packs.keys().next().value); packs.set(f, MedYukla.json(`k/${f}.json`, 90000).catch(e => { packs.delete(f); throw e; })); } return packs.get(f); };
  const UZ = [
    ["Anatomiya, fiziologiya va patologiya (3-nashr)", "A. G‘. Ahmedov, G. X. Ziyamutdinova · «Fan va texnologiya», 2016", "Tibbiyot kollejlari uchun. Vazirliklar tasdiqlagan o‘quv dasturi asosida yozilgan.", ""],
    ["Odam anatomiyasi (2-nashr)", "A. G‘. Ahmedov · «Iqtisod-moliya», 2007", "Oliy va o‘rta maxsus ta’lim vazirligi tibbiyot institutlari uchun darslik sifatida tavsiya etgan.", ""],
    ["Odam anatomiyasi", "T. A. Sagatov, O‘. M. Mirsharapov", "Vazirlik oliy malakali hamshiralik ishi fakultetlari uchun tavsiya etgan.", ""],
    ["Odam anatomiyasi va fiziologiyasi", "A. Sh. Xurramov · Termiz davlat universiteti", "Vazirlikning 2020-yil 28-dekabrdagi 676-son buyrug‘i bilan darslik sifatida tavsiya etilgan (jismoniy madaniyat yo‘nalishi).", "https://api.ziyonet.uz/uploads/books/7007/61ab5fe2b4b54.pdf"],
    ["Odam anatomiyasi, fiziologiyasi va antropologiya", "«Noshir», 2013", "Kasb-hunar kollejlari talabalari uchun darslik.", "https://api.ziyonet.uz/uploads/books/634149/55d467f7db62f.pdf"],
    ["Fiziologiya odam anatomiyasi asoslari bilan", "Toshkent davlat tibbiyot universiteti Chirchiq filiali", "Farmatsevtika fakultetlari uchun darslik.", "https://api.ziyonet.uz/uploads/books/10007709/lCwnthI4n5Tl90d.pdf"],
    ["Tibbiyot texnikasi", "S. X. Umarov · Toshkent, 2014", "Oliy hamshiralik ishi yo‘nalishi uchun darslik.", "https://api.ziyonet.uz/uploads/books/476335/5a58aa6c6b238.pdf"]
  ];
  const RN = [
    ["Nursing Skills, 2-nashr", "Hamshiralik amaliy ko‘nikmalari: o‘lchash, ukol, bog‘lam, kateter", "https://www.ncbi.nlm.nih.gov/books/NBK596735/"],
    ["Nursing Fundamentals", "Hamshiralik ishi asoslari", "https://www.ncbi.nlm.nih.gov/books/NBK591823/"],
    ["Open RN to‘plami", "Farmakologiya, tibbiy atamalar va boshqa hamshiralik darsliklari", "https://www.ncbi.nlm.nih.gov/books/NBK590025/"]
  ];
  const pages = {};
  pages.adabiyot = () => {
    const r = store("med_ochiq_read", []).length;
    app.innerHTML = `<div class="narrow">${title("Kutubxona", "Saytning o‘zida o‘qiladigan ochiq kitob, O‘zbekistonda tavsiya etilgan darsliklar va hamshiralik qo‘llanmalari.")}
      <h2>${ic("book")} Shu yerda to‘liq o‘qing</h2>
      <a class="card bk0" href="#ochiq"><span class="eyebrow">Ochiq litsenziya · CC BY 4.0</span><h3>Anatomiya va fiziologiya, 2-nashr</h3><span class="mu">Anatomy and Physiology 2e · OpenStax, Rice University</span><p>${CH.length} bob, ${MODS.length} bo‘lim, ${nR} rasm. Matni inglizcha, mundarijasi o‘zbekcha.${window.claude?.use ? " Har bo‘limni AI yordamida o‘zbekchaga o‘girish mumkin." : ""}</p><div class="bar"><i style="width:${r / MODS.length * 100}%"></i></div><p class="mu">${r} / ${MODS.length} bo‘lim o‘qildi</p><span class="btn sm">${r ? "Davom etish" : "Ochish"} ${ic("right")}</span></a>
      <a class="card bk0" href="#kitob"><span class="eyebrow">O‘zbekcha · MedTayanch</span><h3>Odam anatomiyasi: qisqa kurs</h3><p>17 bob, 3D ko‘rinish va testlar bilan.</p></a>
      <h2>${ic("award")} O‘zbekistonda tavsiya etilgan darsliklar</h2><p class="mu">Bu kitoblarning mualliflik huquqi himoyalangan, shuning uchun matni saytga ko‘chirilmagan. Havolasi borlari davlatning ZiyoNET ta’lim portalida ochiladi, qolganlarini kollej kutubxonasidan so‘rang.</p>
      ${UZ.map(([t, a, n, u]) => `<div class="row"><b>${esc(t)}</b><span class="mu" style="display:block">${esc(a)}</span><span>${esc(n)}</span>${u ? `<div style="margin-top:8px">${ext(u, `${ic("download")} ZiyoNET’da ochish (PDF)`, "btn ghost sm")}</div>` : ""}</div>`).join("")}
      <h2>${ic("cross")} Hamshiralik bo‘yicha ochiq darsliklar</h2><p class="mu">Inglizcha, CC BY 4.0. AQSh Milliy tibbiyot kutubxonasi (NCBI Bookshelf) saytida bepul o‘qiladi.</p>
      ${RN.map(([t, n, u]) => ext(u, `<b>${esc(t)}</b><span class="mu" style="display:block">${esc(n)}</span>`, "row")).join("")}
      <h2>${ic("library")} Qo‘shimcha adabiyotlar</h2>${window.MED_DATA.books.map(b => `<div class="row"><b>${esc(b.title)}</b> <span class="chip gray">${esc(b.tag || "")}</span><span class="mu" style="display:block">${esc(b.note)}</span></div>`).join("")}</div>`;
  };
  function contents() {
    const r = new Set(store("med_ochiq_read", [])), last = MODS.find(m => m.id === store("med_ochiq_last", "")), qs = store("med_ochiq_quiz", {});
    app.innerHTML = `<div class="narrow">${back("adabiyot", "Kutubxona")}${title("Anatomiya va fiziologiya", `Anatomy and Physiology 2e · OpenStax · ${CH.length} bob · ${nQ} ta o‘zbekcha va ${nE} ta inglizcha savol`)}
      ${last ? `<a class="btn" href="#ochiq/${last.id}">${ic("play")} Davom etish: ${num(last)} ${esc(last.uz)}</a>` : ""}
      ${U.map(u => `<h2>${esc(u.u)}</h2>` + u.c.map(c => { const k = c.m.filter(m => r.has(m[0])).length; return `<a class="row flex" href="#ochiq/b${c.n}"><span class="nb">${c.n}</span><div style="flex:1;min-width:0"><b>${esc(c.u)}</b><span class="mu" style="display:block">${esc(c.t)}</span></div>${qs[c.n] != null ? `<span class="chip ok">test ${qs[c.n]}/${c.q.length}</span>` : ""}<span class="chip gray">${k}/${c.m.length}</span></a>`; }).join("")).join("")}${SRC}</div>`;
  }
  function chapter(n) {
    const c = CH[n - 1]; if (!c) return contents();
    const r = new Set(store("med_ochiq_read", [])), p = CH[n - 2], x = CH[n];
    app.innerHTML = `<div class="narrow">${back("ochiq", "Mundarija")}<span class="eyebrow">${c.n}-bob</span>${title(esc(c.u), `<i>${esc(c.t)}</i>`)}
      ${MODS.filter(m => m.c === c).map(m => `<a class="row flex" href="#ochiq/${m.id}"><span class="nb ${r.has(m.id) ? "done" : ""}">${r.has(m.id) ? ic("ok") : num(m)}</span><div style="flex:1;min-width:0"><b>${esc(m.uz)}</b><span class="mu" style="display:block">${esc(m.en)}</span></div>${m.n ? `<span class="chip gray">${m.n} rasm</span>` : ""}</a>`).join("")}
      <h2>${ic("check")} O‘zingizni tekshiring</h2><div id="cq"></div><div id="cqr"></div>
      <div class="two">${p ? `<a class="row" href="#ochiq/b${p.n}">${ic("left")} ${p.n}. ${esc(p.u)}</a>` : "<span></span>"}${x ? `<a class="row" href="#ochiq/b${x.n}" style="text-align:right">${x.n}. ${esc(x.u)} ${ic("right")}</a>` : ""}</div>${SRC}</div>`;
    miniQuiz(app.querySelector("#cq"), c.q, (ok, all) => { const o = store("med_ochiq_quiz", {}); o[c.n] = Math.max(o[c.n] || 0, ok); save("med_ochiq_quiz", o); app.querySelector("#cqr").innerHTML = `<div class="note ${ok === all ? "good" : "warn"}">${ic(ok === all ? "trophy" : "redo")}<span><b>Natija: ${ok} / ${all}.</b> ${ok === all ? "Bob o‘zlashtirildi!" : "Xato savollar «Xatolar» bo‘limiga tushdi."}</span></div>`; });
  }

  /* ---- Tarjima: matn bo‘laklari raqamlanib yuboriladi va joyiga qaytariladi ---- */
  const SEL = "p.pp,h2,h3,h4,figcaption,li,td,th,.tx", BLK = "p,div,ul,ol,figure,aside,table,h2,h3,h4";
  function units(root) {
    root.querySelectorAll("div.pp,li,td").forEach(e => {
      if (![...e.children].some(x => x.matches(BLK))) return;
      let run = null;
      [...e.childNodes].forEach(n => { if (n.nodeType === 1 && n.matches(BLK)) { run = null; return; } if (!run) { if (!n.textContent.trim()) return; run = document.createElement("span"); run.className = "tx"; n.before(run); } run.append(n); });
    });
    return [...root.querySelectorAll(SEL)].filter(e => !e.querySelector(SEL) && !e.querySelector("math") && /[a-z]{2}/i.test(e.textContent));
  }
  const keep = (id, v) => { const s = JSON.stringify(v); for (let t = 0; t < 40; t++) { try { localStorage.setItem("med_tarj_" + id, s); return; } catch { let k; try { k = Object.keys(localStorage).find(x => x.startsWith("med_tarj_") && x !== "med_tarj_" + id); } catch { return; } if (!k) return; localStorage.removeItem(k); } } };
  function translator(m, root, btn, st) {
    const el = units(root), src = el.map(e => e.innerHTML), txt = el.map(e => e.textContent.replace(/\s+/g, " ").trim()), got = store("med_tarj_" + m.id, {});
    let on = false; const cnt = () => Object.keys(got).length, full = () => cnt() >= el.length;
    const put = i => { if (on && got[i]) { el[i].textContent = got[i]; el[i].lang = "uz"; } };
    const paint = () => { btn.innerHTML = ctl ? `${ic("x")} To‘xtatish` : on && full() ? `${ic("lang")} Inglizcha asli` : cnt() && !on ? `${ic("lang")} O‘zbekcha` : cnt() ? `${ic("lang")} Tarjimani davom ettirish` : `${ic("lang")} O‘zbekchaga o‘girish`; };
    const show = v => { on = v; el.forEach((e, i) => { if (v) put(i); else { e.innerHTML = src[i]; e.removeAttribute("lang"); } }); };
    btn.onclick = async () => {
      if (ctl) return ctl.abort();
      if (on && full()) { show(false); st.textContent = ""; return paint(); }
      const had = !on && cnt(); show(true); if (had) { st.textContent = "AI tarjimasi. Atamalarni darslikdan tekshiring."; return paint(); }
      const me = ctl = new AbortController(); let jim; const uygoq = () => { clearTimeout(jim); jim = setTimeout(() => { me.vaqt = 1; me.abort(); }, 75000); }; paint(); uygoq(); st.textContent = "Tarjima boshlandi. Bo‘lim uzun bo‘lsa, bir necha daqiqa oladi…";
      const s = await AI.ready;
      try {
        if (!s) throw { code: "not_granted" };
        const todo = el.map((_, i) => i).filter(i => !got[i]);
        while (todo.length) {
          const part = []; let len = 0; while (todo.length && (len < 4500 || !part.length)) { const i = todo.shift(); part.push(i); len += txt[i].length; }
          const take = (t, end) => { const a = [...t.matchAll(/\[\[(\d+)\]\]\s*([\s\S]*?)(?=\[\[\d+|$)/g)]; a.forEach((x, k) => { const i = +x[1], v = x[2].trim(); if (v && part.includes(i) && (end || k < a.length - 1) && got[i] !== v) { got[i] = v; put(i); } }); st.textContent = `Tarjima: ${Math.round(cnt() / el.length * 100)}%`; };
          const r = await s(`Quyidagi anatomiya darsligi matnini ingliz tilidan o‘zbek tiliga (lotin yozuvi) aniq tarjima qil. Tibbiyot kolleji talabasi tushunadigan ravon uslubda yoz, hech narsa qo‘shma va tashlab ketma. Birinchi uchragan anatomik atamaning lotinchasini qavsda ber. "Figure 1.2" → "1.2-rasm", "Table 1.2" → "1.2-jadval". Formulalarda H₂O, Ca²⁺ kabi belgilardan foydalan.\nHar bo‘lak [[raqam]] bilan boshlanadi: raqamlarni o‘sha tartibda saqla, boshqa izoh yozma.\n\n${part.map(i => `[[${i}]] ${txt[i]}`).join("\n")}`, { cache: false, signal: me.signal, onText: ({ text }) => { uygoq(); take(text); } }); uygoq();
          take(r.text, !r.truncated); keep(m.id, got);
          if (part.every(i => !got[i])) throw { code: "empty_completion" };
        }
        st.textContent = full() ? "AI tarjimasi. Atamalarni darslikdan tekshiring." : "Ayrim bo‘laklar tarjima bo‘lmadi. Qayta bosing.";
      } catch (e) { keep(m.id, got); st.textContent = me.vaqt ? "Javob kelmadi. Tugmani yana bossangiz, qolgan joyidan davom etadi." : AI.fail(e); }
      clearTimeout(jim);
      if (ctl === me) ctl = null; paint();
    };
    AI.ready.then(s => { if (!s && !cnt()) { btn.hidden = true; st.textContent = "Tarjima tugmasi sayt Claude ilovasi ichida, hisobga kirilganda ishlaydi."; } });
    paint();
  }

  async function section(m) {
    const my = ++off, i = MODS.indexOf(m), p = MODS[i - 1], x = MODS[i + 1];
    save("med_ochiq_last", m.id); touch();
    app.innerHTML = `<article class="narrow">${back("ochiq/b" + m.c.n, `${m.c.n}. ${esc(m.c.u)}`)}<span class="eyebrow">${m.k ? num(m) : m.c.n + "-bob"}</span>${title(esc(m.uz), `<i lang="en">${esc(m.en)}</i>`)}
      <div class="flex trb"><button class="btn sm" id="tr"></button><span class="mu" id="trs" role="status"></span></div><div class="bk" id="bk" lang="en"><span class="sk h"></span><span class="sk"></span><span class="sk"></span><span class="sk" style="width:70%"></span><span class="sk b"></span></div><div id="bkx"></div>
      <div class="cta"><button class="btn" id="rd">${ic("ok")} O‘qib bo‘ldim</button></div>
      <div class="two">${p ? `<a class="row" href="#ochiq/${p.id}">${ic("left")} ${num(p)} ${esc(p.uz)}</a>` : "<span></span>"}${x ? `<a class="row" href="#ochiq/${x.id}" style="text-align:right">${num(x)} ${esc(x.uz)} ${ic("right")}</a>` : ""}</div>${SRC}</article>`;
    const bk = app.querySelector("#bk"), rd = app.querySelector("#rd"), tr = app.querySelector("#tr"); tr.hidden = true;
    const mark = () => { rd.disabled = true; rd.classList.add("ghost"); rd.innerHTML = `${ic("ok")} Bu bo‘lim o‘qilgan`; };
    if (store("med_ochiq_read", []).includes(m.id)) mark();
    rd.onclick = () => { const s = new Set(store("med_ochiq_read", [])); s.add(m.id); save("med_ochiq_read", [...s]); touch(); mark(); };
    let d; try { d = (await getPack("b" + m.c.n))[m.id]; } catch { if (my === off && bk.isConnected) { bk.innerHTML = `<p lang="uz">Bo‘lim yuklanmadi.</p><button class="btn sm">${ic("redo")} Qayta urinish</button>`; bk.querySelector("button").onclick = () => section(m); } return; }
    if (my !== off || !bk.isConnected) return;
    bk.innerHTML = d.h;
    bk.querySelectorAll("[data-no]").forEach(e => { e.lang = "uz"; e.innerHTML = `${ic("lock")} Bu mikrofotosurat huquqi Michigan universitetiga tegishli. ${ext(URL0, "<u>Asl kitobda ko‘ring</u>")}`; });
    bk.onclick = e => { const a = e.target.closest("[data-f]"); if (a) document.getElementById(a.dataset.f)?.scrollIntoView({ behavior: "smooth", block: "center" }); const im = e.target.closest("img"); if (im?.src) zoom(im); };
    bk.querySelectorAll("[data-f]").forEach(a => { a.tabIndex = 0; a.setAttribute("role", "button"); a.onkeydown = e => { if (e.key === "Enter") a.click(); }; });
    tr.hidden = false; translator(m, bk, tr, app.querySelector("#trs"));
    const ex = app.querySelector("#bkx");
    if (d.g.length) ex.insertAdjacentHTML("beforeend", `<details class="row"><summary>Atamalar lug‘ati (inglizcha, ${d.g.length} ta)</summary><dl class="gl" lang="en">${d.g.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl></details>`);
    if (d.q.length) {
      const w = document.createElement("details"); w.className = "row"; w.innerHTML = `<summary>Bo‘lim savollari (inglizcha, ${d.q.length} ta)</summary>`; ex.append(w);
      d.q.forEach(([q, op, ok]) => { const e = document.createElement("div"); e.className = "q"; e.lang = "en"; e.innerHTML = `<p>${esc(q)}</p>`; const bs = op.map((o, k) => { const b = document.createElement("button"); b.className = "opt"; b.innerHTML = `<span>${"ABCDEF"[k]}</span>${esc(o)}`; b.onclick = () => { bs.forEach((y, z) => { y.disabled = true; if (z === ok) y.classList.add("ok"); }); if (k !== ok) b.classList.add("no"); }; e.append(b); return b; }); w.append(e); });
    }
    if (d.f.length) ex.insertAdjacentHTML("beforeend", `<details class="row"><summary>Fikrlash savollari va javoblari (inglizcha, ${d.f.length} ta)</summary><div class="bk" lang="en">${d.f.map(([a, b]) => `<div class="fq">${a}${b ? `<details><summary lang="uz">Javobni ko‘rish</summary>${b}</details>` : ""}</div>`).join("")}</div></details>`);
    if (d.n) try { const im = (await getPack("r" + window.MED_DATA.ochiqRasm[m.id]))[m.id]; if (my === off) bk.querySelectorAll("img[data-i]").forEach(e => { e.src = "data:image/webp;base64," + im[e.dataset.i]; }); } catch { if (my === off) bk.insertAdjacentHTML("afterbegin", `<p class="note warn" lang="uz">Rasmlar yuklanmadi. Sahifani yangilab ko‘ring.</p>`); }
  }
  function zoom(im) { const d = document.createElement("dialog"); d.className = "zm"; const c = new Image(); c.src = im.src; c.alt = im.alt; const b = document.createElement("button"); b.className = "btn sm"; b.innerHTML = `${ic("x")} Yopish`; d.append(b, c); d.onclick = () => d.close(); d.onclose = () => d.remove(); document.body.append(d); d.showModal(); }

  pages.ochiq = i => { const m = MODS.find(x => x.id === i); if (m) return section(m); const b = /^b(\d+)$/.exec(i || ""); return b ? chapter(+b[1]) : contents(); };
  const onRoute = () => { off++; ctl?.abort(); ctl = null; document.querySelector("dialog.zm")?.remove(); };
  const index = MODS.filter(m => m.k).map(m => ["Ochiq kitob", `${num(m)} ${m.uz}`, `ochiq/${m.id}`, m.en]);
  return { pages, onRoute, index };
};
