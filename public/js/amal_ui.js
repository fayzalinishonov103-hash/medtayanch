/* MedTayanch — 3D muolaja trenajyori oynasi. MedAmal(host, id, {onOpen, onProgress, onRetry}) — sahifaning o‘ziga (shadow DOM) o‘rnatiladi. Qaytaradi: {stop} */
window.MedAmal = (host, first, hk = {}) => {
const root = host.shadowRoot || host.attachShadow({ mode: "open" });
if (window.MED_LITE) host.classList.add("lite");
root.innerHTML = `<link rel="stylesheet" href="css/amal.css">
<div class="top">
  <select id="pick" aria-label="Muolajani tanlash"></select>
  <span class="pill" id="prog"></span>
</div>
<div class="wrap"><div class="lay">
  <div class="s3" id="s3"><div class="s3-load" id="ld"><span class="sp"></span>3D bemor yuklanmoqda…</div><div class="s3-tip">Aylantirish: suring · Yaqinlashtirish: g‘ildirak yoki ikki barmoq</div></div>
  <main class="pan" id="app"></main>
</div></div>`;
const D = window.MED_DATA, P = D.practice3dProcedures, CATS = D.practice3dCategories.filter(c => c.id !== "all"), A3 = window.AMAL3D;
const $ = id => root.getElementById(id), app = $("app");
const store = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(x => x[1]);
const day = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };
const cat = c => c.label.replace(/\s*\(\d+\)/, ""), name = p => p.title.replace(/ \(3D[^)]*\)/, "");
const STAGES = ["Ko‘ring", "Joyini toping", "Sozlang", "Bajaring", "Natija"];
let dead = false;
const noSim = () => { const l = $("ld"); l.hidden = false; l.style.pointerEvents = "auto"; MedYukla.karta(l, { nom: "3D bemor", royxat: ["Mashqni yondagi (telefonda pastdagi) tugmalar bilan to‘liq bajarsa bo‘ladi."], qayta: () => hk.onRetry && hk.onRetry(proc.id) }); };
let proc, A, stage, mistakes, tries, val, sim = null, kes = null, busy = 0;

$("pick").innerHTML = CATS.map(c => `<optgroup label="${cat(c)}">` + P.filter(p => p.cat === c.id).map(p => `<option value="${p.id}">${p.num}. ${name(p)}</option>`).join("") + "</optgroup>").join("");
$("pick").onchange = () => open($("pick").value);
const prog = () => { $("prog").textContent = `O‘zlashtirildi: ${store("med_p3d_done", []).filter(i => P.some(p => p.id === i)).length} / ${P.length}`; };

/* 3D sahna ishlamasa ham mashq davom etadi: hamma amal panelda tugma bilan ham bor */
const ready = (async () => { try { const s = new Amal3D.Sim($("s3")); await s.init(); if (dead) return s.destroy(); sim = s; } catch (e) { noSim(); } })();
async function scene() { // sahnani boshlang‘ich holatga qaytarish
  await ready; if (!sim) return false; const my = ++busy;
  if (kes) { kes.off(); kes = null; }
  try { if (!await sim.load(A, proc.id) || my !== busy) return false; if (A.boshi) await A.boshi(sim); $("ld").hidden = true; return my === busy; }
  catch (e) { if (e !== Amal3D.STOP) { noSim(); } return false; }
}
const play = async i => { if (!sim) return; try { await A.qadam[i](sim); } catch (e) { if (e !== Amal3D.STOP) console.error("qadam", proc.id, i, e); throw e; } };

function open(id) {
  proc = P.find(p => p.id === id) || P[0]; A = A3[proc.id]; $("pick").value = proc.id;
  if (hk.onOpen) hk.onOpen(proc.id);
  stage = 0; mistakes = 0; tries = 0; val = proc.control.def; render();
}
const head = () => `<p class="eyebrow">${cat(CATS.find(c => c.id === proc.cat))}</p><h1>${name(proc)}</h1><p class="lat">${proc.latin}</p><ol class="stepper">${STAGES.map((s, i) => `<li class="${i < stage ? "done" : i === stage ? "now" : ""}">${s}</li>`).join("")}</ol>`;
const go = n => { stage = n; render(); if (host.clientWidth < 901) scrollTo({ top: 0 }); };

function render() { prog(); [watch, place, tune, perform, result][stage](); }

/* 1. Namoyish */
async function watch() {
  app.innerHTML = head() + `<section class="card"><p>${proc.summary}</p>
    <div class="row"><button class="btn ghost" id="dm">▶ Namoyishni ko‘rish</button><button class="btn" id="go">Mashqni boshlash →</button></div>
    <ol class="list" id="ls">${proc.steps.map(s => `<li tabindex="0"><span><b>${s.title}</b><small>${s.detail}</small></span></li>`).join("")}</ol>
    <div class="tip"><b>Klinik eslatma:</b> ${proc.clinicalTip}</div></section><small class="cr">3D tana: BodyParts3D, © The Database Center for Life Science, CC BY 4.0 va CC BY-SA 2.1 JP; soddalashtirilgan. Asbob, tomir va nervlar sxematik chizilgan. Bu o‘quv mashqi, real muolaja faqat ustoz nazoratida bajariladi.</small>`;
  const li = [...$("ls").children], mark = i => li.forEach((x, k) => { x.classList.toggle("on", k === i); x.classList.toggle("dn", k < i); });
  const demo = async (from = 0, one) => { Amal3D.audio(sim || {}); $("dm").textContent = "↻ Boshidan ko‘rish"; if (!await scene()) return; const my = busy; try { for (let i = from; i < 4; i++) { mark(i); await play(i); await sim.wait(700); if (one) break; } if (my === busy) mark(one ? -1 : 4); } catch {} };
  $("dm").onclick = () => demo(); $("go").onclick = () => go(1);
  li.forEach((x, i) => { x.onclick = () => demo(i, 1); x.onkeydown = e => { if (e.key === "Enter") demo(i, 1); }; });
  scene();
}

/* 2. Joyini topish: 3D belgi yoki tugma */
async function place() {
  const T = shuffle(proc.targets).map(t => ({ ...t, label: (A.nom || {})[t.id] || t.label, hint: (A.hint || {})[t.id] || t.hint }));
  app.innerHTML = head() + `<section class="card"><p class="q">Muolaja qayerda bajariladi? Tanadagi A, B yoki C nuqtani bosing.</p><div class="opts" id="op"></div><div id="fb" aria-live="polite"></div>
    <div class="row"><button class="btn" id="go" disabled>Keyingi →</button></div></section>`;
  let done = false; const btn = {}, dot = {};
  const pick = t => {
    if (done) return; const els = [btn[t.id], dot[t.id]].filter(Boolean); els.forEach(e => e.classList.add(t.correct ? "ok" : "no"));
    $("fb").innerHTML = `<p class="fb ${t.correct ? "ok" : "no"}">${t.hint}</p>`;
    if (sim && sim.nuq[t.id]) sim.ring(t.id, t.correct ? 0x059669 : 0xe11d48, 16).catch(() => {});
    if (t.correct) { done = true; Object.values(btn).forEach(b => b.disabled = true); $("go").disabled = false; $("go").focus({ preventScroll: true }); } else { mistakes++; btn[t.id].disabled = true; }
  };
  T.forEach((t, k) => { const b = btn[t.id] = document.createElement("button"); b.className = "opt"; b.innerHTML = `<span>${"ABC"[k]}</span>`; b.append(t.label); b.onclick = () => pick(t); $("op").append(b); });
  $("go").onclick = () => go(2);
  if (await scene()) sim.mark(T, (t, el) => { dot[t.id] = el; pick(t); }); if (sim) T.forEach((t, i) => { if (sim.marks[i]) dot[t.id] = sim.marks[i].e; });
}

/* 3. Sozlash: qiymat 3D da darrov ko‘rinadi */
async function tune() {
  const c = proc.control, C = A.ctl, u = c.unit.trim(), deg = u.startsWith("°"); let show = false;
  app.innerHTML = head() + `<section class="card"><p class="q">${c.label}: to‘g‘ri qiymatni toping</p>
    <div class="val" id="v"></div><input type="range" id="r" min="${c.min}" max="${c.max}" step="${c.step}" value="${val}" aria-label="${c.label}"><div class="scale"><span>${c.min}</span><span>${c.max}</span></div>
    <p class="fb" id="nt" aria-live="polite">Suring va 3D da nima o‘zgarishini kuzating.</p><div id="fb" aria-live="polite"></div><div class="row"><button class="btn" id="chk">Tekshirish</button></div></section>`;
  const draw = (first) => { $("v").innerHTML = deg ? `${val}°` : `${val}<small>${u}</small>`; if (!show || !$("nt")) return; const t = kes ? kes.set(val) : C.set(sim, val); if (t) $("nt").textContent = t; };
  $("r").oninput = e => { val = +e.target.value; draw(); };
  $("chk").onclick = () => {
    if (val >= c.okMin && val <= c.okMax) { $("fb").innerHTML = `<p class="fb ok">To‘g‘ri!</p>`; $("chk").textContent = "Keyingi →"; $("r").disabled = true; $("chk").onclick = () => go(3); return; }
    mistakes++; tries++; $("fb").innerHTML = `<p class="fb no">${val < c.okMin ? "Qiymat kam — oshiring." : "Qiymat ko‘p — kamaytiring."}${tries >= 2 ? ` To‘g‘ri oraliq: ${c.okMin === c.okMax ? c.okMin : c.okMin + "–" + c.okMax} ${u}.` : ""}</p>`;
  };
  draw();
  if (!await scene() || stage !== 2) return;
  try { if (C.kesim) { kes = new Amal3D.Kesim(sim, C.kesim); kes.on(); } else if (C.boshi) await C.boshi(sim); show = true; draw(1); } catch {}
}

/* 4. Bajarish: keyingi qadamni o‘zi tanlaydi, 3D da bajariladi */
async function perform() {
  let k = 0, lock = true; const order = shuffle(proc.steps.map((s, i) => i));
  app.innerHTML = head() + `<section class="card"><p class="q" id="qq">1-qadamda nima qilasiz?</p><div class="opts" id="op"></div><div id="fb" aria-live="polite"></div><div id="ex"></div></section>`;
  const B = order.map(i => { const b = document.createElement("button"); b.className = "opt"; b.innerHTML = `<span>?</span>${proc.steps[i].title}`; b.onclick = () => act(i, b); $("op").append(b); return b; });
  const act = async (i, b) => {
    if (lock) return; Amal3D.audio(sim || {});
    if (i !== k) { mistakes++; b.classList.add("no"); setTimeout(() => b.classList.remove("no"), 700); $("fb").innerHTML = `<p class="fb no">Bu qadam hozir emas. Avval nima tayyor bo‘lishi kerakligini o‘ylang.</p>`; return; }
    lock = true; b.disabled = true; b.classList.add("ok"); b.firstChild.textContent = k + 1; $("fb").innerHTML = `<p class="fb ok">${proc.steps[i].detail}</p>`;
    try { if (sim) { if (A.ritm === i) await rhythm(i); else await play(i); } } catch (e) { if (e === Amal3D.STOP) return; }
    if (stage !== 3 || !$("qq")) return; k++; lock = false;
    if (k === 4) { $("qq").textContent = "Hamma qadam bajarildi"; $("ex").innerHTML = `<div class="row"><button class="btn" id="fin">Natijani ko‘rish →</button></div>`; $("fin").onclick = () => go(4); } else $("qq").textContent = `${k + 1}-qadamda nima qilasiz?`;
  };
  await scene(); lock = false;
}
/* YO‘R: bosish sur’atini his qilish */
async function rhythm(i) {
  await A.qadam[1](sim).catch(e => { throw e; }); const N = 16;
  return new Promise((ok, no) => {
    let t = [], over = false;
    $("ex").innerHTML = `<div class="row"><button class="btn beat" id="bt">BOSING</button></div><p class="fb" id="rt" aria-live="polite">${N} marta bosing. Sur’at daqiqasiga 100–120 bo‘lsin (sekundiga taxminan 2 marta).</p><div class="row"><button class="btn ghost" id="sk">O‘tkazib yuborish</button></div>`;
    const end = () => { if (over) return; over = true; $("ex").innerHTML = ""; sim.hud(""); ok(); };
    $("sk").onclick = end;
    const hit = () => {
      if (over) return;
      const n = performance.now(); if (t.length && n - t[t.length - 1] > 2500) t = []; t.push(n); sim.stop(); const rr = sim.run; A.bos(sim).catch(() => {}); 
      const L = t.slice(-6), r = L.length > 1 ? Math.round(60000 * (L.length - 1) / (L[L.length - 1] - L[0])) : 0; sim.hud(`${t.length} / ${N}${r ? ` · ${r} /daq` : ""}`);
      if (r) $("rt").textContent = r < 100 ? "Tezroq bosing." : r > 120 ? "Sekinroq: ko‘krak to‘liq qaytib ulgursin." : "Zo‘r, shu sur’atni ushlang.";
      if (t.length >= N) { const a = Math.round(60000 * (N - 1) / (t[N - 1] - t[0])); if (a >= 95 && a <= 125) { sim.hud(`O‘rtacha ${a} /daq — to‘g‘ri`); over = true; $("bt").disabled = true; const pid = proc.id; setTimeout(() => { if (pid === proc.id && stage === 3) { $("ex").innerHTML = ""; ok(); } }, 900); } else { $("rt").className = "fb no"; $("rt").textContent = `O‘rtacha ${a} /daq. Kerakli sur’at 100–120. Yana urinib ko‘ring.`; t = []; } }
    };
    $("bt").onpointerdown = e => { e.preventDefault(); hit(); }; $("bt").onkeydown = e => { if ((e.key === " " || e.key === "Enter") && !e.repeat) { e.preventDefault(); hit(); } }; $("bt").focus({ preventScroll: true });
  });
}

/* 5. Natija */
function result() {
  const score = Math.max(0, 100 - mistakes * 12), good = score >= 70;
  if (good) save("med_p3d_done", [...new Set([...store("med_p3d_done", []), proc.id])]); prog();
  save("med_days", [...new Set([...store("med_days", []), day()])]);
  if (hk.onProgress) hk.onProgress();
  const nx = P[(P.indexOf(proc) + 1) % P.length];
  app.innerHTML = head() + `<section class="card center"><div class="score" style="background:${good ? "var(--okb)" : "var(--nob)"};color:${good ? "var(--ok)" : "var(--no)"}">${score}%</div>
    <h2>${score === 100 ? "A’lo! Xatosiz bajardingiz" : good ? "Muolaja o‘zlashtirildi" : "Yana bir bor mashq qiling"}</h2><p>Xatolar: ${mistakes}${good ? "" : ". O‘zlashtirish uchun kamida 70% kerak."}</p>
    <div class="tip" style="text-align:left"><b>Esda tuting:</b> ${proc.clinicalTip}</div>
    <div class="row"><button class="btn ghost" id="re">↻ Qayta</button><button class="btn" id="nx">Keyingi: ${name(nx)} →</button></div></section>`;
  $("re").onclick = () => open(proc.id); $("nx").onclick = () => { open(nx.id); };
}
setTimeout(() => { const t = root.querySelector(".s3-tip"); if (t) t.remove(); }, 7000);
open(first);
return { stop() { dead = true; busy++; if (sim) sim.destroy(); sim = null; }, sinov: { open, get sim() { return sim; }, get proc() { return proc; } } };
};
