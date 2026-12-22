/* MedTayanch — darslar va a’zolar uchun 3D ko‘ruvchi.
   Ko3D.mount(element, {id, view, rang, xira, jon, auto}) — sahna fayli: models/koz/<id>.json
   Sahna qismlari nomi: "asosiymi|tomon|tizim|inglizcha nom" (tomon: 1 o‘ng, 2 chap). Modellar: BodyParts3D */
(() => {
  const COLOR = { skelet: 0xe3d5b4, tish: 0xf7f4eb, mushak: 0xb8433d, azo: 0xc97b49, yurak: 0xc8323f, opka: 0xeda0a4, miya: 0xe6a0b4, sezgi: 0x8fc3dd, jinsiy: 0xd98f6f, teri: 0xe3b492 };
  const SPECIAL = [
    [/pulmonary artery/, 0x3e6ef0], [/pulmonary vein/, 0xd8343f], [/vein|cava|coronary sinus/, 0x3e6ef0], [/artery|aorta/, 0xd8343f], [/lobe of lung/, 0xeda0a4], [/wall of heart/, 0xa83f3d], [/valve|cusp|leaflet/, 0xf3e2c0], [/cavity/, 0xd95a5a],
    [/gallbladder|cystic duct/, 0x5e9a3f], [/hepatic duct/, 0x8bbf4a], [/hepatovenous|liver/, 0x8e3b2c], [/stomach/, 0xd98a6a], [/esophagus/, 0xe0a08a], [/duoden/, 0xe8b27a], [/jejunum/, 0xe59a80], [/ileum/, 0xd97f74], [/colon|rectum|ileocecal/, 0xb97a5e], [/taenia/, 0xf0d9b8], [/appendix/, 0xe03e4a],
    [/spleen/, 0x7c2740], [/thymus/, 0xe7b7a0], [/pancrea/, 0xe5b45a], [/kidney/, 0x9a4436], [/adrenal/, 0xf0b840], [/ureter|bladder|urethra/, 0xe8c27a], [/submandibular|sublingual/, 0xe6bd8e], [/tongue/, 0xd8606a], [/gingiva/, 0xe58394],
    [/tendon|linea alba|tract$|aponeurosis|ligament|membrane|retinaculum/, 0xeee6d2], [/disk/, 0x9cc7d8], [/cartilage/, 0xbcd9e2], [/trachea|bronch/, 0xd9e4e2],
    [/sclera/, 0xf6f4ee], [/cornea|anterior chamber/, 0xbfe3f2], [/^iris/, 0x3f7f8f], [/^lens/, 0xdff3f7], [/retina|choroid/, 0xd9694a], [/vitreous/, 0xcfeaf2], [/lacrimal|nasolac/, 0xe9b98a], [/nerve|chiasm|tract/, 0xf2d14b], [/(lateral|third|fourth) ventricle|aqueduct/, 0x54a6d8], [/corpus callosum|fornix/, 0xf0ead9], [/cerebellum/, 0xcf8aa0], [/pons|medulla|midbrain/, 0xe8c7a0]
  ];
  const PALETTE = [0xe4794f, 0x3f9fb8, 0xe5b344, 0x7a6cc4, 0x5faa62, 0xd65c7e, 0x4f7fd0, 0xb98a4e, 0x35a893, 0xc06bb0, 0x9bb23d, 0xdf9a83, 0x6f8fa3, 0xcf5b45];
  const SYS_UZ = { skelet: "Skelet", tish: "Tish", mushak: "Mushak", azo: "Ichki a’zo", yurak: "Yurak", opka: "Nafas", miya: "Nerv", sezgi: "Sezgi", jinsiy: "Jinsiy a’zo", teri: "Teri" };

  /* ---- Nomlar ---- */
  const ORD = { first: 1, second: 2, third: 3, fourth: 4, fifth: 5, sixth: 6, seventh: 7, eighth: 8, ninth: 9, tenth: 10, eleventh: 11, twelfth: 12 };
  const ROM = ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
  const FIN = { thumb: ["bosh barmoq", 1], "index finger": ["ko‘rsatkich barmoq", 2], "middle finger": ["o‘rta barmoq", 3], "ring finger": ["nomsiz barmoq", 4], "little finger": ["jimjiloq", 5], "big toe": ["oyoq bosh barmog‘i", 1], "second toe": ["oyoq II barmog‘i", 2], "third toe": ["oyoq III barmog‘i", 3], "fourth toe": ["oyoq IV barmog‘i", 4], "little toe": ["oyoq jimjilog‘i", 5] };
  const base = (n) => n.replace(/, nsn$/, "").replace(/\b(left|right)\b ?/g, "").replace(/^set of /, "").replace(/ +/g, " ").trim();
  const sideOf = (n) => /\bright\b/.test(n) ? 1 : /\bleft\b/.test(n) ? 2 : 0;
  function byRule(b) {
    let m, o = ORD[b.split(" ")[0]];
    if ((m = b.match(/^(\w+) (cervical|thoracic|lumbar) vertebra$/))) { const k = { cervical: ["bo‘yin", "C", "cervicalis"], thoracic: ["ko‘krak", "Th", "thoracica"], lumbar: ["bel", "L", "lumbalis"] }[m[2]]; return [`${ROM[o]} ${k[0]} umurtqasi (${k[1]}${o})`, `vertebra ${k[2]} ${ROM[o]}`, { cervical: "Ko‘ndalang o‘simtasida teshigi bor.", thoracic: "Qovurg‘alar bilan birikadi.", lumbar: "Tanasi yirik, og‘irlik ko‘taradi." }[m[2]]]; }
    if ((m = b.match(/^intervertebral disk of (.+)$/))) { const v = lookup(m[1].replace(" vertebra", "") === "axis" ? "axis" : m[1]); return [`Umurtqalararo disk (${(v.uz.match(/\((\w+)\)/) || [, "C2"])[1].replace("II", "C2")} ostida)`, "discus intervertebralis", "Tolali halqa va liqildoq yadrodan iborat; zarbani yumshatadi."]; }
    if (/^\w+ rib$/.test(b) && o) return [`${ROM[o]} qovurg‘a`, `costa ${ROM[o]}`, o < 8 ? "Chin qovurg‘a: to‘shga o‘z tog‘ayi bilan birikadi." : o < 11 ? "Soxta qovurg‘a: yuqoridagi tog‘ayga birikadi." : "Yetim qovurg‘a: uchi erkin."];
    if (/costal cartilage$/.test(b) && o) return [`${ROM[o]} qovurg‘a tog‘ayi`, `cartilago costalis ${ROM[o]}`, "Qovurg‘ani to‘sh bilan egiluvchan bog‘laydi."];
    if ((m = b.match(/^(proximal|middle|distal) phalanx of (.+)$/)) && FIN[m[2]]) { const k = { proximal: ["proksimal", "proximalis"], middle: ["o‘rta", "media"], distal: ["distal", "distalis"] }[m[1]], f = FIN[m[2]]; return [`${f[0][0].toUpperCase() + f[0].slice(1)}, ${k[0]} falanga`, `phalanx ${k[1]} digiti ${ROM[f[1]]} ${/toe/.test(m[2]) ? "pedis" : "manus"}`, "Barmoq suyagi."]; }
    if (/metacarpal bone$/.test(b)) return [`${ROM[o]} kaft suyagi`, `os metacarpi ${ROM[o]}`, "Kaft usti va barmoqni bog‘laydi."];
    if (/metatarsal bone$/.test(b)) return [`${ROM[o]} oyoq kafti suyagi`, `os metatarsi ${ROM[o]}`, "Oyoq gumbazini hosil qiladi."];
    if ((m = b.match(/^(upper|lower) (\w+)? ?secondary (molar|premolar|canine|incisor) tooth$/)) || (m = b.match(/^(upper|lower) (first|second|third|central|lateral) secondary (molar|premolar|incisor) tooth$/))) {
      const j = m[1] === "upper" ? ["Yuqori", "superior"] : ["Pastki", "inferior"], w = { first: "I", second: "II", third: "III", central: "markaziy", lateral: "yon" }[m[2]] || "", k = { molar: ["katta oziq tish", "dens molaris"], premolar: ["kichik oziq tish", "dens premolaris"], canine: ["qoziq tish", "dens caninus"], incisor: ["kesuvchi tish", "dens incisivus"] }[m[3]];
      return [`${j[0]} ${w ? w + " " : ""}${k[0]}`, `${k[1]} ${j[1]}`, { molar: "Ovqatni maydalaydi, 2–3 ildizli.", premolar: "Ovqatni ezadi, 1–2 ildizli.", canine: "Ovqatni uzadi, eng uzun ildizli.", incisor: "Ovqatni kesadi, bir ildizli." }[m[3]]];
    }
    if ((m = b.match(/^hepatovenous segment (\w+)$/))) return [`Jigar, ${m[1].toUpperCase()} segment`, `hepar, segmentum ${m[1].toUpperCase()}`, "O‘z tomiri va o‘t yo‘li bor — jarroh uni alohida olib tashlay oladi."];
    if (/biliary tree/.test(b)) return ["Jigar ichi o‘t yo‘li", "ductus biliferi", "O‘tni umumiy yo‘lga olib boradi."];
    if (/bronchial tree$/.test(b)) return ["Segment bronxi", "bronchus segmentalis", "O‘pka segmentiga havo olib boradi."];
    if (/bronchus$/.test(b)) return ["Bronx", "bronchus", "Havo yo‘li."];
    if ((m = b.match(/of (aortic|pulmonary) valve$/))) return m[1] === "aortic" ? ["Aorta klapani tavaqasi", "valvula semilunaris aortae", "Qonni chap qorinchaga qaytarmaydi."] : ["O‘pka klapani tavaqasi", "valvula semilunaris trunci pulmonalis", "Qonni o‘ng qorinchaga qaytarmaydi."];
    if ((m = b.match(/leaflet of (mitral|tricuspid) valve$/))) return m[1] === "mitral" ? ["Mitral klapan tavaqasi", "cuspis valvae mitralis", "Chap bo‘lmacha va qorincha orasida."] : ["Uch tavaqali klapan tavaqasi", "cuspis valvae tricuspidalis", "O‘ng bo‘lmacha va qorincha orasida."];
    if (/papillary/.test(b)) return ["So‘rg‘ichsimon mushak", "m. papillaris", "Pay iplari orqali tavaqalarni ushlaydi."];
    if (/interosseous of foot$/.test(b)) return ["Tovon suyaklararo mushagi", "m. interosseus plantaris", "Barmoqlarni yaqinlashtiradi."];
    if (/lumbrical of foot$/.test(b)) return ["Chuvalchangsimon mushak (oyoq)", "m. lumbricalis pedis", "Barmoqni asosidan bukadi."];
    if (/intertransversari/.test(b)) return ["Ko‘ndalang o‘simtalararo mushaklar", "mm. intertransversarii", "Umurtqani yonga egadi."];
    if (/interspinal/.test(b)) return ["Qirralararo mushaklar", "mm. interspinales", "Umurtqani yozadi."];
    return null;
  }
  function lookup(b) {
    const d = (window.MED_NOM || {})[b] || byRule(b);
    return d ? { uz: d[0], lat: d[1], desc: d[2], ok: true } : { uz: b, lat: "", desc: "", ok: false };
  }
  const T = ["", " (o‘ng)", " (chap)"];
  function nom(name) { const r = lookup(base(name)), s = sideOf(name); return { ...r, uz: r.uz + (r.ok ? T[s] : "") }; }
  window.MedNom = { nom, base, lookup };

  /* ---- Kutubxona va sahna fayli ---- */
  const loadLib = () => MedYukla.uch();
  const cache = new Map();
  async function pack(id, onPct) {
    if (cache.has(id)) return cache.get(id);
    const b64 = (await MedYukla.json(`models/koz/${id}.json`)).d;
    const s = atob(b64), u = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
    const buf = u.buffer, h = new DataView(buf).getUint32(4, true), meta = JSON.parse(new TextDecoder().decode(u.subarray(8, 8 + h)));
    let o = 8 + h; const a4 = (n) => (n + 3) & ~3;
    const parts = meta.map((m) => {
      const q = new Int16Array(buf, o, m.v * 3); o += a4(m.v * 6);
      const n = new Int8Array(buf, o, m.v * 3); o += a4(m.v * 3);
      const big = m.v >= 65536, ix = big ? new Uint32Array(buf, o, m.i) : new Uint16Array(buf, o, m.i); o += a4(m.i * (big ? 4 : 2));
      const p = new Float32Array(m.v * 3);
      for (let j = 0; j < p.length; j++) p[j] = (q[j] + 32768) / 65535 * m.sc[j % 3] + m.min[j % 3];
      const [main, side, sys, b] = m.file.split("|");
      return { main: main === "1", side: +side, sys, base: b, p, n, ix };
    });
    cache.set(id, parts); if (cache.size > 5) cache.delete(cache.keys().next().value);
    return parts;
  }

  let live = null;
  function unmount() { if (live) { live.stop(); live = null; } }

  async function mount(el, opt) {
    unmount();
    const ic = window.ic || (() => "");
    el.classList.add("k3");
    el.innerHTML = `<div class="k3-stage"><canvas tabindex="0" aria-label="3D model: sichqoncha yoki barmoq bilan aylantiring"></canvas>
      <div class="k3-load"><span></span>3D model yuklanmoqda…</div><div class="k3-tip" hidden></div>
      <div class="k3-views">${[["front", "Old"], ["back", "Orqa"], ["side", "Yon"], ["top", "Tepa"], ["bottom", "Past"]].map(([k, t]) => `<button type="button" data-v="${k}">${t}</button>`).join("")}</div></div>
      <div class="k3-bar">
        <button type="button" data-a="spin" aria-pressed="false">${ic("redo")} Aylantirish</button>
        <button type="button" data-a="rang" aria-pressed="${!!opt.rang}">${ic("spark")} Ranglar</button>
        <button type="button" data-a="fon" aria-pressed="true">${ic("bone")} Atrofi</button>
        <label>Yoyish <input type="range" data-a="yoy" min="0" max="100" value="0"></label>
        <label>Kesish <select data-a="oq"><option value="">yo‘q</option><option value="x">yondan</option><option value="z">olddan</option><option value="y">tepadan</option></select><input type="range" data-a="kes" min="0" max="100" value="50" hidden aria-label="Kesish chuqurligi"></label>
        <button type="button" data-a="reset">${ic("target")} Tiklash</button>
      </div>
      <div class="k3-info" aria-live="polite"><p class="mu">Model ustidagi qismni bosing yoki pastdagi ro‘yxatdan tanlang.</p></div>
      <div class="k3-list"></div><small class="k3-cr">3D: BodyParts3D, © The Database Center for Life Science, CC BY 4.0 va CC BY-SA 2.1 JP; soddalashtirilgan.</small>`;
    const q = (s) => el.querySelector(s), cv = q("canvas"), info = q(".k3-info");
    const me = live = { dead: false, stop() { this.dead = true; } };
    const ochilmadi = () => MedYukla.karta(el, { nom: opt.nom || "3D model", royxat: opt.royxat || [], qayta: () => mount(el, opt) });
    let parts;
    try { [, parts] = await Promise.all([loadLib(), pack(opt.id)]); }
    catch (e) { if (!me.dead) ochilmadi(); return; }
    if (me.dead || !cv.isConnected) return;

    const LITE = !!window.MED_LITE, still = LITE || matchMedia("(prefers-reduced-motion: reduce)").matches;
    let R;
    try { R = new THREE.WebGLRenderer({ canvas: cv, antialias: !LITE, alpha: true, preserveDrawingBuffer: !!opt.shot }); }
    catch (e) { ochilmadi(); return; }
    cv.addEventListener("webglcontextlost", () => { if (!me.dead) { me.stop(); ochilmadi(); } });
    R.outputEncoding = THREE.sRGBEncoding; R.localClippingEnabled = true;
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 1, 20000), root = new THREE.Group(), body = new THREE.Group();
    body.rotation.x = -Math.PI / 2; root.add(body); scene.add(root);
    const L = (c, i, x, y, z) => { const l = new THREE.DirectionalLight(c, i); l.position.set(x, y, z); cam.add(l); };
    scene.add(cam, new THREE.HemisphereLight(0xffffff, 0x8a979c, 0.72)); L(0xfff6ea, 0.95, 1, 1.4, 1.6); L(0xbcdcff, 0.35, -1.6, 0.2, 0.6);
    const plane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0), planes = [];
    const xira = opt.xira && new RegExp(opt.xira);

    const groups = new Map(), meshes = [];
    const box = new THREE.Box3();
    parts.forEach((p) => {
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(p.p, 3)); g.setAttribute("normal", new THREE.BufferAttribute(p.n, 3, true)); g.setIndex(new THREE.BufferAttribute(p.ix, 1)); g.computeBoundingBox();
      const sp = SPECIAL.find((s) => s[0].test(p.base));
      const nat = sp ? sp[1] : COLOR[p.sys || "mushak"];
      const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ color: nat, roughness: 0.55, metalness: 0.02, side: THREE.DoubleSide, clippingPlanes: planes }));
      m.userData = { ...p, p: null, n: null, ix: null, nat };
      m.userData.c = g.boundingBox.getCenter(new THREE.Vector3());
      body.add(m); meshes.push(m);
      if (p.main) { box.union(g.boundingBox); const G = groups.get(p.base) || groups.set(p.base, { base: p.base, n: lookup(p.base), list: [] }).get(p.base); G.list.push(m); }
    });
    [...groups.values()].forEach((G, i) => { G.color = PALETTE[i % PALETTE.length]; });
    const center = box.getCenter(new THREE.Vector3()), size = box.getSize(new THREE.Vector3());
    body.position.copy(center.clone().applyEuler(body.rotation)).negate(); body.updateMatrixWorld(true);
    const rad = size.length() / 2;

    const ctl = new THREE.OrbitControls(cam, cv);
    ctl.enableDamping = !still; ctl.dampingFactor = 0.09; ctl.minDistance = rad * 0.25; ctl.maxDistance = rad * 9; ctl.enablePan = true;
    let fly = null, spin = false, sel = null, colored = !!opt.rang, ctxOn = true, explode = 0, quiz = null, dirty = 1, raf = 0;
    const wake = (n = 1) => { dirty = Math.max(dirty, n); if (!raf && !me.dead) raf = requestAnimationFrame(tick); };
    const DIR = { front: [0, 0.03, 1], back: [0, 0.03, -1], side: [1, 0.05, 0.12], top: [0, 1, 0.02], bottom: [0, -1, 0.02] };
    const fitDist = (sz, d) => { const w = Math.abs(d[0]) > 0.7 ? sz.y : sz.x, h = Math.abs(d[1]) > 0.7 ? sz.y : sz.z, t = Math.tan(cam.fov * Math.PI / 360); return Math.max(h / 2 / t, w / 2 / t / cam.aspect) * 1.12 + (Math.abs(d[0]) > 0.7 ? sz.x : Math.abs(d[1]) > 0.7 ? sz.z : sz.y) / 2; };
    function view(k, jump) { const d = DIR[k] || DIR.front, pos = new THREE.Vector3(...d).normalize().multiplyScalar(fitDist(size, d)); root.rotation.y = 0; go(pos, new THREE.Vector3(), jump); }
    function go(pos, tgt, jump) { if (jump || still) { cam.position.copy(pos); ctl.target.copy(tgt); fly = null; ctl.update(); } else fly = { pos, tgt }; wake(4); }
    ctl.addEventListener("start", () => { fly = null; }); ctl.addEventListener("change", () => wake(2));

    function paint() {
      planes.length = 0; if (q("[data-a=oq]").value) planes.push(plane);
      meshes.forEach((m) => {
        const u = m.userData, M = m.material, hit = sel && sel.list.includes(m);
        const G = groups.get(u.base);
        m.visible = u.main ? !(sel && sel.solo) || hit : ctxOn && !(sel && sel.solo);
        M.color.setHex(!u.main ? 0xb9c4c6 : colored && G ? G.color : u.nat).convertSRGBToLinear();
        M.emissive.setHex(hit ? 0x0d9488 : 0); M.emissiveIntensity = hit ? 0.3 : 0;
        const veil = xira && xira.test(u.base) && !hit;
        const op = !u.main ? (opt.fon || 0.3) : sel && !hit ? 0.16 : veil ? 0.3 : 1;
        M.transparent = op < 1; M.opacity = op; M.depthWrite = op >= 1; M.needsUpdate = true;
        const k = explode * 0.9; m.position.set((u.c.x - center.x) * k, (u.c.y - center.y) * k, (u.c.z - center.z) * k);
      });
      el.querySelectorAll(".k3-list button").forEach((b) => b.setAttribute("aria-pressed", String(!!sel && sel.base === b.dataset.b)));
      wake(2);
    }
    function cut() {
      const ax = q("[data-a=oq]").value, r = q("[data-a=kes]"); r.hidden = !ax; if (ax) {
        const b = { x: size.x, y: size.z, z: size.y }[ax] / 2 * (1 + explode), t = (r.value / 100 * 2 - 1) * b;
        plane.normal.set(ax === "x" ? -1 : 0, ax === "y" ? -1 : 0, ax === "z" ? -1 : 0); plane.constant = t;
      } paint();
    }
    const btn = (a) => q(`[data-a=${a}]`);
    function pick(b, one, zoom) {
      const G = groups.get(b); if (!G) return;
      if (quiz) return answer(G);
      sel = { base: b, list: one ? [one] : G.list, solo: false };
      const s = one ? one.userData.side : 0;
      info.innerHTML = `<div class="k3-name"><div><b></b><i></i></div><button type="button" class="btn sm ghost" data-x="solo">${ic("eye")} Yolg‘iz ko‘rish</button><button type="button" class="btn sm ghost" data-x="off" aria-label="Tanlovni bekor qilish">${ic("x")}</button></div><p></p>`;
      info.querySelector("b").textContent = G.n.uz + (G.list.length > 1 && G.list.some((m) => m.userData.side) ? T[s] : ""); info.querySelector("i").textContent = G.n.lat; info.querySelector("p").textContent = G.n.desc;
      info.querySelector("[data-x=off]").onclick = clear;
      info.querySelector("[data-x=solo]").onclick = (e) => { sel.solo = !sel.solo; e.currentTarget.setAttribute("aria-pressed", sel.solo); paint(); };
      paint(); if (zoom) focus(sel.list); if (opt.onPick) opt.onPick(b);
    }
    function focus(list) {
      root.updateMatrixWorld(true); const b = new THREE.Box3(); list.forEach((m) => b.expandByObject(m));
      const c = b.getCenter(new THREE.Vector3()), s = b.getSize(new THREE.Vector3()).length() / 2, d = cam.position.clone().sub(ctl.target).normalize();
      go(c.clone().addScaledVector(d, Math.min(Math.max(s * 5, rad * 0.9), rad * 4)), c);
    }
    function clear() { sel = null; info.innerHTML = `<p class="mu">Model ustidagi qismni bosing yoki ro‘yxatdan tanlang.</p>`; paint(); }

    /* Ro‘yxat */
    const G = [...groups.values()], list = q(".k3-list");
    list.innerHTML = `<div class="k3-lh"><b>Qismlari (${G.length})</b>${G.length > 3 ? `<button type="button" class="btn sm" data-x="quiz">${ic("target")} Topib ko‘ring</button>` : ""}</div><div class="k3-chips"></div>`;
    G.forEach((g) => { const b = document.createElement("button"); b.type = "button"; b.dataset.b = g.base; b.innerHTML = `<i style="background:#${(colored ? g.color : g.list[0].userData.nat).toString(16).padStart(6, "0")}"></i>`; b.append(g.n.uz); b.title = g.n.lat; b.onclick = () => { if (!quiz) { if (sel && sel.base === g.base) clear(); else pick(g.base, null, true); if (innerWidth < 700) q(".k3-stage").scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" }); } }; list.lastChild.append(b); });
    const dots = () => list.querySelectorAll(".k3-chips button").forEach((b) => { const g = groups.get(b.dataset.b); b.firstChild.style.background = "#" + (colored ? g.color : g.list[0].userData.nat).toString(16).padStart(6, "0"); });

    /* Topish o‘yini */
    const qb = list.querySelector("[data-x=quiz]");
    function ask() {
      if (quiz.n === quiz.set.length) { const s = quiz.ok, N = quiz.set.length; quiz = null; list.classList.remove("quiz"); qb.innerHTML = `${ic("redo")} Yana o‘ynash`; sel = null; paint(); info.innerHTML = `<div class="k3-name"><div><b>Natija: ${s} / ${N}</b><i>${s === N ? "Barakalla, hammasini topdingiz!" : s >= N * 0.7 ? "Yaxshi natija." : "Qismlarni yana bir ko‘rib, qayta urinib ko‘ring."}</i></div></div>`; if (opt.onQuiz) opt.onQuiz(s / N); return; }
      quiz.cur = quiz.set[quiz.n]; quiz.wait = false; sel = null; paint();
      info.innerHTML = `<div class="k3-name"><div><span class="mu">${quiz.n + 1} / ${quiz.set.length} — modelda bosing:</span><b></b><i></i></div><button type="button" class="btn sm ghost">${ic("bulb")} Ko‘rsatish</button></div>`;
      info.querySelector("b").textContent = quiz.cur.n.uz; info.querySelector("i").textContent = quiz.cur.n.lat;
      info.querySelector("button").onclick = () => answer(null);
    }
    function answer(g) {
      if (quiz.wait) return; quiz.wait = true; const ok = g === quiz.cur; if (ok) quiz.ok++;
      sel = { base: quiz.cur.base, list: quiz.cur.list, solo: false }; paint(); if (!ok) focus(sel.list);
      info.innerHTML = `<div class="k3-name ${ok ? "ok" : "no"}"><div><b>${ok ? "To‘g‘ri!" : g ? "Bu — " : "Mana u"}</b><i></i></div><button type="button" class="btn sm">Keyingi ${ic("right")}</button></div>`;
      if (!ok && g) info.querySelector("b").append(g.n.uz); info.querySelector("i").textContent = ok ? quiz.cur.n.desc : `${quiz.cur.n.uz} yashil rangda ko‘rsatildi.`;
      const nx = info.querySelector("button"); nx.onclick = () => { quiz.n++; if (!ok) view(opt.view || "front"); ask(); }; nx.focus({ preventScroll: true });
    }
    if (qb) qb.onclick = () => {
      if (quiz) { quiz = null; list.classList.remove("quiz"); qb.innerHTML = `${ic("target")} Topib ko‘ring`; clear(); return; }
      const uniq = [...new Map(G.map((g) => [g.n.uz, g])).values()];
      quiz = { set: uniq.map((g) => [Math.random(), g]).sort((a, b) => a[0] - b[0]).slice(0, 8).map((x) => x[1]), n: 0, ok: 0 };
      list.classList.add("quiz"); qb.innerHTML = `${ic("x")} To‘xtatish`; view(opt.view || "front"); ask();
      q(".k3-stage").scrollIntoView({ block: "nearest", behavior: still ? "auto" : "smooth" });
    };

    /* Boshqaruv */
    el.querySelectorAll("[data-v]").forEach((b) => b.onclick = () => view(b.dataset.v));
    const tog = (a, f) => { const b = btn(a); b.onclick = () => { const on = b.getAttribute("aria-pressed") !== "true"; b.setAttribute("aria-pressed", on); f(on); }; };
    tog("spin", (on) => { spin = on; wake(); }); tog("rang", (on) => { colored = on; dots(); paint(); }); tog("fon", (on) => { ctxOn = on; paint(); });
    if (!meshes.some((m) => !m.userData.main)) btn("fon").hidden = true;
    if (G.length < 2) { btn("rang").hidden = true; btn("yoy").parentNode.hidden = true; }
    btn("yoy").oninput = (e) => { explode = e.target.value / 100; cut(); };
    btn("oq").onchange = cut; btn("kes").oninput = cut;
    btn("reset").onclick = () => { explode = 0; btn("yoy").value = 0; btn("oq").value = ""; if (!quiz) clear(); cut(); view(opt.view || "front"); };

    /* Bosish va ustiga borish */
    const ray = new THREE.Raycaster(), tip = q(".k3-tip"); let down = null, busy = false;
    const hitAt = (e) => { const r = cv.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), cam); const h = ray.intersectObjects(meshes.filter((m) => m.visible && m.userData.main), false).filter((x) => !planes.length || plane.distanceToPoint(x.point) >= 0); return (h.find((x) => !(xira && xira.test(x.object.userData.base))) || h[0] || {}).object; };
    cv.addEventListener("pointerdown", (e) => { down = [e.clientX, e.clientY]; });
    cv.addEventListener("pointerup", (e) => { if (!down) return; const d = Math.hypot(e.clientX - down[0], e.clientY - down[1]); down = null; if (d > 6) return; const m = hitAt(e); if (m) pick(m.userData.base, m); else if (!quiz) clear(); });
    cv.addEventListener("pointermove", (e) => {
      if (busy || e.pointerType !== "mouse" || e.buttons || quiz) { tip.hidden = true; return; } busy = true;
      requestAnimationFrame(() => { busy = false; if (me.dead) return; const m = hitAt(e), r = cv.getBoundingClientRect(); tip.hidden = !m; cv.style.cursor = m ? "pointer" : "grab"; if (m) { tip.textContent = lookup(m.userData.base).uz + T[m.userData.side]; tip.style.left = Math.min(e.clientX - r.left + 14, r.width - 180) + "px"; tip.style.top = e.clientY - r.top + 16 + "px"; } });
    });
    cv.addEventListener("pointerleave", () => { tip.hidden = true; });
    cv.addEventListener("keydown", (e) => { const s = { ArrowLeft: -0.15, ArrowRight: 0.15 }[e.key]; if (s) { e.preventDefault(); root.rotation.y += s; wake(); } });

    /* Chizish — faqat kerak bo‘lganda */
    const resize = () => { const w = cv.parentNode.clientWidth, h = cv.parentNode.clientHeight; if (!w || !h) return; R.setPixelRatio(Math.min(devicePixelRatio || 1, LITE ? 1 : 1.75)); R.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); wake(2); };
    const ro = new ResizeObserver(resize); ro.observe(cv.parentNode); resize();
    const beat = !still && opt.jon;
    let seen = true; const io = new IntersectionObserver((x) => { seen = x[0].isIntersecting; if (seen) wake(); }); io.observe(cv);
    function tick(ms) {
      raf = 0; if (me.dead) return; if (!cv.isConnected) return me.stop();
      if (spin) root.rotation.y += 0.008;
      if (fly) { cam.position.lerp(fly.pos, 0.14); ctl.target.lerp(fly.tgt, 0.14); if (cam.position.distanceTo(fly.pos) < rad * 0.004) fly = null; }
      if (beat) { const t = ms / 1000; let k; if (beat === "yurak") { const c = t * 1.15 % 1; k = 0.035 * (Math.exp(-(((c - 0.14) / 0.055) ** 2)) + 0.6 * Math.exp(-(((c - 0.32) / 0.06) ** 2))); } else k = 0.014 * (1 - Math.cos(t * 1.6)); root.scale.setScalar(1 + k); }
      const mv = ctl.update(); R.render(scene, cam); dirty--;
      if (seen && (spin || fly || beat || mv || dirty > 0)) raf = requestAnimationFrame(tick);
    }
    me.stop = function () { if (this.dead) return; this.dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); ctl.dispose(); meshes.forEach((m) => { m.geometry.dispose(); m.material.dispose(); }); R.dispose(); if (R.forceContextLoss) R.forceContextLoss(); };
    view(opt.view || "front", true); paint(); q(".k3-load").remove();
    me.api = { view, pick, clear, render: () => { R.render(scene, cam); return cv; } };
    if (opt.ready) opt.ready(me.api);
  }
  window.Ko3D = { mount, unmount };
})();
