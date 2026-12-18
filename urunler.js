// Seçilen ürünlerin 3B modelleri — ölçüler üreticinin ürün sayfasından (m). Yerel eksen: x genişlik, y yükseklik,
// z derinlik; +z kullanıcının / oturanın baktığı yön. Form ürün görsellerinden (17.12.2026) alındı.
import * as THREE from "./lib/three.module.min.js";
export const R = {ceviz: 0x6B4A35, ceviz2: 0x5a3d2b, siyah: 0x1e1e1e, antrasit: 0x34363a, boucle: 0xD9D1C4, deri: 0x2c2c2c,
  krom: 0xd8d8d8, dis: 0xD2B48A, sandy: 0xC9C3B7, partita: 0xE4E1DA, file: 0x303236, mermer: 0x6e5646, kenar: 0xB08A64};
const M = (c, r = .55, m = 0) => new THREE.MeshStandardMaterial({color: c, roughness: r, metalness: m});
const B = (g, w, h, d, x, y, z, c, r, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), M(c, r, m)); o.position.set(x, y, z); g.add(o); return o; };
const C = (g, r1, r2, h, x, y, z, c, r, m, n = 40) => { const o = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, n), M(c, r, m)); o.position.set(x, y, z); g.add(o); return o; };
// İki nokta arasında dikdörtgen kesitli çubuk (ayaklar)
const CUBUK = (g, a, b, en, kal, c, r = .5, m = 0) => {
  const A = new THREE.Vector3(...a), Bv = new THREE.Vector3(...b), L = A.distanceTo(Bv);
  const o = new THREE.Mesh(new THREE.BoxGeometry(en, L, kal), M(c, r, m)); o.position.copy(A).add(Bv).multiplyScalar(.5);
  o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), Bv.clone().sub(A).normalize()); g.add(o); return o; };
const KAPSUL = (g, r, l, x, y, z, c, rx = 0, rz = 0) => { const o = new THREE.Mesh(new THREE.CapsuleGeometry(r, l, 6, 16), M(c, .9)); o.position.set(x, y, z); o.rotation.set(rx, 0, rz); g.add(o); return o; };
// Döner koltuk ayağı: 5 kollu yıldız + tekerlek + amortisör
const YILDIZ = (g, cap, c, m) => { C(g, .028, .028, .3, 0, .25, 0, R.siyah, .4, .5);
  for (let i = 0; i < 5; i++) { const a = i * Math.PI * 2 / 5, x = Math.cos(a) * cap / 2, z = Math.sin(a) * cap / 2;
    KONIK(g, [x, .065, z], [x * .12, .1, z * .12], .035, .025, .05, .035, c, .35); C(g, .012, .012, .02, x, .06, z, R.siyah, .5, 0, 12);
    for (const s of [-1, 1]) { const t = C(g, .025, .025, .014, 0, 0, 0, R.siyah, .45, 0, 24); t.rotation.z = Math.PI / 2; t.position.set(x + s * .011 * Math.cos(a + Math.PI / 2), .026, z + s * .011 * Math.sin(a + Math.PI / 2)); t.rotation.y = -a; }
    const gb = C(g, .012, .012, .03, x, .026, z, 0x2a2a2a, .4, .3, 16); gb.rotation.z = Math.PI / 2; gb.rotation.y = -a; } };

// Yuvarlatılmış kutu: plan köşe yarıçapı r, kenarlarda bv yumuşatma (ExtrudeGeometry); merkez (x,y,z)
const RB = (g, w, h, d, x, y, z, c, r = .01, ro = .55, me = 0, bv = .002) => { const hx = w / 2 - bv, hz = d / 2 - bv, k = Math.max(.0005, Math.min(r - bv, hx - .0005, hz - .0005)), s = new THREE.Shape();
  s.moveTo(-hx + k, -hz); s.lineTo(hx - k, -hz); s.quadraticCurveTo(hx, -hz, hx, -hz + k); s.lineTo(hx, hz - k); s.quadraticCurveTo(hx, hz, hx - k, hz); s.lineTo(-hx + k, hz); s.quadraticCurveTo(-hx, hz, -hx, hz - k); s.lineTo(-hx, -hz + k); s.quadraticCurveTo(-hx, -hz, -hx + k, -hz);
  const geo = new THREE.ExtrudeGeometry(s, {depth: Math.max(.0005, h - 2 * bv), bevelEnabled: bv > 0, bevelThickness: bv, bevelSize: bv, bevelSegments: 2, curveSegments: 10});
  geo.rotateX(Math.PI / 2); geo.translate(0, (h - 2 * bv) / 2, 0); const o = new THREE.Mesh(geo, M(c, ro, me)); o.position.set(x, y, z); g.add(o); return o; };
// Ahşap tabla: alt yüzü y0; açık renkli çekirdek (kenar bandı) + üst/alt ceviz kaplama — üretici fotoğraflarındaki ince açık kenar çizgisi
const TABLA = (g, w, t, d, x, y0, z, c, r = .005) => { RB(g, w, t - .004, d, x, y0 + (t - .004) / 2, z, R.kenar, r, .5, 0, .001); RB(g, w - .002, .003, d - .002, x, y0 + t - .0015, z, c, r, .45, 0, .0005); RB(g, w - .002, .002, d - .002, x, y0 + .001, z, c, r, .5, 0, .0005); };
// Konik ayak: yuvarlak köşeli dikdörtgen kesit, a (taban, w0×d0) → b (üst, w1×d1); kenarlar yumuşak (masif ahşap ayak gibi)
const KONIK = (g, a, b, w0, d0, w1, d1, c, ro = .5) => { const A = new THREE.Vector3(...a), Bv = new THREE.Vector3(...b), L = A.distanceTo(Bv), r = Math.min(w0, d0) * .22, s = new THREE.Shape(), hx = w0 / 2, hz = d0 / 2;
  s.moveTo(-hx + r, -hz); s.lineTo(hx - r, -hz); s.quadraticCurveTo(hx, -hz, hx, -hz + r); s.lineTo(hx, hz - r); s.quadraticCurveTo(hx, hz, hx - r, hz); s.lineTo(-hx + r, hz); s.quadraticCurveTo(-hx, hz, -hx, hz - r); s.lineTo(-hx, -hz + r); s.quadraticCurveTo(-hx, -hz, -hx + r, -hz);
  const geo = new THREE.ExtrudeGeometry(s, {depth: L, bevelEnabled: false, curveSegments: 6, steps: 4}); geo.rotateX(-Math.PI / 2); geo.translate(0, -L / 2, 0);
  const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const t = (p.getY(i) + L / 2) / L; p.setX(i, p.getX(i) * (1 + (w1 / w0 - 1) * t)); p.setZ(i, p.getZ(i) * (1 + (d1 / d0 - 1) * t)); } geo.computeVertexNormals();
  const o = new THREE.Mesh(geo, M(c, ro)); o.position.copy(A).add(Bv).multiplyScalar(.5); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), Bv.clone().sub(A).normalize()); g.add(o); return o; };
// Torna kulp (topuz): rozet + boyun + yuvarlak baş; +z yönüne bakar
const TOPUZ = (g, x, y, z, c = R.antrasit) => { const pr = [[0, 0], [.014, 0], [.014, .002], [.006, .004], [.0045, .012], [.008, .015], [.011, .019], [.011, .023], [.008, .026], [0, .027]].map(([a, b]) => new THREE.Vector2(a, b));
  const o = new THREE.Mesh(new THREE.LatheGeometry(pr, 28), M(c, .3, .8)); o.rotation.x = Math.PI / 2; o.position.set(x, y, z); g.add(o); return o; };
// Bükülmüş boru (kolçak taşıyıcı vb.): noktalar arasından yumuşak eğri
const BORU = (g, pts, r, c, ro = .45, me = .2) => { const o = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(v => new THREE.Vector3(...v))), 24, r, 10), M(c, ro, me)); g.add(o); return o; };

export const URUN = {
  // Özel Metal · Box Dörtlü Workstation — 2600×1600 (yükseklik sayfada yok, 750 VARSAYIM). Fotoğraf: ceviz tabla açık kenar bandı, siyah kare profil O-çerçeve ayak (uçlarda ve ortada), koyu gri keçe ara panel yuvarlak uçlu
  box({w = 2.6, d = 1.6, h = .75} = {}) { const g = new THREE.Group(), t = .025, p = .04, ant = R.siyah;
    for (const sz of [-1, 1]) TABLA(g, w, t, d / 2 - .01, 0, h - t, sz * (d / 4 + .005), R.ceviz, .004);
    for (const x of [-w / 2 + .05, 0, w / 2 - .05]) { const dd = d - .12;   // O-çerçeve: iki dikme + alt ve üst kiriş (40×40 kare profil)
      for (const sz of [-1, 1]) RB(g, p, h - t - .01, p, x, (h - t) / 2 + .005, sz * (dd / 2 - p / 2), ant, .004, .45, .4);
      RB(g, p, p, dd, x, p / 2 + .008, 0, ant, .004, .45, .4); RB(g, p, p, dd, x, h - t - p / 2, 0, ant, .004, .45, .4);
      for (const sz of [-1, 1]) RB(g, p + .004, .008, p + .004, x, .004, sz * (dd / 2 - p / 2), 0x111111, .002, .6); }
    RB(g, w - .15, .03, .03, 0, h - t - .05, 0, ant, .004, .45, .4);
    RB(g, w - .4, .06, .22, 0, h - t - .09, 0, ant, .005, .6, .2);   // kablo kanalı
    for (const sx of [-1, 1]) { const pw = w / 2 - .12, ph = .38, s = new THREE.Shape(), r = .06; s.moveTo(-pw / 2 + r, 0); s.lineTo(pw / 2 - r, 0); s.quadraticCurveTo(pw / 2, 0, pw / 2, r); s.lineTo(pw / 2, ph - .12); s.quadraticCurveTo(pw / 2, ph, pw / 2 - .12, ph); s.lineTo(-pw / 2 + .12, ph); s.quadraticCurveTo(-pw / 2, ph, -pw / 2, ph - .12); s.lineTo(-pw / 2, r); s.quadraticCurveTo(-pw / 2, 0, -pw / 2 + r, 0);
      const pg = new THREE.ExtrudeGeometry(s, {depth: .016, bevelEnabled: true, bevelThickness: .004, bevelSize: .004, bevelSegments: 2, curveSegments: 12}); pg.translate(0, 0, -.008);
      const pn = new THREE.Mesh(pg, M(0x3b3d3f, .95)); pn.position.set(sx * w / 4, h + .02, 0); g.add(pn);
      for (const dx of [-1, 1]) RB(g, .03, .04, .05, sx * w / 4 + dx * (pw / 2 - .15), h + .02, 0, ant, .004, .4, .5); }
    return g; },
  // 1 · Koleksiyon Partita A0814K — 1400×800×740; açık tabla, çapraz ceviz ayak, delikli siyah ön panel
  partita({w = 1.4, d = .8, h = .74} = {}) { const g = new THREE.Group(); B(g, w, .025, d, 0, h - .0125, 0, R.partita, .45);
    for (const s of [-1, 1]) for (const z of [-d / 2 + .1, d / 2 - .1]) { const x0 = s * (w / 2 - .06), x1 = s * (w / 2 - .36);
      CUBUK(g, [x0, 0, z], [x1, h - .025, z], .05, .04, R.ceviz); CUBUK(g, [x1, 0, z], [x0, h - .025, z], .05, .04, R.ceviz); }
    const p = B(g, w - .8, .22, .006, 0, h - .16, -d / 2 + .12, R.siyah, .5, .4);
    for (let i = 0; i < 14; i++) for (let j = 0; j < 4; j++) B(g, .012, .012, .002, -((w - .8) / 2) + .03 + i * ((w - .86) / 13), h - .245 + j * .05, -d / 2 + .124, 0x888888);
    return g; },
  // 2 · Koleksiyon Tola müdür koltuğu — 697×682×1104; koyu deri, kavisli orta-yüksek sırt, alüminyum yıldız ayak
  tola({w = .697, d = .682, h = 1.104} = {}) { const g = new THREE.Group(); YILDIZ(g, .66, R.krom, .9);
    B(g, .5, .08, .48, 0, .47, .02, R.deri, .6); B(g, .5, .05, .45, 0, .425, .02, R.siyah);
    const s = new THREE.Mesh(new THREE.CylinderGeometry(.33, .33, h - .55, 32, 1, true, -.75, 1.5), M(R.deri, .6)); s.material.side = THREE.DoubleSide;
    s.scale.set(1, 1, .45); s.position.set(0, .55 + (h - .55) / 2, .05); s.rotation.y = Math.PI; g.add(s);
    for (const x of [-w / 2 + .05, w / 2 - .05]) { B(g, .04, .03, .32, x, .7, .03, R.deri); CUBUK(g, [x, .45, -.05], [x, .7, -.08], .03, .03, R.krom, .25, .9); CUBUK(g, [x, .45, .12], [x, .7, .15], .03, .03, R.krom, .25, .9); }
    return g; },
  // 3 · Koleksiyon Doffice 421/422 — 800×400×1432; iki kapaklı, üstte taşan tabla, iki küçük topuz kulp + silindir kilit, 4 ayarlı ayak (renk: sandy grey)
  doffice({w = .8, d = .4, h = 1.432} = {}) { const g = new THREE.Group(), ay = .012, gv = h - ay - .02;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) C(g, .012, .014, ay, sx * (w / 2 - .04), ay / 2, sz * (d / 2 - .05), R.siyah, .5, 0, 16);
    RB(g, w - .01, gv, d - .025, 0, ay + gv / 2, -.0125, R.sandy, .003, .5);
    RB(g, w, .02, d, 0, h - .01, 0, R.sandy, .003, .45);
    for (const s of [-1, 1]) { RB(g, w / 2 - .007, gv - .006, .018, s * (w / 4 - .0005), ay + gv / 2, d / 2 - .016, R.sandy, .002, .45);
      TOPUZ(g, s * .035, ay + gv * .46, d / 2 - .007); }
    const kl = C(g, .01, .01, .006, .035, ay + gv * .53, d / 2 - .004, R.krom, .25, .9, 24); kl.rotation.x = Math.PI / 2; B(g, .0025, .009, .002, .035, ay + gv * .53, d / 2 + .0, 0x111111);   // silindir kilit + anahtar yuvası
    return g; },
  // 4 · Koleksiyon Alona — kanepe 2005×832×794, tekli 1002×829×794; kolçaksız modüler blok, ahşap baza, kapitone
  alona({w = 2.005, d = .832, h = .794, modul} = {}) { const g = new THREE.Group(), n = modul || Math.round(w), mw = w / n;
    B(g, w, .06, d, 0, .03, 0, R.dis, .5);
    for (let i = 0; i < n; i++) { const x = -w / 2 + mw / 2 + i * mw;
      B(g, mw - .006, .36, d, x, .06 + .18, 0, R.boucle, .95); B(g, mw - .006, h - .42, .22, x, .42 + (h - .42) / 2, -d / 2 + .11, R.boucle, .95);
      B(g, mw - .2, .004, d - .1, x, .421, .03, 0xc9c0b2, .95); }
    return g; },
  // 4 · Koleksiyon Laluce sehpa CTL68X68V / CTL140X90V — 680×680×400; kalın pahlı tabla, dışa açılı yassı konik ahşap ayak (fotoğraf)
  laluce({w = 1.4, d = .9, h = .4} = {}) { const g = new THREE.Group(), t = .045;
    RB(g, w, t, d, 0, h - t / 2, 0, R.mermer, .008, .4, 0, .012);
    const ix = Math.min(.14, w * .14), iz = Math.min(.12, d * .16);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) { KONIK(g, [sx * (w / 2 - ix + .03), 0, sz * (d / 2 - iz + .015)], [sx * (w / 2 - ix), h - t - .015, sz * (d / 2 - iz)], .05, .032, .06, .04, R.mermer); RB(g, .085, .015, .06, sx * (w / 2 - ix), h - t - .0075, sz * (d / 2 - iz), R.mermer, .005, .5); }
    return g; },
  // 5 / 8 · Koleksiyon Convivium — TM240 2400×1100×750, TM130Y Ø1290×750; ince ceviz tabla (açık kenar), uçlardan içeride dışa açılı konik masif ayak, siyah kablo kanalı
  convivium({w = 2.4, d = 1.1, h = .75, cap} = {}) { const g = new THREE.Group(), t = .025;
    if (cap) { C(g, cap / 2, cap / 2, t, 0, h - t / 2, 0, R.ceviz, .45, 0, 64); C(g, cap / 2 - .25, cap / 2 - .25, .05, 0, h - .055, 0, R.siyah, .5, .3, 48);
      for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2, r0 = cap / 2 - .27, r1 = cap / 2 - .14; KONIK(g, [Math.cos(a) * r1, 0, Math.sin(a) * r1], [Math.cos(a) * r0, h - t, Math.sin(a) * r0], .045, .035, .07, .05, R.ceviz); } }
    else { TABLA(g, w, t, d, 0, h - t, 0, R.ceviz, .02);
      RB(g, w - .9, .05, .28, 0, h - t - .035, 0, R.siyah, .004, .6, .2);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) { KONIK(g, [sx * (w / 2 - .12), 0, sz * (d / 2 - .1)], [sx * (w / 2 - .24), h - t - .02, sz * (d / 2 - .14)], .05, .04, .075, .055, R.ceviz); RB(g, .13, .022, .09, sx * (w / 2 - .25), h - t - .011, sz * (d / 2 - .145), R.ceviz2, .006, .5); }
      RB(g, w - .7, .022, .04, 0, h - t - .011, 0, R.antrasit, .004, .4, .5); }   // ayak takozları + orta kayıt
    return g; },
  // 5 / 9 · Koleksiyon Samba AA chair — 615×576×765 (H470) / 715 (H420); sarmal sırt, bukle kumaş, dişbudak ayak
  samba({w = .615, d = .576, h = .765, oturma = .47} = {}) { const g = new THREE.Group(), y0 = oturma - .13, rx = w / 2 - .02, rz = d / 2 - .02;
    // Ayaklar: 4 masif dişbudak, hafif açılı; altta çapraz (X) bağlantı — üretici fotoğrafındaki gibi
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) CUBUK(g, [sx * (w / 2 - .07), 0, sz * (d / 2 - .07)], [sx * .17, y0, sz * .15], .028, .028, R.dis);
    CUBUK(g, [-.17, y0 - .03, -.15], [.17, y0 - .03, .15], .018, .018, R.dis); CUBUK(g, [.17, y0 - .03, -.15], [-.17, y0 - .03, .15], .018, .018, R.dis);
    // Oturak: kalın, yuvarlak kenarlı minder
    const ot = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, .13, 48), M(R.boucle, .95)); ot.scale.set(rx, 1, rz); ot.position.set(0, y0 + .07, .02); g.add(ot);
    const ke = new THREE.Mesh(new THREE.TorusGeometry(1, .065 / rx, 12, 48), M(R.boucle, .95)); ke.rotation.x = Math.PI / 2; ke.scale.set(rx - .01, rz - .01, rx); ke.position.set(0, y0 + .07, .02); g.add(ke);
    // Sırt: arkada yüksek, kollara doğru alçalan yumuşak tek parça kabuk (yatay ortadan hafif dikiş)
    const yuk = h - y0 - .14, sh = new THREE.Shape(); sh.moveTo(-1, 0); sh.lineTo(1, 0); sh.lineTo(1, .45); sh.quadraticCurveTo(.95, 1, 0, 1); sh.quadraticCurveTo(-.95, 1, -1, .45); sh.closePath();
    const pts = [], seg = 40, a0 = Math.PI * .22, a1 = Math.PI * 1.78;
    const kab = new THREE.Group(); g.add(kab);
    for (let i = 0; i < seg; i++) { const a = a0 + (a1 - a0) * (i + .5) / seg, t = Math.abs((a - Math.PI) / (Math.PI - a0)), hh = yuk * (1 - .55 * Math.pow(t, 1.6));
      const p = new THREE.Mesh(new THREE.CapsuleGeometry(.055, Math.max(.01, hh - .11), 6, 12), M(R.boucle, .95)); p.position.set(Math.sin(a) * (rx - .03), y0 + .14 + hh / 2, Math.cos(a) * (rz - .03) + .02); kab.add(p); }
    return g; },
  // 8 · Koleksiyon Anitta toplantı (alçak sırt) — 697×689×935; koyu deri, krom yıldız ayak
  anitta({w = .697, d = .689, h = .935} = {}) { const g = new THREE.Group(); YILDIZ(g, .64, R.krom, .9);
    B(g, .52, .09, .5, 0, .47, .02, R.deri, .6); B(g, .52, h - .52, .09, 0, .52 + (h - .52) / 2, -.2, R.deri, .6);
    for (const x of [-w / 2 + .06, w / 2 - .06]) { B(g, .05, .035, .34, x, .67, .02, R.deri); CUBUK(g, [x, .44, -.12], [x, .67, -.1], .035, .03, R.krom, .25, .9); }
    return g; },
  // 6 · Ersa Meliades yönetici, kesonlu (F240L) — 2400×1100×740; ceviz K1011 (açık kenar bandı), Λ ahşap ayak + ince metal gergi, gömme ceviz ön panel, yuvarlak köşeli siyah keson (fotoğraf)
  meliades({w = 2.4, d = 1.1, h = .74, keson = .5} = {}) { const g = new THREE.Group(), t = .025, ust = w - keson * .7;
    TABLA(g, ust, t, d, -w / 2 + ust / 2, h - t, 0, R.ceviz, .006);
    const xa = -w / 2 + .13; for (const s of [-1, 1]) KONIK(g, [xa + s * .12, 0, 0], [xa + s * .025, h - t, 0], .03, .045, .03, .06, R.ceviz);
    RB(g, .1, .03, .12, xa, h - t - .015, 0, R.antrasit, .004, .4, .5);
    for (const sz of [-1, 1]) CUBUK(g, [xa + .04, h - .22, 0], [xa + .95, h - t - .01, sz * (d / 2 - .18)], .008, .008, R.antrasit, .35, .7);
    const pw = w - keson - .42; RB(g, pw, .3, .018, xa + .13 + pw / 2, h - t - .17, -d / 2 + .13, R.ceviz, .003, .5);
    const kx = w / 2 - keson / 2, kh = h - t - .03;
    RB(g, keson - .04, .025, d - .14, kx, .0125, -.05, R.siyah, .02, .6);
    RB(g, keson, kh - .03, d - .1, kx, .025 + (kh - .03) / 2, -.05, R.siyah, .045, .5, .1);
    TABLA(g, keson + .015, .025, d - .085, kx, kh - .005, -.05, R.ceviz, .05);
    for (let i = 1; i < 3; i++) RB(g, keson - .06, .003, .003, kx, .025 + (kh - .03) * i / 3, -.05 + (d - .1) / 2 + .0005, 0x0d0d0d, .001, .7);   // çekmece derzleri (oturan tarafı)
    return g; },
  // 7 · Ersa Meliades konsol — 1800×500×740; siyah lake gövde yuvarlak uçlu, 4 kapak, açık kenarlı ceviz tabla, ceviz baza + gizli ayak (fotoğraf)
  konsol({w = 1.8, d = .5, h = .74} = {}) { const g = new THREE.Group(), r = .14;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) C(g, .015, .015, .015, sx * (w / 2 - .12), .0075, sz * (d / 2 - .1), R.siyah, .5, 0, 12);
    TABLA(g, w - .03, .012, d - .03, 0, .015, 0, R.ceviz, r - .015);
    RB(g, w - .02, h - .055, d - .02, 0, .027 + (h - .055) / 2, 0, R.siyah, r - .01, .5, .1);
    TABLA(g, w, .025, d, 0, h - .025, 0, R.ceviz, r);
    for (let i = 1; i < 4; i++) RB(g, .003, h - .075, .004, -w / 2 + i * w / 4, .03 + (h - .075) / 2, d / 2 - .0095, 0x0d0d0d, .001, .7);
    return g; },
  // 6 · Ersa Nexa yönetici koltuğu — 660×650×1250; koyu gri kumaş (London), yüksek ve üste doğru daralan sırt (yatay dikiş), siyah kolçak ve 5 kollu ayak (fotoğraf)
  nexa({w = .66, d = .65, h = 1.25} = {}) { const g = new THREE.Group(); YILDIZ(g, .66, R.siyah, .2);
    RB(g, .2, .06, .26, 0, .425, 0, R.siyah, .01, .5, .2);
    RB(g, .5, .085, .49, 0, .49, .03, R.file, .05, .95, 0, .025);
    const sy = .6, sh = h - sy, s = new THREE.Shape(), bw = .235, tw = .215, rr = .07; s.moveTo(-bw, 0); s.lineTo(bw, 0); s.lineTo(tw, sh - rr); s.quadraticCurveTo(tw, sh, tw - rr, sh); s.lineTo(-tw + rr, sh); s.quadraticCurveTo(-tw, sh, -tw, sh - rr); s.closePath();
    const sg = new THREE.ExtrudeGeometry(s, {depth: .045, bevelEnabled: true, bevelThickness: .02, bevelSize: .02, bevelSegments: 4, curveSegments: 12}); sg.translate(0, 0, -.0225);
    { const q = sg.attributes.position; for (let i = 0; i < q.count; i++) q.setZ(i, q.getZ(i) + .9 * q.getX(i) ** 2); sg.computeVertexNormals(); }   // sırt kavisi (oturana doğru sarar)
    const srt = new THREE.Mesh(sg, M(R.file, .95)); srt.position.set(0, sy, -.21); srt.rotation.x = -.1; g.add(srt);
    const dk = new THREE.Mesh(new THREE.BoxGeometry(.44, .004, .002), M(0x2a2c2f, .9)); dk.position.set(0, sh * .72, .043); srt.add(dk);
    CUBUK(g, [0, .45, -.18], [0, .7, -.25], .07, .025, R.siyah, .5);
    for (const sx of [-1, 1]) { const x = sx * (w / 2 - .06); RB(g, .075, .028, .26, x, .69, .02, R.siyah, .012, .6);
      BORU(g, [[sx * .18, .44, -.05], [sx * .25, .47, -.06], [x - sx * .005, .58, -.04], [x, .675, -.02]], .013, R.siyah); }
    return g; },
};
