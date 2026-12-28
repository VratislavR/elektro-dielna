// Zapojenie je zoznam [diel, x, y, otočenie, zapnuté] alebo [kábel, kolík, kolík, režim]. Poradie je poradie skladania.
const PRIBEH = [], CVIKY = [];
const postav = l => l.map((q, i) => ({ id: 'v' + i, k: q[0], ...(DIELY[q[0]].kabel ? { a: q[1], b: q[2], ...(q[3] && { rez: q[3] }) } : { x: q[1], y: q[2], r: q[3] || 0, ...(q[4] && { zap: true }) }) }));

const TUTORIAL = {
  id: 'T', nazov: 'Prvé svetlo', kto: 'Zaučenie', pribeh: 'Vitaj v dielni. Najprv si vyskúšaš, ako sa skladá. Postav obvod so žiarovkou, žlté miesto na doske ti vždy ukáže, kam diel patrí.',
  navod: true, vzor: [['B1', 3, 2, 1], ['L1', 5, 2, 1], ['S1', 3, 2], ['W3', 3, 4]],
  kroky: ['Vezmi zo zásuvky <b>batériu</b> a ťukni na vyznačené miesto. Leží priamo na doske, to je vrstva 1.', 'Teraz <b>žiarovka</b>. Aj tá patrí na dosku, do vrstvy 1.', '<b>Vypínač</b> polož navrch tak, aby spojil + batérie so žiarovkou. Leží na nich, je teda vo vrstve 2.', 'Dlhým <b>vodičom 3</b> spoj dolné konce. Prúd potrebuje cestu tam aj späť.'],
  ciele: [['Obvod je pod prúdom a žiarovka svieti', O => O.svieti('L1')], ['Vypínačom si ju zhasol', O => O.bezi && !O.zap('S1') && O.ma('L1')]],
  zaver: 'Takto sa skladá všetko ostatné: <b>polož diel, spoj vrstvy, spusti</b>. Kontakty sa dotknú, len keď ležia v susedných vrstvách. Pohľad na dosku kedykoľvek prepneš medzi 3D a Zhora.', teoria: ['Z4']
};

// ---- Príbeh: dedo nechal dielňu a zákazky
const spinac = [['B1', 0, 2, 1], ['W7', 0, 0], ['W7', 0, 6], ['R1', 6, 2, 1], ['S1', 0, 2, 3], ['W3', 0, 4, 1]]; // dve lišty, hore + a dole −
const casovac = (rb, c, zataz) => [['B1', 0, 0, 1], ['W3', 0, 4, 1], ['B1', 0, 2, 1], ['U3', 4, 2], ['W3', 6, 6], ['W3', 4, 0, 1], ['R2', 5, 0, 1], ['W1', 0, 0], ['W7', 0, 0], [rb, 6, 2], [zataz, 6, 4], ['W1', 8, 6], ['R1', 8, 4, 1], ['W3', 4, 4, 1], [c, 5, 4, 1], ['W1', 0, 6], ['W1', 6, 6], ['W7', 0, 6], ['K', [8, 2], [5, 2]], ['K', [5, 4], [6, 2]], ['K', [7, 4], [4, 2]]];
const zmena = (O, m, ma) => { if (ma) m.bolo = true; return m.bolo && !ma; }; // najprv platilo, teraz neplatí
PRIBEH.push(
  { nazov: 'Lampa nad stolom', kto: 'Dielňa po dedovi', pribeh: 'Zdedil si starú elektro dielňu. Svetlo nad stolom nesvieti a v zásuvke našiel dedo zapísané: „Prúd potrebuje cestu tam aj späť.“ Zapoj žiarovku cez vypínač.',
    vzor: [['B1', 1, 2, 1], ['L1', 3, 2, 1], ['S1', 1, 2], ['W3', 1, 4]], ciele: [['Žiarovka svieti', O => O.svieti('L1')], ['Vypínač ju zhasne', (O, m) => O.bezi && O.ma('S1') && zmena(O, m, O.svieti('L1'))]], zaver: 'Uzavretý obvod svieti, prerušený nie. Je jedno, v ktorom mieste ho vypínač preruší.', teoria: ['Z4', 'Z3'] },
  { nazov: 'Kontrolka pre susedu', kto: 'Pani Oľga', pribeh: 'Na jej rádiu zhorela kontrolka. „Už tretia,“ sťažuje sa. Predošlý opravár dal LED priamo na batériu. Zapoj ju tak, aby vydržala.',
    vzor: [['B1', 1, 2, 1], ['W3', 3, 2], ['R1', 3, 4], ['S1', 1, 2], ['D1', 5, 2, 1], ['W3', 1, 4]], ciele: [['LED svieti prúdom najviac 20 mA', O => O.svieti('D1') && O.prud('D1') < .02]], zaver: 'LED drží asi 1,8 V. Zvyšok napätia musí ostať na rezistore a ten určí prúd.', teoria: ['20', 'Z8'] },
  { nazov: 'Vetráčik', kto: 'Kaviareň na rohu', pribeh: 'Čašník chce ventilátor, ktorý fúka, len kým drží tlačidlo. A nech sa vie točiť aj opačne, na odsávanie pary.',
    vzor: [['B1', 1, 2, 1], ['M1', 3, 2, 1], ['S2', 1, 2], ['W3', 1, 4]], ciele: [['Motor sa točí', (O, m) => { const p = O.P.find(p => p.k == 'M1'); if (p?.I > .03) m.a = 1; if (p?.I < -.03) m.b = 1; return m.a || m.b; }], ['Otočil si motor alebo batériu a točí sa opačne', (O, m) => { const p = O.P.find(p => p.k == 'M1'); if (p?.I > .03) m.a = 1; if (p?.I < -.03) m.b = 1; return m.a && m.b; }]], zaver: 'Smer otáčania určuje smer prúdu. Preto stačilo diel otočiť o 180°.', teoria: ['Z4', 'Z10'] },
  { nazov: 'Výklad s dvoma svetlami', kto: 'Kvetinárstvo', pribeh: 'Do výkladu treba červené a zelené svetlo. Keď jedno odstrániš, druhé musí svietiť ďalej.',
    vzor: [['B1', 0, 3, 1], ['W7', 0, 1], ['R1', 3, 3, 1], ['R1', 6, 3, 1], ['S1', 0, 3, 3], ['D1', 3, 1, 1], ['D2', 6, 1, 1], ['W7', 0, 5]], ciele: [['Svietia obe LED naraz', O => O.svieti('D1') && O.svieti('D2')], ['Jednu si odstránil a druhá svieti', O => O.svieti('D1') != O.svieti('D2') && O.ma('D1') + O.ma('D2') == 1]], zaver: 'Paralelné vetvy sú na sebe nezávislé, každá má plné napätie zdroja. V sérii by zhasli obe.', teoria: ['2', 'Z8'] },
  { nazov: 'Svetlo na čítanie', kto: 'Knižnica', pribeh: 'Čitatelia chcú svetlo, ktoré sa dá stlmiť. V zásuvke je potenciometer. Pozor na medzeru medzi vrstvami, vyplní ju spojka 1.',
    vzor: [['B1', 0, 3, 1], ['RV', 2, 3], ['R1', 3, 5], ['S1', 0, 3], ['D1', 3, 4], ['W1', 5, 5], ['W2', 5, 4, 1], ['W4', 0, 5]], ciele: [['LED svieti naplno, aspoň 5 mA', O => O.prud('D1') > .005], ['Stlmil si ju pod 0,2 mA', O => O.prud('D1') > 1e-6 && O.prud('D1') < 2e-4]], zaver: 'Potenciometer je rezistor s posuvným kolíkom. Väčší odpor v sérii znamená menší prúd.', teoria: ['Z8', 'Z7'] },
  { nazov: 'Strážca svetla', kto: 'Fotograf', pribeh: 'Fotograf potrebuje vedieť, či do tmavej komory nepreniká svetlo. Zapoj LED cez fotorezistor. Svetlo meria kamera tvojho telefónu alebo počítača, stačí ju zakryť rukou.',
    vzor: [['B1', 1, 2, 1], ['RP', 3, 2], ['R1', 3, 4], ['S1', 1, 2], ['D1', 5, 2, 1], ['W3', 1, 4]], ciele: [['Na svetle LED svieti', O => O.ma('RP') && O.svetlo > .45 && O.svieti('D1')], ['V tme zhasne', O => O.ma('RP') && O.ma('D1') && O.zap('S1') && O.bezi && O.svetlo < .25 && !O.svieti('D1')]], zaver: 'Fotorezistor má na svetle malý odpor a v tme veľký. Prúd LED sa podľa toho mení.', teoria: ['Z8', 'Z5'] },
  { nazov: 'Malý riadi veľký', kto: 'Dedov zošit', pribeh: 'V zošite je nákres tranzistora s poznámkou: „Pár mikroampérov do bázy a druhou stranou tečie dvestokrát viac.“ Over to. Tlačidlo smie dávať prúd len do bázy, cez 100 kΩ.',
    vzor: [...spinac, ['D1', 6, 0, 1], ['R5', 5, 5, 3], ['Q2', 6, 4, 1], ['W2', 5, 0, 1], ['W1', 5, 3], ['S2', 5, 3, 3]], ciele: [['LED svieti cez tranzistor, hoci do bázy ide cez 100 kΩ', O => O.ma('Q2') && O.ma('R5') && O.prud('D1') > .002 && O.prud('R5') < 1e-4]], zaver: 'Prúd kolektora je asi β-krát väčší než prúd bázy. Tlačidlo spína mikroampéry a LED dostane miliampéry.', teoria: ['21'] },
  { nazov: 'Nočná lampa', kto: 'Škôlka', pribeh: 'V spálni sa má svetlo zapnúť samo, keď sa zotmie. Presne naopak než u fotografa. Pomôže tranzistor a delič z rezistora a fotorezistora.',
    vzor: [...spinac, ['D1', 6, 0, 1], ['R4', 5, 5, 3], ['Q2', 6, 4, 1], ['W4', 5, 0, 1], ['W2', 3, 5, 1], ['RP', 5, 5, 2]], ciele: [['V tme lampa svieti', O => O.svetlo < .25 && O.svieti('D1')], ['Na svetle zhasne', O => O.ma('RP') && O.ma('D1') && O.zap('S1') && O.bezi && O.svetlo > .6 && !O.svieti('D1')]], zaver: 'V tme je na fotorezistore väčšia časť napätia, báza dostane prúd a tranzistor zopne.', teoria: ['3', '27'] },
  { nazov: 'Svetlo na schodoch', kto: 'Starý dom', pribeh: 'Po stlačení tlačidla má svetlo na schodoch svietiť ešte chvíľu, aby si stihol dôjsť hore. Energiu si zapamätá kondenzátor.',
    vzor: [...spinac, ['D1', 6, 0, 1], ['R4', 5, 5, 3], ['Q2', 6, 4, 1], ['W2', 5, 0, 1], ['W1', 5, 3], ['S2', 5, 3, 3], ['W4', 3, 3, 1], ['W1', 3, 3], ['C4', 5, 3, 2]], ciele: [['Po pustení tlačidla svieti ešte aspoň sekundu', (O, m) => { if (!O.ma('S2') || O.zap('S2')) { m.t = O.t; return false; } return O.svieti('D1') && O.t - m.t > 1; }], ['Potom sama zhasne', O => O.bezi && O.ma('D1') && !O.zap('S2') && !O.svieti('D1')]], zaver: 'Kondenzátor sa vybíjal cez 10 kΩ do bázy. Časová konštanta je τ = R · C = 10 kΩ · 100 µF = 1 s.', teoria: ['Z9', '9'] },
  { nazov: 'Lampa na tlesknutie', kto: 'Divadlo', pribeh: 'Osvetľovač nemá voľné ruky. Lampa má bliknúť, keď tleskne alebo zakričí. Mikrofón je v tvojom zariadení.',
    vzor: [...spinac, ['D1', 6, 0, 1], ['X1', 5, 5, 3], ['Q2', 6, 4, 1], ['W4', 5, 0, 1], ['W2', 3, 5, 1], ['R2', 5, 5, 2]], ciele: [['V tichu lampa nesvieti', O => O.bezi && O.zap('S1') && O.ma('X1') && O.ma('D1') && O.ma('Q2') && O.hlas < .08 && !O.svieti('D1')], ['Pri hluku sa rozsvieti', O => O.ma('X1') && O.hlas > .1 && O.svieti('D1')]], zaver: 'Hluk zmenšil odpor mikrofónu a napätie na báze prekročilo asi 0,65 V.', teoria: ['3', '21'] },
  { nazov: 'Maják', kto: 'Modelári', pribeh: 'Model majáka má blikať sám. Dedo na to mal časovač 555. Obvod potrebuje obe batérie v sérii a tri káble.',
    vzor: casovac('R4', 'C4', 'D1'), ciele: [['LED bliká sama, aspoň trikrát', (O, m) => { const s = O.svieti('D1'); if (s && m.s === false) m.n = (m.n || 0) + 1; m.s = s; return m.n >= 3; }]], zaver: 'Kondenzátor sa nabíja po dve tretiny napájania a vybíja po jednu tretinu. Perióda je 0,693 · (R<sub>A</sub> + 2R<sub>B</sub>) · C.', teoria: ['66', '9'] },
  { nazov: 'Nástroj, na ktorý sa nesiaha', kto: 'Hudobníčka Ema', pribeh: 'Ema chce nástroj, na ktorom hrá tieňom ruky. Vezmi maják, daj doň malý kondenzátor, namiesto LED reproduktor a namiesto rezistora fotorezistor.',
    vzor: casovac('RP', 'C2', 'SP'), ciele: [['Reproduktor znie', O => O.ton > 40], ['Svetlom si zmenil výšku tónu aspoň o oktávu', (O, m) => { if (O.ton > 40) { m.a = Math.min(m.a || 1e9, O.ton); m.b = Math.max(m.b || 0, O.ton); } return m.b > 2 * m.a; }]], zaver: 'Svetlo zmenšilo odpor, kondenzátor sa nabíjal rýchlejšie a tón stúpol.', teoria: ['66'] },
  { nazov: 'Hudobná skrinka', kto: 'Otvorenie dielne', pribeh: 'Dielňa dnes otvára. Zahraj hosťom melódiu z hudobného čipu. Jeho výstup je slabý, reproduktor musí budiť tranzistor.',
    vzor: [...spinac, ['SP', 6, 0, 1], ['Q2', 6, 4, 1], ['U1', 4, 4, 1], ['R2', 5, 5, 2], ['W1', 4, 0], ['W5', 4, 0, 1]], ciele: [['Reproduktor hrá melódiu cez tranzistor', O => O.ma('Q2') && O.hra > .1]], zaver: 'Dielňa hrá aj svieti. Vo voľnej hre máš teraz k dispozícii všetky diely na vlastné nápady.', teoria: ['27', '21'] }
);
PRIBEH.forEach((u, i) => u.id = 'P' + (i + 1));

// ---- Výučba: cvičenia 1 až 16 podľa pracovných listov
const volba = (q, o, ok, w) => ({ t: 'volba', q, o, ok, w }), otazka = (q, odp) => ({ t: 'otazka', q, odp }), dopln = (pred, po, ok) => ({ t: 'dopln', pred, po, ok });
const ledObvod = (r = 'R1') => [['B1', 1, 2, 1], ['W3', 3, 2], [r, 3, 4], ['S1', 1, 2, 0, 1], ['D1', 5, 2, 1], ['W3', 1, 4]];
const ledA = (r = 'R1') => [['B1', 1, 2, 1], [r, 3, 4], ['S1', 1, 2, 0, 1], ['D1', 5, 2, 1], ['W3', 1, 4], ['MM', [3, 2], [5, 2], 'mA']];
const ohmov = r => [['B1', 1, 2, 1], [r, 3, 2, 1], ['W3', 1, 4], ['MM', [1, 2], [3, 2], 'mA'], ['MM', [3, 2], [3, 4], 'V']];
const seria = (ra, rb, v) => [['B1', 1, 2, 1], [rb, 5, 2, 1], [ra, 3, 2], ['W5', 1, 4], ['MM', [1, 2], [3, 2], 'mA'], ['MM', [3, 2], v, 'V']];
const paral = [['B1', 1, 2, 1], ['R1', 3, 2, 1], ['R2', 5, 2, 1], ['W3', 3, 2], ['W5', 1, 4], ['MM', [1, 2], [3, 2], 'mA'], ['MM', [3, 2], [3, 4], 'V']];
const vnutorny = zap => [['B1', 1, 2, 1], ['S1', 5, 2, 1, zap], ['R1', 3, 2], ['W5', 1, 4], ['MM', [1, 2], [3, 2], 'mA'], ['MM', [1, 2], [1, 4], 'V']];
const charakt = d => [['B1', 1, 3, 1], ['RV', 6, 2, 1], [d, 3, 3], ['W2', 6, 4, 1], ['W1', 1, 5], ['W6', 1, 5], ['MM', [1, 3], [3, 3], 'mA'], ['MM', [3, 3], [5, 3], 'V']];
const mA = (vzor, d = 2) => ({ j: 'mA', vzor, x: O => O.udaj('mA') * 1e3, d }), V = (vzor, d = 2) => ({ j: 'V', vzor, x: O => O.udaj('V'), d });
const Om = x => ({ j: OHM, x });
const REZ = [['R1', 'R1 = 100 Ω', 100], ['R2', 'R2 = 1 kΩ', 1e3], ['R3', 'R3 = 5,1 kΩ', 5100], ['R4', 'R4 = 10 kΩ', 1e4]];
const PODIEL = { j: OHM, podiel: 1 }; // hráč ho vypočíta zo svojich U a I v riadku
const meriaNapatie = ['Voltmeter ukazuje napätie batérie', O => O.udaj('V') > 2.5];
const ampVserii = (k, t) => [t, O => O.udaj('mA') > 1e-4 && O.prud(k) > 1e-4];
CVIKY.push(
  { list: 'I', nazov: 'Rozsvieť žiarovku', ciel: 'Zostaviť jednoduchý elektrický obvod a zistiť, za akých podmienok žiarovka svieti.', teoria: ['Z4', 'Z7'], kroky: {
    Predpoklad: [volba('Kedy bude žiarovka svietiť?', ['vždy', 'iba keď je obvod uzavretý', 'iba keď je obvod otvorený'], 1)],
    Zapojenie: [{ t: 'zapoj', text: 'Pripoj kladný pól batérie B1 na vypínač S1. Z vypínača pokračuj na žiarovku L1. Druhý kontakt žiarovky pripoj späť k zápornému pólu batérie.', vzor: [['B1', 1, 2, 1], ['L1', 3, 2, 1], ['S1', 1, 2], ['W3', 1, 4]], ciele: [['Vypínač je zapnutý a žiarovka svieti', O => O.svieti('L1')], ['Vypínač je vypnutý', O => O.bezi && O.ma('S1') && O.ma('L1') && !O.zap('S1')]] }],
    Pozorovanie: [volba('Ak je vypínač vypnutý (OFF), žiarovka svieti?', ['ÁNO', 'NIE'], 1), volba('Ak je vypínač zapnutý (ON), žiarovka svieti?', ['ÁNO', 'NIE'], 0)],
    Otázky: [otazka('Akú úlohu má vypínač v elektrickom obvode?', 'Uzatvára alebo prerušuje cestu prúdu, a tým zapína a vypína spotrebič.')],
    Záver: [dopln('Elektrický prúd preteká iba v', 'elektrickom obvode.', ['uzavretom', 'uzatvorenom', 'zatvorenom'])] } },
  { list: 'I', nazov: 'Ako odpor ovplyvňuje jas LED diódy?', ciel: 'Preskúmať, ako elektrický odpor ovplyvňuje intenzitu svietenia LED diódy.', teoria: ['20', 'Z8'], kroky: {
    Predpoklad: [volba('Ako sa bude meniť jas LED diódy pri zväčšovaní odporu?', ['bude svietiť rovnako', 'bude svietiť silnejšie', 'bude svietiť slabšie'], 2)],
    Zapojenie: [{ t: 'zapoj', text: 'Pripoj kladný pól batérie B1 na vypínač S1. Z vypínača pokračuj na anódu (+) LED diódy D1. Katódu pripoj späť k zápornému pólu cez rezistor. Potom rezistor postupne vymeň za R2, R3 a R4 a sleduj jas.', vzor: ledObvod(), navyse: ['R2', 'R3', 'R4'], ciele: REZ.map(([k, n]) => ['LED svieti s ' + n, O => O.prud('D1') > 1e-4 && O.prud(k) > 1e-4]) }],
    Pozorovanie: [{ t: 'tab', hl: ['Rezistor', 'Svietivosť'], riadky: REZ.map(([, n], i) => [n, { moznosti: ['silná', 'stredná', 'slabá', 'veľmi slabá'], ok: i }]) }],
    Záver: [dopln('Čím je elektrický odpor', ', tým menší elektrický prúd preteká obvodom.', ['väčší', 'vyšší'])] } },
  { list: 'I', nazov: 'LED dióda ako jednosmerná súčiastka', ciel: 'Zistiť, či záleží na orientácii LED diódy v obvode.', teoria: ['17', '20'], kroky: {
    Predpoklad: [volba('Bude LED svietiť aj po otočení?', ['ÁNO', 'NIE'], 1)],
    Zapojenie: [{ t: 'zapoj', text: 'Zapojenie A: LED má katódu na strane kladného pólu batérie. Zapojenie B: LED otoč o 180°, anóda smeruje ku kladnému pólu. Vyskúšaj obe.', vzor: ledObvod(), ciele: [['Zapojenie A: LED je opačne a nesvieti', O => O.bezi && O.zap('S1') && O.P.some(p => p.k == 'D1' && p.U < -2)], ['Zapojenie B: LED je správne a svieti', O => O.svieti('D1')]], sLab: true }],
    Pozorovanie: [volba('Svieti zapojenie A?', ['ÁNO', 'NIE'], 1), volba('Svieti zapojenie B?', ['ÁNO', 'NIE'], 0)],
    Záver: [dopln('LED dióda prepúšťa elektrický prúd iba v', 'smere.', ['jednom', 'priepustnom'])] } },
  { list: 'II', nazov: 'Meranie napätia zdroja', ciel: 'Zmerať napätie zdroja B1 a naučiť sa správne používať voltmeter.', teoria: ['Z3', '55'], kroky: {
    Predpoklad: [volba('Aké napätie očakávaš na zdroji B1?', ['menšie ako 1 V', 'približne 3 V', 'väčšie ako 10 V'], 1)],
    Zapojenie: [{ t: 'zapoj', text: 'Červený hrot multimetra pripoj na kladný pól batérie, čierny na záporný. Prepínač multimetra daj na V.', vzor: [['B1', 3, 2, 1], ['MM', [3, 2], [3, 4], 'V']], ciele: [meriaNapatie] }],
    Pozorovanie: [{ t: 'tab', hl: ['Veličina', 'Namerané'], riadky: [['Napätie U', V([['B1', 3, 2, 1], ['MM', [3, 2], [3, 4], 'V']])]] }],
    Otázky: [otazka('Je namerané napätie rovnaké ako tvoj predpoklad?', 'Čerstvé články dajú naprázdno o niečo viac než 2 × 1,5 V, tu 3,20 V. Je to približne 3 V.'), otazka('Môže mať batéria elektrické napätie, aj keď nie je zapojená v obvode?', 'Áno. Napätie je rozdiel medzi dvoma bodmi a je tam aj vtedy, keď netečie prúd.')],
    Záver: [dopln('Napätie zdroja, ktoré vzniká činnosťou vo vnútri batérie, nazývame', '.', ['elektromotorické', 'elektromotorické napätie', 'elektromotorickým napätím'])] } },
  { list: 'II', nazov: 'Meranie elektrického prúdu', ciel: 'Zmerať elektrický prúd v jednoduchom elektrickom obvode.', teoria: ['Z4', 'Z7'], kroky: {
    Predpoklad: [volba('Čo bude merať ampérmeter?', ['elektrický odpor', 'elektrický prúd', 'elektrické napätie'], 1)],
    Zapojenie: [{ t: 'zapoj', text: 'Pripoj kladný pól batérie na vypínač S1. Z vypínača pokračuj na červený hrot multimetra, čierny pripoj na anódu LED. Katódu pripoj cez R1 k zápornému pólu. Prepínač multimetra daj na mA.', vzor: ledA(), ciele: [ampVserii('D1', 'Ampérmeter je v sérii a LED svieti'), ['Vypínač je vypnutý a prúd klesol na nulu', (O, m) => zmena(O, m, O.udaj('mA') > 1e-3)]] }],
    Pozorovanie: [{ t: 'tab', hl: ['Veličina', 'Namerané'], riadky: [['Prúd I', mA(ledA())]] }],
    Otázky: [otazka('Čo sa stalo s prúdom po vypnutí vypínača?', 'Klesol na nulu, obvod sa prerušil.'), otazka('Akú jednotku používa elektrický prúd?', 'Ampér (A). Tisícina je miliampér (mA).')] } },
  { list: 'II', nazov: 'Ako odpor ovplyvňuje elektrický prúd?', ciel: 'Zistiť, ako sa mení elektrický prúd v jednoduchom obvode s rôznymi rezistormi.', teoria: ['Z7', 'Z8'], kroky: {
    Predpoklad: [volba('Pri väčšom odpore bude elektrický prúd?', ['väčší', 'rovnaký', 'menší'], 2)],
    Zapojenie: [{ t: 'zapoj', text: 'Zapojenie je totožné s úlohou 5. Rezistor R1 postupne vymeň za R2, R3 a R4 a pri každom si zapíš prúd.', vzor: ledA(), navyse: ['R2', 'R3', 'R4'], ciele: REZ.map(([k, n]) => ampVserii(k, 'Odmeraný prúd s ' + n)) }],
    Pozorovanie: [{ t: 'tab', hl: ['Rezistor', 'Nameraný prúd'], riadky: REZ.map(([k, n]) => [n, mA(ledA(k))]) }],
    Otázky: [otazka('Ako súvisí elektrický odpor s elektrickým prúdom?', 'Pri rovnakom zdroji je prúd tým menší, čím väčší je odpor.')],
    Záver: [dopln('So zväčšujúcim sa elektrickým odporom sa elektrický prúd', '.', ['zmenšuje', 'znižuje', 'klesá'])] } },
  { list: 'III', nazov: 'Ktorý materiál vedie elektrický prúd najlepšie?', ciel: 'Porovnať elektrickú vodivosť bežne používaných materiálov v elektrotechnike.', teoria: ['Z5', 'Z6'], kroky: {
    Predpoklad: [volba('Ktorý z uvedených materiálov vedie elektrický prúd najlepšie?', ['Hliník', 'Meď', 'Uhlík'], 1)],
    Údaje: [{ t: 'udaje', hl: ['Materiál', 'Rezistivita ρ (Ω · mm²/m)'], riadky: [['Striebro', '0,016'], ['Meď', '0,0175'], ['Zlato', '0,024'], ['Hliník', '0,028'], ['Volfrám', '0,056'], ['Železo', '0,10'], ['Konštantán', '0,49'], ['Grafit (uhlík)', '35']] }],
    Pozorovanie: [{ t: 'poradie', q: 'Zoraď materiály od najlepšieho vodiča po najhorší. Ťukaj na ne v správnom poradí.', o: ['Striebro', 'Meď', 'Zlato', 'Hliník', 'Volfrám', 'Železo', 'Konštantán', 'Grafit (uhlík)'] }],
    Otázky: [otazka('Ktorý materiál sa najčastejšie používa na výrobu elektrických vodičov?', 'Meď. Na vonkajšie vedenia aj hliník, lebo je trikrát ľahší.'), otazka('Prečo sa elektrické rozvody v domácnostiach nevyrábajú zo striebra?', 'Striebro vedie len o málo lepšie než meď, ale je mnohonásobne drahšie.')],
    Záver: [dopln('Čím je rezistivita materiálu', ', tým lepšie vedie elektrický prúd.', ['menšia', 'nižšia'])] } },
  { list: 'III', nazov: 'Ako rozmery vodiča ovplyvňujú jeho odpor?', ciel: 'Preskúmať, ako závisí elektrický odpor vodiča od jeho dĺžky.', teoria: ['Z6'], kroky: {
    Predpoklad: [volba('Dlhší vodič s rovnakou šírkou bude mať?', ['väčší odpor', 'rovnaký odpor', 'menší odpor'], 0)],
    Zapojenie: [{ t: 'zapoj', text: 'V zásuvke sú tri pásiky nakreslené mäkkou ceruzkou, široké 10 mm. Prepínač multimetra daj na Ω a zmeraj odpor medzi koncami každého pásika. Batériu nepotrebuješ, odpor sa meria bez zdroja.', vzor: [['G20', 1, 1], ['G40', 1, 3], ['G80', 1, 5], ['MM', [1, 1], [3, 1], 'Ω']], ciele: [['A', 2e3], ['B', 4e3], ['C', 8e3]].map(([n, r]) => ['Odmeraný pásik ' + n, O => Math.abs(O.udaj(OHM) / r - 1) < .03]) }],
    Pozorovanie: [{ t: 'tab', hl: ['Vodič', 'Dĺžka', 'Šírka', 'Odpor'], riadky: [['A', '20 mm', '10 mm', Om(2e3)], ['B', '40 mm', '10 mm', Om(4e3)], ['C', '80 mm', '10 mm', Om(8e3)]] }],
    Otázky: [volba('Ktorý vodič mal najmenší odpor?', ['A', 'B', 'C'], 0), volba('Ktorý vodič mal najväčší odpor?', ['A', 'B', 'C'], 2), otazka('Ako sa menil odpor pri zväčšovaní dĺžky?', 'Priamo úmerne. Dvojnásobná dĺžka znamená dvojnásobný odpor. Skutočné pásiky z ceruzky budú menej presné, závisí to od hrúbky vrstvy.')] } },
  { list: 'III', nazov: 'Model kovovej mriežky', ciel: 'Pochopiť súvislosť medzi elektrónmi, kovovou mriežkou a elektrickým odporom.', teoria: ['Z4', 'Z6'], kroky: {
    Predpoklad: [volba('Myslíš si, že elektróny sa vo vodiči pohybujú úplne voľne?', ['Áno', 'Nie'], 1)],
    Pozorovanie: [{ t: 'mriezka', text: 'Kladné ióny kovu kmitajú na svojich miestach, voľné elektróny lietajú všetkými smermi. Zapni pole a sleduj, kam sa posúvajú v priemere.' }],
    Otázky: [otazka('Čo predstavuje kovová mriežka?', 'Pravidelné usporiadanie kladných iónov kovu, medzi ktorými sa pohybujú voľné elektróny.'), otazka('Ako súvisí odpor vodiča s pohybom elektrónov?', 'Čím častejšie elektróny narážajú do kmitajúcej mriežky, tým ťažšie sa posúvajú a tým väčší je odpor.')],
    Záver: [dopln('Elektróny sa pri pohybe vo vodiči zrážajú s', '.', ['iónmi', 'katiónmi', 'kladnými iónmi', 'iónmi kovovej mriežky', 'kladnými iónmi kovovej mriežky', 'kovovou mriežkou', 'mriežkou', 'iónmi mriežky', 'iónmi kovu', 'katiónmi kovu'])] } },
  { list: 'IV', nazov: 'Objavujeme Ohmov zákon', ciel: 'Overiť Ohmov zákon meraním elektrického napätia a elektrického prúdu na rôznych rezistoroch.', teoria: ['Z7', '87'], kroky: {
    Predpoklad: [volba('Ak sa zväčší elektrický odpor, elektrický prúd bude:', ['menší', 'rovnaký', 'väčší'], 0)],
    Zapojenie: [{ t: 'zapoj', text: 'Kladný pól batérie pripoj na ampérmeter (mA), z neho pokračuj na rezistor a späť k zápornému pólu. Druhý multimeter prepni na V a pripoj paralelne k rezistoru. Postupne vymeň R1 až R4.', vzor: ohmov('R1'), navyse: ['R2', 'R3', 'R4'], ciele: REZ.map(([k, n]) => ['Odmerané U aj I na ' + n, O => O.prud(k) > 1e-4 && Math.abs(O.udaj('mA')) > 1e-4 && Math.abs(O.udaj('V')) > 2]) }],
    Pozorovanie: [{ t: 'tab', hl: ['Rezistor', 'Napätie U', 'Prúd I', 'Odpor R = U / I'], riadky: REZ.map(([k, n]) => [n, V(ohmov(k)), mA(ohmov(k)), PODIEL]) }],
    Otázky: [otazka('Sú vypočítané odpory podobné hodnotám uvedeným na rezistoroch?', 'Áno, líšia sa len zaokrúhlením údajov na displeji. Skutočné rezistory majú aj toleranciu.')],
    Záver: [dopln('Pri stálom napätí je elektrický prúd', 'úmerný elektrickému odporu.', ['nepriamo'])] } },
  { list: 'IV', nazov: 'Sériové zapojenie rezistorov', ciel: 'Preskúmať výsledný odpor pri sériovom zapojení rezistorov a porovnať teoretický výpočet s meraním.', teoria: ['Z8', '2'], kroky: {
    Predpoklad: [volba('Pri sériovom zapojení rezistorov bude výsledný odpor?', ['menší ako odpor R1', 'medzi hodnotami R1 a R2', 'väčší ako odpor R2'], 2)],
    Zapojenie: [{ t: 'zapoj', text: 'Kladný pól batérie pripoj na ampérmeter, potom R2 = 1 kΩ, za ním R1 = 100 Ω a späť k zápornému pólu. Voltmeter pripoj paralelne k obom rezistorom spolu.', vzor: seria('R2', 'R1', [5, 4]), ciele: [['Rezistormi v sérii tečie rovnaký prúd a voltmeter meria obe naraz', O => O.prud('R1') > 1e-3 && Math.abs(O.prud('R1') - O.prud('R2')) < 1e-5 && O.udaj('mA') > 1e-3 && O.udaj('V') > 3]] }],
    Meranie: [{ t: 'tab', hl: ['Veličina', 'Hodnota'], riadky: [['Teoretický odpor R = R1 + R2', Om(1100)], ['Nameraný prúd I', mA(seria('R2', 'R1', [5, 4]))], ['Namerané napätie U', V(seria('R2', 'R1', [5, 4]))], ['Vypočítaný odpor R = U / I', Om(1100)]] }],
    Otázky: [volba('Je výsledný odpor väčší ako odpor jednotlivých rezistorov?', ['Áno', 'Nie'], 0), otazka('Prečo sa vypočítaná a nameraná hodnota môžu mierne líšiť?', 'Rezistory majú toleranciu, prístroje presnosť a údaj na displeji je zaokrúhlený.')] } },
  { list: 'IV', nazov: 'Paralelné zapojenie rezistorov', ciel: 'Preskúmať výsledný odpor pri paralelnom zapojení rezistorov a porovnať teoretický výpočet s meraním.', teoria: ['Z8', '2'], kroky: {
    Predpoklad: [volba('Pri paralelnom zapojení rezistorov bude výsledný odpor?', ['menší ako odpor R1', 'medzi hodnotami R1 a R2', 'väčší ako odpor R2'], 0)],
    Zapojenie: [{ t: 'zapoj', text: 'Kladný pól batérie pripoj na ampérmeter. Z neho pokračuj na prvé kontakty R1 aj R2, druhé kontakty oboch pripoj späť k zápornému pólu. Voltmeter pripoj paralelne k rezistorom.', vzor: paral, ciele: [['Na oboch rezistoroch je rovnaké napätie a ampérmeter meria celkový prúd', O => O.prud('R1') > 5 * O.prud('R2') && O.prud('R2') > 1e-3 && O.udaj('mA') > O.prud('R1') + 1e-3 && O.udaj('V') > 2]] }],
    Meranie: [{ t: 'tab', hl: ['Veličina', 'Hodnota'], riadky: [['Teoretický odpor R = R1 · R2 / (R1 + R2)', Om(90.9)], ['Nameraný prúd I', mA(paral)], ['Namerané napätie U', V(paral)], ['Vypočítaný odpor R = U / I', Om(90.9)]] }],
    Otázky: [volba('Je výsledný odpor menší ako odpor najmenšieho rezistora?', ['Áno', 'Nie'], 0), otazka('Prečo vzniká pri paralelnom zapojení menší odpor?', 'Prúd má viac ciest vedľa seba, takže pri rovnakom napätí ich spolu prejde viac.')],
    Záver: [dopln('Pri paralelnom zapojení je výsledný odpor vždy', 'ako najmenší zapojený odpor.', ['menší', 'nižší'])] } },
  { list: 'V', nazov: 'Elektromotorické napätie zdroja', ciel: 'Zmerať napätie zdroja B1 bez pripojenej záťaže.', teoria: ['Z12', '55'], kroky: {
    Predpoklad: [volba('Je napätie zdroja rovnaké aj s pripojeným spotrebičom?', ['Áno', 'Nie'], 1)],
    Zapojenie: [{ t: 'zapoj', text: 'Na batériu pripoj iba voltmeter: červený hrot na kladný pól, čierny na záporný. Žiadny spotrebič.', vzor: [['B1', 3, 2, 1], ['MM', [3, 2], [3, 4], 'V']], ciele: [['Voltmeter meria batériu naprázdno', O => O.udaj('V') > 3.19]] }],
    Pozorovanie: [{ t: 'tab', hl: ['Veličina', 'Namerané'], riadky: [['Napätie U', V([['B1', 3, 2, 1], ['MM', [3, 2], [3, 4], 'V']])]] }],
    Otázky: [otazka('Preteká obvodom elektrický prúd?', 'Takmer žiadny. Voltmeter má odpor 10 MΩ, tečie ním teda len asi 0,3 µA.')],
    Záver: [dopln('Napätie zdroja merané bez pripojenej záťaže nazývame', '.', ['elektromotorické', 'elektromotorické napätie', 'elektromotorickým napätím', 'napätie naprázdno', 'napätím naprázdno'])] } },
  { list: 'V', nazov: 'Pokles napätia pri zaťažení rezistorom', ciel: 'Pozorovať zmenu napätia zdroja po pripojení spotrebiča.', teoria: ['Z12'], kroky: {
    Predpoklad: [volba('Po pripojení rezistora bude napätie:', ['väčšie', 'rovnaké', 'menšie'], 2)],
    Zapojenie: [{ t: 'zapoj', text: 'Kladný pól batérie pripoj na ampérmeter, potom rezistor R1 = 100 Ω, vypínač S1 a späť k zápornému pólu. Voltmeter pripoj paralelne k batérii. Odčítaj napätie s vypnutým aj zapnutým vypínačom.', vzor: vnutorny(0), ciele: [['Napätie bez záťaže', O => O.udaj('V') > 3.19 && O.ma('R1') && O.udaj('mA') < 1e-5], ['Napätie so záťažou', O => O.udaj('V') < 3.17 && O.udaj('mA') > .02]] }],
    Meranie: [{ t: 'tab', hl: ['Veličina', 'Hodnota'], riadky: [['Napätie bez záťaže U₀', V(vnutorny(0))], ['Napätie so záťažou U<sub>K</sub>', V(vnutorny(1))], ['Nameraný prúd I', mA(vnutorny(1))], ['Vnútorný odpor (U₀ − U<sub>K</sub>) / I', { j: OHM, x: 2, tol: .25 }]] }],
    Otázky: [otazka('Prečo sa napätie zmenilo?', 'Prúd tečie aj vnútrom batérie a na jej vnútornom odpore sa časť napätia stratí.')],
    Záver: [dopln('Po pripojení záťaže sa časť napätia stratí na', '.', ['vnútornom odpore', 'vnútornom odpore zdroja', 'vnútornom odpore batérie'])] } },
  { list: 'V', nazov: 'Výpočet a meranie parametrov zloženého obvodu', ciel: 'Vypočítať celkový odpor, prúd a úbytok napätia v sériovom obvode a výsledky overiť meraním.', teoria: ['3', '2'], kroky: {
    Predpoklad: [volba('Napätie na odpore R4 bude:', ['menšie ako na R3', 'rovnaké ako na R3', 'väčšie ako na R3'], 2)],
    Zapojenie: [{ t: 'zapoj', text: 'Kladný pól batérie pripoj na ampérmeter, potom R4 = 10 kΩ, za ním R3 = 5,1 kΩ a späť k zápornému pólu. Voltmeter pripoj paralelne len k R4.', vzor: seria('R4', 'R3', [5, 2]), ciele: [['Ampérmeter meria prúd a voltmeter napätie na R4', O => O.udaj('mA') > 1e-4 && Math.abs(Math.abs(O.udaj('V')) - 2.12) < .05]] }],
    Meranie: [{ t: 'tab', hl: ['Veličina', 'Hodnota'], riadky: [['Teoretický odpor R3 + R4', Om(15100)], ['Teoretický prúd U / R, počítaj s 3,2 V', { j: 'mA', x: 3.2 / 15.1, d: 2 }], ['Teoretické napätie na R4', { j: 'V', x: 32 / 15.1, d: 2 }], ['Nameraný prúd I', mA(seria('R4', 'R3', [5, 2]))], ['Namerané napätie na R4', V(seria('R4', 'R3', [5, 2]))]] }],
    Otázky: [otazka('Čo mohlo spôsobiť rozdiel medzi výpočtom a meraním?', 'Vnútorný odpor batérie, odpor prístrojov, tolerancia rezistorov a zaokrúhlenie.')] } },
  { list: 'VI', nazov: 'Voltampérová charakteristika rezistora a LED diódy', ciel: 'Zmerať voltampérovú charakteristiku rezistora a LED diódy a porovnať ich správanie.', teoria: ['17', '87'], kroky: {
    Predpoklad: [volba('Budú mať rezistor a LED dióda rovnakú voltampérovú charakteristiku?', ['Áno', 'Nie'], 1)],
    'Časť A': [{ t: 'zapoj', text: 'Kladný pól batérie pripoj na ampérmeter, potom R2 = 1 kΩ, z neho na stredný kolík (jazdec) potenciometra RV a z krajného kolíka späť k zápornému pólu. Voltmeter pripoj paralelne k R2. Posuvníkom RV nastav približne prúdy z tabuľky.', vzor: charakt('R2'), ciele: [['Prúd okolo 2,5 mA', O => Math.abs(O.udaj('mA') - .0025) < 2e-4 && O.prud('R2') > .002], ['Prúd okolo 0,5 mA', O => Math.abs(O.udaj('mA') - .0005) < 5e-5 && O.prud('R2') > 4e-4]] }, { t: 'tab', hl: ['Prúd I (mA)', 'Napätie U na R2'], riadky: [2.5, 1.5, 1, .5, .25].map(i => [String(i).replace('.', ','), { j: 'V', x: i, d: 2, tol: .1 }]) }],
    'Časť B': [{ t: 'zapoj', text: 'Namiesto R2 zapoj LED D1, anódou (+) k ampérmetru. Voltmeter ostane paralelne k LED. Znova nastav posuvníkom prúdy z tabuľky. Pozor, na kraji má potenciometer takmer nulový odpor a LED by zhorela.', vzor: charakt('D1'), ciele: [['Prúd LED okolo 2,5 mA', O => Math.abs(O.prud('D1') - .0025) < 3e-4 && O.udaj('mA') > .002], ['Prúd LED okolo 0,25 mA', O => Math.abs(O.prud('D1') - .00025) < 3e-5 && O.udaj('mA') > 2e-4]] }, { t: 'tab', hl: ['Prúd I (mA)', 'Napätie U na LED'], riadky: [2.5, 1.5, 1, .5, .25].map(i => [String(i).replace('.', ','), { j: 'V', x: .0517 * Math.log(i * 1e-3 / 7.7e-18), d: 2, tol: .02 }]) }],
    Graf: [{ t: 'graf' }],
    Záver: [volba('Čo z grafu vyplýva?', ['Rezistor aj LED majú priamku', 'Rezistor má priamku, LED krivku, ktorá sa pri asi 1,7 V prudko zdvihne', 'LED má priamku, rezistor krivku'], 1)] } }
);
CVIKY.forEach((u, i) => { u.id = 'C' + (i + 1); u.cislo = i + 1; });
const krokyCviku = u => Object.entries(u.kroky).flatMap(([cast, z]) => z.map((k, i) => ({ ...k, cast, kluc: cast + i })));

// Očakávaná hodnota políčka tabuľky: číslo, alebo údaj prístroja v ukážkovom zapojení
function ocakavana(p) {
  if (!p.vzor) return p.x; const O = new Obvod(postav(p.vzor)); for (const q of O.P) if (/^S/.test(q.k) && q.zap == null) q.zap = false; O.zapni(); for (let i = 0; i < 8; i++) O.posun(); return p.x(O);
}
const cislo = t => { const x = parseFloat(String(t).replace(/\s/g, '').replace(',', '.')); return Number.isFinite(x) ? x * (/k/i.test(t) ? 1e3 : 1) : NaN; };
// Tolerancia 5 %, pri malých číslach aspoň jeden dielik displeja
const sedi = (t, x, p) => Math.abs(cislo(t) - x) <= Math.max(Math.abs(x) * (p.tol ?? .05), 1.01 * 10 ** -(p.d ?? 9));
const bezDiakritiky = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[.,!]/g, '').replace(/\s+/g, ' ').trim();
