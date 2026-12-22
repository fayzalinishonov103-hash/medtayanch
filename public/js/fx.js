/* MedTayanch — harakatlar: sahifa ochilishi, birin-ketin chiqish, sanoq, nur, rasm zaxirasi. Faqat transform/opacity (halqa: --p) */
window.Fx = (() => {
  const EZ = "cubic-bezier(.22,1,.36,1)", tinch = () => window.MED_LITE || matchMedia("(prefers-reduced-motion: reduce)").matches;
  const son = el => { // «7/30», «88%» kabi yozuvda birinchi sonni 0 dan sanaydi, oxirida asl matn qaytariladi
    const asl = el.textContent, m = asl.match(/^(\d{1,5})(\D.*)?$/s); if (!m || +m[1] < 2) return; const t0 = performance.now(), n = +m[1];
    const f = t => { if (!el.isConnected) return; const k = Math.min(1, (t - t0) / 750), e = 1 - (1 - k) ** 3; el.textContent = k < 1 ? Math.round(n * Math.max(0, e)) + (m[2] || "") : asl; if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f);
  };
  function almash(el) { if (!tinch()) el.animate([{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "none" }], { duration: 250, easing: EZ }); }
  function qator(root) {
    if (tinch()) return; const H = innerHeight; let i = 0;
    for (const el of root.querySelectorAll(".grid>*,.stats>*,.strip>*,.narrow>.row,.mod,.k-r>.row")) {
      if (i > 15) break; const r = el.getBoundingClientRect(); if (r.top > H || r.bottom < 0) continue;
      el.animate([{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "none" }], { duration: 380, delay: 60 + i++ * 38, easing: EZ, fill: "backwards" });
    }
  }
  function toldir(root) {
    if (tinch()) return;
    root.querySelectorAll(".bar i").forEach(b => { b.style.transformOrigin = "left"; b.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 800, delay: 120, easing: EZ, fill: "backwards" }); });
    root.querySelectorAll(".ring").forEach(r => { try { r.animate([{ "--p": 0 }, { "--p": r.style.getPropertyValue("--p") }], { duration: 900, easing: EZ }); } catch {} if (!r.childElementCount) son(r); });
    root.querySelectorAll(".stat strong").forEach(son);
  }
  const kir = root => { almash(root); qator(root); toldir(root); };

  /* Kursor ortidan yuruvchi nur */
  if (matchMedia("(hover:hover)").matches) document.addEventListener("pointermove", e => { const c = e.target.closest?.("a.card,a.row"); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px"); }, { passive: true });

  /* Rasm ochilmasa: bir marta boshqa yo‘l (fetch → blob) bilan olinadi, bo‘lmasa bo‘lim rangida belgi chiqadi */
  const TUR = [[/\/p-/, "syringe", "--rose"], [/\/d-/, "bone", "--amber"], [/a-(yurak|toj|tomir)/, "heart", "--rose"], [/a-(miya|koz|quloq)/, "brain", "--violet"], [/\/a-/, "activity", "--blue"], [/hero/, "bone", "--ac"]];
  const belgi = im => { const t = TUR.find(x => x[0].test(im.getAttribute("src0") || im.src)) || [0, "cross", "--ac"], d = document.createElement("span"); d.className = "ph"; d.style.setProperty("--pc", `var(${t[2]})`); d.innerHTML = window.ic ? window.ic(t[1]) : ""; d.setAttribute("role", "img"); d.setAttribute("aria-label", im.alt || "Rasm"); im.closest(".th")?.classList.add("ld"); im.replaceWith(d); };
  document.addEventListener("error", async e => {
    const im = e.target; if (!(im instanceof HTMLImageElement) || /^data:/.test(im.src)) return;
    if (im.dataset.q || /^blob:/.test(im.src)) return belgi(im);
    im.dataset.q = 1; im.setAttribute("src0", im.src);
    try { const r = await fetch(im.src); if (!r.ok) throw 0; const b = await r.blob(); if (!/^image/.test(b.type)) throw 0; im.src = URL.createObjectURL(b); } catch { belgi(im); }
  }, true);
  document.addEventListener("load", e => { if (e.target instanceof HTMLImageElement) { e.target.closest(".th")?.classList.add("ld"); if (/^blob:/.test(e.target.src)) URL.revokeObjectURL(e.target.src); } }, true);

  /* Oynani silliq yopish */
  const yop = d => { if (!d.open) return; if (tinch()) return d.close(); d.classList.add("cl"); setTimeout(() => { d.classList.remove("cl"); d.close(); }, 140); };
  return { kir, almash, qator, toldir, yop };
})();
