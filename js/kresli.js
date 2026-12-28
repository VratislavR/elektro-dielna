// Kreslenie dosky. Ten istý diel sa kreslí zhora aj v 3D, v 3D dostane pod seba bočné steny.
const KR = 64, HR = 14, VR = 17, C30 = .866; // rozostup kolíkov, hrúbka dielu, výška vrstvy
const svet = ([x, y]) => [(x + 1) * KR, (y + 1) * KR];
const premietni = (d3, [x, y], z = 0) => d3 ? [(x - y) * C30, (x + y) / 2 - z] : [x, y];
const spat = (d3, X, Y, z = 0) => { if (!d3) return [X / KR - 1, Y / KR - 1]; const a = X / C30, b = 2 * (Y + z); return [(a + b) / 2 / KR - 1, (b - a) / 2 / KR - 1]; };
const POHLADY = { top: '14 14 684 494', d3: '-412 -40 996 676' };
const stmav = (c, f = .6) => '#' + [1, 3, 5].map(i => Math.round(parseInt(c.slice(i, i + 2), 16) * f).toString(16).padStart(2, '0')).join('');
const kontakt = (x, y) => `<circle cx="${x}" cy="${y}" r="14" class="sn"/><circle cx="${x}" cy="${y}" r="6.5" class="sn2"/>`;
const ZNAKY = {
  S: '<path d="M-38 0H-14M16 0H38"/><path class="paka"/><circle cx="-14" cy="0" r="3.5" fill="#fff"/><circle cx="16" cy="0" r="3.5" fill="#fff"/>',
  T: '<path d="M-38 0H-16M16 0H38M0 -14V-22M-10 -22H10"/><path class="paka"/><circle cx="-16" cy="0" r="3.5" fill="#fff"/><circle cx="16" cy="0" r="3.5" fill="#fff"/>',
  R: '<path d="M-38 0H-24L-20 -9L-12 9L-4 -9L4 9L12 -9L20 9L24 0H38"/>', L: '<circle r="15"/><path d="M-38 0H-15M15 0H38M-10.6 -10.6L10.6 10.6M-10.6 10.6L10.6 -10.6"/>',
  D: '<path d="M-38 0H-12M12 0H38M-12 -12L12 0L-12 12ZM12 -12V12"/>', M: '<path d="M-38 0H-17M17 0H38"/><g class="vrtula"><path d="M0 0C-6 -9 -4 -18 0 -19C4 -18 6 -9 0 0M0 0C9 -6 18 -4 19 0C18 4 9 6 0 0M0 0C6 9 4 18 0 19C-4 18 -6 9 0 0M0 0C-9 6 -18 4 -19 0C-18 -4 -9 -6 0 0" fill="#f6e8cc" stroke-width="1.5"/></g>',
  Z: '<path d="M-38 0H-12M14 0H38M-12 -7H-2L10 -15V15L-2 7H-12Z"/>', X: '<path d="M-38 0H-13M13 0H38M13 -15V15"/><circle r="13"/>', P: '<path d="M-38 0H-20M20 0H38M-20 -8H20V8H-20ZM-6 -20L2 -12M6 -20L14 -12"/>',
  C: '<path d="M-38 0H-5M5 0H38M-5 -15V15M5 -15V15"/>', E: '<path d="M-38 0H-5M6 0H38M-5 -15V15M11 -14Q1 0 11 14M-24 -13V-5M-28 -9H-20"/>', G: '<path d="M-38 0H38" stroke-width="16" stroke="#777"/>'
};
const TRI = { V: '<path d="M-50 0H-24L-20 -9L-12 9L-4 -9L4 9L12 -9L20 9L24 0H50M0 46V16M-5 22L0 13L5 22"/>', N: '<path d="M-50 0H-22L-6 18M50 0H22L6 18M-16 18H16M0 18V46M20 9L20 1L12 5"/>', O: '<path d="M-50 0H-22L-6 18M50 0H22L6 18M-16 18H16M0 18V46M8 8L7 17L16 15"/>', Y: '<path d="M-50 0H-12M12 0H50M-12 -12L12 0L-12 12ZM12 -12V12M12 6L0 28V46"/>', H: '<path d="M-6 14V-8L9 -12V10"/><circle cx="-10" cy="14" r="4.5" fill="#fff"/><circle cx="5" cy="10" r="4.5" fill="#fff"/>', A: '<path d="M-14 6Q-7 -14 0 6T14 6"/>' };

// Obrys tela v súradniciach dielu (kolík 0 je počiatok)
function telo(p, farba, extra = '') {
  const D = DIELY[p.k], w = 46;
  if (p.k == 'B1') return `<rect x="-26" y="-39" width="180" height="78" rx="11" fill="${farba}" ${extra}/>`;
  if (p.k == 'U3') return `<rect x="-25" y="-25" width="242" height="178" rx="12" fill="${farba}" ${extra}/>`;
  if (D.piny.length == 3 && !D.vodic) return `<path d="M0 0H128L64 64Z" fill="${farba}" stroke="${farba}" stroke-width="${w}" stroke-linejoin="round" ${extra}/>`;
  return `<path d="M0 0H${(D.telo.length - 1) * KR || .01}" stroke="${farba}" stroke-width="${w}" stroke-linecap="round" ${extra}/>`;
}
// Vrchná strana dielu. Text sa otáča späť, aby sa dal čítať.
function lice(p) {
  const D = DIELY[p.k], c = p.zly ? '#3b3532' : D.farba, r = (p.r || 0) * 90, text = (x, y, t, v = 13) => `<text transform="translate(${x} ${y}) rotate(${r == 180 ? 180 : r == 270 ? 90 : r == 90 ? -90 : 0})" y="${v / 3}" text-anchor="middle" font-size="${v}">${t}</text>`; let o = telo(p, c);
  if (p.k == 'B1') o += [-20, 20].map(y => `<rect x="16" y="${y - 13}" width="96" height="26" rx="5" fill="#c98a2b"/><rect x="${y < 0 ? 9 : 112}" y="${y - 5}" width="7" height="10" fill="#ecc97a"/>`).join('') + text(64, 0, '3 V', 17) + text(26, 0, '+', 22) + text(102, 0, '−', 22);
  else if (p.k == 'U3') o += '<rect x="20" y="22" width="152" height="84" rx="5" fill="#0d0f12"/>' + text(96, 64, '555', 26);
  else if (D.vodic) { if (D.telo.length > 1) o += `<path d="M6 -16H${(D.telo.length - 1) * KR - 6}" class="lesk"/>`; }
  else if (D.piny.length == 3) o += `<g class="zn" transform="translate(64 0)">${TRI[D.znak]}</g>` + (D.popy ? text(24, -12, D.popy[0]) + text(104, -12, D.popy[1]) + text(D.popy[2].length > 1 ? 88 : 80, 42, D.popy[2]) : '');
  else o += `<g class="zn" transform="translate(64 0)">${ZNAKY[D.znak]}</g>` + (/^[RCG]\d/.test(p.k) ? `<text transform="translate(64 17)${r >= 180 ? ' rotate(180)' : ''}" y="4" text-anchor="middle" font-size="11.5">${D.skr.replace(/^\S+ /, '')}</text>` : '') + (D.znak == 'D' ? text(30, -13, '+', 15) : '');
  if (D.led || p.k == 'L1') o += `<circle class="ziara" data-z="${p.id}" cx="64" r="62" fill="url(#g${p.k})" opacity="0"/>`;
  if (p.zly) o += '<path d="M44 -16L84 16M84 -16L44 16" stroke="#ff9d5c" stroke-width="5"/>';
  if (p.zap != null || /^S\d/.test(p.k)) o = o.replace('<path class="paka"/>', p.k == 'S1' ? `<path d="M-14 0L${p.zap ? '16 0' : '12 -13'}"/>` : `<path d="M-16 ${p.zap ? 0 : -12}H16"/>`);
  return o + D.piny.map(([x, y]) => kontakt(x * KR, y * KR)).join('');
}
const naMieste = (p, s) => { const [x, y] = svet([p.x, p.y]); return `<g transform="translate(${x} ${y}) rotate(${(p.r || 0) * 90})">${s}</g>`; };
const plocha = z => `matrix(${C30} .5 ${-C30} .5 0 ${-z})`;

const Kresli = {
  // Prechody a tieň sú v dokumente raz, mimo skrytých obrazoviek
  defs: '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>' + [['L1', '#ffd98a'], ['D1', '#ff4d63'], ['D2', '#5dff74']].map(([k, c]) => `<radialGradient id="g${k}"><stop offset="0" stop-color="${c}"/><stop offset=".35" stop-color="${c}" stop-opacity=".75"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></radialGradient>`).join('') + '<filter id="tien" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="8"/></filter></defs></svg>',
  doska(d3) {
    const r = (c, x = '') => `<rect x="24" y="24" width="${SIRKA * KR + 16}" height="${VYSKA * KR + 16}" rx="18" fill="${c}" ${x}/>`; let o = '';
    if (d3) { o += `<g transform="${plocha(-52)}" filter="url(#tien)" opacity=".45">${r('#140802')}</g>`; for (let z = -26; z < 0; z += 3) o += `<g transform="${plocha(z)}">${r('#9c7638')}</g>`; }
    let v = r('#e8d9b5', 'stroke="#8f6b34" stroke-width="2.5"') + '<path class="mr" d="'; for (let x = 1; x <= SIRKA; x++) v += `M${x * KR} 36V${VYSKA * KR + 28}`; for (let y = 1; y <= VYSKA; y++) v += `M36 ${y * KR}H${SIRKA * KR + 28}`; v += '"/>';
    for (let x = 1; x <= SIRKA; x++) { v += `<text class="su" x="${x * KR - 15}" y="42">${x}</text>`; for (let y = 1; y <= VYSKA; y++) v += `<circle cx="${x * KR}" cy="${y * KR}" r="9" class="kol"/>`; } for (let y = 1; y <= VYSKA; y++) v += `<text class="su" x="36" y="${y * KR - 13}">${'ABCDEFG'[y - 1]}</text>`;
    return o + (d3 ? `<g transform="${plocha(0)}">${v}</g>` : v);
  },
  diel(p, v, d3, trieda = '') {
    const z = 3 + (v - 1) * VR; let o = '';
    if (d3) { for (let i = 0; i < HR; i += 2) o += `<g transform="${plocha(z + i)}">${naMieste(p, telo(p, stmav(p.zly ? '#3b3532' : DIELY[p.k].farba)))}</g>`; o += `<g transform="${plocha(z + HR)}">${naMieste(p, lice(p))}</g>`; if (DIELY[p.k].led || p.k == 'L1') o += this.banka(p, z + HR); }
    else o = `<g transform="translate(${3 + v * 3} ${3 + v * 3})" opacity=".22">${naMieste(p, telo(p, '#1b0d04'))}</g>` + naMieste(p, lice(p));
    return `<g class="diel ${trieda}" data-id="${p.id}">${o}</g>`;
  },
  banka(p, z) { const D = DIELY[p.k], [a, b] = pinyDielu(p), [X, Y] = premietni(true, svet([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]), z), c = p.zly ? '#2a2422' : D.led ? stmav(D.led, .55) : '#cfc3a4', w = p.k == 'L1' ? 17 : 14; return `<g transform="translate(${X} ${Y})"><ellipse rx="${w}" ry="${w * .57}" fill="${stmav(c)}"/><path d="M${-w} 0v-15a${w} ${w} 0 0 1 ${2 * w} 0v15a${w} ${w * .57} 0 0 1 ${-2 * w} 0z" fill="${c}" opacity=".92"/><circle class="ziara" data-z="${p.id}" cy="-12" r="46" fill="url(#g${p.k})" opacity="0"/><path d="M${-w * .5} -16a8 8 0 0 1 6 -8" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>`; },
  // Kábel visí v oblúku. Multimeter má v strede krúžok s písmenom.
  kabel(p, vrch, d3, trieda = '') {
    const K = q => premietni(d3, svet(q), d3 ? (vrch[q] || 0) * VR + 6 : 0), [a, b] = [K(p.a), K(p.b)], d = Math.hypot(a[0] - b[0], a[1] - b[1]), s = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 26 - d * .16], c = (z, f) => `<path d="M${z} Q${(z[0] * 2 + s[0]) / 3} ${s[1]} ${s}" class="kab" stroke="${f}"/>`, mm = p.k == 'MM';
    let o = `<path d="M${a} Q${(a[0] * 2 + s[0]) / 3} ${s[1]} ${s} Q${(b[0] * 2 + s[0]) / 3} ${s[1]} ${b}" class="kabt"/>` + (mm ? c(a, '#c8322b') + c(b, '#1d1d1f') : c(a, '#d8a13a') + c(b, '#d8a13a')) + [a, b].map((q, j) => `<circle cx="${q[0]}" cy="${q[1]}" r="9" fill="${mm ? ['#c8322b', '#1d1d1f'][j] : '#d8a13a'}" stroke="#fff3d9" stroke-width="2.5"/>`).join('');
    if (mm) o += `<circle cx="${s[0]}" cy="${s[1]}" r="17" fill="#fff3d9" stroke="#2c1a10" stroke-width="3"/><text x="${s[0]}" y="${s[1] + 7}" class="mm">${p.rez == 'mA' ? 'A' : p.rez}</text>`;
    return `<g class="diel ${trieda}" data-id="${p.id}">${o}</g>`;
  },
  _kruh(q, vrch, d3, t, r = 20) { const [x, y] = premietni(d3, svet(q), d3 ? (vrch[q] || 0) * VR : 0); return `<ellipse cx="${x}" cy="${y}" rx="${r * (d3 ? 1.2 : 1)}" ry="${r * (d3 ? .7 : 1)}" class="${t}"/>`; },
  _vrch(P) { const v = vrstvy(P), vrch = {}; for (const p of P) for (const t of teloDielu(p)) vrch[t] = Math.max(vrch[t] || 0, v.get(p.id)); return vrch; },
  // Doska s dielmi, medzery medzi vrstvami a miesto pre ďalší diel (ciel)
  scena(P, d3, { ciel, vybrany, vrstva } = {}) {
    const { vrstvy: v, medzery } = spoje(P), vrch = this._vrch(P), hl = q => Math.max(...teloDielu(q).map(([x, y]) => x + y)), tr = p => (p.id == vybrany ? 'vyb ' : '') + (vrstva && v.get(p.id) != vrstva ? 'bled' : '');
    let o = this.doska(d3) + P.filter(p => !DIELY[p.k].kabel).sort((a, b) => v.get(a.id) - v.get(b.id) || hl(a) - hl(b)).map(p => this.diel(p, v.get(p.id), d3, tr(p))).join('');
    if (ciel && !DIELY[ciel.k].kabel) { const z = vrstvy([...P, ciel]).get(ciel.id); o += `<g class="ciel" ${d3 ? `transform="${plocha(3 + (z - 1) * VR)}"` : ''}>${naMieste(ciel, telo(ciel, '#ffd76a'))}</g>`; }
    o += P.filter(p => DIELY[p.k].kabel).map(p => this.kabel(p, vrch, d3, tr(p))).join('');
    if (ciel && DIELY[ciel.k].kabel) o += this._kruh(ciel.a, vrch, d3, 'ck') + this._kruh(ciel.b, vrch, d3, 'ck');
    return o + medzery.map(m => this._kruh(m.q, vrch, d3, 'medz', 24)).join('');
  },
  // Vrstva nad doskou, ktorá sa mení pri pohybe: diel v ruke, prvý koniec kábla, kurzor klávesnice
  nad(P, d3, { duch, ok, prvy, kurzor }) {
    const vrch = this._vrch(P); return (duch ? this.diel(duch, vrstvy([...P, duch]).get(duch.id), d3, 'duch' + (ok ? '' : ' zle')) : '') + (prvy ? this._kruh(prvy, vrch, d3, 'ck') : '') + (kurzor ? this._kruh(kurzor, vrch, d3, 'kur', 26) : '');
  },
  // Malý obrázok do zásuvky
  nahlad(k) {
    const D = DIELY[k], p = { id: 'n', k, r: 0 }; if (D.kabel) return `<svg viewBox="0 0 120 50" aria-hidden="true"><path d="M14 38Q60 -8 106 38" class="kab" stroke="${k == 'K' ? '#d8a13a' : '#c8322b'}"/><circle cx="14" cy="38" r="8" fill="${k == 'K' ? '#d8a13a' : '#c8322b'}"/><circle cx="106" cy="38" r="8" fill="${k == 'K' ? '#d8a13a' : '#1d1d1f'}" stroke="#fff3d9"/>${k == 'MM' ? '<circle cx="60" cy="16" r="14" fill="#fff3d9"/><text x="60" y="22" class="mm">V</text>' : ''}</svg>`;
    const X = Math.max(...D.telo.map(q => q[0])) * KR, Y = Math.max(...D.telo.map(q => q[1])) * KR, h = p.k == 'B1' ? 42 : 27; return `<svg viewBox="${-32} ${-h - 4} ${X + 64} ${Y + 2 * h + 8}" aria-hidden="true">${lice(p).replace(/ data-z="n"/g, '')}</svg>`;
  }
};
