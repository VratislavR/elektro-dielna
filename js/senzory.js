// Kamera, mikrofón a reproduktor hráčovho zariadenia. Obraz ani zvuk neopúšťa prehliadač a nikam sa neukladá.
const Zvuk = {
  ac: null, ticho: false,
  zapni() { try { this.ac ||= new AudioContext(); this.ac.resume(); this.von ||= (() => { const g = this.ac.createGain(), k = this.ac.createDynamicsCompressor(); g.connect(k); k.connect(this.ac.destination); return g; })(); this.von.gain.value = this.ticho ? 0 : 1; } catch { this.ac = null; } return this.ac; },
  // cvaknutie kontaktu: krátky šum
  cvak(v = .25) { const ac = this.zapni(); if (!ac) return; const n = ac.sampleRate * .03, b = ac.createBuffer(1, n, ac.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / n * 9); const s = ac.createBufferSource(), f = ac.createBiquadFilter(), g = ac.createGain(); f.type = 'bandpass'; f.frequency.value = 2400; g.gain.value = v; s.buffer = b; s.connect(f); f.connect(g); g.connect(this.von); s.start(); },
  // opakuje vypočítaný periodický priebeh z reproduktora
  slucka(p) {
    this.zdroj?.g.gain.setTargetAtTime(0, this.ac.currentTime, .01); this.zdroj?.s.stop(this.ac.currentTime + .08); this.zdroj = null; if (!p || !this.zapni()) return;
    const b = this.ac.createBuffer(1, p.vz.length, p.sr), st = p.vz.reduce((a, x) => a + x, 0) / p.vz.length; b.getChannelData(0).set(p.vz.map(x => (x - st) / p.pp)); const s = this.ac.createBufferSource(), g = this.ac.createGain(); s.buffer = b; s.loop = true; g.gain.value = 0; g.gain.setTargetAtTime(Math.min(.35, p.pp), this.ac.currentTime, .015); s.connect(g); g.connect(this.von); s.start(); this.zdroj = { s, g };
  },
  // tón zvukového čipu, volá sa v každom snímku
  cip(f, g) { if (!this.ac) return; if (!this.o) { if (!g) return; this.o = this.ac.createOscillator(); this.og = this.ac.createGain(); this.og.gain.value = 0; this.o.type = 'square'; this.o.connect(this.og); this.og.connect(this.von); this.o.start(); } const t = this.ac.currentTime; if (f) this.o.frequency.setTargetAtTime(f, t, .003); this.og.gain.setTargetAtTime(f ? Math.min(.18, g * .4) : 0, t, .008); },
  ticha() { if (!this.ac) return; this.slucka(null); this.cip(0, 0); Mikrofon.dopredu(0); }
};
const Kamera = {
  tok: null, video: null,
  async zapni() { const tok = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 160 }, height: { ideal: 120 } } }); const v = this.video = document.getElementById('video'); v.srcObject = this.tok = tok; await v.play(); this.c ||= Object.assign(document.createElement('canvas'), { width: 32, height: 24 }).getContext('2d', { willReadFrequently: true }); },
  vypni() { this.tok?.getTracks().forEach(t => t.stop()); this.tok = null; if (this.video) this.video.srcObject = null; },
  // Priemerný jas obrazu 0 až 1. Zakrytý objektív dáva asi 12 z 255, bežná miestnosť okolo 110.
  jas() { if (!this.tok || this.video.readyState < 2) return null; this.c.drawImage(this.video, 0, 0, 32, 24); const d = this.c.getImageData(0, 0, 32, 24).data; let s = 0; for (let i = 0; i < d.length; i += 4) s += .2126 * d[i] + .7152 * d[i + 1] + .0722 * d[i + 2]; return Math.max(0, Math.min(1, (s / 768 - 12) / 130)); }
};
const Mikrofon = {
  tok: null,
  async zapni() { const tok = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: false } }), ac = Zvuk.zapni(); if (!ac) { tok.getTracks().forEach(t => t.stop()); throw new Error('zvuk'); } this.tok = tok; this.zdroj = ac.createMediaStreamSource(tok); this.an = ac.createAnalyser(); this.an.fftSize = 1024; this.g = ac.createGain(); this.g.gain.value = 0; this.zdroj.connect(this.an); this.zdroj.connect(this.g); this.g.connect(Zvuk.von); this.b = new Float32Array(1024); },
  vypni() { this.tok?.getTracks().forEach(t => t.stop()); this.tok = null; this.zdroj?.disconnect(); this.g?.disconnect(); },
  hlas() { if (!this.tok) return null; this.an.getFloatTimeDomainData(this.b); let s = 0; for (const x of this.b) s += x * x; return Math.min(1, Math.max(0, Math.sqrt(s / 1024) - .008) * 6); },
  // mikrofón do reproduktora, zosilnenie obmedzené proti pískaniu
  dopredu(g) { if (this.tok) this.g.gain.setTargetAtTime(Math.min(1.2, g), Zvuk.ac.currentTime, .05); }
};
