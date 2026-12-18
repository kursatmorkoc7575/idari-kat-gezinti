// Gerçekçi render: ortam yansıması (PMREM), ahşap / kumaş / deri / lake / krom malzemeleri — renk koduna göre atanır.
import * as THREE from "./lib/three.module.min.js";
import {R} from "./urunler.js";

// Ortam: pencere tarafı parlak, tavanda lineer ışıklar olan sıcak bir oda (yansımalar ve dolaylı ışık için)
export function ortam(r, sahne, guc = .55) {
  const e = new THREE.Scene(), kut = new THREE.Mesh(new THREE.BoxGeometry(10, 4, 10), new THREE.MeshBasicMaterial({color: 0x8d8780, side: THREE.BackSide}));
  kut.position.y = 1.5; e.add(kut);
  const panel = (w, h, x, y, z, ry, rx, c, k) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({color: new THREE.Color(c).multiplyScalar(k)})); p.position.set(x, y, z); p.rotation.set(rx, ry, 0); e.add(p); };
  panel(9, 2.6, 0, 1.4, -4.9, 0, 0, 0xdfe9f2, 3.2);                 // cephe camı (gün ışığı)
  for (const x of [-2.5, 0, 2.5]) panel(.4, 6, x, 3.45, 0, 0, Math.PI / 2, 0xfff1dc, 4);   // tavan ışıkları
  panel(10, .6, 0, .1, 0, 0, -Math.PI / 2, 0xb59a7e, .6);            // sıcak zemin yansıması
  const pm = new THREE.PMREMGenerator(r), t = pm.fromScene(e, .02).texture; pm.dispose();
  sahne.environment = t; sahne.environmentIntensity = guc; return t;
}

const tuval = (w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); return c; };
const rnd = (a, b) => a + Math.random() * (b - a);
const doku = (c, renkli = true) => { const t = new THREE.CanvasTexture(c); if (renkli) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
// Ahşap damar (gri tonlu; malzeme rengiyle çarpılır)
const AHSAP = tuval(1024, 1024, (g, w, h) => { g.fillStyle = "#c8c8c8"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const y = rnd(0, h), a = rnd(.05, .22), k = rnd(150, 235); g.strokeStyle = `rgba(${k},${k},${k},${a})`; g.lineWidth = rnd(1, 6); g.beginPath(); g.moveTo(0, y);
    for (let x = 0; x <= w; x += 64) g.lineTo(x, y + Math.sin(x / rnd(90, 200) + i) * rnd(2, 10)); g.stroke(); }
  for (let i = 0; i < 6; i++) { const cx = rnd(0, w), cy = rnd(0, h); for (let r = 4; r < 60; r += 5) { g.strokeStyle = `rgba(110,110,110,${.12 - r / 600})`; g.beginPath(); g.ellipse(cx, cy, r * 3, r * .6, 0, 0, Math.PI * 2); g.stroke(); } } });
// Kumaş (bukle): ince ilmek dokusu
const KUMAS = tuval(512, 512, (g, w, h) => { g.fillStyle = "#d8d8d8"; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 26000; i++) { const k = rnd(170, 255); g.fillStyle = `rgba(${k},${k},${k},.55)`; g.beginPath(); g.arc(rnd(0, w), rnd(0, h), rnd(.6, 1.8), 0, Math.PI * 2); g.fill(); } });
// Deri: hafif gözenek
const DERI = tuval(512, 512, (g, w, h) => { g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { const k = rnd(100, 160); g.fillStyle = `rgba(${k},${k},${k},.6)`; g.fillRect(rnd(0, w), rnd(0, h), rnd(1, 3), rnd(1, 3)); } });
const T = {ahsap: doku(AHSAP), kumas: doku(KUMAS), kumasB: doku(KUMAS, false), deri: doku(DERI, false)};
// Ceviz kaplama (renkli): 2048×512 = 1,2 m × 0,3 m; kaplama yaprakları, akan damar, ince gözenek — malzeme rengi beyaza yakın tutulur
const CEVIZ = tuval(2048, 512, (g, w, h) => { const yap = 4, yh = h / yap;
  for (let k = 0; k < yap; k++) { const l = rnd(30, 37), hu = rnd(22, 28); g.fillStyle = `hsl(${hu},${rnd(34, 42)}%,${l}%)`; g.fillRect(0, k * yh, w, yh);
    for (let i = 0; i < 70; i++) { const y = k * yh + rnd(0, yh), a = rnd(.08, .35), koyu = Math.random() < .55, f = rnd(150, 420), A = rnd(3, 16), ph = rnd(0, 7);
      g.strokeStyle = koyu ? `hsla(${hu - 4},${rnd(35, 50)}%,${rnd(14, 22)}%,${a})` : `hsla(${hu + 4},${rnd(30, 45)}%,${rnd(44, 54)}%,${a * .7})`; g.lineWidth = rnd(.8, 5);
      g.beginPath(); for (let x = 0; x <= w; x += 16) { const yy = y + Math.sin(x / f + ph) * A + Math.sin(x / (f * .37) + ph * 2) * A * .3; x ? g.lineTo(x, yy) : g.moveTo(x, yy); } g.stroke(); }
    for (let i = 0; i < 3; i++) { const cx = rnd(0, w), cy = k * yh + rnd(.2, .8) * yh; for (let r = 3; r < 46; r += 3.5) { g.strokeStyle = `hsla(${hu - 6},45%,${rnd(14, 24)}%,${.22 - r / 260})`; g.lineWidth = rnd(.8, 2.2); g.beginPath(); g.ellipse(cx, cy, r * rnd(5, 8), r * .55, 0, 0, Math.PI * 2); g.stroke(); } }
    g.fillStyle = "rgba(20,10,5,.35)"; g.fillRect(0, k * yh, w, 1.2); }
  for (let i = 0; i < 26000; i++) { g.fillStyle = `rgba(25,12,6,${rnd(.15, .45)})`; g.fillRect(rnd(0, w), rnd(0, h), rnd(2, 7), rnd(.6, 1.3)); } });
const TC = {map: doku(CEVIZ), bump: doku(CEVIZ, false)};
const CEVIZLER = {[R.ceviz]: 0xffffff, [R.ceviz2]: 0xc9c2bc, [R.mermer]: 0xd2cbc8};   // taban ceviz; koyu ve füme cevizde ton

const AHSAPLAR = [R.ceviz, R.ceviz2, R.dis, R.mermer, 0xB08A64];
const KUMASLAR = [R.boucle, R.sandy, 0x8E8A82, R.file];
const boyut = g => { g.computeBoundingBox(); const s = g.boundingBox.getSize(new THREE.Vector3()); return s; };
export function iyilestir(kok) {
  kok.traverse(o => { if (!o.isMesh || !o.material?.color) return; const c = o.material.color.getHex(), eski = o.material;
    const kaynak = eski.color.getHex();
    const s = boyut(o.geometry), uz = Math.max(s.x, s.y, s.z);
    if (kaynak in CEVIZLER) { const t = TC.map.clone(), b = TC.bump.clone(), ext = o.geometry.type === "ExtrudeGeometry";
      const ru = ext ? 1 / 1.2 : Math.max(1, uz / 1.2), rv = ext ? 1 / .3 : 1; t.needsUpdate = b.needsUpdate = true; t.repeat.set(ru, rv); b.repeat.copy(t.repeat);
      if (!ext && s.y > s.x && s.y > s.z) t.rotation = b.rotation = Math.PI / 2;
      o.material = new THREE.MeshPhysicalMaterial({color: CEVIZLER[kaynak], map: t, bumpMap: b, bumpScale: .35, roughness: .48, clearcoat: .22, clearcoatRoughness: .45, sheen: .15, sheenRoughness: .6}); }
    else if (AHSAPLAR.includes(kaynak)) { const t = T.ahsap.clone(); t.needsUpdate = true; t.repeat.set(Math.max(1, uz / .9), 1);
      if (s.y > s.x && s.y > s.z) { t.rotation = Math.PI / 2; }
      o.material = new THREE.MeshPhysicalMaterial({color: eski.color, map: t, roughness: .42, clearcoat: .35, clearcoatRoughness: .35}); }
    else if (KUMASLAR.includes(kaynak)) { const t = T.kumas.clone(), b = T.kumasB.clone(); t.needsUpdate = b.needsUpdate = true; t.repeat.set(uz / .25, uz / .25); b.repeat.copy(t.repeat);
      o.material = new THREE.MeshPhysicalMaterial({color: eski.color, map: t, bumpMap: b, bumpScale: 1.2, roughness: 1, sheen: 1, sheenRoughness: .8, sheenColor: new THREE.Color(0xffffff).multiplyScalar(.35)}); }
    else if (kaynak === R.deri) { const b = T.deri.clone(); b.needsUpdate = true; b.repeat.set(4, 4);
      o.material = new THREE.MeshPhysicalMaterial({color: eski.color, bumpMap: b, bumpScale: .6, roughness: .5, clearcoat: .25, clearcoatRoughness: .5}); }
    else if (kaynak === R.krom) o.material = new THREE.MeshStandardMaterial({color: 0xe8e8e8, metalness: 1, roughness: .12});
    else if (kaynak === R.siyah && eski.roughness === .5 && eski.metalness === .1) o.material = new THREE.MeshPhysicalMaterial({color: 0x121212, roughness: .3, clearcoat: .8, clearcoatRoughness: .18});   // lake (konsol, keson)
    else if (kaynak === R.siyah && eski.roughness < .5) o.material = new THREE.MeshPhysicalMaterial({color: eski.color, roughness: .35, metalness: .3, clearcoat: .4});
    else if (kaynak === R.siyah || kaynak === R.antrasit) o.material = new THREE.MeshPhysicalMaterial({color: eski.color, roughness: .55, clearcoat: .2});
    o.castShadow = o.receiveShadow = true; });
  return kok;
}
