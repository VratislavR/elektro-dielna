// Pracovný list vo výučbe: predpoklad, zapojenie, tabuľky, otázky a záver. Odpovede sa ukladajú.
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const Cviko = {
  otvor(u) { this.u = u; this.K = krokyCviku(u); this.casti = Object.keys(u.kroky); this.o = Hra.stav.odp[u.id] ||= {}; this.cast = this.casti.find(c => !this.K.filter(k => k.cast == c).every(k => this.hotovyKrok(k))) || this.casti[0]; this.exp = new Map(); this.zapoj(); },
  ocak(p) { if (!this.exp.has(p)) this.exp.set(p, ocakavana(p)); return this.exp.get(p); },
  spravnaBunka(k, r, s) { const p = k.riadky[r][s], v = this.o[k.kluc]?.[r + '/' + s]; if (v == null || v === '') return null; if (p.moznosti) return +v == p.ok; if (p.podiel) { const [u, i] = [cislo(this.o[k.kluc][r + '/1']), cislo(this.o[k.kluc][r + '/2'])]; return u && i ? sedi(v, u / i * 1e3, { tol: .03, d: 0 }) : false; } return sedi(v, this.ocak(p), p); },
  bunky: k => k.riadky.flatMap((r, i) => r.map((p, j) => typeof p == 'object' ? [i, j] : null).filter(Boolean)),
  hotovyKrok(k) {
    const v = this.o[k.kluc];
    if (k.t == 'volba') return v != null && (k.cast == 'Predpoklad' || v == k.ok); if (k.t == 'zapoj') return v >= k.ciele.length; if (k.t == 'tab') return this.bunky(k).every(([r, s]) => this.spravnaBunka(k, r, s));
    if (k.t == 'dopln') return v != null && k.ok.map(bezDiakritiky).includes(bezDiakritiky(v)); if (k.t == 'poradie') return v?.length == k.o.length; if (k.t == 'otazka') return !!v?.hotovo; if (k.t == 'mriezka') return !!v; return true;
  },
  zapoj() { const k = this.K.find(k => k.cast == this.cast && k.t == 'zapoj'); if (k && this.akt != k.kluc + this.u.id) { this.akt = k.kluc + this.u.id; Hra.nastavCiele(k, Math.min(this.o[k.kluc] || 0, k.ciele.length)); } },
  hotovo() { return this.K.every(k => this.hotovyKrok(k)); },
  zapis(k, v) { this.o[k.kluc] = v; Hra.uloz(); if (this.hotovo() && !Hra.stav.hotove[this.u.id]) Hra.hotovo(); },
  blok(k, i) {
    const v = this.o[k.kluc], ok = this.hotovyKrok(k), id = 'k' + i;
    if (k.t == 'volba') return `<fieldset data-i="${i}"><legend>${k.q}</legend>${k.o.map((o, j) => `<label><input type="radio" name="${id}" value="${j}" ${v == j ? 'checked' : ''}> ${o}</label>`).join('')}${v == null ? '' : k.cast == 'Predpoklad' ? '<p class="inf">Zapísané. Pokus ukáže, či to platí.</p>' : ok ? '<p class="dob">Správne.</p>' : '<p class="zla">Nesedí s pokusom. Skús to ešte raz na doske.</p>'}</fieldset>`;
    if (k.t == 'zapoj') return `<div data-i="${i}"><p>${k.text}</p>${Hra.cieleHtml(k.ciele, this.akt == k.kluc + this.u.id ? Hra.c : v || 0)}<div class="tl"><button data-a="ukaz">Ukáž ďalší diel</button></div></div>`;
    if (k.t == 'udaje') return `<table>${this.hlava(k)}${k.riadky.map(r => `<tr>${r.map(b => `<td>${b}</td>`).join('')}</tr>`).join('')}</table>`;
    if (k.t == 'tab') return `<table data-i="${i}">${this.hlava(k)}${k.riadky.map((r, a) => `<tr>${r.map((b, s) => typeof b != 'object' ? `<th scope="row">${b}</th>` : this.bunka(k, a, s, b)).join('')}</tr>`).join('')}</table>`;
    if (k.t == 'otazka') return `<div data-i="${i}"><label class="blok">${k.q}<textarea rows="2">${esc(v?.text || '')}</textarea></label>${v?.hotovo ? `<p class="inf"><b>Porovnaj:</b> ${k.odp}</p>` : '<button data-a="porovnaj">Porovnať s odpoveďou</button>'}</div>`;
    if (k.t == 'dopln') return `<div data-i="${i}"><label class="blok">Doplň vetu: <span>${k.pred} <input type="text" value="${esc(v ?? '')}" autocomplete="off" aria-label="Chýbajúce slovo">${k.po}</span></label>${v ? ok ? '<p class="dob">Správne.</p>' : '<p class="zla">Skús iné slovo.</p>' : ''}<button data-a="over">Overiť</button></div>`;
    if (k.t == 'poradie') { const z = v || []; return `<div data-i="${i}"><p>${k.q}</p><ol class="por">${z.map(x => `<li>${x}</li>`).join('')}</ol><div class="tl">${k.o.filter(x => !z.includes(x)).sort((a, b) => a.localeCompare(b, 'sk')).map(x => `<button data-a="dalsi" data-v="${x}">${x}</button>`).join('')}</div>${ok ? '<p class="dob">Poradie je správne.</p>' : ''}<p class="zla" hidden>Pozri do tabuľky, tento má väčšiu rezistivitu než niektorý zo zvyšných.</p></div>`; }
    if (k.t == 'mriezka') return `<div data-i="${i}"><p>${k.text}</p><canvas id="mriezka" width="680" height="440" role="img" aria-label="Kovová mriežka: ióny kmitajú, voľné elektróny sa medzi nimi pohybujú a narážajú do nich"></canvas><div class="tl"><button data-a="pole" aria-pressed="${!!this.pole}">Elektrické pole</button></div></div>`;
    return `<div>${this.graf()}</div>`;
  },
  hlava: k => `<tr>${k.hl.map(h => `<th scope="col">${h}</th>`).join('')}</tr>`,
  bunka(k, r, s, p) { const v = this.o[k.kluc]?.[r + '/' + s] ?? '', ok = this.spravnaBunka(k, r, s), m = `<i class="${ok ? 'dob' : 'zla'}">${ok == null ? '' : ok ? '✓' : '✗'}<span class="sr">${ok == null ? '' : ok ? 'správne' : 'nesprávne'}</span></i>`, a = `data-b="${r}/${s}" aria-label="${esc(k.riadky[r][0] + ', ' + k.hl[s])}"`; return `<td>${p.moznosti ? `<select ${a}><option value=""></option>${p.moznosti.map((o, j) => `<option value="${j}" ${v !== '' && v == j ? 'selected' : ''}>${o}</option>`).join('')}</select>` : `<input type="text" inputmode="decimal" value="${esc(v)}" ${a}><small>${p.j}</small>`}${m}</td>`; },
  // Graf z hodnôt, ktoré hráč nameral v častiach A a B
  graf() {
    const X = u => 40 + u / 3.2 * 250, Y = i => 170 - i / 3 * 150, b = c => { const k = this.K.find(k => k.cast == c && k.t == 'tab'); return k.riadky.map((r, i) => [cislo(this.o[k.kluc]?.[i + '/1']), cislo(r[0])]).filter(q => q[0] >= 0).sort((a, b) => a[0] - b[0]); }, A = b('Časť A'), B = b('Časť B');
    const c = (S, t) => S.length ? `<path class="${t}" d="M${S.map(q => X(q[0]) + ' ' + Y(q[1])).join('L')}"/>${S.map(q => `<circle cx="${X(q[0])}" cy="${Y(q[1])}" r="4" class="${t}b"/>`).join('')}` : '';
    return `<p>Body sú tvoje namerané hodnoty z častí A a B.</p><svg class="obr" viewBox="0 0 300 205" role="img" aria-label="Voltampérová charakteristika rezistora a LED"><path class="mr" d="${[0, .5, 1, 1.5, 2, 2.5, 3].map(u => `M${X(u)} 20V170`).join('') + [1, 2, 3].map(i => `M40 ${Y(i)}H290`).join('')}"/><path class="os" d="M40 14V170H292"/>${[0, 1, 2, 3].map(u => `<text x="${X(u)}" y="186" text-anchor="middle">${u}</text><text x="32" y="${Y(u) + 4}" text-anchor="end">${u}</text>`).join('')}<text x="290" y="201" text-anchor="end">U (V)</text><text x="46" y="18">I (mA)</text>${c([[0, 0], ...A], 'k1')}${c([[0, 0], [1.4, 0], ...B], 'k2')}<text x="${X(1.55)}" y="${Y(1.95)}" text-anchor="end">rezistor 1 kΩ</text><text x="${X(1.9)}" y="${Y(2.6)}">LED</text></svg>${A.length + B.length < 10 ? '<p class="inf">Najprv doplň tabuľky v častiach A a B.</p>' : ''}`;
  },
  html() {
    return `<p class="mal">Cvičenie ${this.u.cislo}, list ${this.u.list}</p><h2>${this.u.nazov}</h2><p>${this.u.ciel}</p><div class="casti" role="group" aria-label="Časti cvičenia">${this.casti.map(c => { const h = this.K.filter(k => k.cast == c).every(k => this.hotovyKrok(k)); return `<button data-cast="${c}" aria-pressed="${c == this.cast}">${h ? '✓ ' : ''}${c}</button>`; }).join('')}</div>${this.K.map((k, i) => k.cast == this.cast ? this.blok(k, i) : '').join('')}<div class="tl"><button data-a="teoria">Teória</button>${this.casti.at(-1) != this.cast ? '<button data-a="dalej">Ďalej</button>' : ''}</div>`;
  },
  kresli() { const e = $('uloha'), y = e.scrollTop; e.innerHTML = this.html(); e.scrollTop = y; if ($('mriezka')) this.mriezka(); },
  prejdi(c) { this.cast = c; this.zapoj(); this.kresli(); $('uloha').scrollTop = 0; Hra.obnov(); },
  klik(b) {
    if (b.dataset.cast) return this.prejdi(b.dataset.cast); const a = b.dataset.a, d = b.closest('[data-i]'), k = d && this.K[d.dataset.i];
    if (a == 'dalej') this.prejdi(this.casti[this.casti.indexOf(this.cast) + 1]); else if (a == 'teoria') Hra.teoria(this.u.teoria); else if (a == 'ukaz') Hra.ukaz();
    else if (a == 'porovnaj') { const t = d.querySelector('textarea').value.trim(); if (!t) return d.querySelector('textarea').focus(); this.zapis(k, { text: t, hotovo: 1 }); this.kresli(); }
    else if (a == 'over') { this.zapis(k, d.querySelector('input').value); this.kresli(); }
    else if (a == 'dalsi') { const z = this.o[k.kluc] || []; if (k.o[z.length] == b.dataset.v) { this.zapis(k, [...z, b.dataset.v]); this.kresli(); } else d.querySelector('.zla').hidden = false; }
    else if (a == 'pole') { this.pole = !this.pole; b.setAttribute('aria-pressed', this.pole); if (this.pole) this.zapis(k, 1); }
  },
  zmena(t) {
    const d = t.closest('[data-i]'), k = d && this.K[d.dataset.i]; if (!k) return;
    if (k.t == 'volba') { this.zapis(k, +t.value); this.kresli(); $('uloha').querySelector(`[data-i="${d.dataset.i}"] input:checked`)?.focus(); }
    if (k.t == 'tab') { this.zapis(k, { ...this.o[k.kluc], [t.dataset.b]: t.value }); for (const [r, s] of this.bunky(k)) { const e = d.querySelector(`[data-b="${r}/${s}"]`).closest('td').querySelector('i'), ok = this.spravnaBunka(k, r, s); e.className = ok ? 'dob' : 'zla'; e.innerHTML = ok == null ? '' : ok ? '✓<span class="sr">správne</span>' : '✗<span class="sr">nesprávne</span>'; } }
    if (k.t == 'otazka' && this.o[k.kluc]) this.zapis(k, { ...this.o[k.kluc], text: t.value });
  },
  mriezka() {
    const c = $('mriezka'), g = c.getContext('2d'), I = []; for (let y = 0; y < 3; y++) for (let x = 0; x < 5; x++) I.push([34 + x * 68, 40 + y * 70]); const E = Array.from({ length: 16 }, (_, i) => ({ x: i * 21.5, y: (i * 97) % 220, u: Math.random() * 6.3, v: 0 })), pokoj = matchMedia('(prefers-reduced-motion: reduce)').matches;
    g.scale(2, 2); const snimka = t => { if (!c.isConnected) return; g.fillStyle = '#fbf3df'; g.fillRect(0, 0, 340, 220); g.textAlign = 'center'; g.textBaseline = 'middle';
      for (const [x, y] of I) { const a = x + Math.sin(t / 60 + x + y) * 2.5, b = y + Math.cos(t / 71 + x * 2 + y) * 2.5; g.fillStyle = '#c98a2b'; g.beginPath(); g.arc(a, b, 16, 0, 7); g.fill(); g.fillStyle = '#2c1a10'; g.font = '700 20px "Roboto Slab","Zilla Slab",serif'; g.fillText('+', a, b + 1); }
      for (const e of E) { if (this.pole) e.v = Math.min(1.6, e.v + .035); else e.v *= .97; e.x += Math.cos(e.u) * 1.7 - e.v; e.y += Math.sin(e.u) * 1.7; if (I.some(([x, y]) => (x - e.x) ** 2 + (y - e.y) ** 2 < 380)) { e.x -= Math.cos(e.u) * 3; e.y -= Math.sin(e.u) * 3; e.u += 2 + Math.random() * 2; e.v = 0; } e.x = (e.x + 340) % 340; if (e.y < 6 || e.y > 214) { e.u = -e.u; e.y = Math.max(6, Math.min(214, e.y)); } g.fillStyle = '#1f5f9e'; g.beginPath(); g.arc(e.x, e.y, 6, 0, 7); g.fill(); g.fillStyle = '#fff'; g.fillRect(e.x - 3, e.y - .8, 6, 1.6); }
      if (this.pole) { g.fillStyle = '#a3202f'; g.fillText('−', 330, 110); g.fillText('+', 10, 110); } if (!pokoj) requestAnimationFrame(snimka); }; snimka(0);
  }
};
