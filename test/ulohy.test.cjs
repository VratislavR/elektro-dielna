// Každé ukážkové zapojenie musí splniť všetky ciele svojej úlohy, bez medzier medzi vrstvami.
const { test } = require('node:test'), assert = require('node:assert');
const G = require('./nacitaj.cjs')(['sim.js', 'diely.js', 'obvod.js', 'ulohy.js', 'teoria.js', 'teoria-viac.js'], 'Obvod,DIELY,spoje,vrstvy,daSa,postav,TUTORIAL,PRIBEH,CVIKY,krokyCviku,ocakavana,sedi,TEORIA,tema,PORADIE,OBRAZKY,bezDiakritiky,teloDielu');
const { Obvod, DIELY, postav, daSa, TUTORIAL, PRIBEH, CVIKY, krokyCviku, ocakavana, sedi, TEORIA } = G;
const bez = (O, s) => { for (let i = 0; i < s / .016; i++) O.posun(); };
// Skúša zásahy hráča, kým nesplní ciele v poradí
function hraj(u, meno) {
  const O = new Obvod(postav(u.vzor)), m = {}; let c = 0; assert.equal(O.spoje.medzery.length, 0, meno + ': medzera ' + JSON.stringify(O.spoje.medzery));
  const P = []; for (const p of O.P) { assert.equal(daSa(P, p), '', meno + ' ' + p.k); P.push(p); }
  const zas = [() => { }, ...['S1', 'S2'].flatMap(k => [1, 0].map(z => () => O.P.filter(p => p.k == k).forEach(p => p.zap = !!z)))], S1 = () => O.P.filter(p => p.k == 'S1').forEach(p => p.zap = true);
  zas.push(() => { S1(); O.svetlo = 1; }, () => { S1(); O.svetlo = 0; }, () => { S1(); O.hlas = 0; }, () => { S1(); O.hlas = .5; }, () => { S1(); O.svetlo = .6; }, () => { S1(); O.svetlo = .1; });
  for (let h = .03; h <= .97; h += .005) zas.push(() => { S1(); O.P.filter(p => p.k == 'RV').forEach(p => p.h = h); });
  zas.push(() => { S1(); O.P.filter(p => p.k == 'S2').forEach(p => p.zap = true); bez(O, .5); O.P.filter(p => p.k == 'S2').forEach(p => p.zap = false); });
  zas.push(() => O.P.filter(p => /^S\d/.test(p.k)).forEach(p => p.zap = true));
  const uprav = f => () => { f(); O.prestav(); };
  zas.push(uprav(() => { S1(); const p = O.P.find(p => p.k == 'M1' || p.k == 'D1'); if (p) { const [x, y] = [p.x, p.y]; if (u.sLab || p.k == 'M1') { p.r = (p.r + 2) % 4; const T = G.teloDielu({ ...p, x: 0, y: 0 }).at(-1); p.x = x - T[0]; p.y = y - T[1]; } } }));
  for (const [a, b] of [[/^R[1-4]$/, ['R1', 'R2', 'R3', 'R4']]]) if (u.navyse) for (const k of b) zas.push(uprav(() => { S1(); O.P.find(p => a.test(p.k)).k = k; }));
  if (u.vzor.some(q => q[3] == 'Ω')) for (const y of [1, 3, 5]) zas.push(uprav(() => { const p = O.P.find(p => p.k == 'MM'); p.a = [1, y]; p.b = [3, y]; }));
  if (u.id == 'P4') zas.push(uprav(() => { O.P = O.P.filter(p => p.k != 'D2'); }));
  O.zapni(); for (let kolo = 0; kolo < 3 && c < u.ciele.length; kolo++) for (const z of zas) {
    z(); if (u.navyse && kolo == 0 && /^C/.test(meno)) S1();
    for (let i = 0; i < 250 && c < u.ciele.length; i++) { O.posun(); if (O.P.some(p => p.k == 'SP') && i == 3) { O.ton = O.priebeh()?.f || 0; O.hra = Math.max(O.zosilnenie('U1'), 0); } if (u.ciele[c][1](O, m)) c++; if (i > 12 && !O.E.some(e => e.t == 'C')) break; }
    assert.ok(!O.P.some(p => p.zly), meno + ': zhorel diel'); assert.ok(!O.skrat, meno + ': skrat');
  }
  assert.equal(c, u.ciele.length, `${meno}: nesplnený cieľ „${u.ciele[c]?.[0]}“`);
}
for (const u of [TUTORIAL, ...PRIBEH]) test(`${u.id} ${u.nazov}`, () => { hraj(u, u.id); for (const t of u.teoria) assert.ok(TEORIA[t], t); });
for (const u of CVIKY) test(`${u.id} ${u.nazov}`, () => {
  for (const t of u.teoria) assert.ok(TEORIA[t], t);
  for (const k of krokyCviku(u)) {
    if (k.t == 'zapoj') hraj(k, u.id);
    if (k.t == 'tab') for (const r of k.riadky) for (const p of r) if (p.x || p.vzor) { const x = ocakavana(p); assert.ok(Number.isFinite(x) && x > 0, r[0] + ' ' + x); assert.ok(sedi(x.toFixed(p.d ?? 0).replace('.', ','), x, p)); assert.ok(!sedi(String(x * 1.5), x, p)); }
    if (k.t == 'volba') assert.ok(k.o[k.ok]);
  }
});
test('namerané hodnoty sedia s výpočtom', () => { const t = i => krokyCviku(CVIKY[i]).find(k => k.t == 'tab').riadky; const [, u, i] = t(9)[1]; assert.ok(Math.abs(ocakavana(u) / ocakavana(i) - 1) < .01); const s = t(13); assert.ok(Math.abs((ocakavana(s[0][1]) - ocakavana(s[1][1])) / ocakavana(s[2][1]) * 1e3 - 2) < .01); });
test('vrstvy: susedné sa dotýkajú, cez medzeru prúd netečie', () => {
  const O = new Obvod(postav([['B1', 1, 2, 1], ['L1', 3, 2, 1], ['S1', 1, 2, 0, 1], ['W3', 1, 4]])); O.zapni(); O.posun(); assert.ok(O.svieti('L1'));
  const Z = new Obvod(postav([['B1', 1, 2, 1], ['S1', 1, 2, 0, 1], ['L1', 3, 2, 1], ['W3', 1, 4]])); Z.zapni(); Z.posun(); assert.ok(!Z.svieti('L1')); assert.equal(Z.spoje.medzery.length, 1);
  Z.P.splice(3, 0, ...postav([['W1', 1, 4], ['W1', 1, 4]]).map(p => ({ ...p, id: 'x' + Math.random() }))); Z.prestav(); Z.posun(); assert.ok(Z.svieti('L1'), 'spojky vyplnia medzeru');
});
test('skrat vypne zdroj, LED bez rezistora zhorí', () => { const s = new Obvod(postav([['B1', 1, 2, 1], ['W3', 1, 2, 1]])); s.zapni(); s.posun(); assert.ok(s.skrat && !s.bezi); const l = new Obvod(postav([['B1', 1, 2, 1], ['D1', 3, 2, 1], ['W3', 1, 2], ['W3', 1, 4]])); l.zapni(); assert.equal(l.posun().length, 1); l.posun(); assert.equal(l.prud('D1'), 0); });
test('každý diel sa dá položiť a spočítať vo všetkých otočeniach', () => { for (const k in DIELY) for (let r = 0; r < 4; r++) { const O = new Obvod(postav([DIELY[k].kabel ? [k, [4, 3], [6, 3]] : [k, 4, 3, r], ['B1', 0, 0, 1], ['K', [0, 0], [4, 3]], ['K', [0, 2], [6, 3]]])); O.zapni(); O.posun(); assert.ok([...O.x].every(Number.isFinite), k); } });
test('zošit obsahuje každú tému práve raz', () => assert.deepEqual([...G.PORADIE].sort(), Object.keys(TEORIA).sort()));
test('každá téma sa vykreslí celá a jej obrázky existujú', () => { for (const k in TEORIA) { const t = TEORIA[k]; for (const o of [t.obr, t.obr2]) if (o) assert.ok(G.OBRAZKY[o], k + ' ' + o); for (const c of [true, false]) assert.doesNotMatch(G.tema(k, c), /undefined|NaN/, k); if (k != 'omyly') assert.ok(t.znaky && t.viac.length >= 4 && t.pr && t.ulohy, k); if (t.tab) for (const r of t.tab.riadky) assert.equal(r.length, t.tab.hl.length, k); } });
