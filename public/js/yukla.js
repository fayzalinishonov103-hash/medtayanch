/* MedTayanch — umumiy yuklovchi: skript va model fayllarini vaqt chegarasi bilan yuklaydi; three.js avval saytning o‘zidan, bo‘lmasa CDN’dan olinadi */
(() => {
  const CDN = "https://cdn.jsdelivr.net/npm/three@0.128.0/", done = new Map();
  const tag = (src, ms) => new Promise((ok, no) => {
    const s = document.createElement("script"), t = setTimeout(() => { s.remove(); no(new Error("vaqt: " + src)); }, ms);
    s.src = src; s.async = false; s.onload = () => { clearTimeout(t); ok(); }; s.onerror = () => { clearTimeout(t); s.remove(); no(new Error(src)); }; document.head.append(s);
  });
  const skript = (src, ms = 60000) => { if (!done.has(src)) done.set(src, tag(src, ms).catch(e => { done.delete(src); throw e; })); return done.get(src); };
  const ikki = (own, cdn, bor) => bor() ? Promise.resolve() : skript(own).then(() => { if (!bor()) throw new Error(own); }).catch(() => skript(CDN + cdn)).then(() => { if (!bor()) throw new Error("three"); });
  let q3 = null;
  const uch = (obj) => {
    q3 = q3 || ikki("js/lib/three.min.js", "build/three.min.js", () => window.THREE).then(() => ikki("js/lib/OrbitControls.js", "examples/js/controls/OrbitControls.js", () => THREE.OrbitControls)).catch(e => { q3 = null; throw e; });
    return obj ? q3.then(() => ikki("js/lib/OBJLoader.js", "examples/js/loaders/OBJLoader.js", () => THREE.OBJLoader)) : q3;
  };
  async function json(url, ms = 60000) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), ms);
    try { const r = await fetch(url, { signal: c.signal }); if (!r.ok) throw new Error(r.status + " " + url); return await r.json(); } finally { clearTimeout(t); }
  }
  /* 3D ochilmaganda ko‘rinadigan karta (atlas, trenajyor, dars va a’zolar uchun bitta) */
  const webgl = () => { try { const g = document.createElement("canvas").getContext("webgl"); const ok = !!g; g?.getExtension("WEBGL_lose_context")?.loseContext(); return ok; } catch { return false; } };
  function karta(el, { nom = "3D model", royxat = [], qayta, havola }) {
    const e = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c])), ic = window.ic || (() => ""), gl = webgl();
    el.innerHTML = `<div class="f3" role="status"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="54"/><circle cx="60" cy="60" r="38"/><path d="M60 26 88 42v36L60 94 32 78V42zM60 60l28-18M60 60 32 42M60 60v34"/></svg>
      <h3>${e(nom)} hozir ochilmadi</h3><p>${gl ? "Fayl yuklanmadi yoki internet uzildi. Qolgan bo‘limlar ishlayveradi." : "Bu qurilma yoki brauzer 3D grafikani (WebGL) qo‘llamayapti. Boshqa brauzerda ochib ko‘ring."}</p>
      ${royxat.length ? `<ul>${royxat.map(x => Array.isArray(x) ? `<li><b>${e(x[0])}</b><i>${e(x[1])}</i></li>` : `<li>${e(x)}</li>`).join("")}</ul>` : ""}
      <div class="cta"><button type="button" class="btn">${ic("redo")} Qayta urinish</button>${havola ? `<a class="btn ghost" href="${e(havola)}" target="_blank" rel="noopener">${ic("right")} Alohida oynada ochish</a>` : ""}</div></div>`;
    el.querySelector("button").onclick = qayta;
  }
  window.MedYukla = { skript, uch, json, karta };
})();
