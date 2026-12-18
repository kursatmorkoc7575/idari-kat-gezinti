// Ürün kataloğu: ad, marka/model, üretici ölçüsü (mm), ürün sayfası, üreticinin fotoğrafları (sayfadan bağlantı)
const K = "https://pim.koleksiyon.com.tr/static/content/", E = "https://ersamobilya.fra1.cdn.digitaloceanspaces.com/wp-content/uploads/";
const KOL = "https://www.koleksiyondesign.com/en/products/";
const alonaF = [K + "25-04/25/alona_persptktif.jpg", K + "25-04/25/alona_yan-gorunus.jpg"], sambaF = [K + "25-09/10/samba_on-gorunus-1757499284.jpg", K + "25-09/10/samba_yan_gorunus-1757499286.jpg"];
const OM = "https://www.ozelmetal.com.tr/uploads/urunler/box-dortlu-workstation-masa-";
export const KATALOG = {
  box: {ad: "Workstation (4 kişilik)", marka: "Özel Metal · Box Dörtlü Workstation", olcu: "2600 × 1600 × 750 (yükseklik sayfada yok, varsayım)", url: "https://www.ozelmetal.com.tr/ofis-mobilyasi/workstation-masalari/box-dortlu-workstation-masa/",
    foto: [OM + "63170d0d9ec25.webp", OM + "65d762276438c.webp", OM + "63170d0db7b96.webp", OM + "63170d0dd2454.webp"]},
  bk01ck: {ad: "Çiftli koltuk", marka: "VİVİN · BK01_01_CK (bekleme koltuğu)", olcu: "1374 × 703 × 741 (modelden)", url: "", foto: ["cikti/bk01ck.jpg"]},
  bk03ck: {ad: "Çiftli koltuk (kiremit)", marka: "VİVİN · BK01_03_CK (bekleme koltuğu)", olcu: "1374 × 703 × 741 (modelden)", url: "", foto: ["cikti/bk03ck.jpg"]},
  bk03tk: {ad: "Tekli koltuk (kiremit)", marka: "VİVİN · BK01_03_TK (bekleme koltuğu)", olcu: "804 × 711 × 742 (modelden)", url: "", foto: ["cikti/bk03tk.jpg"]},
  bk01tk: {ad: "Tekli koltuk", marka: "VİVİN · BK01_01_TK (bekleme koltuğu)", olcu: "804 × 711 × 742 (modelden)", url: "", foto: ["cikti/bk01tk.jpg"]},
  cs01: {ad: "Çalışma sandalyesi", marka: "Nurus · CS01 (VİVİN modeli)", olcu: "705 × 1144 × 964 (modelden)", url: "", foto: ["cikti/cs01.jpg"]},
  cs01ss: {ad: "Toplantı sandalyesi", marka: "Nurus · CS01_SS (VİVİN modeli)", olcu: "705 × 1144 × 964 (modelden)", url: "", foto: ["cikti/cs01ss.jpg"]},
  meliades: {ad: "Makam masası, kesonlu (etajer)", marka: "Ersa · Meliades Yönetici F240L", olcu: "2400 × 1100 × 740", url: "https://www.ersamobilya.com/urun/meliades-yonetici/",
    foto: [E + "2024/01/Meliades-Yonetici-Masasi-Ersa-Mobilya-01-768x768.jpg", E + "2024/06/ersa-_0005_MELIADES-R1-A220x110N-K1011-MT7024_1-768x768.jpg", E + "2024/06/ersa-_0006_MELIADES-R1-A220N-K1011-MT7024_3-768x768.jpg"]},
  konsol: {ad: "Sandalye arkası konsol", marka: "Ersa · Meliades Konsol", olcu: "1800 × 500 × 740", url: "https://www.ersamobilya.com/urun/meliades-konsol/", foto: [E + "2024/01/Meliades-Konsol-Ersa-Mobilya-1-768x768.jpg"]},
  nexa: {ad: "Makam koltuğu", marka: "Ersa · Nexa", olcu: "660 × 650 × 1250", url: "https://www.ersamobilya.com/urun/nexa-yonetici-koltugu/", foto: [E + "2024/06/ersa-_0003_NEXA-R0-B-KLT-5YAT-D-DarkGreyLONDON_1-768x768.jpg"]},
  alona160: {ad: "Koltuk takımı — ikili", marka: "Koleksiyon · Alona 160 Middle Armchair", olcu: "1600 × 832 × 794", url: KOL + "seating/sofas/alona-sofas/", foto: alonaF},
  laluce68: {ad: "Yan sehpa", marka: "Koleksiyon · Laluce CTL68X68V", olcu: "680 × 680 × 400", url: KOL + "tables/coffee-tables/laluce-coffee-tables/", foto: [K + "25-04/08/laluce_perspektif_r01.jpg"]},
  conv130: {ad: "Yuvarlak toplantı masası", marka: "Koleksiyon · Convivium TM130Y", olcu: "Ø1290 × 750", url: KOL + "tables/meeting-tables/convivium-conference-tables/", foto: [K + "25-03/25/convivium_perspektif.jpg"]},
  samba470: {ad: "Toplantı sandalyesi (makam)", marka: "Koleksiyon · Samba AA Chair H:470", olcu: "615 × 576 × 765", url: KOL + "seating/lounge-chairs/samba-lounge-chairs/", foto: sambaF},
  partita: {ad: "Workstation", marka: "Koleksiyon · Partita A0814K", olcu: "1400 × 800 × 740", url: KOL + "tables/desks-benches/partita-desks-benches/", foto: [K + "25-03/24/partita_perspektif.jpg", K + "25-03/24/partita_on-gorunus.jpg"]},
  tola: {ad: "Çalışma sandalyesi", marka: "Koleksiyon · Tola", olcu: "697 × 682 × 1104", url: KOL + "seating/swivel-chairs/tola-swivel-chairs/", foto: [K + "25-03/12/tola_perspektif.jpg"]},
  doffice: {ad: "Özlük dosya dolabı (göğüs hizası)", marka: "Koleksiyon · Doffice 421/422", olcu: "800 × 400 × 1432", url: KOL + "storage/cabinet-credenzas/doffice-cabinet-credenzas/", foto: [K + "25-04/18/doffice_11_perspektif.jpg"]},
  conv240: {ad: "Toplantı masası (6–8 kişilik)", marka: "Koleksiyon · Convivium TM240", olcu: "2400 × 1100 × 750", url: KOL + "tables/meeting-tables/convivium-conference-tables/", foto: [K + "25-03/25/convivium_perspektif.jpg"]},
  anitta: {ad: "Toplantı sandalyesi", marka: "Koleksiyon · Anitta", olcu: "697 × 689 × 935", url: KOL + "seating/swivel-chairs/anitta-swivel-chairs/", foto: [K + "26-06/25/anitta_03-perspektif.png"]},
  samba420: {ad: "Bekleme tekli koltuğu", marka: "Koleksiyon · Samba AA Chair H:420", olcu: "615 × 576 × 715", url: KOL + "seating/lounge-chairs/samba-lounge-chairs/", foto: sambaF},
};
