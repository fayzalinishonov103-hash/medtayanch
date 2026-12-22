/* MedTayanch — 3D muolaja sahnasi: bemor tanasi, asboblar, harakatlar.
   Hamma o‘lcham mm da, tana koordinatasi: x — bemorning chapi, y — orqa tomon, z — yuqori.
   Ssenariylar: data/amal3d.js; nuqtalar: data/amal3d_nuqta.js */
(() => {
  const COL = { teri: 0xe2b391, qol: 0x3f86b8, kiyim: 0x47788c, skelet: 0xe9dcbc, tish: 0xf7f4eb, mushak: 0xb8433d, azo: 0xc98a5c, yurak: 0xb63440, opka: 0xeda0a4, miya: 0xe6a0b4, sezgi: 0xe2b391, jinsiy: 0xd98f6f };
  const SP = [[/lobe of/, 0xeda0a4], [/wall of heart/, 0xb63440], [/^liver/, 0x8e3b2c], [/stomach/, 0xe09a78], [/esoph/, 0xe0a08a], [/colon|rectum/, 0xb97a5e], [/appendix/, 0xe03e4a], [/spleen/, 0x7c2740], [/kidney/, 0x9a4436], [/bladder/, 0xeec46a], [/urethra/, 0xf0d58c], [/prostate/, 0xc98060], [/tongue/, 0xd8606a], [/cartilage|trachea/, 0xbcd9e2], [/^ear/, 0xe2b391]];
  const loadLib = () => MedYukla.uch();
  const packs = new Map();
  async function pack(id) {
    if (packs.has(id)) return packs.get(id);
    const s = atob((await MedYukla.json(`models/amal/${id}.json`)).d), u = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
    const buf = u.buffer, h = new DataView(buf).getUint32(4, true), meta = JSON.parse(new TextDecoder().decode(u.subarray(8, 8 + h))); let o = 8 + h; const a4 = (n) => (n + 3) & ~3;
    const r = meta.map((m) => {
      const q = new Int16Array(buf, o, m.v * 3); o += a4(m.v * 6); const n8 = new Int8Array(buf, o, m.v * 3); o += a4(m.v * 3); const big = m.v >= 65536;
      const ix = big ? new Uint32Array(buf, o, m.i) : new Uint16Array(buf, o, m.i); o += a4(m.i * (big ? 4 : 2));
      const p = new Float32Array(m.v * 3), n = new Float32Array(m.v * 3); for (let j = 0; j < p.length; j++) { p[j] = (q[j] + 32768) / 65535 * m.sc[j % 3] + m.min[j % 3]; n[j] = n8[j] / 127; }
      const [, side, sys, name] = m.file.split("|"); return { side: +side, sys, name, p, n, ix };
    });
    packs.set(id, r); return r;
  }

  class Sim {
    constructor(el) { this.loop = this.loop.bind(this); this.el = el; this.marks = []; this.labs = []; this.run = 0; this.tw = new Set(); this.fast = matchMedia("(prefers-reduced-motion: reduce)").matches; }
    async init() {
      const el = this.el; await loadLib(); const T = THREE;
      this.cv = document.createElement("canvas"); this.cv.setAttribute("aria-label", "3D bemor modeli: barmoq yoki sichqoncha bilan aylantiring"); this.cv.tabIndex = 0; el.prepend(this.cv);
      this.R = new T.WebGLRenderer({ canvas: this.cv, antialias: !window.MED_LITE, alpha: true }); this.R.outputEncoding = T.sRGBEncoding;
      this.scene = new T.Scene(); this.cam3 = new T.PerspectiveCamera(32, 1, 4, 12000); this.scene.add(this.cam3);
      const L = (c, i, x, y, z) => { const l = new T.DirectionalLight(c, i); l.position.set(x, y, z); this.cam3.add(l); };
      this.scene.add(new T.HemisphereLight(0xffffff, 0x93a0a5, 0.62)); L(0xfff6ea, 0.74, 1, 1.5, 1.4); L(0xbcdcff, 0.28, -1.5, 0.1, 0.7);
      this.root = new T.Group(); this.scene.add(this.root);
      this.ctl = new T.OrbitControls(this.cam3, this.cv); this.ctl.enableDamping = true; this.ctl.dampingFactor = 0.1; this.ctl.minDistance = 60; this.ctl.maxDistance = 4000; this.ctl.addEventListener("change", () => this.wake()); this.ctl.addEventListener("start", () => { this.camTw = null; });
      this.lab = document.createElement("div"); this.lab.className = "s3-labs"; el.append(this.lab);
      const rs = () => { const w = el.clientWidth, h = el.clientHeight; if (!w || !h) return; this.R.setPixelRatio(Math.min(devicePixelRatio || 1, window.MED_LITE ? 1 : 1.75)); this.R.setSize(w, h, false); this.cam3.aspect = w / h; this.cam3.updateProjectionMatrix(); this.wake(); };
      this.ro = new ResizeObserver(rs); this.ro.observe(el); rs();
    }
    /* ---- asosiy sikl: faqat kerak bo‘lganda chizadi ---- */
    wake() { if (!this.raf && !this.dead) this.raf = requestAnimationFrame(this.loop); }
    loop(ms) {
      this.raf = 0; if (this.dead) return; let on = false;
      this.tw.forEach((t) => { if (t.s == null) t.s = ms; const k = Math.min(1, (ms - t.s) / t.d); t.f(t.e(k), k); if (k >= 1) { this.tw.delete(t); t.ok(); } on = true; });
      if (this.camTw) { const c = this.camTw; if (c.s == null) c.s = ms; const k = Math.min(1, (ms - c.s) / c.d), e = k * k * (3 - 2 * k); this.cam3.position.lerpVectors(c.p0, c.p1, e); this.ctl.target.lerpVectors(c.t0, c.t1, e); if (k >= 1) this.camTw = null; on = true; }
      if (this.beat) { this.beat(ms / 1000); on = true; }
      if (this.dirty) this.deform();
      this.ctl.update(); this.R.render(this.scene, this.cam3); this.labels();
      if (on) this.wake();
    }
    tween(f, d = 700, e) { const id = this.run; return new Promise((ok, no) => { this.tw.add({ f, d: this.fast ? 1 : Math.max(1, d), e: e || ((k) => k * k * (3 - 2 * k)), s: null, ok: () => id === this.run ? ok() : no(STOP) }); this.wake(); }); }
    wait(ms) { return this.tween(() => {}, ms); }
    destroy() { this.dead = true; this.stop(); cancelAnimationFrame(this.raf); this.ro.disconnect(); this.ctl.dispose(); this.scene.traverse((m) => { if (m.geometry) m.geometry.dispose(); [].concat(m.material || []).forEach((y) => y.dispose()); }); this.R.dispose(); if (this.R.forceContextLoss) this.R.forceContextLoss(); if (this.ax) this.ax.close().catch(() => {}); }
    stop() { this.run++; this.tw.clear(); this.camTw = null; }

    /* ---- sahna ---- */
    async load(P, id) {
      this.stop(); const me = this.run; this.P = P; this.pid = id; this.nuq = { ...(window.AMAL_NUQTA[id] || {}) };
      const parts = await pack(P.sahna); if (me !== this.run) return false;
      await pack("panja"); if (me !== this.run) return false;
      const T = THREE; this.root.clear(); this.root.rotation.set(0, 0, 0); this.lab.innerHTML = ""; this.marks = []; this.tools = {}; this.def = {}; this.beat = null; this.labs = [];
      this.pose = new T.Group(); this.body = new T.Group(); this.pose.add(this.body); this.root.add(this.pose);
      if (P.yot) { this.body.rotation.x = Math.PI; this.pose.rotation.y = P.yot === 2 ? 0 : Math.PI / 2; const bed = new T.Mesh(new T.BoxGeometry(520, 40, 1250), this.mat(0x9fc6cf)); bed.position.set(0, -66, -1130); this.pose.add(bed); }
      else this.body.rotation.x = -Math.PI / 2;
      if (P.poza) this.pose.rotation.set(P.poza[0], 0, 0), this.root.rotation.y = P.poza[1];
      this.hud("");
      this.meshes = []; const show = P.ich && new RegExp(P.ich), hide = P.yoq && new RegExp(P.yoq);
      parts.forEach((p) => {
        if (hide && hide.test(p.side + ":" + p.name)) return;
        const skin = p.name === "skin" || p.name === "ear"; if (!skin && p.name !== "shorts" && !(show && show.test(p.name))) return;
        const g = new T.BufferGeometry(); g.setAttribute("position", new T.BufferAttribute(p.p.slice(), 3)); g.setAttribute("normal", new T.BufferAttribute(p.n.slice(), 3)); g.setIndex(new T.BufferAttribute(p.ix, 1)); g.computeBoundingSphere(); g.boundingSphere.radius += 250;
        const s = SP.find((x) => x[0].test(p.name)); const m = new T.Mesh(g, this.mat(s ? s[1] : COL[p.sys] || COL.azo)); m.userData = { ...p, skin }; m.renderOrder = skin ? 5 : 1; if (P.shaffof && new RegExp(P.shaffof).test(p.name)) { m.material.transparent = true; m.material.opacity = 0.38; m.material.depthWrite = false; m.renderOrder = 3; } this.body.add(m); this.meshes.push(m);
      });
      this.tubes = {}; Object.entries(P.yol || {}).forEach(([k, [c, r]]) => this.path(k, c, r));
      this.skin(P.teri == null ? 1 : P.teri, 0); this.setCam(P.kam, 0); this.dirty = true; this.wake(); return true;
    }
    mat(c, o = {}) { const m = new THREE.MeshStandardMaterial({ color: c, roughness: 0.55, metalness: 0.03, side: THREE.DoubleSide, ...o }); m.color.convertSRGBToLinear(); return m; }
    path(k, c, r, frac = 1) { const pts = (Array.isArray(k) ? k : window.AMAL_YOL[k]).map((p) => new THREE.Vector3(...p.slice(0, 3))); const cu = new THREE.CatmullRomCurve3(pts), m = new THREE.Mesh(new THREE.TubeGeometry(cu, pts.length * 8, r, 10), this.mat(c)); m.userData = { name: k, tube: true, cu, n8: pts.length * 8 }; this.body.add(m); if (!Array.isArray(k)) this.tubes[k] = m; m.geometry.setDrawRange(0, Math.floor(m.geometry.index.count * frac / 60) * 60); this.bake(m); this.meshes.push(m); return m; }
    bake(m) { const g = m.geometry; m.userData.p = g.attributes.position.array.slice(); m.userData.n = g.attributes.normal.array.slice(); g.computeBoundingSphere(); g.boundingSphere.radius += 250; }
    skin(op, ms = 500) { const S = this.meshes.filter((m) => m.userData.skin), a = this.sk == null ? op : this.sk; this.sk = op; const set = (v) => S.forEach((m) => { m.material.opacity = v; m.material.transparent = v < 0.99; m.material.depthWrite = true; m.material.side = v < 0.99 ? THREE.FrontSide : THREE.DoubleSide; m.material.needsUpdate = true; m.visible = v > 0.01; }); if (!ms) { set(op); return Promise.resolve(); } return this.tween((e) => set(a + (op - a) * e), ms); }
    glow(rx, on = 1) { const r = new RegExp(rx), M = this.meshes.filter((m) => r.test(m.userData.name)); M.forEach((m) => { m.material.emissive.setHex(0x0d9488); }); return this.tween((e) => M.forEach((m) => { m.material.emissiveIntensity = on * (0.55 * e); }), 500); }

    /* ---- shakl o‘zgarishi: bosish va bukish ---- */
    defP(p) {
      let [x, y, z] = p;
      for (const d of Object.values(this.def)) {
        if (!d.v) continue;
        if (d.bend) { const a = "xyz".indexOf(d.o), q = [x, y, z], t = (q[a] - d.a) / (d.b - d.a), w = t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t); if (!w || d.min != null && x < d.min) continue; const an = d.v * w, c = Math.cos(an), s = Math.sin(an), dy = y - d.c[1], dz = z - d.c[2]; y = d.c[1] + dy * c - dz * s; z = d.c[2] + dy * s + dz * c; }
        else { const dx = x - d.p[0], dy = y - d.p[1], dz = z - d.p[2], dp = -(dx * d.p[3] + dy * d.p[4] + dz * d.p[5]), r2 = dx * dx + dy * dy + dz * dz - dp * dp; const f = Math.exp(-r2 / (d.r * d.r)) * Math.max(0, Math.min(1, 1 - (dp - d.dp * 0.25) / d.dp)); if (f < 0.01) continue; const k = d.v * f; x -= d.p[3] * k; y -= d.p[4] * k; z -= d.p[5] * k; }
      } return [x, y, z];
    }
    deform() {
      this.dirty = false; const act = Object.values(this.def).some((d) => d.v), rot = Object.values(this.def).some((d) => d.v && d.bend);
      if (act || this.wasDef) this.meshes.forEach((m) => {
        const P = m.userData.p, N = m.userData.n, A = m.geometry.attributes.position, B = m.geometry.attributes.normal, o = A.array, b = B.array, q = [0, 0, 0];
        if (!act) { o.set(P); b.set(N); } else for (let i = 0; i < P.length; i += 3) { q[0] = P[i]; q[1] = P[i + 1]; q[2] = P[i + 2]; const r = this.defP(q); o[i] = r[0]; o[i + 1] = r[1]; o[i + 2] = r[2]; if (rot) { const e = this.defP([P[i] + N[i], P[i + 1] + N[i + 1], P[i + 2] + N[i + 2]]); b[i] = e[0] - r[0]; b[i + 1] = e[1] - r[1]; b[i + 2] = e[2] - r[2]; } }
        A.needsUpdate = true; B.needsUpdate = true;
      });
      this.wasDef = act; Object.values(this.tools).forEach((t) => this.place(t));
    }
    setDef(k, v) { this.def[k].v = v; this.dirty = true; this.wake(); }
    addPress(k, at, r = 60, dp = 160) { if (!this.def[k]) this.def[k] = { p: this.pt(at), r, dp, v: 0 }; return this.def[k]; }
    addBend(k, o) { if (!this.def[k]) this.def[k] = { bend: 1, v: 0, ...o }; }
    /* bosish: amp mm, n marta */
    async press(at, amp, n = 1, o = {}) { const k = "p" + JSON.stringify(at); this.addPress(k, at, o.r, o.dp); for (let i = 0; i < n; i++) { await this.tween((e, t) => this.setDef(k, amp * Math.sin(Math.PI * t)), o.ms || 900, (t) => t); } this.setDef(k, 0); }
    async bendTo(k, deg, ms = 900) { const a = this.def[k].v, b = deg * Math.PI / 180; await this.tween((e) => this.setDef(k, a + (b - a) * e), ms); }

    /* ---- nuqta va asboblar ---- */
    pt(a) { return typeof a === "string" ? this.nuq[a] : a; }
    live(a) { const p = this.pt(a), q = this.defP(p), e = this.defP([p[0] + p[3], p[1] + p[4], p[2] + p[5]]); const n = new THREE.Vector3(e[0] - q[0], e[1] - q[1], e[2] - q[2]).normalize(); return { p: new THREE.Vector3(...q), n }; }
    /* asbob holati: at — nuqta, th — teriga nisbatan burchak, tan — egilgan tomon, d — teridan masofa (manfiy = ichkarida), roll */
    place(t) {
      if (t.free) return; const s = t.s, { p, n } = this.live(s.at), tn = new THREE.Vector3(...(s.tan || [0, 0, -1])); tn.addScaledVector(n, -tn.dot(n)); if (tn.lengthSq() < 1e-4) tn.set(1, 0, 0).addScaledVector(n, -n.x); tn.normalize();
      const th = (s.th == null ? 90 : s.th) * Math.PI / 180, Y = tn.clone().multiplyScalar(Math.cos(th)).addScaledVector(n, Math.sin(th)), X = tn.clone().multiplyScalar(Math.sin(th)).addScaledVector(n, -Math.cos(th)), Z = new THREE.Vector3().crossVectors(X, Y);
      t.g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, Z)); if (s.roll) t.g.rotateY(s.roll * Math.PI / 180);
      t.g.position.copy(p).addScaledVector(Y, s.d || 0).addScaledVector(n, s.up || 0).addScaledVector(tn, s.sh || 0);
    }
    make(kind, o) { const g = TOOL[kind](this, o || {}); this.body.add(g); return g; }
    async put(name, kind, s, ms = 800, o) { if (this.tools[name]) this.drop(name); const t = this.tools[name] = { g: this.make(kind, o), s: { d: 0, ...s }, kind }; const d = t.s.d; await this.tween((e) => { t.s.d = d + (1 - e) * 130; t.g.visible = e > 0.02; this.place(t); }, ms); }
    async mv(name, to, ms = 700) { const t = this.tools[name]; if (!t) return; const a = { ...t.s }, at = to.at; if (at) { const A = this.pt(a.at), B = this.pt(at); await this.tween((e) => { t.s.at = A.map((v, i) => v + (B[i] - v) * e); ["d", "th", "up", "sh", "roll"].forEach((k) => { if (to[k] != null) t.s[k] = (a[k] == null ? k === "th" ? 90 : 0 : a[k]) + (to[k] - (a[k] == null ? k === "th" ? 90 : 0 : a[k])) * e; }); this.place(t); }, ms); t.s.at = at; } else await this.tween((e) => { ["d", "th", "up", "sh", "roll"].forEach((k) => { if (to[k] != null) { const z = a[k] == null ? k === "th" ? 90 : 0 : a[k]; t.s[k] = z + (to[k] - z) * e; } }); this.place(t); }, ms); }
    async out(name, ms = 600) { const t = this.tools[name]; if (!t) return; if (!t.free) await this.mv(name, { d: (t.s.d || 0) + 120 }, ms); this.drop(name); }
    drop(name) { const t = this.tools[name]; if (t) { t.g.parent && t.g.parent.remove(t.g); delete this.tools[name]; this.wake(); } }
    async plunge(name, v, ms = 1100) { const g = this.tools[name] && this.tools[name].g; if (!g || !g.userData.porshen) return; const a = g.userData.v == null ? 1 : g.userData.v; await this.tween((e) => { const k = g.userData.v = a + (v - a) * e; g.userData.porshen(k); }, ms); }
    async swab(at) { await this.put("paxta", "paxta", { at, d: 2 }, 500); const t = this.tools.paxta, p = this.pt(at); await this.tween((e, k) => { const r = 26 * k, a = k * 18; t.s.sh = Math.cos(a) * r; t.g && this.place(t); t.g.translateZ(Math.sin(a) * r); }, 1700, (k) => k); await this.out("paxta", 350); }
    async ring(at, c = 0x0d9488, r = 16) { const g = new THREE.Mesh(new THREE.TorusGeometry(1, 0.07, 8, 40).rotateX(Math.PI / 2), this.mat(c, { emissive: c, emissiveIntensity: 0.6 })); const t = this.tools["ring" + Math.random()] = { g, s: { at, d: 2 } }; this.body.add(g); await this.tween((e, k) => { g.scale.setScalar(r * (0.5 + Math.abs(Math.sin(k * Math.PI * 2.5)) * 0.7)); this.place(t); }, 1300, (k) => k); Object.entries(this.tools).forEach(([k, v]) => { if (v === t) this.drop(k); }); }
    /* qo‘l yoki tana atrofidagi halqa: jgut, manjeta, bint */
    async band(name, z, h, c, ms = 700, pad = 2) {
      const S = this.meshes.find((m) => m.userData.name === "skin").userData.p, x0 = this.P.sahna === "qol" ? -1e9 : 158; const cen = (zz) => { let a = 0, b = 0, n = 0, r = 0; for (let i = 0; i < S.length; i += 3) if (Math.abs(S[i + 2] - zz) < 7 && S[i] > x0) { a += S[i]; b += S[i + 1]; n++; } a /= n; b /= n; for (let i = 0; i < S.length; i += 3) if (Math.abs(S[i + 2] - zz) < 7 && S[i] > x0) r = Math.max(r, Math.hypot(S[i] - a, S[i + 1] - b)); return { p: new THREE.Vector3(a, b, zz), r }; };
      const C0 = cen(z), lo = cen(z - 38), hi = cen(z + 38), ax = hi.p.clone().sub(lo.p).normalize(), A = { p: C0.p.clone().addScaledVector(ax, -h / 2), r: C0.r + (lo.r - C0.r) * h / 76 }, B = { p: C0.p.clone().addScaledVector(ax, h / 2), r: C0.r + (hi.r - C0.r) * h / 76 }, m = new THREE.Group(), cyl = new THREE.Mesh(new THREE.CylinderGeometry(B.r + pad, A.r + pad, A.p.distanceTo(B.p), 40, 6, true), this.mat(c, { roughness: 0.8 })); const rim = (r, y) => { const t = new THREE.Mesh(new THREE.TorusGeometry(r, 1.6, 8, 40).rotateX(Math.PI / 2), this.mat(c)); t.position.y = y; m.add(t); }; m.add(cyl); rim(B.r + pad, A.p.distanceTo(B.p) / 2); rim(A.r + pad, -A.p.distanceTo(B.p) / 2);
      m.position.copy(A.p).add(B.p).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), B.p.clone().sub(A.p).normalize()); this.body.add(m); this.drop(name); this.tools[name] = { g: m, free: true, s: {} }; await this.tween((e) => { m.scale.set(1.7 - 0.7 * e, 1, 1.7 - 0.7 * e); m.children.forEach((x) => { x.material.transparent = e < 1; x.material.opacity = e; }); }, ms);
    }
    async sq(name, k, ms = 500) { const t = this.tools[name]; if (!t) return; const a = t.g.scale.x; await this.tween((e) => { const v = a + (k - a) * e; t.g.scale.set(v, 1, v); }, ms); }
    /* naycha yo‘l bo‘ylab yuradi: zond, kateter */
    async tubeGo(name, pts, c, r, f0, f1, ms = 1800) { let t = this.tools[name]; if (!t) { const m = this.path(pts, c, r, 0); this.meshes.pop(); this.meshes.push(m); t = this.tools[name] = { g: m, free: true, s: {} }; } const n = t.g.geometry.index.count; t.f = f1; await this.tween((e) => t.g.geometry.setDrawRange(0, Math.floor(n * (f0 + (f1 - f0) * e) / 60) * 60), ms); }
    async drops(at, n = 6, c = 0xc81e2e, o = {}) { const gs = [...Array(n)].map(() => { const g = new THREE.Mesh(new THREE.SphereGeometry(o.r || 2.4, 12, 10), this.mat(c)); this.body.add(g); return g; }); const { p, n: nn } = this.live(at); try { await this.tween((e, k) => gs.forEach((g, i) => { const t = (k * 2.2 + i / n) % 1; g.visible = k > 0.02; g.position.copy(p).addScaledVector(nn, (o.jet || 6) * t).add(new THREE.Vector3(Math.sin(i * 9) * 3 * t, 0, -(o.g || 40) * t * t)); }), o.ms || 1500, (k) => k); } finally { gs.forEach((g) => this.body.remove(g)); } }

    /* ---- ko‘rsatkich va tovush ---- */
    hud(t) { if (!this.hd) { this.hd = document.createElement("div"); this.hd.className = "s3-hud"; this.el.append(this.hd); } this.hd.textContent = t; this.hd.hidden = !t; }
    count(a, b, fmt, ms = 1400) { return this.tween((e) => this.hud(fmt(a + (b - a) * e)), ms, (k) => k); }
    ton(kind, n = 2) { // faqat foydalanuvchi bosganidan keyin eshitiladi
      try { const X = this.ax = this.ax || new (window.AudioContext || window.webkitAudioContext)(); if (X.state !== "running") return; const t0 = X.currentTime + 0.05;
        const th = (f, d, at, v) => { const o = X.createOscillator(), g = X.createGain(); o.frequency.value = f; g.gain.setValueAtTime(0, at); g.gain.linearRampToValueAtTime(v, at + 0.01); g.gain.exponentialRampToValueAtTime(0.001, at + d); o.connect(g).connect(X.destination); o.start(at); o.stop(at + d + 0.05); };
        for (let i = 0; i < n; i++) { const t = t0 + i * 0.85; if (kind === "yurak") { th(72, 0.1, t, 0.5); th(95, 0.08, t + 0.27, 0.4); } else if (kind === "tik") th(880, 0.05, t, 0.15); else { const len = X.sampleRate * 1.2, b = X.createBuffer(1, len, X.sampleRate), d = b.getChannelData(0); for (let j = 0; j < len; j++) d[j] = (Math.random() * 2 - 1) * Math.sin(Math.PI * j / len) * 0.22; const s = X.createBufferSource(), f = X.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 400; s.buffer = b; s.connect(f).connect(X.destination); s.start(t0 + i * 1.6); } }
      } catch (_) {}
    }
    /* ---- kamera: [yo‘nalish (dunyo), masofa, nuqta] ---- */
    setCam(k, ms = 900) {
      if (!k) return; const [d, dist, at] = k; this.body.updateMatrixWorld(true); this.root.updateMatrixWorld(true);
      const f = this.body.localToWorld(at ? (Array.isArray(at) ? new THREE.Vector3(...at) : this.live(at).p) : new THREE.Vector3(0, -80, 1200)), pull = this.cam3.aspect < 1 ? 1 / Math.max(0.6, this.cam3.aspect) : 1, p = f.clone().add(new THREE.Vector3(...d).normalize().multiplyScalar(dist * pull));
      if (!ms || this.fast) { this.cam3.position.copy(p); this.ctl.target.copy(f); this.ctl.update(); this.camTw = null; } else this.camTw = { p0: this.cam3.position.clone(), p1: p, t0: this.ctl.target.clone(), t1: f, d: ms, s: null }; this.wake();
    }
    cam(d, dist, at, ms = 900) { this.setCam([d, dist, at], ms); return this.wait(ms); }

    /* ---- yozuv va tanlash belgilari (HTML, ekran ustida) ---- */
    say(text, at) { this.labs.push(this.mk("s3-l", text, at)); this.wake(); }
    hush() { this.labs.forEach((l) => l.e.remove()); this.labs = []; }
    mk(cls, text, at, tag = "div") { const e = document.createElement(tag); e.className = cls; e.textContent = text; this.lab.append(e); return { e, at }; }
    mark(list, on) { this.unmark(); this.marks = list.map((t, i) => { const m = this.mk("s3-m", "ABC"[i], t.id, "button"); m.e.type = "button"; m.e.setAttribute("aria-label", t.label); m.e.onclick = () => on(t, m.e); return m; }); this.wake(); }
    unmark() { this.marks.forEach((m) => m.e.remove()); this.marks = []; }
    labels() {
      const w = this.el.clientWidth, h = this.el.clientHeight, v = new THREE.Vector3(), nn = new THREE.Vector3();
      [...this.marks, ...this.labs].forEach((m) => { const L = this.live(m.at); v.copy(L.p); this.body.localToWorld(v); nn.copy(L.n).transformDirection(this.body.matrixWorld); const back = nn.dot(this.cam3.position.clone().sub(v).normalize()) < -0.15; v.project(this.cam3); m.e.style.transform = `translate(${((v.x + 1) / 2 * w).toFixed(1)}px,${((1 - v.y) / 2 * h).toFixed(1)}px)`; m.e.style.opacity = back ? 0.35 : 1; });
    }
  }
  const STOP = { stop: true };

  /* ================= Asboblar: uchi (0,0,0) da, tanasi +Y bo‘ylab ================= */
  const cyl = (S, r1, r2, h, y, c, o) => { const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, 24), S.mat(c, o)); m.position.y = y + h / 2; return m; };
  const box = (S, x, y, z, c, o) => new THREE.Mesh(new THREE.BoxGeometry(x, y, z), S.mat(c, o));
  const grp = (...a) => { const g = new THREE.Group(); g.add(...a); return g; };
  const STEEL = { metalness: 0.65, roughness: 0.25 };
  const TOOL = {
    shpris(S, o) { // igna uzunligi, dori rangi
      const n = o.igna || 38, k = o.k || 1, dori = cyl(S, 7 * k, 7 * k, 1, 0, o.c || 0x7fd3ee, { transparent: true, opacity: 0.75 }), rod = cyl(S, 2 * k, 2 * k, 62 * k, 0, 0xffffff), tag = cyl(S, 9 * k, 9 * k, 3, 0, 0xffffff), rez = cyl(S, 7 * k, 7 * k, 5, 0, 0x333c40);
      const g = grp(cyl(S, 0.8, 0.15, n, 0, 0xc9d3d8, STEEL), cyl(S, 3.4 * k, 1.6, 9, n, o.hub || 0x2f9e6e), dori, rez, rod, tag, cyl(S, 8 * k, 8 * k, 62 * k, n + 9, 0xdcebf0, { transparent: true, opacity: 0.35, depthWrite: false }), cyl(S, 13 * k, 13 * k, 2.5, n + 9 + 62 * k, 0xeaf3f5)); const y0 = n + 9;
      g.userData.porshen = (v) => { const h = Math.max(0.5, 50 * k * v); dori.scale.y = h; dori.position.y = y0 + h / 2; rez.position.y = y0 + h + 2.5; rod.position.y = y0 + h + 5 + 31 * k; tag.position.y = y0 + h + 6 + 62 * k; }; g.userData.porshen(o.v == null ? 1 : o.v); g.userData.v = o.v == null ? 1 : o.v; g.userData.dori = dori; return g;
    },
    igna: (S, o) => grp(cyl(S, 0.9, 0.2, o.n || 70, 0, 0xc9d3d8, STEEL), cyl(S, 4, 3, 14, o.n || 70, o.c || 0x2b6cb0)),
    kanula(S) { const st = grp(cyl(S, 0.7, 0.2, 42, 0, 0xc9d3d8, STEEL), cyl(S, 4, 4, 26, 52, 0xeef6f8, { transparent: true, opacity: 0.6 })), pl = grp(cyl(S, 1.5, 1.1, 34, 4, 0xf4d9e6), cyl(S, 3.6, 2, 14, 38, 0xe75a8d), box(S, 22, 1.4, 12, 0xe75a8d)); pl.children[2].position.y = 45; const g = grp(st, pl); g.userData = { st, pl }; return g; },
    paxta: (S) => { const m = new THREE.Mesh(new THREE.SphereGeometry(11, 18, 14), S.mat(0xffffff, { roughness: 1 })); m.scale.y = 0.55; m.position.y = 5; return grp(m); },
    salfetka: (S) => { const m = box(S, 34, 3, 34, 0xffffff, { roughness: 1 }); m.position.y = 1.5; return grp(m); },
    plastir: (S) => { const m = box(S, 40, 1.4, 22, 0xf3f7f8, { transparent: true, opacity: 0.85 }); m.position.y = 1; return grp(m); },
    steto(S) { const g = grp(cyl(S, 17, 17, 4, 0, 0x2b3a42), cyl(S, 13, 16, 6, 4, 0xc9d3d8, STEEL), cyl(S, 4, 5, 10, 10, 0xc9d3d8, STEEL)); const cu = new THREE.CatmullRomCurve3([[0, 18, 0], [14, 40, 4], [10, 90, 24], [-40, 150, 50], [-60, 230, 60]].map((p) => new THREE.Vector3(...p))); g.add(new THREE.Mesh(new THREE.TubeGeometry(cu, 40, 4, 10), S.mat(0x1f6f8b))); return g; },
    termometr: (S) => { const g = grp(cyl(S, 3.4, 2, 14, 0, 0xc9d3d8, STEEL), cyl(S, 4, 4, 90, 14, 0xeaf6fa, { transparent: true, opacity: 0.55 })), s = cyl(S, 1.2, 1.2, 1, 12, 0xd62839); g.add(s); g.userData.set = (v) => { s.scale.y = 5 + 70 * v; s.position.y = 12 + (5 + 70 * v) / 2; }; g.userData.set(0); return g; },
    oksi: (S) => { const a = box(S, 24, 12, 44, 0x2b6cb0), b = box(S, 24, 10, 44, 0xeaf3f5), d = box(S, 16, 1, 18, 0x07252b, { emissive: 0x18d3a5, emissiveIntensity: 0.7 }); a.position.y = 7; b.position.y = -13; d.position.set(0, 13.5, 0); return grp(a, b, d); },
    elektrod: (S, o) => grp(cyl(S, 9, 9, 2, 0, 0xf3f7f8), cyl(S, 4.5, 6, 6, 2, o.c || 0xd62839)),
    lanset: (S) => { const g = grp(cyl(S, 0.7, 0.2, 5, 0, 0xc9d3d8, STEEL), cyl(S, 6, 4, 16, 4, 0x2f9e6e), cyl(S, 7.5, 7, 58, 20, 0x1f8f8a)); return g; },
    glyuko: (S) => { const st = box(S, 7, 1.2, 30, 0xf7fafb), b = box(S, 46, 14, 76, 0x24434d), d = box(S, 34, 1, 34, 0xcfe9dc, { emissive: 0x7fe0b8, emissiveIntensity: 0.25 }); st.position.z = -13; b.position.set(0, 0, -66); d.position.set(0, 7.6, -62); return grp(st, b, d); },
    bolgacha: (S) => { const h = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 42, 20).rotateX(Math.PI / 2), S.mat(0xb7472a)); h.position.y = 9; const s = new THREE.Mesh(new THREE.CylinderGeometry(3, 4, 190, 14).rotateZ(Math.PI / 2), S.mat(0xc9d3d8, STEEL)); s.position.set(98, 9, 0); return grp(h, s); },
    otoskop: (S) => { const h = cyl(S, 12, 12, 95, 0, 0x24434d); h.rotation.z = 1.2; h.position.set(-46, 34, 0); const g = grp(cyl(S, 9, 2.4, 26, 0, 0x1c2b30), cyl(S, 15, 13, 22, 26, 0x3c5963), h), w = grp(g); g.scale.setScalar(0.62); return w; },
    shpatel: (S) => { const m = box(S, 150, 2.2, 18, 0xdfc093, { roughness: 0.9 }); m.position.set(64, 1.5, 0); return grp(m); },
    kaft(S, o) { const p = packs.get("panja")[0], g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.BufferAttribute(p.p.slice(), 3)); g.setAttribute("normal", new THREE.BufferAttribute(p.n.slice(), 3)); g.setIndex(new THREE.BufferAttribute(p.ix, 1)); const m = new THREE.Mesh(g, S.mat(COL.qol, { roughness: 0.4 })); if (o.uch) { m.position.set(-128, 0, 0); const w = new THREE.Group(); w.add(m); w.rotation.z = -(o.uch === true ? 0.55 : o.uch); const q = grp(w); if (o.oyna) q.scale.z = -1; return q; } if (o.oyna) m.scale.z = -1; return grp(m); },
    aed: (S, o) => { const m = box(S, 92, 3, 62, 0xf3f7f8), i = box(S, 74, 1, 46, o.c || 0xf0a53a); m.position.y = 2; i.position.y = 4; return grp(m, i); },
    tikuv: (S) => { const g = new THREE.Mesh(new THREE.TorusGeometry(14, 0.8, 8, 40, Math.PI), S.mat(0xc9d3d8, STEEL)); g.position.x = 14; return grp(g); },
    shina: (S) => { const a = box(S, 330, 4, 84, 0x9fb3bb), b = box(S, 330, 24, 4, 0x9fb3bb), c = b.clone(); a.position.y = 2; b.position.set(0, -10, -42); c.position.set(0, -10, 42); return grp(a, b, c); },
    muz: (S) => { const m = new THREE.Mesh(new THREE.SphereGeometry(20, 20, 16), S.mat(0x8fd0ee, { transparent: true, opacity: 0.8 })); m.scale.set(1.2, 0.55, 1); m.position.y = 9; return grp(m); },
    jarohat: (S) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), S.mat(0xa4121f, { roughness: 0.3 })); m.scale.set(15, 2.2, 6); return grp(m); },
    strelka: (S, o) => { const c = o.c || 0x0d9488, e = { emissive: c, emissiveIntensity: 0.4 }, a = new THREE.Mesh(new THREE.ConeGeometry(9, 20, 20).rotateX(Math.PI), S.mat(c, e)); a.position.y = 10; return grp(a, cyl(S, 3.4, 3.4, 46, 20, c, e)); },
    shar: (S, o) => grp(new THREE.Mesh(new THREE.SphereGeometry(o.r || 8, 20, 16), S.mat(o.c || 0xf4d35e, { transparent: true, opacity: o.op || 0.85 })))
  };

  /* ================= Teri kesimi: igna burchagi mashqi ================= */
  class Kesim {
    constructor(S, cfg) {
      this.S = S; this.c = cfg; const T = THREE, g = this.g = new T.Group(), W = 150, D = 46;
      const LAY = [[0, 2, 0xd99f7c, "Epidermis"], [2, 8, 0xeebb9c, "Derma"], [8, 27, 0xf6d978, "Yog‘ qavati"], [27, 62, 0xb8483f, "Mushak"]]; this.LAY = LAY;
      LAY.forEach(([a, b, c]) => { const m = box(S, W, b - a - 0.15, D, c, { roughness: 0.85 }); m.position.set(0, -(a + b) / 2, -D / 2); g.add(m); });
      for (let i = 0; i < 46; i++) { const m = new T.Mesh(new T.SphereGeometry(2 + (i * 7 % 5) * 0.35, 10, 8), S.mat(0xfbe7a2)); m.position.set(-W / 2 + 4 + i * 47 % (W - 8), -10.5 - i * 31 % 14, -0.6); m.scale.z = 0.35; g.add(m); }
      if (cfg.vena) { const v = new T.Mesh(new T.CylinderGeometry(4.6, 4.6, W, 20).rotateZ(Math.PI / 2), S.mat(0x3e6ef0)); v.position.set(0, -14, -1.5); g.add(v); }
      if (cfg.kesik) { const s = new T.Mesh(new T.CylinderGeometry(7, 0.6, 24, 4).rotateY(Math.PI / 4), S.mat(0x8d1220)); s.position.set(0, -11.8, -3); s.scale.z = 0.5; g.add(s); }
      this.tool = cfg.kesik ? TOOL.tikuv(S) : TOOL.shpris(S, { igna: cfg.uz + 6, k: 0.8, c: cfg.dori }); g.add(this.tool);
      this.x0 = cfg.kesik ? -20 : cfg.vena || cfg.uz < 25 ? -14 : 0; S.root.visible = true;
    }
    on() { const S = this.S; S.pose.visible = false; S.lab.style.visibility = "hidden"; S.root.add(this.g); S.cam3.position.set(0, 60, 330); S.ctl.target.set(0, 8, 0); S.ctl.update(); S.wake(); }
    off() { const S = this.S; S.root.remove(this.g); S.pose.visible = true; S.lab.style.visibility = ""; S.setCam(S.P.kam, 0); }
    set(a) { // burchak → igna uchi qaysi qavatda
      const r = a * Math.PI / 180, uz = this.c.uz;
      if (this.c.kesik) { this.tool.rotation.z = 0; this.tool.position.set(this.x0, 0, 0.6); this.tool.rotation.z = -(Math.PI / 2 - r); this.S.wake(); return a >= 80 ? "Igna teriga tik kiradi — chetlar tekis birikadi." : "Igna qiya kiryapti — jarohat chetlari notekis tortiladi."; }
      const dep = Math.sin(r) * uz, x = this.x0 + Math.cos(r) * uz; this.tool.rotation.z = Math.PI / 2 - r; this.tool.position.set(x, -dep, 0.8); this.S.wake();
      if (this.c.vena) return dep > 9.4 && dep < 18.6 ? "Igna uchi: vena ichida." : dep <= 9.4 ? "Igna uchi venaga yetmadi." : "Igna vena orqa devorini teshib o‘tdi.";
      const L = this.LAY.find((l) => dep < l[1]) || this.LAY[3]; return "Igna uchi: " + { Epidermis: "epidermisda", Derma: "dermada", "Yog‘ qavati": "yog‘ qavatida", Mushak: "mushakda" }[L[3]] + ".";
    }
  }
  window.Amal3D = { Sim, Kesim, STOP, audio: (S) => { try { S.ax = S.ax || new (window.AudioContext || window.webkitAudioContext)(); S.ax.resume(); } catch (_) {} } };
})();
