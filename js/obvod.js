// Živý obvod: z dielov na doske postaví prvky pre riešič a posúva ich v čase.
class Obvod {
  constructor(P = []) { this.P = P; this.svetlo = .6; this.hlas = 0; this.t = 0; this.bezi = false; this.skrat = false; this.ton = 0; this.prestav(); }
  prvky() {
    const s = this.spoje = spoje(this.P), B = this.P.find(p => p.k == 'B1') || this.P[0], zem = B && s.uzol(B, 1), n = (p, i) => { const u = s.uzol(p, i); return u === zem ? '-' : u; };
    return this.P.flatMap(p => { const D = DIELY[p.k], U = p.uzly = (D.kabel ? [0, 1] : D.piny).map((_, i) => n(p, i)); return p.zly ? [] : D.prvky(p, U, this).map((e, j) => (e.id = p.id + '/' + j, e.p = p, e)); });
  }
  // Po zmene zapojenia si kondenzátory nechajú náboj a tyristory stav
  prestav() {
    const stare = new Map((this.S?.E || []).map(k => [k.e.id, k])); this.E = this.prvky(); this.S = _siet(this.E); this.x = new Float64Array(this.S.n);
    this.S.uzly.forEach((u, i) => { this.x[i] = this.staraU?.[u] || 0; });
    for (const k of this.S.E) { const s = stare.get(k.e.id); if (s) for (const v of ['uc', 'st', 'q', 'uv', 'vd', 'v2']) k[v] = s[v]; }
  }
  zapni() { this.skrat = false; this.t = 0; for (const k of this.S.E) { k.uc = 0; k.st.on = false; k.q = false; } this.x.fill(0); this.bezi = true; }
  vypni() { this.bezi = false; for (const p of this.P) p.I = p.U = p.nap = 0; }
  // Posunie čas o `kroky` krokov dĺžky dt a spriemeruje prúdy a napätia dielov
  posun(dt = .002, kroky = 8) {
    if (!this.bezi) return []; const { S, P } = this, zhorene = [], sI = new Map(), sU = new Map(), pam = S.E.some(k => /[TN]/.test(k.e.t)), V = n => { const i = S.ix.has(n) ? S.ix.get(n) : -1; return i < 0 ? 0 : this.x[i]; };
    for (let j = 0; j < kroky; j++) {
      this.x = _krok(S, this.t, dt, this.x); if (pam) _pamat(S, this.x, dt); this.t += dt;
      for (const k of S.E) { const p = k.e.p; if (k.e.id.endsWith('/0')) sI.set(p, (sI.get(p) || 0) + k.i / kroky); if (p.k == 'B1' && k.i > 1) this.skrat = true; if (k.i > (DIELY[p.k].Imax || 1e9) && !p.zly) { p.zly = true; zhorene.push(p); } }
      for (const p of P) { sU.set(p, (sU.get(p) || 0) + (V(p.uzly[0]) - V(p.uzly[1])) / kroky); p.nap = V(p.uzly[0]) - V(p.uzly[1]); }
    }
    for (const p of P) { p.I = p.zly ? 0 : sI.get(p) || 0; p.U = sU.get(p) || 0; }
    this.staraU = Object.fromEntries(S.uzly.map((u, i) => [u, this.x[i]]));
    if (this.skrat) this.vypni(); if (zhorene.length) this.prestav(); return zhorene;
  }
  // Pomocníci pre ciele úloh
  prud(k) { return Math.max(0, ...this.P.filter(p => p.k == k).map(p => Math.abs(p.I || 0))); }
  svieti(k) { return this.prud(k) > (k == 'L1' ? .1 : 5e-4); }
  ma(k, n = 1) { return this.P.filter(p => p.k == k).length >= n; }
  zap(k) { return this.P.some(p => p.k == k && p.zap); }
  udaj(rezim, i = 0) { return this.P.filter(p => p.k == 'MM' && p.rez == rezim).map(p => this.meria(p))[i]; }
  // Údaj multimetra v základných jednotkách. Odpor sa meria len bez zdroja.
  meria(p) { if (p.rez == 'V') return p.U || 0; if (p.rez == 'mA') return p.I || 0; if (this.P.some(q => q.k == 'B1')) return NaN; const i = p.I || 0; return i > 2e-8 ? p.U / i : Infinity; }
  // Napätie na reproduktore: krátky priebeh v jemnom kroku. Vráti periodický úsek a kmitočet, alebo null.
  priebeh() {
    const sp = this.P.find(p => p.k == 'SP'); if (!sp || !this.E.some(e => e.t == 'C') || !this.E.some(e => /[QNT]/.test(e.t))) return null;
    const dt = 1 / 40000, v = tran(this.prvky(), { T: .08, dt, okno: .05 }), N = 2000, u = Float32Array.from({ length: N }, (_, i) => v.u(sp.uzly[0], i * dt) - v.u(sp.uzly[1], i * dt)); this.prestav();
    const lo = Math.min(...u), hi = Math.max(...u); if (hi - lo < .02) return null; const st = (lo + hi) / 2, h = []; let dole = u[0] < st - (hi - lo) * .1;
    for (let i = 1; i < N; i++) { if (u[i] < st - (hi - lo) * .1) dole = true; else if (dole && u[i] > st + (hi - lo) * .1) { h.push(i); dole = false; } }
    if (h.length < 3) return null; const a = h[0], b = h.at(-1); return { f: (h.length - 1) / ((b - a) * dt), pp: hi - lo, vz: u.slice(a, b), sr: 1 / dt };
  }
  // Koľko voltov na reproduktore spraví čip alebo mikrofón (dva jednosmerné výpočty)
  zosilnenie(k) {
    const sp = this.P.find(p => p.k == 'SP'), z = this.P.find(p => p.k == k); if (!sp || !z || k != 'X1' && !(z.nap > 2)) return 0;
    const h0 = this.hlas, u = a => { if (k == 'X1') this.hlas = a; else this.cipU = a; const r = dc(this.prvky()); return r.U(sp.uzly[0]) - r.U(sp.uzly[1]); }, d = Math.abs(k == 'X1' ? u(.1) - u(0) : u(.8) - u(0)); this.hlas = h0; delete this.cipU; return d;
  }
}
