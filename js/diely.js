// Súčiastky, ich tvar na doske, vrstvy a spoje. Súradnice sú kolíky dosky, x = 0 až 9, y = 0 až 6.
const SIRKA = 10, VYSKA = 7, MAX_VRSTIEV = 6;
const U_BAT = 3.2, R_BAT = 2; // dve čerstvé tužkové batérie v sérii a ich vnútorný odpor
const dva = { piny: [[0, 0], [2, 0]], telo: [[0, 0], [1, 0], [2, 0]] };
const tri = { piny: [[0, 0], [2, 0], [1, 1]], telo: [[0, 0], [1, 0], [2, 0], [1, 1]] };
const rez = r => (p, n) => [{ t: 'R', a: n[0], b: n[1], r }];
const kond = c => (p, n) => [{ t: 'C', a: n[0], b: n[1], c }];
const spin = (p, n) => [{ t: 'S', a: n[0], b: n[1], r: () => p.zap ? .05 : 1e9 }];
const tranz = pnp => (p, n) => [{ t: 'Q', c: n[0], e: n[1], b: n[2], bf: 200, pnp }];
// Čip so zvukom: medzi OUT a − dáva napätie u(t), ale len keď má napájanie
const cip = (p, n, O) => [{ t: 'R', a: n[0], b: n[1], r: 5e3 }, { t: 'V', a: n[2], b: n[1], r: 100, u: t => p.nap > 2 ? p.nap * (O.cipU ?? (NAPEVY[p.k](t) ? .5 : 0)) : 0 }];
const OHM = 'Ω';
const DIELY = {
  B1: { nazov: 'Batéria 3 V', skr: 'B1', skup: 'zdroj', ks: 2, rot: 1, ...dva, farba: '#2b2a28', popis: 'Dva články 1,5 V v sérii. Kolík + je zdroj kladného napätia.', prvky: (p, n) => [{ t: 'V', a: n[0], b: n[1], u: U_BAT, r: R_BAT }] },
  S1: { nazov: 'Vypínač', skr: 'S1', skup: 'zdroj', ks: 2, ...dva, farba: '#2f6844', znak: 'S', popis: 'Ťuknutím ho zapneš alebo vypneš a tak zostane.', prvky: spin },
  S2: { nazov: 'Tlačidlo', skr: 'S2', skup: 'zdroj', ks: 2, ...dva, farba: '#2f6844', znak: 'T', popis: 'Vedie, len kým ho držíš.', prvky: spin },
  L1: { nazov: 'Žiarovka', skr: 'L1', skup: 'svetlo', ks: 2, ...dva, farba: '#8a6414', znak: 'L', popis: 'Vlákno sa prúdom rozžeraví. Na polarite nezáleží.', prvky: rez(10) }, // shortcut: stály odpor teplého vlákna, zmeniť pri cvičení so studeným vláknom
  D1: { nazov: 'LED červená', skr: 'D1', skup: 'svetlo', ks: 3, ...dva, farba: '#a3202f', znak: 'D', led: '#ff4d63', Imax: .06, popis: 'Svieti len od anódy (+) ku katóde. Drží asi 1,8 V a potrebuje rezistor.', prvky: (p, n) => [{ t: 'D', a: n[0], b: n[1], is: 7.7e-18, vt: .0517 }] },
  D2: { nazov: 'LED zelená', skr: 'D2', skup: 'svetlo', ks: 3, ...dva, farba: '#2c6b2f', znak: 'D', led: '#5dff74', Imax: .06, popis: 'Ako červená, drží však asi 2,1 V.', prvky: (p, n) => [{ t: 'D', a: n[0], b: n[1], is: 2.3e-20, vt: .0517 }] },
  M1: { nazov: 'Motor s vrtuľou', skr: 'M1', skup: 'svetlo', ks: 1, ...dva, farba: '#3d4a52', znak: 'M', popis: 'Pri opačnej polarite sa točí naopak.', prvky: rez(30) },
  SP: { nazov: 'Reproduktor', skr: 'SP', skup: 'zvuk', ks: 1, ...dva, farba: '#1f6670', znak: 'Z', popis: 'Hrá cez reproduktor tvojho zariadenia. Znie len striedavý prúd.', prvky: rez(8) },
  X1: { nazov: 'Mikrofón', skr: 'X1', skup: 'zvuk', ks: 1, ...dva, farba: '#1f6670', znak: 'X', popis: 'V tichu má 10 kΩ, hlukom jeho odpor klesá. Počúva mikrofón tvojho zariadenia.', prvky: (p, n, O) => [{ t: 'S', a: n[0], b: n[1], r: () => odporMik(O.hlas) }] },
  RP: { nazov: 'Fotorezistor', skr: 'RP', skup: 'snimac', ks: 1, ...dva, farba: '#5c3a72', znak: 'P', popis: 'V tme 50 kΩ, na svetle 200 Ω. Svetlo meria kamera tvojho zariadenia.', prvky: (p, n, O) => [{ t: 'S', a: n[0], b: n[1], r: () => odporSvetla(O.svetlo) }] },
  R1: { nazov: 'Rezistor 100 Ω', skr: 'R1 100 Ω', skup: 'odpor', ks: 2, ...dva, farba: '#99441c', znak: 'R', popis: 'Chráni LED pred veľkým prúdom.', prvky: rez(100) },
  R2: { nazov: 'Rezistor 1 kΩ', skr: 'R2 1 kΩ', skup: 'odpor', ks: 2, ...dva, farba: '#99441c', znak: 'R', popis: 'Desaťkrát väčší odpor než R1.', prvky: rez(1e3) },
  R3: { nazov: 'Rezistor 5,1 kΩ', skr: 'R3 5,1 kΩ', skup: 'odpor', ks: 2, ...dva, farba: '#99441c', znak: 'R', popis: '', prvky: rez(5100) },
  R4: { nazov: 'Rezistor 10 kΩ', skr: 'R4 10 kΩ', skup: 'odpor', ks: 2, ...dva, farba: '#99441c', znak: 'R', popis: '', prvky: rez(1e4) },
  R5: { nazov: 'Rezistor 100 kΩ', skr: 'R5 100 kΩ', skup: 'odpor', ks: 2, ...dva, farba: '#99441c', znak: 'R', popis: 'Na malé prúdy, napríklad do bázy tranzistora.', prvky: rez(1e5) },
  RV: { nazov: 'Potenciometer 50 kΩ', skr: 'RV', skup: 'odpor', ks: 1, ...tri, farba: '#7a5a16', znak: 'V', popis: 'Kolík v strede je jazdec. Posúva sa posuvníkom pod doskou.', prvky: (p, n) => { const f = () => { const h = p.h ?? .5; return h < .5 ? 2 * h * h : 1 - 2 * (1 - h) ** 2; }; return [{ t: 'S', a: n[0], b: n[2], r: () => 1 + 5e4 * f() }, { t: 'S', a: n[2], b: n[1], r: () => 1 + 5e4 * (1 - f()) }]; } }, // priebeh do S dovolí pri oboch koncoch jemne nastaviť malé odpory
  C2: { nazov: 'Kondenzátor 0,1 µF', skr: 'C2 0,1 µF', skup: 'kond', ks: 1, ...dva, farba: '#25507e', znak: 'C', popis: 'Malý, vhodný do obvodov s tónom.', prvky: kond(1e-7) },
  C3: { nazov: 'Kondenzátor 10 µF', skr: 'C3 10 µF', skup: 'kond', ks: 1, ...dva, farba: '#25507e', znak: 'E', popis: 'Elektrolytický, + patrí ku kladnej strane.', prvky: kond(1e-5) },
  C4: { nazov: 'Kondenzátor 100 µF', skr: 'C4 100 µF', skup: 'kond', ks: 1, ...dva, farba: '#25507e', znak: 'E', popis: 'Elektrolytický, + patrí ku kladnej strane.', prvky: kond(1e-4) },
  C5: { nazov: 'Kondenzátor 470 µF', skr: 'C5 470 µF', skup: 'kond', ks: 1, ...dva, farba: '#25507e', znak: 'E', popis: 'Elektrolytický, + patrí ku kladnej strane.', prvky: kond(4.7e-4) },
  D3: { nazov: 'Dióda', skr: 'D3', skup: 'polo', ks: 2, ...dva, farba: '#3a3f46', znak: 'D', popis: 'Prepúšťa prúd jedným smerom, stojí ju to asi 0,7 V.', prvky: (p, n) => [{ t: 'D', a: n[0], b: n[1], is: 1e-14, vt: UTB }] },
  Q2: { nazov: 'Tranzistor NPN', skr: 'Q2 NPN', skup: 'polo', ks: 2, ...tri, farba: '#3a3f46', znak: 'N', popy: ['C', 'E', 'B'], popis: 'Malý prúd do bázy B spustí veľký prúd z C do E.', prvky: tranz(false) },
  Q1: { nazov: 'Tranzistor PNP', skr: 'Q1 PNP', skup: 'polo', ks: 2, ...tri, farba: '#3a3f46', znak: 'O', popy: ['C', 'E', 'B'], popis: 'Zrkadlo NPN: otvorí sa, keď je báza zápornejšia než E.', prvky: tranz(true) },
  Q3: { nazov: 'Tyristor', skr: 'Q3 SCR', skup: 'polo', ks: 1, ...tri, farba: '#3a3f46', znak: 'Y', popy: ['A', 'K', 'G'], popis: 'Impulz na G ho zopne a vedie ďalej, kým prúd neprerušíš.', prvky: (p, n) => [{ t: 'T', a: n[0], k: n[1], g: n[2], ig: 2e-4, ih: 2e-3 }] },
  U3: { nazov: 'Časovač 555', skr: '555', skup: 'cip', ks: 1, farba: '#23262b', znak: 'I', piny: [[0, 2], [1, 2], [2, 2], [3, 2], [3, 0], [2, 0], [1, 0], [0, 0]], telo: [0, 1, 2].flatMap(y => [0, 1, 2, 3].map(x => [x, y])), popy: ['1 −', '2', '3', '4', '5', '6', '7', '8 +'], popis: 'Bliká, píska, odmeriava čas. 1 je −, 8 je +, 3 je výstup, 4 nechaj na +.', prvky: (p, n) => [{ t: 'N', g: n[0], tr: n[1], o: n[2], r: n[3], c: n[4], h: n[5], d: n[6], v: n[7] }] },
  U1: { nazov: 'Hudobný čip', skr: 'U1', skup: 'cip', ks: 1, ...tri, farba: '#23262b', znak: 'H', popy: ['+', '−', 'OUT'], popis: 'Hrá melódiu na výstupe OUT. Výstup je slabý, reproduktor treba budiť tranzistorom.', prvky: cip },
  U2: { nazov: 'Čip siréna', skr: 'U2', skup: 'cip', ks: 1, ...tri, farba: '#23262b', znak: 'A', popy: ['+', '−', 'OUT'], popis: 'Dvojtónová siréna na výstupe OUT.', prvky: cip },
  G20: { nazov: 'Grafit 20 mm', skr: 'A 20 mm', skup: 'grafit', ks: 1, ...dva, farba: '#4a4a4a', znak: 'G', popis: 'Pásik ceruzkou 20 × 10 mm.', prvky: rez(2e3) },
  G40: { nazov: 'Grafit 40 mm', skr: 'B 40 mm', skup: 'grafit', ks: 1, ...dva, farba: '#4a4a4a', znak: 'G', popis: 'Pásik ceruzkou 40 × 10 mm.', prvky: rez(4e3) },
  G80: { nazov: 'Grafit 80 mm', skr: 'C 80 mm', skup: 'grafit', ks: 1, ...dva, farba: '#4a4a4a', znak: 'G', popis: 'Pásik ceruzkou 80 × 10 mm.', prvky: rez(8e3) },
  MM: { nazov: 'Multimeter', skr: 'M', skup: 'kabel', ks: 2, kabel: true, popis: 'Dva hroty, prvý je červený (+). Napätie meraj paralelne, prúd v sérii.', prvky: (p, n) => [p.rez == 'Ω' ? { t: 'V', a: n[0], b: n[1], u: .5, r: 1e3 } : { t: 'R', a: n[0], b: n[1], r: p.rez == 'mA' ? 1 : 1e7 }] },
  K: { nazov: 'Kábel', skr: '', skup: 'kabel', ks: 8, kabel: true, popis: 'Ohybný vodič. Spojí ľubovoľné dva kolíky bez ohľadu na vrstvu.', prvky: () => [] }
};
for (let n = 1; n <= 7; n++) DIELY['W' + n] = { nazov: n == 1 ? 'Spojka' : `Vodič ${n}`, skr: '' + n, skup: 'vodic', ks: 6, vodic: true, farba: '#25507e', piny: Array.from({ length: n }, (_, i) => [i, 0]), telo: Array.from({ length: n }, (_, i) => [i, 0]), popis: n == 1 ? 'Vyplní medzeru medzi vrstvami na jednom kolíku.' : `Spojí ${n} kolíkov v rade.`, prvky: () => [] };
const SKUPINY = { vodic: 'Vodiče', kabel: 'Káble a prístroje', zdroj: 'Zdroj a spínače', svetlo: 'Svetlo a pohyb', odpor: 'Rezistory', snimac: 'Snímač svetla', zvuk: 'Zvuk', kond: 'Kondenzátory', polo: 'Polovodiče', cip: 'Čipy', grafit: 'Grafitové pásiky' };

const odporSvetla = s => 5e4 * .004 ** s; // 50 kΩ v tme, 200 Ω na plnom svetle
const odporMik = h => 1e4 / (1 + 20 * h);
// Nápevy: funkcia času vráti kmitočet tónu, 0 je pomlka. Óda na radosť (Beethoven, voľné dielo).
const ODA = [4, 4, 5, 7, 7, 5, 4, 2, 0, 0, 2, 4, 4, 2, 2, null, 4, 4, 5, 7, 7, 5, 4, 2, 0, 0, 2, 4, 2, 0, 0, null];
const NAPEVY = {
  U1: t => { const i = t / .32, n = ODA[Math.floor(i) % ODA.length]; return n == null || i % 1 > .85 ? 0 : 523.25 * 2 ** (n / 12); },
  U2: t => t % 1 < .5 ? 880 : 620
};

const otoc = ([x, y], r) => { for (let i = 0; i < (r || 0); i++) [x, y] = [-y, x]; return [x, y]; };
const nadoske = ([x, y]) => x >= 0 && y >= 0 && x < SIRKA && y < VYSKA;
const pinyDielu = p => DIELY[p.k].kabel ? [p.a, p.b] : DIELY[p.k].piny.map(q => otoc(q, p.r)).map(([x, y]) => [x + p.x, y + p.y]);
const teloDielu = p => DIELY[p.k].kabel ? [] : DIELY[p.k].telo.map(q => otoc(q, p.r)).map(([x, y]) => [x + p.x, y + p.y]);
const menoKolika = ([x, y]) => 'ABCDEFG'[y] + (x + 1);

// Diel leží o vrstvu vyššie než najvyšší diel pod ním. Poradie v poli je poradie skladania.
function vrstvy(P) {
  const vrch = {}, v = new Map();
  for (const p of P) { const T = teloDielu(p).map(String); if (!T.length) continue; const h = 1 + Math.max(0, ...T.map(t => vrch[t] || 0)); v.set(p.id, h); for (const t of T) vrch[t] = h; }
  return v;
}
function daSa(P, p) {
  if (DIELY[p.k].kabel) return String(p.a) == String(p.b) ? 'Druhý koniec daj na iný kolík.' : '';
  if (!teloDielu(p).every(nadoske)) return 'Diel by prečnieval cez okraj dosky.';
  return vrstvy([...P.filter(q => q.id != p.id), p]).get(p.id) > MAX_VRSTIEV ? `Vyššie než ${MAX_VRSTIEV} vrstiev sa skladať nedá.` : '';
}
// Kontakty na kolíku sa dotýkajú, len keď ležia v susedných vrstvách. Vráti uzol každého vývodu a zoznam medzier.
function spoje(P) {
  const v = vrstvy(P), kam = {}, k = a => { while (a in kam) a = kam[a]; return a; }, spoj = (a, b) => { a = k(a); b = k(b); if (a != b) kam[b] = a; }, kol = {}, medzery = [];
  for (const p of P) if (!DIELY[p.k].kabel) pinyDielu(p).forEach((q, i) => { (kol[q] ||= []).push({ m: p.id + '.' + i, v: v.get(p.id), q }); if (DIELY[p.k].vodic && i) spoj(p.id + '.0', p.id + '.' + i); });
  for (const z of Object.values(kol)) { z.sort((a, b) => a.v - b.v); for (let i = 1; i < z.length; i++) z[i].v - z[i - 1].v == 1 ? spoj(z[i - 1].m, z[i].m) : medzery.push({ q: z[i].q, od: z[i - 1].v, do: z[i].v }); }
  for (const p of P) if (DIELY[p.k].kabel) { pinyDielu(p).forEach((q, i) => spoj(kol[q]?.at(-1).m ?? 'k' + q, p.id + '.' + i)); if (p.k == 'K') spoj(p.id + '.0', p.id + '.1'); }
  return { uzol: (p, i) => k(p.id + '.' + i), medzery, vrstvy: v };
}
