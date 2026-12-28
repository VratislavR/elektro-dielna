// Obrazovky, skladanie na doske a beh obvodu.
const $ = id => document.getElementById(id), KLUC = 'elektro-dielna';
const cis = (x, d) => x.toFixed(d).replace('.', ',').replace('-', '−');
const Hra = {
  stav: { hotove: {}, odp: {}, volna: [], d3: null, ticho: false }, O: new Obvod(), hist: [], ruka: null, r: 0, prvy: null, vybrany: null, vrstva: 0, kurzor: null, d3: true, c: 0, ciele: [], m: {}, napovedy: 0, n: 0, verzia: 0,
  uloz() { try { localStorage.setItem(KLUC, JSON.stringify(this.stav)); } catch { /* súkromný režim: postup vydrží do zatvorenia */ } },
  nacitaj() { try { const s = JSON.parse(localStorage.getItem(KLUC)); if (s && typeof s == 'object') Object.assign(this.stav, s); } catch { /* poškodený záznam sa nahradí */ } if (!Array.isArray(this.stav.volna)) this.stav.volna = []; this.stav.volna = this.stav.volna.filter(p => p && DIELY[p.k]); },

  // ---- obrazovky
  ukazObr(id) { for (const o of ['menu', 'zoznam', 'stol']) $(o).hidden = o != id; if (id != 'stol') { this.O.vypni(); Zvuk.ticha(); Kamera.vypni(); Mikrofon.vypni(); this.u = null; } scrollTo(0, 0); },
  menu() {
    this.ukazObr('menu'); const n = (L) => L.filter(u => this.stav.hotove[u.id]).length, k = (id, t, p, x) => `<button data-m="${id}"><b>${t}</b><span>${p}</span>${x ? `<em>${x}</em>` : ''}</button>`;
    $('menu').innerHTML = `<div class="uvod"><h1>Elektro Dielňa</h1><p>Skladaj obvody z dielov s kontaktmi, vrstvu po vrstve. Svetlo meria tvoja kamera, zvuk ide cez tvoj mikrofón a reproduktor.</p><nav>${k('T', 'Tutoriál', 'Prvý obvod za dve minúty', this.stav.hotove.T ? 'hotové' : 'začni tu')}${k('P', 'Príbeh', 'Zákazky v dielni po dedovi', `${n(PRIBEH)} z ${PRIBEH.length}`)}${k('C', 'Výučba', 'Cvičenia s meraním a teóriou', `${n(CVIKY)} z ${CVIKY.length}`)}${k('V', 'Voľná hra', 'Všetky diely, žiadne pravidlá')}${k('Z', 'Zošit s teóriou', 'Vysvetlenia, príklady a omyly')}</nav><footer><p class="venovanie">Venované môjmu otcovi Miroslavovi Režovi.</p><p>Autor hry: Ing. Vratislav Režo, PhD.</p></footer></div><svg class="ukazka" viewBox="${POHLADY.d3}" aria-hidden="true">${Kresli.scena(postav(PRIBEH[7].vzor), true).replace(/(data-z="v6"[^>]*)opacity="0"/g, '$1opacity="1"')}</svg>`;
  },
  zoznam(kto) {
    this.ukazObr('zoznam'); const vsetko = new URLSearchParams(location.search).has('vsetko'), h = this.stav.hotove, hv = s => `<span class="hv" aria-label="${s} z 3 hviezd">${'★'.repeat(s)}${'☆'.repeat(3 - s)}</span>`; let o;
    if (kto == 'P') { let volno = true; o = `<h1>Príbeh</h1><p>Každá zákazka otvorí ďalšiu.</p><ol class="zak">${PRIBEH.map((u, i) => { const z = !volno && !vsetko; volno = !!h[u.id]; return `<li><button data-u="${u.id}" ${z ? 'disabled' : ''}><i>${i + 1}</i><span><b>${u.nazov}</b><small>${z ? 'Otvorí sa po predošlej zákazke' : u.kto}</small></span>${h[u.id] ? hv(h[u.id]) : ''}</button></li>`; }).join('')}</ol>`; }
    else if (kto == 'C') o = `<h1>Výučba</h1><p>Šestnásť cvičení podľa pracovných listov. Každé má predpoklad, zapojenie, meranie a záver.</p>${[...new Set(CVIKY.map(u => u.list))].map(l => `<h2>List ${l}</h2><ol class="zak">${CVIKY.filter(u => u.list == l).map(u => `<li><button data-u="${u.id}"><i>${u.cislo}</i><span><b>${u.nazov}</b><small>${u.ciel}</small></span>${h[u.id] ? '<span class="hv">✓ hotové</span>' : this.stav.odp[u.id] && Object.keys(this.stav.odp[u.id]).length ? '<span class="hv">rozpracované</span>' : ''}</button></li>`).join('')}</ol>`).join('')}`;
    else o = `<h1>Zošit s teóriou</h1><p>Vysvetlenia, vysvetlivky k vzorcom, riešené príklady a úlohy podľa knihy Od elektrónu po čip a hry Prahové napätie, obe od Vratislava Reža.</p>${KAPITOLY.map(([n, K]) => `<h2>${n}</h2><ol class="zak">${K.map(k => `<li><button data-t="${k}"><i>${PORADIE.indexOf(k) + 1}</i><span><b>${TEORIA[k].nazov}</b><small>${TEORIA[k].zdroj}</small></span></button></li>`).join('')}</ol>`).join('')}`;
    $('zoznam').innerHTML = `<button data-m="menu">← Ponuka</button>${o}`;
  },
  teoria(K) { this.okno(K.length > 1 ? 'Teória' : TEORIA[K[0]].nazov, K.map(k => `<section>${K.length > 1 ? `<h3>${TEORIA[k].nazov}</h3>` : ''}${tema(k)}</section>`).join(''), [['Zavrieť']]); },
  // Téma v zošite na celú stranu
  strana(k) {
    this.ukazObr('zoznam'); const K = PORADIE, i = K.indexOf(k), t = (n, s) => K[n] ? `<button data-t="${K[n]}">${s(TEORIA[K[n]].nazov)}</button>` : '';
    $('zoznam').innerHTML = `<button data-m="Z">← Zošit s teóriou</button><article class="strana"><p class="mal">${i + 1}. téma, ${KAPITOLY.find(([, T]) => T.includes(k))[0]}</p><h1 tabindex="-1">${TEORIA[k].nazov}</h1>${tema(k, true)}</article><div class="tl">${t(i - 1, n => '← ' + n)}${t(i + 1, n => n + ' →')}</div>`; $('zoznam').querySelector('h1').focus({ preventScroll: true });
  },
  okno(n, t, B) { const d = $('okno'); $('oknoN').textContent = n; $('oknoT').innerHTML = t; $('oknoB').replaceChildren(...B.map(([txt, fn], i) => { const b = document.createElement('button'); b.textContent = txt; if (!i) b.className = 'hlavne'; b.onclick = () => { d.close(); fn?.(); }; return b; })); if (!d.open) d.showModal(); $('oknoT').scrollTop = 0; $('oknoN').focus(); },

  // ---- začiatok úlohy
  otvor(id) {
    const T = id[0]; this.rezim = T; this.u = T == 'T' ? TUTORIAL : T == 'P' ? PRIBEH.find(u => u.id == id) : T == 'C' ? CVIKY.find(u => u.id == id) : { id: 'V', nazov: 'Voľná hra' };
    this.ukazObr('stol'); this.O = new Obvod(T == 'V' ? this.stav.volna.map(p => ({ ...p })) : []); this.O.svetlo = +$('svetlo').value || .6; $('svetlo').value = this.O.svetlo; this.O.hlas = 0; $('hlas').value = 0;
    this.hist = []; this.ruka = this.prvy = this.vybrany = this.kurzor = null; this.r = 0; this.vrstva = 0; this.napovedy = 0; this.cakaCiel = null; this.c = 0; this.ciele = []; this.sada = null; this.kon = false; this.posl = 0; Cviko.akt = null;
    this.d3 = this.stav.d3 ?? innerWidth > 760; $('titul').textContent = this.u.nazov; $('stol').dataset.rezim = T; $('stol').classList.toggle('bezdosky', T == 'C' && !krokyCviku(this.u).some(k => k.t == 'zapoj')); if (T == 'C') Cviko.otvor(this.u); else if (T != 'V') this.nastavCiele(this.u, 0);
    this.karta(T == 'V' ? 'diely' : 'uloha'); this.zasuvka(); this.uloha(); this.obnov(); this.spustiT(); this.sprava(T == 'V' ? 'Vyber diel zo zásuvky a ťukni na dosku.' : '');
  },
  nastavCiele(k, c) {
    this.ciele = k.ciele; this.c = c; this.m = {}; this.vzor = postav(k.vzor); const s = {}; for (const [d] of k.vzor) s[d] = (s[d] || 0) + 1; for (const d of k.navyse || []) s[d] = 1;
    if (!k.navod) { for (const n of [1, 2, 3, 4, 5]) s['W' + n] = Math.max(s['W' + n] || 0, 3); s.K = Math.max(s.K || 0, 2); } this.sada = s; if (this.u) this.zasuvka();
  },
  cieleHtml: (C, c) => `<ul class="ciele">${C.map(([t], i) => `<li class="${i < c ? 'ok' : i == c ? 'ide' : ''}"><i aria-hidden="true">${i < c ? '✓' : i + 1}</i><span>${t}${i < c ? '<span class="sr"> (splnené)</span>' : ''}</span></li>`).join('')}</ul>`,
  uloha() {
    if (this.rezim == 'C') return Cviko.kresli(); const u = this.u, e = $('uloha');
    if (this.rezim == 'V') { e.innerHTML = '<h2>Voľná hra</h2><p>Zapoj, čo chceš. Zapojenie sa ukladá samo. Keď niečo nefunguje, skontroluj červené krúžky, tam je medzi vrstvami medzera.</p><div class="tl"><button data-a="zosit">Teória</button></div>'; return; }
    const d = this.dalsi(), navod = u.navod && u.kroky[this.vzor.indexOf(d?.p)] || (u.navod && !this.O.bezi ? 'Všetko je spojené. Stlač <b>Spustiť</b> a potom ťukni na vypínač.' : u.navod && this.c == 0 ? 'Ťukni na <b>vypínač</b>, žiarovka sa rozsvieti.' : u.navod ? 'Svieti. Teraz ju <b>vypínačom</b> zhasni.' : '');
    e.innerHTML = `<p class="mal">${u.kto}</p><h2>${u.nazov}</h2><p>${u.pribeh}</p>${navod ? `<p class="navod">${navod}</p>` : ''}${this.cieleHtml(this.ciele, this.c)}<div class="tl">${u.navod ? '' : '<button data-a="ukaz">Ukáž ďalší diel</button>'}<button data-a="teoria">Teória</button></div>`;
  },

  // ---- nápoveda: prvý diel ukážky, ktorý na doske ešte nie je
  dalsi() {
    if (!this.vzor) return null; const P = this.O.P, v = vrstvy(P), vz = vrstvy(this.vzor), pouz = new Set(), tvar = p => DIELY[p.k].kabel ? [p.a, p.b].map(String).sort().join() : (DIELY[p.k].vodic || /^[RSLX]/.test(p.k) && !DIELY[p.k].popy && p.k != 'RV') ? teloDielu(p).map(String).sort().join() : pinyDielu(p).join();
    const rovna = (a, b) => a.k == b.k && tvar(a) == tvar(b) && v.get(a.id) == vz.get(b.id); let prvy = null;
    for (const p of this.vzor) { const q = P.find(q => !pouz.has(q.id) && rovna(q, p)); if (q) pouz.add(q.id); else prvy ||= p; }
    if (!prvy) return P.length > pouz.size ? { nadbytok: true } : null; const n = { ...prvy, id: 'ciel' }; const sedi = DIELY[prvy.k].kabel || !daSa(P, n) && vrstvy([...P, n]).get('ciel') == vz.get(prvy.id); return { p: prvy, ciel: n, sedi };
  },
  ukaz() {
    const d = this.dalsi(); if (!d || d.nadbytok) return this.sprava(d ? 'Všetky diely ukážky sú na doske, niečo však máš navyše.' : 'Zapojenie je rovnaké ako ukážka. Skús vypínač, svetlo alebo prístroje.');
    this.napovedy++; if (!d.sedi) return this.okno('Tvoje zapojenie ide inou cestou', `<p>Na miesto pre „${DIELY[d.p.k].nazov}“ sa podľa ukážky teraz nedá dostať, vrstvy by nesedeli. Tvoje riešenie môže fungovať aj tak. Ak chceš ísť podľa ukážky, začni odznova.</p>`, [['Pokračovať po svojom'], ['Začať odznova', () => { this.vymaz(); this.ukaz(); }]]);
    this.cakaCiel = d.ciel; this.vezmi(d.p.k); this.r = d.p.r || 0; this.obnov(); this.karta('plocha'); this.sprava(`${DIELY[d.p.k].nazov} patrí na žlté miesto${d.p.rez ? `, prepínač na ${d.p.rez}` : ''}.`);
  },

  // ---- zásuvka
  volnych(k) { const max = this.sada ? this.sada[k] || 0 : DIELY[k].ks; return max - this.O.P.filter(p => p.k == k).length; },
  zasuvka() {
    const K = Object.keys(DIELY).filter(k => this.sada ? this.sada[k] : true), e = $('diely'), y = e.scrollTop;
    e.innerHTML = `<h2>Zásuvka</h2>${Object.entries(SKUPINY).map(([s, n]) => { const D = K.filter(k => DIELY[k].skup == s); return D.length ? `<h3>${n}</h3><div class="mr2">${D.map(k => `<button data-k="${k}" aria-pressed="${this.ruka == k}" ${this.volnych(k) < 1 ? 'disabled' : ''} title="${DIELY[k].popis}">${Kresli.nahlad(k)}<span>${DIELY[k].nazov} <b>${Math.max(0, this.volnych(k))}×</b></span></button>`).join('')}</div>` : ''; }).join('')}`; e.scrollTop = y;
  },
  vezmi(k) { this.ruka = k; this.r = DIELY[k].rot || 0; this.prvy = this.vybrany = null; this.duch = null; this.zasuvka(); this.listaKresli(); this.sprava(DIELY[k].kabel ? `${DIELY[k].nazov}: ťukni na prvý kolík${k == 'MM' ? ', tam bude červený hrot' : ''}.` : `${DIELY[k].nazov}: ťukni na dosku.`); },
  poloz() { this.ruka = this.prvy = this.duch = null; this.zasuvka(); this.obnov(); },

  // ---- zmeny na doske
  zapamataj() { this.hist.push(JSON.stringify(this.O.P)); if (this.hist.length > 60) this.hist.shift(); },
  spat() { const h = this.hist.pop(); if (!h) return; this.O.P = JSON.parse(h); this.vybrany = this.cakaCiel = null; this.zmenene(); },
  vymaz() { if (!this.O.P.length) return; this.zapamataj(); this.O.P = []; this.O.vypni(); this.vybrany = this.cakaCiel = null; this.poloz(); this.zmenene(); },
  zmenene() { this.O.prestav(); this.verzia++; if (this.rezim == 'V') { this.stav.volna = this.O.P.map(({ id, k, x, y, r, a, b, rez, zap, h, zly }) => ({ id, k, x, y, r, a, b, rez, zap, h, zly })); this.uloz(); } this.zasuvka(); this.obnov(); if (this.rezim != 'C' && this.rezim != 'V') this.uloha(); if (this.rezim == 'T') this.sprava($('uloha').querySelector('.navod')?.textContent || ''); const M = this.O.spoje.medzery; if (M.length) this.sprava(`Medzera na ${menoKolika(M[0].q)}: vrstvy ${M[0].od} a ${M[0].do} sa nedotýkajú. Vlož spojku 1 alebo diely polož v inom poradí.`); },
  // Umiestni diel tak, aby jeho stred bol čo najbližšie k ukazovateľu
  podUkazovatelom(k, r, [fx, fy]) { const D = DIELY[k], s = otoc([Math.max(...D.telo.map(q => q[0])) / 2, D.piny.length == 3 ? 0 : Math.max(...D.telo.map(q => q[1])) / 2], r); return { id: 'duch', k, r, x: Math.round(fx - s[0]), y: Math.round(fy - s[1]) }; },
  pridaj(p) {
    const chyba = daSa(this.O.P, p); if (chyba) { this.sprava(chyba); return false; } if (this.volnych(p.k) < 1) { this.sprava('Tento diel sa minul.'); return false; }
    this.zapamataj(); p.id = 'd' + Date.now().toString(36) + this.n++; if (p.k == 'MM') p.rez ||= this.cakaCiel?.rez || 'V'; if (/^S\d/.test(p.k)) p.zap = false; if (p.k == 'RV') p.h ??= .5; this.O.P.push(p); Zvuk.cvak(); const v = this.O.P.length && vrstvy(this.O.P).get(p.id);
    this.sprava(DIELY[p.k].kabel ? `${DIELY[p.k].nazov} spája ${menoKolika(p.a)} a ${menoKolika(p.b)}.` : `${DIELY[p.k].nazov} je vo vrstve ${v}.`); this.cakaCiel = null; if (this.volnych(p.k) < 1 || DIELY[p.k].kabel || !DIELY[p.k].vodic) this.ruka = null; this.vybrany = this.ruka ? null : p.id; this.duch = null; this.zmenene(); return true;
  },
  naKolik(f) { // ťuknutie na dosku s dielom v ruke
    const q = f.map(Math.round); if (!nadoske(q)) return; const D = DIELY[this.ruka];
    if (D.kabel) { if (!this.prvy) { this.prvy = q; this.nadKresli(); return this.sprava(`Prvý koniec je na ${menoKolika(q)}. Ťukni na druhý kolík.`); } const a = this.prvy; if (String(a) == String(q)) return this.sprava('Druhý koniec daj na iný kolík.'); this.prvy = null; return this.pridaj({ k: this.ruka, a, b: q }); }
    const t = this.cakaCiel; if (t && t.k == this.ruka && teloDielu(t).some(([x, y]) => Math.hypot(x - f[0], y - f[1]) < .8)) { const { id, zap, ...p } = t; return this.pridaj(p); } // pri nápovede stačí trafiť žlté miesto
    this.pridaj((({ id, ...p }) => p)(this.podUkazovatelom(this.ruka, this.r, f)));
  },
  diel(id) { return this.O.P.find(p => p.id == id); },
  odstran(id) { const p = this.diel(id); if (!p) return; this.zapamataj(); this.O.P = this.O.P.filter(q => q != p); this.vybrany = null; Zvuk.cvak(.15); this.zmenene(); if (!this.O.spoje.medzery.length) this.sprava(`${DIELY[p.k].nazov} je späť v zásuvke.`); },
  otocVybrany() {
    if (this.ruka) { if (DIELY[this.ruka].kabel) return; this.r = (this.r + 1) % 4; if (this.duch) this.duch = this.podUkazovatelom(this.ruka, this.r, this.poslF); this.nadKresli(); return this.sprava(`Otočené o ${this.r * 90}°.`); }
    const p = this.diel(this.vybrany); if (!p) return this.sprava('Najprv vyber diel.'); if (DIELY[p.k].kabel) { this.zapamataj(); [p.a, p.b] = [p.b, p.a]; return this.zmenene(); }
    // otáča okolo stredu, na kraji dosky skúsi ďalšie otočenie
    const T = teloDielu(p), s = [0, 1].map(i => (Math.min(...T.map(t => t[i])) + Math.max(...T.map(t => t[i]))) / 2); for (let i = 1; i < 4; i++) { const r = ((p.r || 0) + i) % 4, n = { ...p, r, x: 0, y: 0 }, N = teloDielu(n), c = [0, 1].map(j => (Math.min(...N.map(t => t[j])) + Math.max(...N.map(t => t[j]))) / 2); n.x = Math.round(s[0] - c[0]); n.y = Math.round(s[1] - c[1]); const P = [...this.O.P.filter(q => q != p), n]; if (!daSa(this.O.P, n)) { this.zapamataj(); this.O.P = P; Zvuk.cvak(.15); this.zmenene(); return; } } this.sprava('Tu sa diel otočiť nedá.');
  },
  prepni(p, z) { p.zap = z; Zvuk.cvak(.2); this.verzia++; this.obnov(); if (this.rezim == 'V') this.uloz(); },

  // ---- kreslenie a panely
  obnov() { const t = this.u?.navod ? this.dalsi() : null; if (t?.ciel && t.sedi) this.cakaCiel = t.ciel; $('doska').setAttribute('viewBox', POHLADY[this.d3 ? 'd3' : 'top']); $('scena').innerHTML = Kresli.scena(this.O.P, this.d3, { ciel: this.cakaCiel, vybrany: this.vybrany, vrstva: this.vrstva }); this.ziary = new Map(); for (const e of $('scena').querySelectorAll('[data-z]')) this.ziary.set(e, this.diel(e.dataset.z)); this.vrtule = [...$('scena').querySelectorAll('.vrtula')].map(e => [e, this.diel(e.closest('.diel').dataset.id)]); document.querySelectorAll('[data-pohlad]').forEach(b => b.setAttribute('aria-pressed', (b.dataset.pohlad == 'd3') == this.d3)); this.nadKresli(); this.listaKresli(); this.pristroje(); },
  nadKresli() { const D = this.duch; $('nad').innerHTML = Kresli.nad(this.O.P, this.d3, { duch: D, ok: D && !daSa(this.O.P, D), prvy: this.prvy, kurzor: this.kurzor }); },
  listaKresli() {
    const p = this.diel(this.vybrany), n = Math.max(1, ...vrstvy(this.O.P).values()), D = p && DIELY[p.k];
    $('lista').innerHTML = `<div class="tl"><button data-l="otoc">Otočiť</button><button data-l="spat" ${this.hist.length ? '' : 'disabled'}>Krok späť</button><button data-l="znova" ${this.O.P.length ? '' : 'disabled'}>Odznova</button>${this.ruka ? '<button data-l="pusti">Vrátiť do zásuvky</button>' : ''}<span class="vr" role="group" aria-label="Zvýrazniť vrstvu"><span>Vrstva</span>${[0, ...Array.from({ length: n }, (_, i) => i + 1)].map(i => `<button data-v="${i}" aria-pressed="${this.vrstva == i}">${i || 'Všetky'}</button>`).join('')}</span></div>${p ? `<div class="vybr"><div><b>${D.nazov}</b><small>${p.zly ? 'Zhorela. Prúd bol väčší než 60 mA, pridaj rezistor.' : D.popis}</small></div>${p.k == 'RV' ? `<input type="range" id="rv" min="0" max="1" step="0.001" value="${p.h}" aria-label="Jazdec potenciometra">` : ''}${p.k == 'S1' ? `<button data-l="prep" aria-pressed="${!!p.zap}">${p.zap ? 'Vypnúť' : 'Zapnúť'}</button>` : ''}${p.k == 'S2' ? '<button id="drz">Držať</button>' : ''}${p.zly ? '<button data-l="vymen" class="hlavne">Vymeniť za nový</button>' : ''}<button data-l="von">Odstrániť</button></div>` : ''}`;
  },
  pristroje() {
    const M = this.O.P.filter(p => p.k == 'MM'), ma = k => this.O.ma(k) || this.sada?.[k];
    $('merace').innerHTML = M.map((p, i) => `<div class="mer"><div class="r"><b>Multimeter${M.length > 1 ? ' ' + (i + 1) : ''}</b><small>${menoKolika(p.a)} → ${menoKolika(p.b)}</small></div><output data-mm="${p.id}">– – –</output><div class="prep" role="group" aria-label="Rozsah">${['V', 'mA', OHM].map(r => `<button data-rez="${r}" data-id="${p.id}" aria-pressed="${p.rez == r}">${r}</button>`).join('')}</div></div>`).join('');
    $('senSvetlo').hidden = !ma('RP') && !!this.sada; $('senHlas').hidden = !ma('X1') && !!this.sada; $('senZvuk').hidden = !ma('SP') && !!this.sada; $('pristroje').classList.toggle('prazdne', !M.length && $('senSvetlo').hidden && $('senHlas').hidden && $('senZvuk').hidden); this.udaje();
  },
  udaje() { for (const e of document.querySelectorAll('[data-mm]')) { const p = this.diel(e.dataset.mm), x = p && this.O.bezi ? this.O.meria(p) : null; e.textContent = x == null ? '– – –' : Number.isNaN(x) ? 'odpoj batériu' : p.rez == 'V' ? cis(x, 2) + ' V' : p.rez == 'mA' ? cis(x * 1e3, 2) + ' mA' : x > 2e7 ? 'OL' : x >= 1e4 ? cis(x / 1e3, 2) + ' kΩ' : cis(x, 0) + ' Ω'; } $('svetloO').textContent = Math.round(this.O.svetlo * 100) + ' %'; $('hlasO').textContent = Math.round(this.O.hlas * 100) + ' %'; $('tonO').textContent = !this.O.bezi ? 'Ticho' : this.O.ton ? `Tón ${cis(this.O.ton, 0)} Hz` : this.O.hra > .02 ? 'Hrá čip' : 'Ticho'; },
  sprava(t) { $('sprava').textContent = t; },
  karta(k) { if (k == 'plocha') k = ''; $('stol').dataset.karta = k || $('stol').dataset.karta || 'uloha'; document.querySelectorAll('[data-karta]').forEach(b => b.setAttribute?.('aria-pressed', b.dataset.karta == $('stol').dataset.karta)); },
  spustiT() { const b = $('spusti'); b.textContent = this.O.bezi ? 'Zastaviť' : 'Spustiť'; b.setAttribute('aria-pressed', this.O.bezi); },
  spusti() { if (this.O.bezi) { this.O.vypni(); this.O.ton = this.O.hra = 0; Zvuk.ticha(); } else { if (!this.O.P.length) return this.sprava('Doska je prázdna. Najprv polož diely.'); Zvuk.zapni(); this.O.zapni(); this.verzia++; this.sprava(this.O.P.some(p => /^S\d/.test(p.k)) && !this.O.P.some(p => p.zap) ? 'Obvod je pod napätím. Ťukni na vypínač.' : 'Obvod je pod napätím.'); } this.spustiT(); if (this.rezim == 'T') this.uloha(); this.udaje(); },

  // ---- beh
  snimka(t) {
    requestAnimationFrame(t => this.snimka(t)); if (!this.u) return; const O = this.O, dt = Math.min(48, t - (this.posl || t)); this.posl = t;
    const j = Kamera.jas(); if (j != null) { O.svetlo += (j - O.svetlo) * .25; $('svetlo').value = O.svetlo; } const h = Mikrofon.hlas(); if (h != null) { O.hlas = Math.max(h, O.hlas * .85); $('hlas').value = O.hlas; }
    if (O.bezi) {
      const zh = O.posun(.002, Math.max(1, Math.round(dt / 2)));
      if (O.skrat) { Zvuk.ticha(); this.spustiT(); this.okno('Skrat!', '<p>Prúd z batérie tečie rovno späť, bez spotrebiča. Poistka obvod vypla. Nájdi cestu z + do −, na ktorej nie je žiadna súčiastka s odporom.</p>', [['Opravím to']]); }
      if (zh.length) { this.vybrany = zh[0].id; this.obnov(); this.sprava('LED zhorela, prúd bol priveľký. Pridaj do série rezistor a LED vymeň.'); }
      this.zvukuj(t); this.kontrola();
    }
    for (const [e, p] of this.ziary || []) if (p) { const i = Math.max(0, p.k == 'L1' ? Math.abs(p.I || 0) : p.I || 0); e.setAttribute('opacity', (p.k == 'L1' ? Math.min(1, (i / .26) ** 2) : i < 5e-5 ? 0 : Math.min(1, (i / .012) ** .45)).toFixed(2)); }
    for (const [e, p] of this.vrtule || []) if (p && Math.abs(p.I || 0) > .01) { p.uh = ((p.uh || 0) + p.I * dt * 9) % 360; e.setAttribute('transform', `rotate(${p.uh.toFixed(0)})`); }
    if (t - (this.cas || 0) > 120) { this.cas = t; this.udaje(); }
  },
  // Zvuk sa prepočíta len po zmene obvodu, svetla alebo hluku
  zvukuj(t) {
    const O = this.O; if (!O.ma('SP')) { if (O.ton || O.hra) { O.ton = O.hra = 0; Zvuk.ticha(); } return; }
    const pod = [this.verzia, Math.round(O.svetlo * 40), Mikrofon.tok ? 0 : Math.round(O.hlas * 20), O.P.map(p => (p.zap ? 1 : 0) + ':' + (p.h ?? '')).join()].join('|');
    if (O.t > .05 && pod != this.podpis && t - (this.casZ || 0) > 150) { this.podpis = pod; this.casZ = t; const p = O.priebeh(); O.ton = p?.f || 0; Zvuk.slucka(p); this.zU = { U1: O.zosilnenie('U1'), U2: O.zosilnenie('U2') }; O.hra = Math.max(this.zU.U1, this.zU.U2); Mikrofon.dopredu(O.ma('X1') ? O.zosilnenie('X1') * 6 : 0); }
    if (O.hra > .02) { const k = this.zU.U1 > .02 ? 'U1' : 'U2'; Zvuk.cip(NAPEVY[k](O.t), O.hra); } else Zvuk.cip(0, 0);
  },
  kontrola() {
    if (this.kon || this.c >= this.ciele.length || !this.ciele[this.c][1](this.O, this.m)) return; this.sprava('Splnené: ' + this.ciele[this.c][0] + '.'); this.c++; this.m = {};
    if (this.rezim == 'C') { const k = Cviko.K.find(k => k.kluc + Cviko.u.id == Cviko.akt); if (k && (Cviko.o[k.kluc] || 0) < this.c) Cviko.zapis(k, this.c); if (this.u && Cviko.cast == k?.cast) Cviko.kresli(); return; }
    this.uloha(); if (this.c >= this.ciele.length) { this.kon = true; setTimeout(() => this.u && this.hotovo(), 900); }
  },
  hotovo() {
    const u = this.u, h = this.rezim == 'C' ? 1 : this.napovedy == 0 ? 3 : this.napovedy <= 3 ? 2 : 1; this.stav.hotove[u.id] = Math.max(h, this.stav.hotove[u.id] || 0); this.uloz();
    if (this.rezim == 'C') { const n = CVIKY[u.cislo]; return this.okno('Cvičenie je hotové', `<p>Predpoklad, meranie aj záver máš vyplnené.${this.K0(u)}</p>`, [n ? [`Ďalej: ${n.nazov}`, () => this.otvor(n.id)] : ['Na zoznam', () => this.zoznam('C')], ['Ostať pri doske']]); }
    const i = PRIBEH.indexOf(u), n = PRIBEH[i + 1]; this.okno(u.navod ? 'Zaučenie máš za sebou' : 'Zákazka je hotová', `${u.navod ? '' : `<p class="velke" aria-label="${h} z 3 hviezd">${'★'.repeat(h)}${'☆'.repeat(3 - h)}</p>`}<p>${u.zaver}</p>`, [n ? [`Ďalej: ${n.nazov}`, () => this.otvor(n.id)] : ['Voľná hra', () => this.otvor('V')], ['Teória', () => this.teoria(u.teoria)], ['Ostať pri doske']]);
  },
  // Pri predpoklade povie, či sa potvrdil
  K0(u) { const k = Cviko.K.find(k => k.cast == 'Predpoklad' && k.t == 'volba'); return k ? Cviko.o[k.kluc] == k.ok ? ' Tvoj predpoklad sa potvrdil.' : ` Tvoj predpoklad sa nepotvrdil, správne je: ${k.o[k.ok]}.` : ''; },

  // ---- vstup
  miesto(e) { const m = $('doska').getScreenCTM().inverse(), b = new DOMPoint(e.clientX, e.clientY).matrixTransform(m); return spat(this.d3, b.x, b.y); },
  vstup() {
    const d = $('doska'); let tah = null;
    d.addEventListener('pointerdown', e => {
      if (e.button) return; e.preventDefault(); d.classList.add('mys'); d.focus({ preventScroll: true }); this.kurzor = null; const f = this.miesto(e), id = e.target.closest?.('.diel:not(.duch)')?.dataset.id; if (this.ruka) { tah = { klik: true }; return; } const p = this.diel(id); tah = { id, x: e.clientX, y: e.clientY, f }; d.setPointerCapture(e.pointerId);
      if (p?.k == 'S2') { this.vybrany = id; this.prepni(p, true); tah.drzi = p; }
    });
    d.addEventListener('pointermove', e => {
      const f = this.poslF = this.miesto(e); if (tah && !tah.klik && tah.id && !tah.nesie && Math.hypot(e.clientX - tah.x, e.clientY - tah.y) > 12) { // zdvihnutie dielu
        const p = this.diel(tah.id); if (p && !DIELY[p.k].kabel) { if (tah.drzi) p.zap = false; tah.nesie = p; tah.posun = [p.x - tah.f[0], p.y - tah.f[1]]; tah.P = this.O.P; this.O.P = this.O.P.filter(q => q != p); this.O.prestav(); this.verzia++; this.vybrany = null; this.obnov(); } else tah.id = null; }
      const n = tah?.nesie ? { ...tah.nesie, id: 'duch', x: Math.round(f[0] + tah.posun[0]), y: Math.round(f[1] + tah.posun[1]) } : this.ruka && !DIELY[this.ruka].kabel && e.pointerType != 'touch' ? this.podUkazovatelom(this.ruka, this.r, f) : null;
      if (JSON.stringify([n?.x, n?.y, n?.r]) != JSON.stringify([this.duch?.x, this.duch?.y, this.duch?.r])) { this.duch = n; this.nadKresli(); }
    });
    const pusti = e => {
      const T = tah; tah = null; if (!T) return; if (T.klik) { if (e.type == 'pointerup') this.naKolik(this.miesto(e)); return; }
      if (T.drzi && !T.nesie) return this.prepni(T.drzi, false);
      if (T.nesie) { const n = this.duch, p = T.nesie, stare = JSON.stringify(T.P); this.duch = null; const N = n && { ...p, x: n.x, y: n.y }, chyba = !N || e.type != 'pointerup' ? 'x' : daSa(this.O.P, N), von = N && !teloDielu(N).some(nadoske); this.O.P = von ? this.O.P : chyba ? T.P : [...this.O.P, N]; if (!chyba || von) this.hist.push(stare); this.vybrany = von ? null : p.id; Zvuk.cvak(); this.zmenene(); if (chyba && !von && chyba != 'x') this.sprava(chyba); return; }
      if (e.type != 'pointerup') return; const p = this.diel(T.id); this.vybrany = p ? p.id : null; if (p?.k == 'S1') this.prepni(p, !p.zap); else this.obnov();
    };
    d.addEventListener('pointerup', pusti); d.addEventListener('pointercancel', pusti); d.addEventListener('pointerleave', () => { if (!tah && this.duch) { this.duch = null; this.nadKresli(); } });
    // ťahanie myšou priamo zo zásuvky
    let zo = null; $('diely').addEventListener('pointerdown', e => { const b = e.target.closest('[data-k]'); if (b && !b.disabled && e.pointerType == 'mouse') zo = { k: b.dataset.k, x: e.clientX, y: e.clientY }; });
    addEventListener('pointermove', e => { if (zo && !zo.ide && Math.hypot(e.clientX - zo.x, e.clientY - zo.y) > 8) { zo.ide = true; if (this.ruka != zo.k) this.vezmi(zo.k); } });
    addEventListener('pointerup', e => { const z = zo; zo = null; if (z?.ide && e.target.closest('#doska')) { this.naKolik(this.miesto(e)); } });
    d.addEventListener('keydown', e => {
      d.classList.remove('mys');
      const S = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (S) { e.preventDefault(); const k = this.kurzor || [4, 3]; this.kurzor = [Math.max(0, Math.min(SIRKA - 1, k[0] + S[0])), Math.max(0, Math.min(VYSKA - 1, k[1] + S[1]))]; if (this.ruka && !DIELY[this.ruka].kabel) this.duch = this.podUkazovatelom(this.ruka, this.r, this.poslF = this.kurzor); this.nadKresli(); const v = vrstvy(this.O.P), n = this.O.P.filter(p => teloDielu(p).some(t => String(t) == String(this.kurzor))).sort((a, b) => v.get(b.id) - v.get(a.id)); return this.sprava(menoKolika(this.kurzor) + (n.length ? ': ' + n.map(p => DIELY[p.k].nazov).join(', ') : '')); }
      if ((e.key == 'Enter' || e.key == ' ') && this.kurzor) { e.preventDefault(); if (this.ruka) return this.naKolik(this.kurzor); const v = vrstvy(this.O.P), p = this.O.P.filter(p => [...teloDielu(p), ...(DIELY[p.k].kabel ? pinyDielu(p) : [])].some(t => String(t) == String(this.kurzor))).sort((a, b) => (v.get(b.id) || 9) - (v.get(a.id) || 9))[0]; if (!p) return; if (this.vybrany == p.id && p.k == 'S1') return this.prepni(p, !p.zap); this.vybrany = p.id; this.obnov(); this.sprava(DIELY[p.k].nazov + ' je vybraný.'); }
    });
    addEventListener('keydown', e => { if ($('stol').hidden || $('okno').open || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return; if (e.key.toLowerCase() == 'z' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); this.spat(); } else if (e.ctrlKey || e.metaKey || e.altKey) return; else if (e.key.toLowerCase() == 'r') this.otocVybrany(); else if (e.key == 'Delete' || e.key == 'Backspace') this.odstran(this.vybrany); else if (e.key == 'Escape') this.poloz(); });

    document.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return; const D = b.dataset;
      if (D.m) return D.m == 'menu' ? this.menu() : 'TV'.includes(D.m) ? this.otvor(D.m) : this.zoznam(D.m); if (D.u) return this.otvor(D.u); if (D.t) return this.strana(D.t);
      if (D.pohlad) { this.d3 = this.stav.d3 = D.pohlad == 'd3'; this.uloz(); return this.obnov(); } if (D.karta) return this.karta(D.karta);
      if (D.k) { if (this.ruka == D.k) return e.detail ? this.poloz() : null; this.vezmi(D.k); this.obnov(); return; }
      if (D.rez) { const p = this.diel(D.id); p.rez = D.rez; this.zmenene(); return document.querySelector(`[data-rez="${D.rez}"][data-id="${D.id}"]`)?.focus(); }
      if (D.v && b.closest('.vr')) { this.vrstva = +D.v; return this.obnov(); }
      if (D.l) { const p = this.diel(this.vybrany); return { otoc: () => this.otocVybrany(), spat: () => this.spat(), znova: () => this.vymaz(), pusti: () => this.poloz(), prep: () => this.prepni(p, !p.zap), von: () => this.odstran(p.id), vymen: () => { p.zly = false; this.zmenene(); } }[D.l](); }
      if (b.closest('#uloha')) { if (this.rezim == 'C') return Cviko.klik(b); if (D.a == 'ukaz') this.ukaz(); if (D.a == 'teoria') this.teoria(this.u.teoria); if (D.a == 'zosit') this.teoria(['omyly', 'Z7', 'Z8', '21', '66']); }
    });
    $('spatMenu').onclick = () => this.rezim == 'P' || this.rezim == 'C' ? this.zoznam(this.rezim) : this.menu(); $('spusti').onclick = () => this.spusti();
    $('zvuk').onclick = () => { this.stav.ticho = Zvuk.ticho = !Zvuk.ticho; this.uloz(); Zvuk.zapni(); this.zvukT(); };
    $('uloha').addEventListener('change', e => this.rezim == 'C' && Cviko.zmena(e.target)); $('uloha').addEventListener('keydown', e => { if (e.key == 'Enter' && e.target.matches('input[type=text]')) e.target.closest('[data-i]')?.querySelector('[data-a=over]')?.click(); });
    $('svetlo').oninput = e => { if (!Kamera.tok) this.O.svetlo = +e.target.value; }; $('hlas').oninput = e => { if (!Mikrofon.tok) this.O.hlas = +e.target.value; };
    $('lista').addEventListener('input', e => { if (e.target.id == 'rv') { this.diel(this.vybrany).h = +e.target.value; } }); $('lista').addEventListener('change', e => { if (e.target.id == 'rv' && this.rezim == 'V') this.zmenene(); });
    const drz = z => e => { if (e.target.id != 'drz' && z || !z && !this.drzi) return; if (e.key && e.key != ' ' && e.key != 'Enter' || e.repeat) return; const p = z ? this.diel(this.vybrany) : this.drzi; this.drzi = z ? p : null; if (p) { p.zap = z; Zvuk.cvak(.2); this.verzia++; $('scena').innerHTML && this.prekresliDiel(p); } };
    $('lista').addEventListener('pointerdown', drz(true)); addEventListener('pointerup', drz(false)); $('lista').addEventListener('keydown', drz(true)); addEventListener('keyup', drz(false)); addEventListener('blur', drz(false));
    const sen = (b, Z, ano, nie, chyba) => async () => { if (Z.tok) Z.vypni(); else try { await Z.zapni(); } catch { this.okno(chyba, '<p>Prehliadač prístup nepovolil alebo zariadenie chýba. Povoľ ho v nastaveniach stránky, dovtedy funguje posuvník. Prístup vyžaduje zabezpečenú adresu https.</p>', [['Rozumiem']]); } const z = !!Z.tok; $(b).setAttribute('aria-pressed', z); $(b).textContent = z ? nie : ano; if (b == 'kamera') { $('video').hidden = !z; $('svetlo').disabled = z; } else { $('hlas').disabled = z; if (!z) this.O.hlas = +($('hlas').value = 0); this.podpis = null; } };
    $('kamera').onclick = sen('kamera', Kamera, 'Merať kamerou', 'Vypnúť kameru', 'Kamera nie je dostupná'); $('mikrofon').onclick = sen('mikrofon', Mikrofon, 'Počúvať mikrofónom', 'Vypnúť mikrofón', 'Mikrofón nie je dostupný');
  },
  prekresliDiel() { const v = this.vybrany; $('scena').innerHTML = Kresli.scena(this.O.P, this.d3, { ciel: this.cakaCiel, vybrany: v, vrstva: this.vrstva }); this.ziary = new Map([...$('scena').querySelectorAll('[data-z]')].map(e => [e, this.diel(e.dataset.z)])); },
  zvukT() { $('zvuk').textContent = Zvuk.ticho ? 'Zvuk vypnutý' : 'Zvuk zapnutý'; $('zvuk').setAttribute('aria-pressed', !Zvuk.ticho); }
};
document.body.insertAdjacentHTML('afterbegin', Kresli.defs); Hra.nacitaj(); Zvuk.ticho = Hra.stav.ticho; Hra.zvukT(); Hra.vstup(); Hra.menu(); requestAnimationFrame(t => Hra.snimka(t));
