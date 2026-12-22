/* MedTayanch — 3D Haqiqiy Anatomiya Atlasi (Kesim, Shaffoflik, 4-rejimli Viktorina va Fokus-Qaytish) */
/* MedAtlas(host, opt) — sahifaning o‘ziga (shadow DOM) o‘rnatiladi, iframe kerak emas. Qaytaradi: {stop, ready} */
window.MedAtlas = (host, opt = {}) => {
  const root = host.shadowRoot || host.attachShadow({ mode: "open" });
  root.innerHTML = `<link rel="stylesheet" href="css/atlas3d.css"><div class="bd">
<aside>
    <div class="panel-block">
      <h2 id="layersTitle">Qatlamlar</h2>
      <div id="bar" class="grid-2"></div>
    </div>

    <div class="panel-block">
      <h2>Muhim a’zolar (Tez fokus)</h2>
      <div id="quickOrgans" class="grid-2"></div>
    </div>

    <div class="panel-block">
      <h2>Grafika va Shaffoflik</h2>
      <div id="effects" class="grid-2"></div>
      <div class="slider-row">
        <div style="display:flex;justify-content:space-between;">
          <span>Skelet/Mushak shaffofligi</span>
          <b id="opVal">100%</b>
        </div>
        <input type="range" id="opacityRange" min="15" max="100" value="100" aria-label="Skelet va mushak shaffofligi">
      </div>
    </div>

    <div class="panel-block">
      <h2>3D Kesim (Clipping Plane)</h2>
      <div id="clipAxes" class="grid-4">
        <button type="button" data-axis="none" aria-pressed="true">Yo‘q</button>
        <button type="button" data-axis="x" aria-pressed="false">Sagittal</button>
        <button type="button" data-axis="y" aria-pressed="false">Goriz.</button>
        <button type="button" data-axis="z" aria-pressed="false">Frontal</button>
      </div>
      <div id="clipControls" class="slider-row" hidden>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span>Kesim chuqurligi</span>
          <button type="button" id="clipFlip" class="btn-small" aria-pressed="false">Teskari</button>
        </div>
        <input type="range" id="clipSlider" min="-100" max="100" value="0" aria-label="Kesim tekisligi pozitsiyasi">
      </div>
    </div>

    <div class="panel-block">
      <h2>Tana qismlari</h2>
      <div id="parts" class="grid-2"></div>
    </div>

    <div class="panel-block quiz-card">
      <h2>3D Viktorina</h2>
      <div id="quizModes" class="grid-4" style="margin-bottom:8px;">
        <button type="button" data-qmode="skelet" aria-pressed="true">Suyak</button>
        <button type="button" data-qmode="tish" aria-pressed="false">Tish</button>
        <button type="button" data-qmode="mushak" aria-pressed="false">Mushak</button>
        <button type="button" data-qmode="azo" aria-pressed="false">A’zo</button>
      </div>
      <button type="button" id="game" class="btn-accent">3D Viktorinani boshlash</button>
      <button type="button" id="quizHint" class="btn-small" style="margin-top:6px;width:100%" hidden>Qayerda? (ko‘rsatish)</button>
      <p id="score"></p>
    </div>
  </aside>

  <div class="viewport">
    <canvas id="c" aria-label="3D anatomik atlas"></canvas>

    <div class="hud-top">
      <div style="display: flex; gap: 8px; align-items: center; flex-wrap: wrap;">
        <div class="hud-pill" id="hudStatus">Yuklanmoqda...</div>
        <button type="button" id="hudBackBtn" class="hud-back" hidden title="Oldingi holatga qaytish (Esc)">× Oldingi holat</button>
      </div>
      <div class="hud-controls">
        <button type="button" class="btn-small" data-view="front">Old</button>
        <button type="button" class="btn-small" data-view="back">Orqa</button>
        <button type="button" class="btn-small" data-view="side">Yon</button>
        <button type="button" class="btn-small" data-view="reset">Tiklash</button>
      </div>
    </div>

    <div id="loaderBar" class="loader-bar">
      <div id="loaderText">Modellar tayyorlanmoqda...</div>
      <div class="bar-track"><div id="loaderFill" class="bar-fill"></div></div>
    </div>
  </div>

  <section class="inspector">
    <div class="panel-block" aria-live="polite">
      <div class="info-header">
        <h2>Tanlangan tuzilma</h2>
        <button type="button" id="btnCloseFocus" class="close-x" hidden aria-label="Oldingi ko‘rinishga qaytish" title="Oldingi ko‘rinishga qaytish (Esc)">×</button>
      </div>
      <h3 class="info-title" id="infoTitle">Skelet yuklanmoqda...</h3>
      <p class="info-latin" id="infoLatin"></p>
      <p class="info-desc" id="infoDesc">Biror tana a’zosini bosing — avtomatik kattalashib, ma’lumot chiqadi. Yopish uchun × tugmasini bosing.</p>
      <div class="info-meta" id="infoMeta"></div>
      <div class="grid-2" style="margin-top: 10px;">
        <button type="button" id="btnIsolate" disabled>Ajratish</button>
        <button type="button" id="btnHideSel" disabled>Yashirish</button>
      </div>
      <button type="button" id="btnShowAll" style="margin-top: 6px;" hidden>Yashirilganlarni qaytarish</button>
      <a id="bookLink" class="book-link" hidden>Kitobda batafsil o‘qish</a>
    </div>

    <div class="panel-block" style="flex: 1; display: flex; flex-direction: column;">
      <h2 id="searchTitle">Qidiruv</h2>
      <input type="text" id="searchInput" placeholder="O‘zbekcha, lotincha yoki inglizcha yozing..." aria-label="Anatomik tuzilmani qidirish">
      <div id="searchResults" class="search-results"></div>
    </div>
  </section>

  <footer>
    3D modellar: BodyParts3D, © The Database Center for Life Science. 4.0 to‘plam — CC Attribution 4.0 International; 3.0 to‘plam (mushaklar, to‘sh suyagi, o‘pka bo‘laklari) — CC Attribution-Share Alike 2.1 Japan, soddalashtirilgan va skeletga moslashtirilgan
  </footer>
</div>`;
  const $ = (id) => root.getElementById(id);
  const D = window.MED_DATA;

  /* opt: {system, query, label, onUse, onFail} */
  const params = { get: (k) => opt[k] || null };
  const ac = new AbortController(), signal = ac.signal; let raf = 0, dead = false;

  const cv = $("c");

  // ---------- 1. Three.js sahna, Studio yoritish va Clipping ----------
  let LITE = !!window.MED_LITE;
  const renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: !LITE, alpha: true, powerPreference: "high-performance" });
  // Dasturiy (GPU-siz) grafika bo‘lsa — avtomatik yengil rejim
  try {
    const gl = renderer.getContext();
    const dbg = gl.getExtension("WEBGL_debug_renderer_info");
    const gpu = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : "";
    if (/swiftshader|llvmpipe|software|basic render/i.test(gpu) && window.MED_LITE_MODE !== "off") {
      LITE = true;
      host.classList.add("lite");
    }
  } catch (_) {}
  let pixelCap = LITE ? 1 : 1.5;
  // Qayta chizish faqat kerak bo‘lganda (kompyuterni qizdirmaslik uchun)
  let dirtyUntil = performance.now() + 1500;
  const wake = (n = 40) => { dirtyUntil = Math.max(dirtyUntil, performance.now() + n * 17); };
  ["pointerdown", "pointermove", "wheel", "keydown", "click", "input", "change", "touchstart"].forEach((ev) =>
    addEventListener(ev, () => wake(), { capture: true, passive: true, signal }));
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.85;
  renderer.localClippingEnabled = true;

  const scene = new THREE.Scene();

  try {
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x1e2448);
    const topPanel = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
    topPanel.position.set(0, 6, 2);
    topPanel.rotation.x = Math.PI / 2;
    const sidePanel = new THREE.Mesh(new THREE.PlaneGeometry(10, 10), new THREE.MeshBasicMaterial({ color: 0x8ea8ff, side: THREE.DoubleSide }));
    sidePanel.position.set(-6, 1, -2);
    sidePanel.rotation.y = Math.PI / 2;
    envScene.add(topPanel, sidePanel);
    scene.environment = pmrem.fromScene(envScene, 0.04).texture;
    pmrem.dispose();
  } catch (_) {}

  const camera = new THREE.PerspectiveCamera(35, 1, 10, 25000);
  camera.position.set(0, 0, 3100);

  const controls = new THREE.OrbitControls(camera, cv);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.minDistance = 90;
  controls.maxDistance = 6000;
  controls.target.set(0, 0, 0);

  const body = new THREE.Group();
  const turn = new THREE.Group();
  body.rotation.x = -Math.PI / 2;
  turn.add(body);
  scene.add(turn);

  const keyLight = new THREE.DirectionalLight(0xfff7ed, 0.9);
  keyLight.position.set(1.4, 1.8, 2.2);
  const fillLight = new THREE.DirectionalLight(0x9cb4ff, 0.3);
  fillLight.position.set(-1.6, 0.3, 1.0);
  const rimLight = new THREE.DirectionalLight(0x5eead4, 1.1);
  rimLight.position.set(-0.6, 1.0, -2.0);
  const hemiLight = new THREE.HemisphereLight(0xf4fbff, 0x1d3a42, 0.4);
  scene.add(keyLight, fillLight, rimLight, hemiLight);

  function resizeRenderer() {
    const w = cv.clientWidth || 300;
    const h = cv.clientHeight || 300;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, pixelCap));
    wake();
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  const ro = new ResizeObserver(resizeRenderer); ro.observe(cv.parentElement);
  resizeRenderer();

  // ---------- 2. Tizimlar, ranglar va holat ----------
  const SYS = {
    skelet: ["Skelet", 0xd9c9a3],
    tish: ["Tishlar", 0xf7f4eb],
    mushak: ["Mushaklar", 0xba433e],
    tomir: ["Tomirlar", 0xe03250],
    yurak: ["Yurak", 0xc8223d],
    opka: ["Nafas tizimi", 0xf29ca3],
    azo: ["Ichki a’zolar", 0xc97b49],
    miya: ["Miya va nerv", 0xeb94b7],
    mayda: ["Mayda mushaklar (og‘ir)", 0xc75a55],
    sezgi: ["Sezgi a’zolari", 0x6fb6d9],
    jinsiy: ["Siydik-jinsiy a’zolar", 0xd98f6f],
    teri: ["Teri", 0xe8b89a]
  };

  const PARTS = {
    bosh: ["Bosh va bo‘yin", "Kalla 22 ta suyakdan iborat, bo‘yinda 7 ta umurtqa bor. Bosh miya va sezgi a’zolari joylashadi."],
    kokrak: ["Ko‘krak qafasi", "To‘sh suyagi, 12 juft qovurg‘a va ko‘krak umurtqalari yurak bilan o‘pkani himoya qiladi."],
    bel: ["Bel va chanoq", "5 ta bel umurtqasi, dumg‘aza, dum va chanoq suyaklari tana og‘irligini oyoqlarga uzatadi."],
    qolR: ["O‘ng qo‘l", "O‘mrov, kurak, yelka, bilak, tirsak va qo‘l panjasi suyaklari."],
    qolL: ["Chap qo‘l", "O‘mrov, kurak, yelka, bilak, tirsak va qo‘l panjasi suyaklari."],
    oyoqR: ["O‘ng oyoq", "Son, tizza qopqog‘i, katta va kichik boldir hamda oyoq panjasi suyaklari."],
    oyoqL: ["Chap oyoq", "Son, tizza qopqog‘i, katta va kichik boldir hamda oyoq panjasi suyaklari."]
  };

  const QUICK_ORGANS = [
    ["Yurak", "yurak", ""],
    ["Ko‘z", "sezgi", "eyeball|cornea|iris|lens|sclera|vitreous|ciliary"],
    ["Til", "sezgi", "tongue"],
    ["Appendiks", "azo", "appendix"],
    ["Prostata", "jinsiy", "prostate"],
    ["Gippokamp", "miya", "hippocampus"],
    ["O‘pka", "opka", ""],
    ["Tishlar", "tish", ""],
    ["Bosh miya", "miya", ""],
    ["Jigar", "azo", "liver|hepat|gallbladder"],
    ["Me’da", "azo", "stomach|esophagus"],
    ["Buyrak", "azo", "kidney"],
    ["Ichaklar", "azo", "duoden|jejunum|ileum|colon|mesentery"]
  ];

  const GENERAL = {
    skelet: "Skelet tizimi elementi.",
    tish: "Tish-jag‘ tizimi tuzilmasi.",
    mushak: "Mushak tizimi elementi.",
    mayda: "Halqum, hiqildoq yoki ko‘z mushagi.",
    tomir: "Qon aylanish tizimi tomiri.",
    yurak: "Yurak tuzilmasi.",
    opka: "Nafas tizimi tuzilmasi.",
    azo: "Ichki a’zo tuzilmasi.",
    miya: "Nerv tizimi tuzilmasi.",
    sezgi: "Sezgi a’zolari tuzilmasi.",
    jinsiy: "Jinsiy a’zolar tuzilmasi.",
    teri: "Tana qoplami."
  };

  const layers = {};
  const loadingLayers = {};
  const beats = {};
  const arterialMeshes = [];
  const brainMeshes = [];
  let list = [];
  let centered = false;
  let anim = !LITE;
  let spin = false;
  let xray = false;
  let customOpacity = 1;
  let isolated = false;
  const hiddenMeshes = new Set();
  let lit = [];
  let selectedMesh = null;
  let prevCamState = null;

  // Clipping plane holati
  const clipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
  let clipAxis = "none";
  let clipFlip = false;
  let bodyBounds = new THREE.Box3(new THREE.Vector3(-350, -900, -250), new THREE.Vector3(350, 900, 250));

  let flyPos = null;
  let flyTarget = null;
  controls.addEventListener("start", () => {
    flyPos = null;
    flyTarget = null;
  });

  const loader = new THREE.OBJLoader();
  const boneOf = (n) => D.atlasBones.find((b) => b[0].test(n.toLowerCase()));
  // Tomirga faqat tomir nomi berilsin (ilgari "hepatic artery" → "Jigar" bo‘lib qolardi)
  const VESSEL = D.atlasStructures.slice(D.atlasStructures.findIndex((s) => s[1] === "Aorta"), D.atlasStructures.findIndex((s) => s[1] === "Vena shoxi") + 1);
  const structOf = (n, sys) => (sys === "tomir" ? VESSEL : D.atlasStructures).find((s) => s[0].test(n.toLowerCase()));

  function translateItem(name, system) {
    const exact = window.MedNom.nom(name);
    if (exact.ok) return { uz: exact.uz, lat: exact.lat, desc: exact.desc, entry: exact };
    const side = /\bright\b/i.test(name) ? " (o‘ng)" : /\bleft\b/i.test(name) ? " (chap)" : "";
    if (system === "skelet" || system === "tish") {
      const b = boneOf(name);
      if (b) return { uz: b[1] + side, lat: b[2], desc: b[3], entry: b };
    }
    const s = structOf(name, system);
    if (s) return { uz: s[1] + side, lat: s[2], desc: s[3], entry: s };
    return { uz: name, lat: SYS[system]?.[0] || "", desc: GENERAL[system] || "", entry: null };
  }

  function setInfo(title, latin, desc, meta = "") {
    $("infoTitle").textContent = title;
    $("infoLatin").textContent = latin;
    $("infoDesc").textContent = desc;
    $("infoMeta").textContent = meta;
  }

  function makeMaterial(key, itemName) {
    let color = SYS[key][1];
    let isVein = false;
    if (key === "tomir" && /\b(vein|veins|vena|venous|cava|tributary)\b/i.test(itemName)) {
      color = 0x3e6ef0;
      isVein = true;
    }
    if (key === "tish" && /gingiva/i.test(itemName)) {
      color = 0xe87b92;
    }

    const matConfig = {
      color,
      metalness: 0.04,
      roughness: 0.46,
      clearcoat: 0.15,
      clearcoatRoughness: 0.35,
      side: THREE.DoubleSide
    };

    if (key === "tish") {
      matConfig.roughness = /gingiva/i.test(itemName) ? 0.36 : 0.18;
      matConfig.clearcoat = /gingiva/i.test(itemName) ? 0.45 : 0.85;
      matConfig.clearcoatRoughness = 0.14;
    } else if (key === "skelet") {
      matConfig.roughness = 0.56;
      matConfig.clearcoat = 0.08;
    } else if (key === "yurak" || key === "azo" || key === "opka") {
      matConfig.roughness = 0.32;
      matConfig.clearcoat = 0.48;
      matConfig.clearcoatRoughness = 0.22;
    } else if (key === "miya") {
      matConfig.roughness = 0.36;
      matConfig.clearcoat = 0.28;
    } else if (key === "tomir") {
      matConfig.roughness = 0.32;
      matConfig.clearcoat = 0.35;
    }

    if (LITE) { delete matConfig.clearcoat; delete matConfig.clearcoatRoughness; }
    const mat = LITE ? new THREE.MeshStandardMaterial(matConfig) : new THREE.MeshPhysicalMaterial(matConfig);
    mat.userData.isVein = isVein;
    if (clipAxis !== "none") mat.clippingPlanes = [clipPlane];
    return mat;
  }

  // ---------- 3. Qatlamlarni yuklash ----------
  const FILE = { mushak: "mushak2", mayda: "mushak" }; // mushak2 — yengil to‘liq to‘plam, mushak — eski og‘ir paket
  // Ixcham binar paket (models/paket/<tizim>.bin): OBJ dan ~6 baravar kichik va darhol ochiladi
  // Onlayn nusxa uchun: paket base64 JSON bo‘laklarida (models/paket/<tizim>.json, <tizim>.1.json ...)
  async function loadPackJson(key) {
    const file = FILE[key] || key;
    const first = await fetch(`models/paket/${file}.json`);
    if (!first.ok) return null;
    const head = await first.json();
    const parts = [head.d];
    for (let i = 1; i < (head.n || 1); i++) {
      $("loaderText").textContent = `${SYS[key][0]} yuklanmoqda: ${i + 1}/${head.n}`;
      $("loaderFill").style.width = `${Math.round((i / head.n) * 100)}%`;
      parts.push((await (await fetch(`models/paket/${file}.${i}.json`)).json()).d);
    }
    const bins = parts.map((b64) => { const s = atob(b64); const u = new Uint8Array(s.length); for (let j = 0; j < s.length; j++) u[j] = s.charCodeAt(j); return u; });
    const out = new Uint8Array(bins.reduce((n, u) => n + u.length, 0));
    let o = 0;
    bins.forEach((u) => { out.set(u, o); o += u.length; });
    return out.buffer;
  }

  async function loadPack(key, items, layer) {
    let buf;
    try {
      $("loaderText").textContent = `${SYS[key][0]} yuklanmoqda…`;
      buf = await loadPackJson(key);
      if (!buf) return 0;
    } catch (_) { buf = await loadPackJson(key).catch(() => null); if (!buf) return 0; }
    let u8 = new Uint8Array(buf);
    const magic = () => String.fromCharCode(u8[0], u8[1], u8[2], u8[3]) === "MTP1";
    if (!magic()) {
      buf = await loadPackJson(key).catch(() => null);
      if (!buf) return 0;
      u8 = new Uint8Array(buf);
      if (!magic()) return 0;
    }
    const hlen = new DataView(buf).getUint32(4, true);
    let meta;
    try { meta = JSON.parse(new TextDecoder().decode(u8.subarray(8, 8 + hlen)).replace(/\0+$/, "")); } catch (_) { return 0; }
    const nameOf = new Map(items.map((x) => [x.file, x.name]));
    let off = 8 + hlen;
    const a4 = (n) => (n + 3) & ~3;
    let count = 0;
    for (const m of meta) {
      const q = new Int16Array(buf, off, m.v * 3); off += a4(m.v * 6);
      const nq = new Int8Array(buf, off, m.v * 3); off += a4(m.v * 3);
      const big = m.v >= 65536;
      const idx = big ? new Uint32Array(buf, off, m.i) : new Uint16Array(buf, off, m.i); off += a4(m.i * (big ? 4 : 2));
      const name = nameOf.get(m.file);
      if (name === undefined) continue;
      const pos = new Float32Array(m.v * 3);
      for (let j = 0; j < m.v * 3; j += 3) {
        pos[j] = ((q[j] + 32768) / 65535) * m.sc[0] + m.min[0];
        pos[j + 1] = ((q[j + 1] + 32768) / 65535) * m.sc[1] + m.min[1];
        pos[j + 2] = ((q[j + 2] + 32768) / 65535) * m.sc[2] + m.min[2];
      }
      const g = new THREE.BufferGeometry();
      g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      g.setAttribute("normal", new THREE.BufferAttribute(nq, 3, true));
      g.setIndex(new THREE.BufferAttribute(idx, 1));
      g.computeBoundingSphere();
      const mat = makeMaterial(key, name);
      const mesh = new THREE.Mesh(g, mat);
      mesh.userData.name = name;
      mesh.userData.system = key;
      if (key === "tomir" && !mat.userData.isVein) arterialMeshes.push(mesh);
      if (key === "miya") brainMeshes.push(mesh);
      const grp = new THREE.Group();
      grp.add(mesh);
      layer.add(grp);
      count++;
    }
    $("hudStatus").textContent = `${SYS[key][0]}: ${count}/${items.length}`;
    wake(90);
    return count;
  }

  async function loadLayer(key) {
    if (layers[key]) {
      layers[key].visible = true;
      const btn = [...$("bar").children].find((b) => b.dataset.sys === key);
      if (btn) btn.setAttribute("aria-pressed", "true");
      applyAppearance();
      return layers[key];
    }
    if (loadingLayers[key]) return loadingLayers[key];

    const btn = [...$("bar").children].find((b) => b.dataset.sys === key);
    if (btn) btn.setAttribute("aria-pressed", "true");

    const promise = (async () => {
      const layer = new THREE.Group();
      layer.userData.system = key;
      body.add(layer);

      const items = list.filter((x) => x.system === key);
      let done = 0;
      let failed = 0;

      $("loaderBar").hidden = false;
      $("loaderFill").style.width = "0%";

      const packed = await loadPack(key, items, layer);
      if (packed) { done = packed; }
      const BATCH = 10;
      for (let i = packed ? items.length : 0; i < items.length; i += BATCH) {
        await Promise.all(items.slice(i, i + BATCH).map(async (item) => {
          try {
            const obj = await loader.loadAsync(item.file);
            obj.traverse((m) => {
              if (!m.isMesh) return;
              const mat = makeMaterial(key, item.name);
              m.material = mat;
              m.userData.name = item.name;
              m.userData.system = key;
              if (key === "tomir" && !mat.userData.isVein) arterialMeshes.push(m);
              if (key === "miya") brainMeshes.push(m);
            });
            layer.add(obj);
            done++;
          } catch (_) {
            failed++;
          }
        }));
        const pct = Math.round(((done + failed) / Math.max(1, items.length)) * 100);
        $("loaderText").textContent = `${SYS[key][0]} yuklanmoqda: ${done} / ${items.length} (${pct}%)`;
        $("loaderFill").style.width = `${pct}%`;
        $("hudStatus").textContent = `${SYS[key][0]}: ${done}/${items.length}`;
      }

      layers[key] = layer;

      if (!centered && done) {
        body.updateMatrixWorld(true);
        const box = new THREE.Box3().setFromObject(turn);
        const center = box.getCenter(new THREE.Vector3());
        body.position.sub(center);
        body.updateMatrixWorld(true);
        bodyBounds = new THREE.Box3().setFromObject(turn);
        centered = true;
      }

      if ((key === "yurak" || key === "opka") && done) {
        body.updateMatrixWorld(true);
        const c = body.worldToLocal(new THREE.Box3().setFromObject(layer).getCenter(new THREE.Vector3()));
        layer.children.forEach((o) => o.position.sub(c));
        layer.position.copy(c);
        beats[key] = layer;
      }

      applyAppearance();
      $("loaderBar").hidden = true;
      $("hudStatus").textContent = `${SYS[key][0]} tayyor (${done} ta)` + (failed ? `, xato: ${failed}` : "");
      return layer;
    })();

    loadingLayers[key] = promise;
    return promise;
  }

  // ---------- 4. Shaffoflik, Clipping, Ajratish, Yashirish ----------
  function allMeshes() {
    const arr = [];
    Object.values(layers).forEach((layer) => {
      if (!layer.visible) return;
      layer.traverse((m) => { if (m.isMesh) arr.push(m); });
    });
    return arr;
  }

  function applyAppearance() {
    const targetOp = xray ? Math.min(customOpacity, 0.24) : customOpacity;
    const planes = clipAxis === "none" ? [] : [clipPlane];

    Object.entries(layers).forEach(([k, layer]) => {
      layer.traverse((m) => {
        if (!m.isMesh) return;
        const isLit = lit.includes(m);
        m.material.clippingPlanes = planes;
        const spot = lit.length > 0 && !quizTarget && !isLit;
        if (spot) {
          m.material.transparent = true;
          m.material.opacity = 0.16;
          m.material.depthWrite = false;
        } else if (k === "teri") {
          m.material.transparent = true;
          m.material.opacity = isLit ? 0.9 : 0.2;
          m.material.depthWrite = false;
        } else if (!isLit && k === "opka" && /lobe of/.test(m.userData.name)) {
          m.material.transparent = true;
          m.material.opacity = 0.35;
          m.material.depthWrite = false;
        } else if (!isLit && (k === "skelet" || k === "mushak") && targetOp < 0.99) {
          m.material.transparent = true;
          m.material.opacity = targetOp;
          m.material.depthWrite = false;
        } else {
          m.material.transparent = false;
          m.material.opacity = 1;
          m.material.depthWrite = true;
        }
      });
    });
  }

  function updateClipPlane() {
    if (clipAxis === "none") {
      $("clipControls").hidden = true;
      applyAppearance();
      return;
    }
    $("clipControls").hidden = false;
    const t = (Number($("clipSlider").value) + 100) / 200; // 0..1
    const min = bodyBounds.min[clipAxis];
    const max = bodyBounds.max[clipAxis];
    const coord = min + t * (max - min);
    const sign = clipFlip ? 1 : -1;
    clipPlane.normal.set(
      clipAxis === "x" ? sign : 0,
      clipAxis === "y" ? sign : 0,
      clipAxis === "z" ? sign : 0
    );
    clipPlane.constant = clipFlip ? -coord : coord;
    applyAppearance();
  }

  [...$("clipAxes").children].forEach((btn) => {
    btn.onclick = () => {
      clipAxis = btn.dataset.axis;
      [...$("clipAxes").children].forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      updateClipPlane();
    };
  });
  $("clipSlider").oninput = updateClipPlane;
  $("clipFlip").onclick = () => {
    clipFlip = !clipFlip;
    $("clipFlip").setAttribute("aria-pressed", String(clipFlip));
    updateClipPlane();
  };

  $("opacityRange").oninput = (e) => {
    const val = Number(e.target.value);
    customOpacity = val / 100;
    $("opVal").textContent = `${val}%`;
    applyAppearance();
  };

  function glow(meshes) {
    lit.forEach((m) => {
      m.material.emissive.setHex(0);
      m.material.emissiveIntensity = 1;
    });
    lit = meshes;
    lit.forEach((m) => {
      m.material.emissive.setHex(0x0d9488);
      m.material.emissiveIntensity = 0.85;
    });
    applyAppearance();
  }

  function showFocusCloseButtons(visible) {
    $("btnCloseFocus").hidden = !visible;
    $("hudBackBtn").hidden = !visible;
  }

  function closeOrganFocus() {
    selectedMesh = null;
    if ($("bookLink")) $("bookLink").hidden = true;
    glow([]);
    $("btnIsolate").disabled = true;
    $("btnHideSel").disabled = true;
    showFocusCloseButtons(false);

    if (prevCamState) {
      flyPos = prevCamState.pos.clone();
      flyTarget = prevCamState.target.clone();
      prevCamState = null;
    } else {
      setCameraPreset("reset");
    }

    setInfo(
      "Umumiy ko‘rinish",
      "Corpus humanum",
      "Biror tana a’zosini bosing — avtomatik kattalashib, ma’lumot chiqadi. Yopish uchun × tugmasini bosing."
    );
  }

  $("btnCloseFocus").onclick = closeOrganFocus;
  $("hudBackBtn").onclick = closeOrganFocus;
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !$("btnCloseFocus").hidden) closeOrganFocus();
  }, { signal });

  $("btnIsolate").onclick = () => {
    if (!selectedMesh) return;
    isolated = !isolated;
    allMeshes().forEach((m) => {
      m.visible = !hiddenMeshes.has(m) && (!isolated || lit.includes(m));
    });
    $("btnIsolate").textContent = isolated ? "Hammasini ko‘rsatish" : "Ajratish";
  };

  $("btnHideSel").onclick = () => {
    if (!selectedMesh) return;
    selectedMesh.visible = false;
    hiddenMeshes.add(selectedMesh);
    selectedMesh = null;
    glow([]);
    $("btnIsolate").disabled = true;
    $("btnHideSel").disabled = true;
    $("btnShowAll").hidden = false;
  };

  $("btnShowAll").onclick = () => {
    hiddenMeshes.forEach((m) => { m.visible = true; });
    hiddenMeshes.clear();
    isolated = false;
    allMeshes().forEach((m) => { m.visible = true; });
    $("btnIsolate").textContent = "Ajratish";
    $("btnShowAll").hidden = true;
  };

  // ---------- 5. Kamera parvozi va Hududlar ----------
  function flyToBox(box, factor = 1.9, minDist = 140) {
    if (box.isEmpty()) return;
    const c = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.y, size.x / camera.aspect, size.z);
    const dist = Math.max(minDist, (maxDim / 2) / Math.tan((camera.fov * Math.PI) / 360) * factor);
    const dir = camera.position.clone().sub(controls.target);
    if (dir.lengthSq() < 1) dir.set(0, 0, 1);
    dir.normalize();
    flyTarget = c.clone();
    flyPos = c.clone().addScaledVector(dir, dist);
  }

  function setCameraPreset(view) {
    turn.rotation.y = 0;
    const d = 3100;
    flyTarget = new THREE.Vector3(0, 0, 0);
    if (view === "front") flyPos = new THREE.Vector3(0, 0, d);
    else if (view === "back") flyPos = new THREE.Vector3(0, 0, -d);
    else if (view === "side") flyPos = new THREE.Vector3(d, 0, 0);
    else flyPos = new THREE.Vector3(0, 0, d);
  }

  root.querySelectorAll("[data-view]").forEach((btn) => {
    btn.onclick = () => {
      prevCamState = null;
      showFocusCloseButtons(false);
      glow([]);
      setCameraPreset(btn.dataset.view);
    };
  });

  function partOfBone(n) {
    n = n.toLowerCase();
    const side = /\bleft\b/.test(n) ? "L" : "R";
    if (/humerus|radius|ulna|scapula|clavicle|scaphoid|lunate|triquetr|pisiform|trapezi|trapezoid|capitate|hamate|metacarpal|finger|thumb/.test(n)) return "qol" + side;
    if (/femur|patella|tibia|fibula|talus|calcaneus|navicular|cuboid|cuneiform|metatarsal|toe/.test(n)) return "oyoq" + side;
    if (/lumbar|sacrum|coccy|hip bone|ilium|ischium|pubis/.test(n)) return "bel";
    if (/rib|costal|sternum|manubrium|xiphoid|thoracic/.test(n)) return "kokrak";
    return "bosh";
  }

  const layerMeshes = (sysKey) => {
    const a = [];
    if (layers[sysKey]) layers[sysKey].traverse((m) => { if (m.isMesh) a.push(m); });
    return a;
  };

  function focusRegion(key) {
    turn.rotation.y = 0;
    turn.updateMatrixWorld(true);
    if (!key) {
      prevCamState = null;
      showFocusCloseButtons(false);
      glow([]);
      setCameraPreset("reset");
      setInfo("Butun tana", "Corpus humanum", "Biror tana a’zosini bosing — avtomatik kattalashib, ma’lumot chiqadi.");
      return;
    }
    const box = new THREE.Box3();
    layerMeshes("skelet").forEach((m) => {
      if (partOfBone(m.userData.name) === key) box.expandByObject(m);
    });
    if (box.isEmpty()) {
      setInfo("Skelet yuklanmoqda", "", "Avval skelet qatlami yuklanishini kuting.");
      return;
    }
    if (!prevCamState) {
      prevCamState = { pos: camera.position.clone(), target: controls.target.clone() };
    }
    flyTarget = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const dist = Math.max(240, Math.max(size.y, size.x / camera.aspect) / 2 / Math.tan((camera.fov * Math.PI) / 360) * 1.25);
    flyPos = new THREE.Vector3(flyTarget.x, flyTarget.y, flyTarget.z + dist);
    showFocusCloseButtons(true);
    setInfo(PARTS[key][0], "Hududiy ko‘rinish", PARTS[key][1]);
  }

  // ---------- 6. A'zoni bosganda kattalashtirish + 4-rejimli 3D Viktorina ----------
  let quizMode = "skelet";
  let quizTarget = null;
  let right = 0;
  let total = 0;
  let streak = 0;

  [...$("quizModes").children].forEach((btn) => {
    btn.onclick = () => {
      quizMode = btn.dataset.qmode;
      [...$("quizModes").children].forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      if (quizTarget) {
        quizTarget = null;
        $("game").click();
      }
    };
  });

  const ENTRY = new Map();
  function entryForMesh(m) {
    // Viktorina savoli: [kalit, o‘zbekcha, lotincha] — har bir qism o‘z aniq nomi bilan
    const b = window.MedNom.base(m.userData.name);
    if (!ENTRY.has(b)) { const r = window.MedNom.lookup(b); ENTRY.set(b, r.ok ? [b, r.uz, r.lat] : null); }
    return ENTRY.get(b);
  }

  function pickQuizTarget() {
    const meshes = layerMeshes(quizMode);
    const available = [...new Set(meshes.map(entryForMesh).filter(Boolean))];
    quizTarget = available[Math.floor(Math.random() * available.length)] || null;
  }

  // Tanlangan tuzilmaga mos kitob bobi
  function chapterFor(system, name = "") {
    const n = name.toLowerCase();
    if (/nerve|plexus|ganglion/.test(n)) return "bob-13";
    if (/kidney|ureter|bladder|urethra|adrenal|suprarenal|thyroid/.test(n)) return "bob-10";
    if (/thymus|spleen|lymph/.test(n)) return "bob-16";
    if (system === "skelet") {
      if (/vertebra|rib|sternum|sacrum|coccyx/.test(n)) return "bob-2";
      if (/frontal|parietal|occipital|temporal|sphenoid|ethmoid|mandible|maxilla|zygomatic|nasal|lacrimal|palatine|vomer|hyoid/.test(n)) return "bob-3";
      return "bob-4";
    }
    if (system === "mushak") return /arm|forearm|hand|thigh|leg|foot|deltoid|biceps|triceps|femoris|gluteus|gastrocnemius|soleus|tibialis/.test(n) ? "bob-7" : "bob-6";
    return { tish: "bob-8", azo: "bob-8", opka: "bob-9", yurak: "bob-11", tomir: "bob-11", miya: "bob-12", sezgi: "bob-14", jinsiy: "bob-15", teri: "bob-17" }[system] || "";
  }
  function showBookLink(meshes) {
    const link = $("bookLink");
    if (!link) return;
    const m = meshes && meshes[0];
    const id = m ? chapterFor(m.userData.system, m.userData.name) : "";
    link.hidden = !id;
    if (id) link.href = `#kitob/${id}`;
  }

  function focusOnMeshes(meshes, title, latin, desc, meta) {
    showBookLink(meshes);
    if (!prevCamState) {
      prevCamState = { pos: camera.position.clone(), target: controls.target.clone() };
    }
    meshes.forEach((m) => {
      hiddenMeshes.delete(m);
      m.visible = true;
    });
    selectedMesh = meshes[0];
    glow(meshes);
    $("btnIsolate").disabled = false;
    $("btnHideSel").disabled = false;
    showFocusCloseButtons(true);

    const box = new THREE.Box3();
    meshes.forEach((m) => box.expandByObject(m));
    flyToBox(box, 3.6, 320);
    setInfo(title, latin, desc, meta);
  }

  function selectMesh(mesh) {
    if (opt.onUse) opt.onUse();
    const { name, system } = mesh.userData;
    const info = translateItem(name, system);

    if (quizTarget) {
      selectedMesh = mesh;
      glow([mesh]);
      if (system !== quizMode) {
        setInfo(info.uz, info.lat, `Viktorinada «${SYS[quizMode][0]}» qatlamidan tanlang! Topshiriq: ${quizTarget[1]} (${quizTarget[2]}).`);
        return;
      }
      total++;
      const matched = (entryForMesh(mesh) || [])[1] === quizTarget[1];
      if (matched) { right++; streak++; }
      else { streak = 0; }
      $("score").textContent = `Natija: ${right} / ${total} (ketma-ket: ${streak})`;
      try {
        const rec = JSON.parse(localStorage.getItem("med_atlas")) || { best: 0, right: 0, total: 0 };
        rec.best = Math.max(rec.best, streak); rec.right += matched ? 1 : 0; rec.total += 1;
        localStorage.setItem("med_atlas", JSON.stringify(rec));
      } catch (err) { /* saqlanmadi */ }
      const prefix = matched ? "To‘g‘ri! " : `Noto‘g‘ri, bu ${info.uz} edi. `;
      pickQuizTarget();
      setInfo(
        matched ? "To‘g‘ri topdingiz!" : "Boshqa qism tanlandi",
        quizTarget ? `Keyingi: ${quizTarget[1]} (${quizTarget[2]})` : "",
        prefix + (quizTarget ? `Endi toping: ${quizTarget[1]}` : "")
      );
      return;
    }

    focusOnMeshes([mesh], info.uz, info.lat, info.desc, `Qatlam: ${SYS[system][0]} • Asl nomi: ${name}`);
  }

  $("quizHint").onclick = () => {
    if (!quizTarget) return;
    const meshes = layerMeshes(quizMode).filter((m) => entryForMesh(m) === quizTarget);
    if (!meshes.length) return;
    streak = 0;
    $("score").textContent = `Natija: ${right} / ${total} (ketma-ket: 0 — yordam ishlatildi)`;
    glow(meshes);
    const box = new THREE.Box3();
    meshes.forEach((m) => box.expandByObject(m));
    flyToBox(box, 3.6, 260);
    setInfo(`Mana: ${quizTarget[1]}`, quizTarget[2], "Yaltirayotgan qismni bosing — keyin keyingi savol chiqadi.");
  };

  $("game").onclick = async () => {
    if (quizTarget) {
      $("quizHint").hidden = true;
      quizTarget = null;
      $("game").textContent = "3D Viktorinani boshlash";
      $("score").textContent = "";
      setInfo("O‘yin tugatildi", "", "Istalgan tana a’zosini bosing.");
      return;
    }
    prevCamState = null;
    showFocusCloseButtons(false);
    glow([]);
    right = 0;
    total = 0;
    streak = 0;
    await loadLayer(quizMode);
    if (quizMode === "azo" && layers.skelet) {
      xray = true;
      const xBtn = [...$("effects").children].find((b) => b.textContent.includes("X-Ray"));
      if (xBtn) xBtn.setAttribute("aria-pressed", "true");
      applyAppearance();
    }
    if (quizMode === "tish") {
      const tBox = new THREE.Box3();
      layerMeshes("tish").forEach((m) => tBox.expandByObject(m));
      flyToBox(tBox, 2.2, 130);
    }
    pickQuizTarget();
    if (!quizTarget) {
      setInfo("Kuting", "", "Tanlangan qatlam yuklanmadi yoki savollar topilmadi.");
      return;
    }
    $("game").textContent = "Viktorinani tugatish";
    $("quizHint").hidden = false;
    $("score").textContent = `Rejim: ${SYS[quizMode][0]} · 0 / 0`;
    setInfo(`Toping: ${quizTarget[1]}`, quizTarget[2], `3D modelda ushbu tuzilmani bosing (${SYS[quizMode][0]}).`);
  };

  // ---------- 7. Muhim a'zolarga tezkor sakrash ----------
  async function jumpToOrgan(system, queryPattern = "", labelOverride = "") {
    if (!SYS[system]) return;
    if (!prevCamState) {
      prevCamState = { pos: camera.position.clone(), target: controls.target.clone() };
    }
    const layer = await loadLayer(system);
    if (layers.skelet && ["yurak", "opka", "azo", "miya", "tomir"].includes(system)) {
      xray = true;
      const xBtn = [...$("effects").children].find((b) => b.textContent.includes("X-Ray"));
      if (xBtn) xBtn.setAttribute("aria-pressed", "true");
      applyAppearance();
    }

    const found = [];
    const re = queryPattern ? new RegExp(queryPattern, "i") : null;
    layer.traverse((m) => {
      if (!m.isMesh) return;
      if (!re || re.test(m.userData.name)) found.push(m);
    });

    if (found.length) {
      const sample = translateItem(found[0].userData.name, system);
      focusOnMeshes(
        found,
        labelOverride || (re ? sample.uz : SYS[system][0]),
        sample.lat || SYS[system][0],
        sample.desc,
        `Qatlam: ${SYS[system][0]} • ${found.length} ta 3D qism`
      );
    }
  }

  // ---------- 8. Jonli Qidiruv ----------
  function renderSearch(query) {
    const box = $("searchResults");
    box.innerHTML = "";
    const q = query.trim().toLowerCase();
    if (!q) {
      const hint = document.createElement("p");
      hint.style.color = "var(--mute)";
      hint.style.fontSize = "0.8rem";
      hint.style.margin = "4px 0";
      hint.textContent = "Masalan: tish, femur, yurak, aorta, jigar, buyrak, o‘pka...";
      box.append(hint);
      return;
    }

    const matches = [];
    for (const item of list) {
      const tr = translateItem(item.name, item.system);
      const hay = `${item.name} ${tr.uz} ${tr.lat}`.toLowerCase();
      if (hay.includes(q)) {
        matches.push({ item, tr });
        if (matches.length >= 30) break;
      }
    }

    if (!matches.length) {
      const p = document.createElement("p");
      p.style.color = "var(--mute)";
      p.style.fontSize = "0.8rem";
      p.textContent = "Topilmadi. Boshqa atama yozib ko‘ring.";
      box.append(p);
      return;
    }

    matches.forEach(({ item, tr }) => {
      const b = document.createElement("button");
      b.className = "result-btn";
      b.innerHTML = `<b>${tr.uz}</b><span>${SYS[item.system][0]}</span>`;
      b.onclick = async () => {
        const layer = await loadLayer(item.system);
        const found = [];
        layer.traverse((m) => {
          if (m.isMesh && m.userData.name === item.name) found.push(m);
        });
        if (found.length) {
          focusOnMeshes(found, tr.uz, tr.lat, tr.desc, `Qatlam: ${SYS[item.system][0]} • Asl nomi: ${item.name}`);
        }
      };
      box.append(b);
    });
  }

  $("searchInput").oninput = (e) => renderSearch(e.target.value);

  // ---------- 9. Pointer bosish ----------
  let downPos = null;
  cv.addEventListener("pointerdown", (e) => { downPos = [e.clientX, e.clientY]; });
  cv.addEventListener("pointerup", (e) => {
    if (!downPos) return;
    const dist = Math.hypot(e.clientX - downPos[0], e.clientY - downPos[1]);
    downPos = null;
    if (dist > 6) return;

    const r = cv.getBoundingClientRect();
    const ray = new THREE.Raycaster();
    ray.setFromCamera(
      new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2),
      camera
    );
    const visibleGroups = body.children.filter((g) => g.visible);
    const hits = ray.intersectObjects(visibleGroups, true).filter((h) => h.object.visible);
    const pick = hits.find((h) => h.object.userData.system !== "teri") || hits[0];
    if (pick) selectMesh(pick.object);
  });

  const tip = document.createElement("div");
  tip.className = "hover-tip";
  tip.hidden = true;
  cv.parentElement.appendChild(tip);
  let hoverBusy = false;
  cv.addEventListener("pointermove", (e) => {
    if (hoverBusy || e.buttons || quizTarget) { if (quizTarget) { tip.hidden = true; } return; }
    hoverBusy = true;
    requestAnimationFrame(() => {
      hoverBusy = false;
      const r = cv.getBoundingClientRect();
      const ray = new THREE.Raycaster();
      ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera);
      const hit = ray.intersectObjects(body.children.filter((g) => g.visible), true).find((h) => h.object.visible && h.object.userData.system !== "teri" && h.object.material.opacity > 0.5);
      if (!hit) { tip.hidden = true; cv.style.cursor = ""; return; }
      const info = translateItem(hit.object.userData.name, hit.object.userData.system);
      tip.textContent = info.uz;
      tip.style.left = e.clientX - r.left + 14 + "px";
      tip.style.top = e.clientY - r.top + 14 + "px";
      tip.hidden = false;
      cv.style.cursor = "pointer";
    });
  });
  cv.addEventListener("pointerleave", () => { tip.hidden = true; });

  // ---------- 10. UI tugmalar ----------
  function makeToggle(parent, text, pressed, onChange, datasetKey) {
    const b = document.createElement("button");
    b.textContent = text;
    b.setAttribute("aria-pressed", String(pressed));
    if (datasetKey) b.dataset.sys = datasetKey;
    b.onclick = () => {
      const next = b.getAttribute("aria-pressed") !== "true";
      b.setAttribute("aria-pressed", String(next));
      onChange(next);
    };
    parent.append(b);
    return b;
  }

  makeToggle($("effects"), "Animatsiya", !LITE, (on) => { anim = on; wake(); });
  makeToggle($("effects"), "Avto aylanish", false, (on) => { spin = on; wake(); });
  makeToggle($("effects"), "X-Ray (Shaffof)", false, (on) => { xray = on; applyAppearance(); });

  QUICK_ORGANS.forEach(([label, sys, pat]) => {
    const b = document.createElement("button");
    b.textContent = label;
    b.onclick = () => jumpToOrgan(sys, pat, label);
    $("quickOrgans").append(b);
  });

  [[null, "Butun tana"], ...Object.entries(PARTS).map(([k, v]) => [k, v[0]])].forEach(([k, label]) => {
    const b = document.createElement("button");
    b.textContent = label;
    b.onclick = () => focusRegion(k);
    $("parts").append(b);
  });

  async function init() {
    list = await MedYukla.json("models/royxat.json");
    Object.keys(SYS)
      .filter((k) => list.some((x) => x.system === k))
      .forEach((k) => {
        makeToggle($("bar"), SYS[k][0], k === "skelet", (on) => {
          if (layers[k]) {
            layers[k].visible = on;
            applyAppearance();
          } else if (on) {
            loadLayer(k);
          }
        }, k);
      });

    const sysCount = Object.keys(SYS).filter((k) => list.some((x) => x.system === k)).length;
    $("layersTitle").textContent = `Qatlamlar (${sysCount} tizim)`;
    $("searchTitle").textContent = `Qidiruv (${String(list.length).replace(/\B(?=(\d{3})+(?!\d))/g, " ")} ta model)`;
    renderSearch("");
    await loadLayer("skelet");

    const initSys = params.get("system");
    const initQuery = params.get("query") || "";
    const initLabel = params.get("label") || "";
    if (initSys && SYS[initSys]) {
      await jumpToOrgan(initSys, initQuery, initLabel);
    } else {
      setInfo(
        "Skelet tayyor",
        "Systema skeletale",
        "Istalgan tana a’zosini bosing — avtomatik kattalashib, ma’lumot chiqadi. Yopish uchun × tugmasini bosing."
      );
    }
  }

  // ---------- 11. Animatsiya sikli ----------
  // Kadr sekin bo‘lsa sifatni avtomatik pasaytirish
  let lastMs = 0, slow = 0;
  function watchFps(_, ms) {
    const dt = lastMs ? ms - lastMs : 16;
    lastMs = ms;
    if (dt > 45 && dt < 1000) slow++; else slow = Math.max(0, slow - 1);
    if (slow > 40 && pixelCap > 0.75) {
      pixelCap = pixelCap > 1 ? 1 : 0.75;
      slow = 0;
      resizeRenderer();
    }
  }

  function tick(ms) {
    if (dead) return;
    const t = ms / 1000;
    if (anim) {
      const beatCycle = (t * 1.2) % 1;
      const lub = Math.exp(-Math.pow((beatCycle - 0.14) / 0.055, 2));
      const dub = 0.62 * Math.exp(-Math.pow((beatCycle - 0.30) / 0.06, 2));
      const pulse = lub + dub;

      if (beats.yurak) {
        beats.yurak.scale.set(1 + 0.065 * pulse, 1 + 0.055 * pulse, 1 + 0.075 * pulse);
      }

      if (beats.opka) {
        const breath = 0.5 - 0.5 * Math.cos(t * Math.PI * 0.5 + 0.25 * Math.sin(t * Math.PI * 0.5));
        beats.opka.scale.set(1 + 0.036 * breath, 1 + 0.024 * breath, 1 + 0.03 * breath);
      }

      if (arterialMeshes.length && layers.tomir && layers.tomir.visible) {
        const glowVal = 0.14 * pulse;
        for (let i = 0; i < arterialMeshes.length; i++) {
          const m = arterialMeshes[i];
          if (!lit.includes(m)) {
            m.material.emissive.setHex(0x881122);
            m.material.emissiveIntensity = glowVal;
          }
        }
      }

      if (brainMeshes.length && layers.miya && layers.miya.visible) {
        const wave = 0.05 + 0.05 * Math.sin(t * 2.1);
        for (let i = 0; i < brainMeshes.length; i++) {
          const m = brainMeshes[i];
          if (!lit.includes(m)) {
            m.material.emissive.setHex(0x6e3a88);
            m.material.emissiveIntensity = wave;
          }
        }
      }
    }

    if (spin) turn.rotation.y += 0.004;

    if (flyPos && flyTarget) {
      camera.position.lerp(flyPos, 0.13);
      controls.target.lerp(flyTarget, 0.13);
      if (camera.position.distanceTo(flyPos) < 2 && controls.target.distanceTo(flyTarget) < 2) {
        flyPos = null;
        flyTarget = null;
      }
    }

    const moved = controls.update();
    const busy = (anim && (beats.yurak || beats.opka || arterialMeshes.length || brainMeshes.length)) || spin || flyPos || moved;
    if (busy || ms < dirtyUntil) {
      const t0 = performance.now();
      renderer.render(scene, camera);
      watchFps(performance.now() - t0, ms);
    }
    raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);

  /* Qo‘shimcha sozlamalar bitta tugma ortida */
  { const side = root.querySelector("aside"), extra = [...side.querySelectorAll(".panel-block")].slice(1), more = document.createElement("button"); more.type = "button";
    const show = (on) => { extra.forEach((b) => (b.style.display = on ? "" : "none")); more.textContent = on ? "Kamroq ko‘rsatish" : "Ko‘proq sozlamalar"; more.setAttribute("aria-expanded", String(on)); };
    more.onclick = () => show(more.getAttribute("aria-expanded") !== "true"); side.insertBefore(more, extra[0]); show(false); }

  function stop() {
    if (dead) return; dead = true; ac.abort(); ro.disconnect(); cancelAnimationFrame(raf); controls.dispose();
    scene.traverse((m) => { if (m.geometry) m.geometry.dispose(); [].concat(m.material || []).forEach((y) => y.dispose()); });
    renderer.dispose(); if (renderer.forceContextLoss) renderer.forceContextLoss();
  }
  cv.addEventListener("webglcontextlost", () => { if (!dead && opt.onFail) opt.onFail(); }, { signal });
  const ready = init().catch((e) => { if (dead) return; stop(); throw e; });
  return { stop, ready };
};
