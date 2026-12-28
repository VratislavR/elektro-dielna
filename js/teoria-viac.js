// Podrobné vysvetlenia k témam zošita podľa knihy Od elektrónu po čip (V. Režo, 2026).
// znaky: [značka, čo znamená, jednotka], viac: [nadpis, text], pr: {q, dane, kroky, v}, tab: {hl, riadky}, ulohy: [otázka, riešenie]
const VIAC = {
  Z3: {
    znaky: [['U', 'napätie', 'V (volt)'], ['W', 'práca, teda energia, ktorú náboj odovzdá', 'J (joule)'], ['Q', 'elektrický náboj', 'C (coulomb)'], ['φ', 'potenciál bodu voči zvolenej nule', 'V']], obr2: 'potencial',
    viac: [['Práca na jeden náboj', 'Kladný a záporný náboj sa priťahujú. Keď ich chceš od seba oddeliť, musíš vykonať prácu. Zdroj ju koná stále a náboje drží rozdelené. Uložená energia na jeden coulomb je napätie.'],
      ['Potenciál je výška', 'Každému bodu obvodu priradíme číslo vo voltoch oproti jednému zvolenému bodu. Rozdiel dvoch čísel je napätie: U<sub>AB</sub> = φ<sub>A</sub> − φ<sub>B</sub>. Zmena zeme posunie všetky čísla, rozdiely zostanú.'],
      ['Záporné volty', 'Záporné napätie nie je zvláštny druh elektriny. Bod je len nižšie než ten, ktorý sme označili nulou.'],
      ['Zem nie je vždy zem', 'Spoločný bod schémy nemusí byť spojený s kostrou ani so skutočnou zemou. Batériový prístroj má zem 0 V, a predsa s pôdou spojený nie je. Pred spojením dvoch prístrojov to vždy over.']],
    pr: { q: 'Koľko energie je v tužkovej batérii?', dane: 'Napätie 1,5 V, kapacita 2 Ah', kroky: [['Náboj', '2 A · 3600 s = 7200 C'], ['Práca', 'W = U · Q'], ['Energia', '1,5 · 7200 = 10 800 J']], v: 'Toľko energie zdvihne jeden kilogram do výšky asi 1100 m.' },
    tab: { hl: ['Kde', 'Napätie'], riadky: [['Signál EKG na koži', 'asi 1 mV'], ['Tužkový článok', '1,5 V'], ['Lítiový článok', '3,6 V'], ['Zásuvka', '230 V striedavých'], ['Prenosové vedenie', '220 kV a 400 kV']] },
    ulohy: [['Bod A má +5 V, bod B má −12 V. Aké napätie ukáže voltmeter s plus na A a mínus na B?', '5 − (−12) = 17 V'], ['Koľko joulov odovzdá 1 Ah pri 12 V?', '3600 · 12 = 43,2 kJ']]
  },
  Z4: {
    znaky: [['I', 'prúd', 'A (ampér)'], ['Q', 'náboj, ktorý prejde vodičom', 'C'], ['t', 'čas', 's'], ['J', 'hustota prúdu, J = I / S', 'A/mm²']],
    viac: [['Prečo lampa svieti hneď', 'Elektróny sa posúvajú len zlomky milimetra za sekundu. Vodič je však elektrónov plný. Po zapnutí sa popri ňom rozbehne elektrické pole takmer rýchlosťou svetla a pohne všetkými naraz, ako keď otvoríš kohútik na plnej hadici.'],
      ['Dva smery, jeden prúd', 'Smer od plus k mínus sa dohodol skôr, než bol objavený elektrón. V schémach platí dodnes.'],
      ['Ampérhodina je náboj', 'Údaj Ah na batérii nie je prúd, ale náboj: 1 Ah = 3600 C.'],
      ['Hustota prúdu', 'Hovorí, ako je vodič zaťažený. V inštalácii býva niekoľko ampérov na štvorcový milimeter, vo vývodoch čipu aj desaťtisíckrát viac.']],
    pr: { q: 'Ako rýchlo ide elektrón v medi?', dane: 'Prúd 1 A, prierez 1 mm², n = 8,5 · 10²⁸ elektrónov v 1 m³', kroky: [['Vzťah', 'v = J / (n · e)'], ['Dosadenie', '10⁶ / (8,5 · 10²⁸ · 1,602 · 10⁻¹⁹)'], ['Rýchlosť', '0,073 mm/s, teda 26 cm za hodinu']], v: 'V sieti 50 Hz sa elektrón ani nikam nedostane, kmitá o menej než mikrometer. Energiu prenáša pole.' },
    tab: { hl: ['Čo', 'Prúd'], riadky: [['Hodinky, spánok snímača', 'µA'], ['LED', 'mA'], ['Varná kanvica', 'asi 9 A'], ['Štartér auta, zváračka', '100 až 300 A'], ['Blesk', 'desiatky kA']] },
    ulohy: [['Z autobatérie 40 Ah svieti zabudnutá žiarovka 3,5 A. Za aký čas ju vybije?', '40 / 3,5 = 11,4 h'], ['Vodičom 2,5 mm² tečie 10 A. Aká je hustota prúdu?', '10 / 2,5 = 4 A/mm²']]
  },
  Z5: {
    znaky: [['ρ', 'rezistivita, vlastnosť materiálu', 'Ω · m']],
    viac: [['Obrovský rozsah', 'Medzi meďou a sklom je rozdiel devätnásť rádov. Máloktorá iná vlastnosť látok má taký veľký rozsah.'],
      ['Prečo hliník visí na stožiaroch', 'Je horší vodič než meď, ale trojnásobne ľahší.'],
      ['Kvapaliny vedú iónmi', 'Soľ, kyselina či zásada sa vo vode rozpadne na kladné a záporné ióny. Kladné idú k zápornej elektróde, záporné ku kladnej. Prúd tu prenáša aj hmotu, tak sa pokovuje.'],
      ['Plyny treba najprv zapáliť', 'Za normálnych podmienok izolujú. Teplo, žiarenie alebo silné pole vyrazí z molekúl elektróny a plyn sa stane vodivým. Tak vzniká iskra, oblúk aj blesk.'],
      ['Supravodič', 'Pod kritickou teplotou niektoré kovy stratia odpor úplne, olovo pri 7 K. Využíva to tomograf.']],
    pr: { q: 'Aký odpor má kocka s hranou 1 cm?', dane: 'ρ v Ω · m: meď 1,72 · 10⁻⁸, kremík 2,3 · 10³, sklo asi 10¹¹', kroky: [['Vzťah', 'R = ρ · l / S = ρ / 0,01 m'], ['Meď', '1,7 µΩ'], ['Kremík', '230 kΩ'], ['Sklo', '10¹³ Ω']], v: 'O vodivosti rozhoduje počet voľných nábojov, nie tvar.' },
    tab: { hl: ['Prostredie', 'Čo nesie prúd', 'Využitie'], riadky: [['Kov', 'voľné elektróny', 'vodiče, kontakty'], ['Elektrolyt', 'kladné a záporné ióny', 'batérie, pokovovanie'], ['Plyn', 'elektróny a ióny', 'zváranie, výbojky'], ['Polovodič', 'elektróny a diery', 'diódy, tranzistory, čipy']] },
    ulohy: [['Prečo je mokrá ruka nebezpečnejšia než suchá, keď čistá voda takmer nevedie?', 'Voda na pokožke obsahuje soli. Tie sa rozpadnú na ióny, ktoré prúd vedú.'], ['Prečo kovu odpor s teplotou rastie a kremíku klesá?', 'V kove pribúda zrážok, počet elektrónov je stály. V kremíku teplo uvoľní nové nosiče a tie prevážia.']]
  },
  Z6: {
    znaky: [['R', 'odpor vodiča', 'Ω (ohm)'], ['ρ', 'rezistivita materiálu', 'Ω · mm²/m'], ['l', 'dĺžka vodiča, pri kábli tam aj späť', 'm'], ['S', 'prierez', 'mm²'], ['α', 'teplotný súčiniteľ odporu', '1/K'], ['G', 'vodivosť, G = 1 / R', 'S (siemens)']],
    viac: [['Odpor ako teplomer', 'R = R₀ · (1 + α · Δϑ). Zmeraj studené vinutie, potom horúce, a vieš, ako veľmi sa motor zohrial vo vnútri. Rovnako funguje platinový snímač Pt100.'],
      ['Prechodový odpor', 'Každý spoj, kontakt a svorka pridá miliohmy. Uvoľnená svorka s 50 mΩ má pri 16 A stratu 13 W na ploche nechta. Tak vzniká väčšina požiarov v rozvádzačoch.'],
      ['Studená žiarovka', 'Vlákno má za studena asi desaťkrát menší odpor než pri svietení. Prúdový náraz pri zapnutí je preto najčastejší okamih, keď praskne.'],
      ['Konštantán', 'Táto zliatina má odpor takmer nezávislý od teploty, preto sa z nej robia presné rezistory.'],
      ['Pozor na bubon', 'Predlžovačku navinutú na bubne pri veľkom odbere vždy celú rozviň. Teplo z vnútra kotúča nemá kam odísť a izolácia sa roztaví.']],
    pr: { q: 'Aký úbytok má predlžovačka 25 m?', dane: 'Meď 0,0175, prierez 1,5 mm², prúd 10 A', kroky: [['Dĺžka tam a späť', '2 · 25 = 50 m'], ['Odpor', '0,0175 · 50 / 1,5 = 0,58 Ω'], ['Úbytok napätia', '10 · 0,58 = 5,8 V, teda 2,5 %'], ['Teplo v kábli', '10² · 0,58 = 58 W']], v: 'Dlhý a tenký kábel hreje a oberá spotrebič o napätie.' },
    tab: { hl: ['Materiál', 'ρ (Ω · mm²/m)', 'α (1/K)'], riadky: [['Striebro', '0,016', '0,004'], ['Meď', '0,0175', '0,0039'], ['Hliník', '0,0285', '0,004'], ['Volfrám', '0,055', '0,004'], ['Konštantán', '0,50', '0,000002']] },
    ulohy: [['Hliníkové vedenie má pri 10 °C odpor 6,5 Ω. Aký má pri 60 °C? (α = 0,004)', '6,5 · (1 + 0,004 · 50) = 7,8 Ω'], ['Medený vodič 1,5 mm² má 0,35 Ω. Aký je dlhý?', '0,35 · 1,5 / 0,0175 = 30 m']]
  },
  Z7: {
    znaky: [['I', 'prúd', 'A'], ['U', 'napätie na súčiastke', 'V'], ['R', 'odpor súčiastky', 'Ω'], ['P', 'výkon, P = U · I', 'W (watt)'], ['W', 'práca za čas t, W = P · t', 'J alebo kWh']],
    viac: [['Práca a výkon', 'Výkon je práca za sekundu. Joule je malá jednotka, preto elektromer počíta kilowatthodiny: 1 kWh = 3,6 MJ. Účinnosť je pomer užitočného výkonu k odobratému.'],
      ['Keď Ohmov zákon neplatí', 'Vláknu žiarovky s teplotou rastie odpor a graf sa ohne. Dióda vedie až od určitého napätia. Pomer U / I sa dá vypočítať vždy, ale platí len v danom bode.'],
      ['Polovičné napätie', 'Výkon klesá so štvorcom napätia. Kanvica na 230 V by v sieti 115 V varila štvrtinovým výkonom, teda štyrikrát dlhšie.'],
      ['Otvorený obvod a skrat', 'V otvorenom obvode netečie nič a na spínači je celé napätie zdroja. V skrate je odpor takmer nulový a prúd obmedzí len zdroj, vedenie a poistka.']],
    pr: { q: 'Autožiarovka 12 V / 6 W', dane: 'U = 12 V, P = 6 W, akumulátor 40 Ah', kroky: [['Prúd', 'I = P / U = 0,50 A'], ['Odpor', 'R = U / I = 24 Ω'], ['Energia za hodinu', '6 Wh = 21 600 J'], ['Výdrž', '40 / 0,5 = 80 h']], v: 'Kontrola druhým vzťahom: P = I² · R = 0,25 · 24 = 6 W. Sedí.' },
    tab: { hl: ['Hľadám', 'Poznám U a I', 'Poznám U a R', 'Poznám I a R'], riadky: [['Odpor', 'U / I', '–', '–'], ['Prúd', '–', 'U / R', '–'], ['Napätie', '–', '–', 'R · I'], ['Výkon', 'U · I', 'U² / R', 'I² · R']] },
    ulohy: [['Rezistor 470 Ω je na 9 V. Aký má výkon?', '81 / 470 = 0,17 W'], ['Koľko zaplatíš za 10 hodín ohrievača 1,5 kW pri cene 0,20 € za kWh?', '15 kWh · 0,20 = 3 €']]
  },
  Z8: {
    znaky: [['R', 'výsledný odpor', 'Ω'], ['R1, R2', 'odpory jednotlivých rezistorov', 'Ω'], ['P', 'výkon, ktorý rezistor mení na teplo', 'W']], obr2: 'rezistory',
    viac: [['Čo znamená pasívna súčiastka', 'Energiu nedodáva ani nezosilňuje signál. Rezistor ju mení na teplo, kondenzátor ju ukladá do elektrického poľa a cievka do magnetického. Zosilňovať vedia až tranzistory.'],
      ['Prečo 47 a nie 50', 'Hodnoty idú po rovnakých násobkoch, aby sa ich tolerančné pásma dotýkali. Rad E12 má dvanásť hodnôt na dekádu, E24 dvadsaťštyri. Čokoľvek iné zložíš z dvoch kusov.'],
      ['Farebné pásiky', 'Prvé dva sú číslice, tretí je násobiteľ a štvrtý tolerancia. Zlatý pásik je ±5 %, hnedý ±1 %, strieborný ±10 %. Žltá, fialová, červená, zlatá je 47 × 100 = 4,7 kΩ ±5 %.'],
      ['Nápisy na SMD', 'Číslo 103 je 10 a tri nuly, teda 10 kΩ. Zápis 4K7 je 4,7 kΩ a 6R8 je 6,8 Ω.'],
      ['Výkon klesá s teplotou', 'Údaj 0,25 W platí do 70 °C. Navrhuj na polovicu menovitého výkonu, rezistor bude chladnejší a hodnota stabilnejšia.'],
      ['Potenciometer', 'Jazdec delí odporovú dráhu na dve časti. Lineárny je na nastavenie, logaritmický na hlasitosť.']],
    pr: { q: 'Predradný rezistor pre LED', dane: 'Zdroj 5 V, LED 2,0 V a 10 mA', kroky: [['Napätie na rezistore', '5 − 2 = 3 V'], ['Odpor', '3 / 0,010 = 300 Ω'], ['Z radu E12', '330 Ω, prúd 9,1 mA'], ['Strata', '3 · 0,0091 = 27 mW']], v: 'Vždy zaokrúhľuj na vyšší odpor. LED bude svietiť takmer rovnako a vydrží dlhšie.' },
    tab: { hl: ['Farba', 'Číslica', 'Násobiteľ'], riadky: [['čierna', '0', '1'], ['hnedá', '1', '10'], ['červená', '2', '100'], ['oranžová', '3', '1 k'], ['žltá', '4', '10 k'], ['zelená', '5', '100 k'], ['modrá', '6', '1 M'], ['fialová', '7', '10 M'], ['sivá', '8', 'zriedka'], ['biela', '9', 'zriedka']] },
    ulohy: [['Pásiky sú hnedá, čierna, oranžová, zlatá. Aký je odpor?', '1, 0, × 1000: 10 kΩ ±5 %'], ['Aký odpor má súčiastka s nápisom 224?', '22 a štyri nuly: 220 kΩ'], ['Tri rezistory 3,3 kΩ sú paralelne. Aký je výsledok?', '3,3 / 3 = 1,1 kΩ']]
  },
  Z9: {
    znaky: [['C', 'kapacita', 'F (farad)'], ['Q', 'náboj na doskách', 'C'], ['U', 'napätie medzi doskami', 'V'], ['W', 'uložená energia, W = ½ · C · U²', 'J'], ['ε<sub>r</sub>', 'relatívna permitivita izolantu', 'bez jednotky']], obr2: 'kond',
    viac: [['Prečo pomáha dielektrikum', 'Molekuly izolantu sa v poli natočia a časť poľa zrušia. Na to isté napätie sa potom zmestí viac náboja. Kapacita je C = ε₀ · ε<sub>r</sub> · S / d, rastie teda s plochou a klesá so vzdialenosťou dosiek.'],
      ['Spájanie je naopak než pri rezistoroch', 'Paralelne sa kapacity sčítajú, je to ako zväčšiť plochu dosiek: C = C1 + C2. V sérii akoby si zväčšil vzdialenosť: 1 / C = 1 / C1 + 1 / C2.'],
      ['Napätie v sérii', 'Oba kondenzátory dostanú rovnaký náboj, menší z nich preto viac napätia.'],
      ['Prečo prepúšťa striedavé', 'Pri striedavom napätí sa stále nabíja a vybíja, vo vodičoch preto prúd tečie. Odpor voči striedavému prúdu je 1 / (2π · f · C).'],
      ['Opačná polarita', 'Vrstva oxidu v elektrolytickom kondenzátore sa pri opačnom napätí rozloží. Vznikne skrat, plyn a puzdro praskne. Pruh na puzdre značí mínus. Hra opačnú polaritu nepotrestá, skutočný kondenzátor áno.']],
    pr: { q: '10 µF a 22 µF v sérii na 48 V', dane: 'C1 = 10 µF, C2 = 22 µF', kroky: [['Celková kapacita', '10 · 22 / 32 = 6,9 µF'], ['Spoločný náboj', '6,875 · 48 = 330 µC'], ['Na 10 µF', '330 / 10 = 33 V'], ['Na 22 µF', '330 / 22 = 15 V']], v: 'Dvojnásobné napätie znamená štvornásobnú energiu, preto je napäťová rezerva dôležitá.' },
    tab: { hl: ['Typ', 'Prednosť', 'Slabina'], riadky: [['Keramický X7R', 'malý a lacný', 's napätím stráca kapacitu'], ['Fóliový', 'presný, znesie impulzy', 'rozmery'], ['Elektrolytický', 'veľká kapacita', 'polarita, vysychá'], ['Superkondenzátor', 'zásoba energie', 'len 2,5 až 3 V na článok']] },
    ulohy: [['Tri kondenzátory 100 nF sú paralelne. Aká je kapacita?', '300 nF'], ['Aká energia je v 1000 µF pri 25 V?', '½ · 0,001 · 625 = 0,31 J']]
  },
  Z12: {
    znaky: [['U₀', 'elektromotorické napätie, teda napätie naprázdno', 'V'], ['U', 'napätie na svorkách pri odbere', 'V'], ['R<sub>i</sub>', 'vnútorný odpor zdroja', 'Ω'], ['I', 'odoberaný prúd', 'A']],
    viac: [['Galvanický článok', 'Dva rôzne kovy v elektrolyte. Zinok sa rozpúšťa a necháva na elektróde elektróny, na medi sa elektróny spotrebúvajú. Napätie závisí len od dvojice materiálov, od veľkosti článku závisí, koľko náboja dodá.'],
      ['Séria a paralela', 'V sérii sa sčítajú napätia, kapacita v Ah zostane. Paralelne sa sčítajú kapacity, napätie zostane. Energia vo watthodinách je v oboch prípadoch rovnaká.'],
      ['Prečo nemiešať staré s novými', 'V sérii tečie všetkými rovnaký prúd. Slabší článok sa vybije prvý a ostatné ho potom nabíjajú opačne. Vytečie, lítiový sa môže vznietiť.'],
      ['Skrat', 'Lítiový článok má vnútorný odpor len desiatky miliohmov. V skrate dodá desiatky ampérov, prehreje sa a môže začať horieť.'],
      ['Prehltnutá gombíková batéria', 'Je to naliehavý stav, do niekoľkých hodín spôsobí poleptanie. Hneď volaj 155 alebo choď na pohotovosť.']],
    pr: { q: 'Batéria so záťažou', dane: 'U₀ = 1,5 V, R<sub>i</sub> = 0,2 Ω, záťaž 2,8 Ω', kroky: [['Prúd', '1,5 / (0,2 + 2,8) = 0,50 A'], ['Na svorkách', '1,5 − 0,2 · 0,5 = 1,4 V'], ['Skratový prúd', '1,5 / 0,2 = 7,5 A'], ['Teplo v skrate', '1,5 · 7,5 = 11 W vnútri článku']], v: 'V hre má batéria B1 naprázdno 3,2 V a vnútorný odpor 2 Ω, v skrate by dala 1,6 A.' },
    tab: { hl: ['Typ', 'Napätie článku', 'Nabíjateľný'], riadky: [['Alkalický', '1,5 V', 'nie'], ['Lítiový gombíkový', '3,0 V', 'nie'], ['NiMH', '1,2 V', 'áno'], ['Olovený', '2,0 V', 'áno'], ['Li-ion', '3,6 až 3,7 V', 'áno']] },
    ulohy: [['Koľko článkov 2,0 V treba na 24 V batériu?', '24 / 2 = 12 v sérii'], ['Batéria má 48 Wh a napätie 12 V. Aká je kapacita v Ah?', '48 / 12 = 4 Ah']]
  },
  Z10: {
    znaky: [['H', 'intenzita magnetického poľa, v cievke H = N · I / l', 'A/m'], ['B', 'magnetická indukcia, B = µ₀ · µ<sub>r</sub> · H', 'T (tesla)'], ['N', 'počet závitov', 'bez jednotky'], ['l', 'dĺžka cievky alebo vodiča v poli', 'm'], ['µ₀', 'permeabilita vákua, 4π · 10⁻⁷', 'H/m'], ['µ<sub>r</sub>', 'koľkokrát pole zosilní materiál jadra', 'bez jednotky'], ['F', 'sila na vodič', 'N (newton)']],
    viac: [['Čím sa líši od elektrického poľa', 'Indukčné čiary sú vždy uzavreté, nemajú začiatok ani koniec. Preto neexistuje samostatný severný pól: aj z prelomeného magnetu sú dva celé magnety.'],
      ['Prečo železo pomáha', 'Železo, kobalt a nikel sú zložené z oblastí, domén, a každá je malý magnet. Vonkajšie pole ich natočí a ony pridajú svoje. Keď sú natočené všetky, jadro je nasýtené a ďalší prúd už takmer nepomáha.'],
      ['Čo zostane po vypnutí', 'Časť domén sa nevráti. Zvyškovej indukcii hovoríme remanencia, poľu potrebnému na jej zrušenie koercitivita. Trvalý magnet má mať obe veľké, jadro transformátora čo najmenšie.'],
      ['Magnetický obvod', 'Tok sa správa podobne ako prúd. Vzduchová medzera milimeter má väčší magnetický odpor než pol metra železa.'],
      ['Curieho teplota', 'Nad ňou teplo domény rozhádže a látka prestane byť magnetická. Železo pri 770 °C, niektoré ferity už okolo 200 °C.'],
      ['Kde to nájdeš v hre', 'Motor s vrtuľou sa točí silou na vodič v magnetickom poli. Keď otočíš smer prúdu, otočí sa aj sila. Rovnako kmitá membrána reproduktora.']],
    pr: { q: 'Pole v cievke a sila na vodič', dane: 'Cievka 200 závitov, 5 cm, 1 A. Vodič 10 cm, 10 A v poli 0,5 T', kroky: [['Intenzita', 'H = N · I / l = 4000 A/m'], ['Indukcia vo vzduchu', 'B = µ₀ · H = 5,0 mT'], ['Sila na vodič', '0,5 · 10 · 0,1 = 0,50 N']], v: 'Železné jadro zväčší indukciu pri tom istom prúde stovky až tisíce ráz.' },
    tab: { hl: ['Látky', 'Správanie', 'Príklady'], riadky: [['Diamagnetické', 'slabo vypudzované', 'meď, voda, zlato'], ['Paramagnetické', 'slabo vťahované', 'hliník, platina, vzduch'], ['Feromagnetické', 'silno vťahované', 'železo, nikel, kobalt'], ['Ferity', 'ako feromagnetické, takmer nevodivé', 'jadrá spínaných zdrojov']] },
    ulohy: [['Aká je indukcia v 10 cm dlhej vzduchovej cievke s 500 závitmi a prúdom 2 A?', '4π · 10⁻⁷ · 500 · 2 / 0,1 = 12,6 mT']]
  },
  Z11: {
    znaky: [['u', 'indukované napätie', 'V'], ['Φ', 'magnetický tok závitom', 'Wb (weber)'], ['N', 'počet závitov', 'bez jednotky'], ['L', 'indukčnosť', 'H (henry)'], ['Δ', 'zmena veličiny, ΔI je zmena prúdu a Δt čas, za ktorý nastala', 'bez jednotky'], ['W', 'uložená energia, W = ½ · L · I²', 'J']], obr2: 'cievkaPrud',
    viac: [['Prečo sa prúd nerozbehne hneď', 'Rastúci prúd zväčšuje tok, tok indukuje napätie proti zdroju. Žiarovka v sérii s cievkou sa preto rozsvieti neskôr než tá s rezistorom. V ustálenom stave je cievka obyčajný drôt.'],
      ['Od čoho závisí indukčnosť', 'L = µ₀ · µ<sub>r</sub> · N² · S / l. Dvojnásobok závitov dá štvornásobnú indukčnosť, lebo každý závit pole aj vytvára, aj sníma.'],
      ['Vírivé prúdy', 'Meniace sa pole indukuje prúdy aj v kuse kovu. V jadre transformátora škodia, preto je z tenkých izolovaných plechov. V indukčnej varnej doske a v brzde vlaku ich využívame.'],
      ['Vzájomná indukčnosť', 'Keď tok jednej cievky prechádza druhou, vznikne transformátor. Pri slabej väzbe je to bezdrôtová nabíjačka.'],
      ['Najmenej ideálna súčiastka', 'Skutočná cievka má odpor drôtu, kapacitu medzi závitmi a jadro, ktoré sa sýti.']],
    pr: { q: 'Čo sa stane pri vypnutí cievky', dane: 'L = 10 mH, prúd 1 A, čas zániku 10 µs', kroky: [['Napätie', 'u = L · ΔI / Δt'], ['Dosadenie', '0,01 · 1 / 10⁻⁵ = 1000 V'], ['Uložená energia', '½ · L · I² = 5 mJ'], ['S diódou', 'napätie len asi 0,7 V']], v: 'Zdroj pritom mohol mať len 12 V. Tak vzniká iskra v zapaľovaní auta aj prerazený tranzistor v zle navrhnutom spínači.' },
    tab: { hl: ['Kondenzátor', 'Cievka'], riadky: [['energia v elektrickom poli, ½ · C · U²', 'energia v magnetickom poli, ½ · L · I²'], ['napätie sa nezmení skokom', 'prúd sa nezmení skokom'], ['i = C · Δu / Δt', 'u = L · Δi / Δt'], ['jednosmerný prúd po nabití neprepustí', 'pre ustálený jednosmerný prúd je skrat'], ['pri vyššej frekvencii kladie menší odpor', 'pri vyššej frekvencii väčší'], ['paralelne sa sčíta kapacita', 'v sérii sa sčíta indukčnosť']] },
    ulohy: [['Tok závitom sa zmení o 0,7 Wb za 0,8 s. Aké napätie sa indukuje?', '0,7 / 0,8 = 0,88 V'], ['Aká energia je v cievke 2 H s prúdom 3 A?', '½ · 2 · 9 = 9 J']]
  },
  10: {
    znaky: [['τ', 'časová konštanta, τ = L / R', 's'], ['L', 'indukčnosť cievky', 'H'], ['R', 'odpor v sérii s cievkou', 'Ω'], ['di/dt', 'rýchlosť zmeny prúdu', 'A/s']],
    viac: [['Dvojčatá', 'Kondenzátor: i = C · du/dt, energia ½ · C · U². Cievka: u = L · di/dt, energia ½ · L · I². Vymeň U za I a C za L a máš tú istú rovnicu.'],
      ['Sklon prúdu', 'Kým je na cievke stále napätie, prúd rastie rovnomerne: di/dt = U / L. Exponenciála je len dôsledok toho, že rezistor cievke postupne napätie uberá.'],
      ['Vypnutie s diódou', 'Po rozpojení klesá prúd tým rýchlejšie, čím väčšie napätie cievke dovolíš. S obyčajnou diódou je to len 0,7 V, preto relé odpadáva pomaly.'],
      ['Ako cievku merať', 'Pripoj známe napätie na krátky čas a odčítaj sklon prúdu: L = U · Δt / ΔI. Miesto, kde sa priamka zlomí nahor, je nasýtenie jadra.']],
    pr: { q: 'Zapnutie a prerušenie cievky', dane: 'U = 5 V, R = 100 Ω, L = 10 mH', kroky: [['Časová konštanta', '10 mH / 100 Ω = 100 µs'], ['Ustálený prúd', '5 / 100 = 50 mA'], ['Uložená energia', '½ · L · I² = 12,5 µJ'], ['Prúd presmeruješ do 1 kΩ', '50 mA · 1 kΩ = 50 V']], v: 'Z päťvoltového zdroja vzniklo pri rozpojení 50 V. Cievka udržiava prúd a napätie si k nemu vyrobí sama.' },
    ulohy: [['Na cievke 1 mH je 12 V. Aký prúd ňou tečie po 50 µs?', '12 / 0,001 · 50 · 10⁻⁶ = 0,6 A'], ['Akú energiu má cievka 100 µH pri 5 A?', '½ · 10⁻⁴ · 25 = 1,25 mJ']]
  },
  1: {
    znaky: [['U', 'rozdiel potenciálov medzi dvoma bodmi', 'V'], ['I', 'náboj, ktorý prejde za sekundu', 'A'], ['R', 'odpor, R = U / I', 'Ω'], ['P', 'výkon', 'W']],
    viac: [['Statický a dynamický odpor', 'Rezistor má v grafe priamku. Dióda a tranzistor nie, preto pri nich hovoríme o statickom odpore U / I a dynamickom ΔU / ΔI.'],
      ['Rezerva výkonu', 'Rezistor 0,25 W pri 144 mW vydrží, ale zohreje sa. Do návrhu dávaj aspoň dvojnásobnú rezervu.'],
      ['Tolerancia', 'Rezistor 1 kΩ s toleranciou 5 % môže mať od 950 do 1050 Ω. Pri 12 V ním preto tečie 11,4 až 12,6 mA a obe hodnoty sú v poriadku. Skôr než hľadáš chybu, porovnaj odchýlku s toleranciou.'],
      ['Teplota', 'Súčiniteľ 100 ppm/K znamená, že sa 1 kΩ pri ohriatí o 50 K posunie o 5 Ω, teda o 0,5 %.']],
    pr: { q: 'Rezistor 1 kΩ na 12 V', dane: 'U = 12 V, R = 1 kΩ', kroky: [['Prúd', '12 / 1000 = 12 mA'], ['Výkon', '12 V · 12 mA = 144 mW'], ['Kontrola', 'U² / R = 144 / 1000 = 144 mW']], v: 'Celý výkon sa zmení na teplo.' },
    tab: { hl: ['Čo', 'Prúd', 'Poznámka'], riadky: [['Hodinky s kryštálom', 'rádovo 1 µA', 'batéria vydrží roky'], ['Kontrolka LED', '1 až 20 mA', 'obmedzí ju rezistor'], ['Nabíjanie telefónu', '1 až 5 A', 'záleží na odpore kábla'], ['Kanvica 2 kW', '8,7 A', 'práca na sieti patrí odborníkovi']] },
    ulohy: [['Akumulátor má 10 Ah pri 3,7 V. Koľko energie uloží?', '10 · 3,7 = 37 Wh'], ['Rezistor 4,7 kΩ ±5 % je na 10 V. V akom rozsahu môže byť prúd?', '10 / 4,935 = 2,03 mA až 10 / 4,465 = 2,24 mA']]
  },
  2: {
    znaky: [['ΣI = 0', 'súčet prúdov v uzle so znamienkami', 'A'], ['ΣU = 0', 'súčet napätí v slučke so znamienkami', 'V']], obr2: 'uzol',
    viac: [['Dve zachovania', 'Zákon uzla je zachovanie náboja: v uzle sa nemá kde hromadiť. Zákon slučky je zachovanie energie: náboj, ktorý obehne slučku, musí skončiť s rovnakou energiou, s akou začal. Preto sú súčty presné.'],
      ['Smer si zvoľ', 'Šípku prúdu nakresli ľubovoľne a drž sa jej. Ak vyjde prúd záporný, tečie opačne a všetky ostatné výsledky stále platia. Meniť smer uprostred výpočtu je najčastejší zdroj chýb.'],
      ['Prúd bez rozpájania', 'Nemusíš prerušiť vodič. Zmeraj napätie na známom rezistore v tej vetve a vydeľ. Na 1 kΩ ti 6 V prezradí 6 mA.'],
      ['Kontrola výkonom', 'Súčet výkonov zdrojov sa rovná súčtu výkonov spotrebičov. V príklade 72 = 36 + 12 + 24 mW.']],
    pr: { q: 'Vypočítaj prúdy v obvode', dane: 'Zdroj 12 V, R1 = 1 kΩ v sérii s paralelnou dvojicou R2 = 3 kΩ a R3 = 1,5 kΩ', kroky: [['Paralelná dvojica', '3 · 1,5 / (3 + 1,5) = 1 kΩ'], ['Celkový odpor', '1 + 1 = 2 kΩ'], ['Prúd zdroja', '12 V / 2 kΩ = 6 mA'], ['Napätie na dvojici', '6 mA · 1 kΩ = 6 V']], v: 'I2 = 6 / 3 = 2 mA a I3 = 6 / 1,5 = 4 mA. Súčet je 6 mA, uzol sedí.' },
    ulohy: [['Slučka: zdroj 9 V, LED 2 V, rezistor 350 Ω. Aký prúd tečie?', '(9 − 2) / 350 = 20 mA'], ['Do uzla tečie 10 mA, odteká 4 mA a 7 mA. Čo robí štvrtá vetva?', '10 − 4 − 7 = −1. Štvrtou vetvou teda 1 mA priteká.']]
  },
  3: {
    znaky: [['U', 'napätie zdroja na celom deliči', 'V'], ['U₂', 'výstup, napätie na dolnom rezistore', 'V'], ['R1', 'horný rezistor, pri plus', 'Ω'], ['R2', 'dolný rezistor, pri mínus', 'Ω'], ['R1 ∥ R2', 'odpor paralelnej dvojice, vnútorný odpor deliča', 'Ω']],
    viac: [['Delič ako zdroj', 'Delič sa správa ako zdroj U₂ s vnútorným odporom R1 ∥ R2. Pokles po zaťažení nezávisí od napätia, len od pomeru odporov.'],
      ['Pravidlo desiatich', 'Ak je záťaž aspoň desaťkrát väčšia než R1 ∥ R2, výstup klesne najviac o 9 %. Pri stonásobku už len o 1 %.'],
      ['Cena za tvrdosť', 'Menšie rezistory držia napätie lepšie, no stále nimi tečie prúd. Delič 2 × 1 kΩ na 12 V trvalo berie 6 mA, teda 72 mW.'],
      ['Čo spraví tolerancia', 'Pri deliči na polovicu s rezistormi 5 % je najhorší prípad 0,475 až 0,525 vstupu. S rezistormi 1 % je chyba len ±1 %.'],
      ['Delič so snímačom', 'Keď jeden rezistor nahradíš fotorezistorom, výstup sa mení so svetlom. Tak spína nočná lampa v príbehu.']],
    pr: { q: 'Delič 12 V → 6 V so záťažou 10 kΩ', dane: 'R1 = R2 = 10 kΩ, záťaž 10 kΩ', kroky: [['Naprázdno', '12 · 10 / (10 + 10) = 6 V'], ['R2 spolu so záťažou', '10 ∥ 10 = 5 kΩ'], ['So záťažou', '12 · 5 / (10 + 5) = 4 V']], v: 'Záťaž stiahla výstup zo 6 V na 4 V. Delič s rezistormi 1 kΩ by s tou istou záťažou dal 5,71 V.' },
    ulohy: [['Z 24 V potrebuješ 5 V, R2 = 1 kΩ. Aký je R1?', '1 · (24 / 5 − 1) = 3,8 kΩ, z radu 3,9 kΩ dá 4,9 V'], ['Delič má naprázdno 5 V a vnútorný odpor 2 kΩ. Koľko zostane pri odbere 0,5 mA?', '5 − 0,5 · 2 = 4 V']]
  },
  9: {
    znaky: [['τ', 'časová konštanta, τ = R · C', 's'], ['R', 'odpor, cez ktorý sa nabíja', 'Ω'], ['C', 'kapacita', 'F'], ['e', 'základ prirodzeného logaritmu, 2,718', 'bez jednotky']],
    viac: [['Rovnice', 'Nabíjanie: u = U · (1 − e<sup>−t/τ</sup>). Vybíjanie: u = U · e<sup>−t/τ</sup>. V oboch prípadoch rozhoduje len pomer t / τ.'],
      ['Odkiaľ je exponenciála', 'Rýchlosť zmeny je úmerná tomu, koľko ešte chýba. Každý dej s touto vlastnosťou je exponenciála, preto ju nájdeš aj pri chladnutí čaju.'],
      ['Čas do prahu', 'Od začiatku U<sub>Z</sub> ku koncu U<sub>K</sub> prejde napätie prahom u v čase t = τ · ln((U<sub>K</sub> − U<sub>Z</sub>) / (U<sub>K</sub> − u)). Tak sa počíta oneskorené zapnutie.'],
      ['Nárazový prúd', 'V prvom okamihu je vybitý kondenzátor skrat a prúd je U / R. Pri malom R sú to ampéry, preto sa spínače opaľujú práve pri zapnutí.'],
      ['Kde to využiješ a kde prekáža', 'Pomáha pri oneskorenom štarte, potlačení zákmitov tlačidla a vyhladení PWM. Prekáža pri rýchlych signáloch, lebo každý spoj má nejakú kapacitu.']],
    pr: { q: 'Oneskorený reset procesora', dane: 'Napájanie 3,3 V, R = 100 kΩ, C = 10 µF, prah 2,3 V', kroky: [['Časová konštanta', '100 kΩ · 10 µF = 1 s'], ['Vzorec', 't = τ · ln(3,3 / (3,3 − 2,3))'], ['Výsledný čas', '1 · ln 3,3 = 1,19 s']], v: 'Tolerancia elektrolytu ±20 % posunie čas rovnako o ±20 %.' },
    tab: { hl: ['Čas', '1 τ', '2 τ', '3 τ', '5 τ'], riadky: [['Nabité na', '63,2 %', '86,5 %', '95,0 %', '99,3 %']] },
    ulohy: [['Kondenzátor 1000 µF nabitý na 50 V vybíjaš cez 1 kΩ. Kedy klesne pod 5 V?', 'τ = 1 s, t = ln(50 / 5) = 2,3 s'], ['Aký je nárazový prúd zdroja 10 V cez 47 Ω do vybitého kondenzátora?', '10 / 47 = 0,21 A']]
  },
  17: {
    znaky: [['I', 'prúd diódou', 'A'], ['I<sub>S</sub>', 'nasýtený prúd, pri kremíku okolo 10⁻¹⁴ A', 'A'], ['U<sub>T</sub>', 'teplotné napätie, 25,9 mV pri 300 K', 'V'], ['n', 'činiteľ ideality, 1 až 2', 'bez jednotky'], ['r<sub>d</sub>', 'dynamický odpor, r<sub>d</sub> = U<sub>T</sub> / I', 'Ω']],
    viac: [['Shockleyho rovnica', 'I = I<sub>S</sub> · (e<sup>U / (n · U<sub>T</sub>)</sup> − 1). Presne touto rovnicou počíta diódu aj táto hra, pre LED s n = 2.'],
      ['Dynamický odpor', 'Pri 1 mA je to 26 Ω, pri 10 mA už len 2,6 Ω. Pre malý signál je dióda rezistor, ktorý si nastavíš prúdom.'],
      ['Teplota', 'Pri stálom prúde klesá napätie asi o 2 mV na každý stupeň. Preto sa priechod používa ako teplomer čipu.'],
      ['Skutočná dióda', 'Pri veľkom prúde pridá úbytok na sériovom odpore. V závernom smere ju ohraničí prieraz.'],
      ['Výpočet odhadom', 'Odhadni 0,7 V, vypočítaj prúd, z neho spresni napätie a zopakuj. Stačia dva kroky.']],
    pr: { q: 'Kremíková dióda cez 1 kΩ na 5 V', dane: 'I<sub>S</sub> = 10⁻¹⁴ A, U<sub>T</sub> = 25,9 mV, prvý odhad 0,7 V', kroky: [['Prúd', '(5 − 0,7) / 1 kΩ = 4,30 mA'], ['Spresnené napätie', '25,9 mV · ln(4,3 · 10⁻³ / 10⁻¹⁴) = 0,694 V'], ['Druhý krok', '(5 − 0,694) / 1 kΩ = 4,31 mA']], v: 'Oprava zmenila prúd o dve promile. Pri napájaní 5 V preto smelo počítaj s 0,7 V, pri 1 V už nie.' },
    ulohy: [['Prúd diódou klesol z 10 mA na 0,1 mA. O koľko klesne napätie?', 'Dve dekády po 60 mV, teda asi o 120 mV'], ['Aký dynamický odpor má dióda pri 5 mA?', '25,9 / 5 = 5,2 Ω']]
  },
  20: {
    znaky: [['U<sub>LED</sub>', 'napätie, ktoré si LED drží', 'V'], ['I', 'prúd, ktorý určuje jas', 'A'], ['λ', 'vlnová dĺžka svetla', 'nm'], ['E', 'energia fotónu, asi 1240 / λ', 'eV']], obr2: 'led',
    viac: [['Farba určuje napätie', 'Napätie LED je blízke energii fotónu v elektrónvoltoch. Biela LED je modrá s luminoforom, preto má aj jej napätie. Zelená LED v hre má 2,1 V, zodpovedá staršiemu typu, dnešné zelené majú okolo 3 V.'],
      ['Jas riadi prúd', 'LED napájaj prúdom, nie napätím. S ohriatím napätie klesne, prúd zo zdroja napätia vzrastie a LED sa ohreje ešte viac. Stmievaj ju striedou PWM, farba tak zostane rovnaká.'],
      ['Iné druhy diód', 'Usmerňovacia prepúšťa jedným smerom. Schottkyho sa otvára už od 0,3 V a je rýchla. Stabilizačná drží napätie prierazu v závernom smere. Fotodióda mení svetlo na prúd.'],
      ['Skúška multimetrom', 'Modrá alebo biela LED na diódovom teste nemusí zasvietiť, prístroj na to má málo voltov. Ukáže rozpojenie, hoci je LED v poriadku.']],
    pr: { q: 'Tri červené LED z 12 V', dane: 'Napätie LED 3 · 1,8 V, prúd 20 mA', kroky: [['Na rezistore zostane', '12 − 5,4 = 6,6 V'], ['Rezistor', '6,6 / 0,02 = 330 Ω'], ['Jeho strata', '6,6 · 0,02 = 132 mW'], ['Využitá časť', '5,4 / 12 = 45 %']], v: 'S piatimi LED v sérii by sa využilo 75 %, ale na rezistore by ostali len 3 V a prúd by viac kolísal s napájaním.' },
    tab: { hl: ['Svetlo', 'Vlnová dĺžka', 'Typické napätie'], riadky: [['Infračervené', '940 nm', '1,2 až 1,4 V'], ['Červené', '620 nm', '1,8 až 2,2 V'], ['Zelené (InGaN)', '525 nm', '2,8 až 3,3 V'], ['Modré', '460 nm', '2,9 až 3,3 V']] },
    ulohy: [['Dióda vyžaruje 850 nm. Akú energiu má fotón?', '1240 / 850 = 1,46 eV'], ['Pri 5 A má Schottkyho dióda 0,4 V a kremíková 1,0 V. Aké sú straty?', '2 W a 5 W']]
  },
  21: {
    znaky: [['I<sub>B</sub>', 'prúd bázy, riadiaci', 'A'], ['I<sub>C</sub>', 'prúd kolektora, riadený', 'A'], ['I<sub>E</sub>', 'prúd emitora, I<sub>E</sub> = I<sub>C</sub> + I<sub>B</sub>', 'A'], ['β', 'zosilňovací činiteľ I<sub>C</sub> / I<sub>B</sub>, v hre 200', 'bez jednotky'], ['U<sub>BE</sub>', 'napätie medzi bázou a emitorom, asi 0,65 V', 'V']], obr2: 'tranz',
    viac: [['Dve podmienky výroby', 'Emitor dopovaný omnoho silnejšie než báza a báza tenšia než difúzna dĺžka. Dve diódy proti sebe tranzistor nevytvoria.'],
      ['Prečo sa β mení', 'Bázový prúd nahrádza diery, ktoré sa stratili rekombináciou a vstrekom do emitora. Závisí od iných rozmerov než kolektorový, preto sa β kus od kusu líši aj trojnásobne. S teplotou rastie zhruba o 0,5 až 1 % na stupeň.'],
      ['Prečo to nevadí', 'Dobrý obvod sa na presnú β nespolieha. S rezistorom v emitore určuje prúd ten rezistor, nie tranzistor.'],
      ['Skúška multimetrom', 'Pri NPN nameriaš z bázy do emitora aj z bázy do kolektora 0,6 až 0,7 V, opačne OL. Medzi C a E je OL oboma smermi.'],
      ['Darlington', 'Dva tranzistory za sebou násobia β: 100 · 50 dá asi 5000. Platíš za to napätím 1,3 V na vstupe a pomalším vypínaním. Vo voľnej hre ho postavíš z dvoch NPN.']],
    pr: { q: 'Zdroj prúdu odolný voči β', dane: 'U<sub>B</sub> = 2,0 V, U<sub>BE</sub> = 0,65 V, R<sub>E</sub> = 1 kΩ', kroky: [['Emitorový prúd', '(2,0 − 0,65) / 1 kΩ = 1,35 mA'], ['I<sub>C</sub> pri β = 100', '1,35 · 100 / 101 = 1,337 mA'], ['I<sub>C</sub> pri β = 400', '1,35 · 400 / 401 = 1,347 mA']], v: 'Štvornásobná zmena β pohne prúdom o 0,7 %.' },
    tab: { hl: ['Režim', 'Priechod B–E', 'Priechod B–C', 'Použitie'], riadky: [['Aktívny', 'priepustne', 'záverne', 'zosilňovač'], ['Nasýtený', 'priepustne', 'priepustne', 'zopnutý spínač'], ['Nevodivý', 'záverne', 'záverne', 'rozopnutý spínač']] },
    ulohy: [['Tranzistor má α = I<sub>C</sub> / I<sub>E</sub> = 0,99. Aká je β?', '0,99 / 0,01 = 99'], ['Darlington s β = 5000 má spínať 1 A. Aký prúd bázy stačí?', '1 / 5000 = 0,2 mA']]
  },
  27: {
    znaky: [['U<sub>CE</sub>', 'napätie na zopnutom tranzistore, asi 0,1 až 0,3 V', 'V'], ['I<sub>B</sub>', 'prúd bázy, na zopnutie asi I<sub>C</sub> / 10', 'A'], ['R<sub>B</sub>', 'rezistor v báze', 'Ω'], ['P', 'strata na spínači, P = U<sub>CE</sub> · I<sub>C</sub>', 'W']],
    viac: [['Bipolárny alebo MOSFET', 'Nízke napätia dnes spína MOSFET. Bipolárny si pýta prúd celý čas, MOSFET len pri prepnutí.'],
      ['Prečo cievka strieľa', 'Prúd cievkou sa nedá prerušiť skokom. Keď mu zavrieš cestu, cievka zvýši napätie, až kým tranzistor neprerazí. Platí to aj pre motor a relé.'],
      ['Čo spraví dióda', 'Dióda zapojená proti napájaniu dá prúdu náhradnú cestu. Napätie zostane len o 0,7 V nad napájaním. Cenou je pomalšie odpadnutie relé.'],
      ['Straty pri prepínaní', 'Vznikajú, keď má tranzistor naraz prúd aj napätie. Rastú s frekvenciou, preto pri rýchlom spínaní nemusí vyhrať typ s najmenším odporom.'],
      ['Istota pri štarte', 'Vstup spínača nenechávaj visieť vo vzduchu. Rezistor na zem zaručí, že záťaž zostane vypnutá.']],
    pr: { q: 'Straty zopnutého spínača pri 2 A', dane: 'MOSFET 50 mΩ, bipolárny U<sub>CE</sub> = 0,3 V, β v nasýtení 10', kroky: [['MOSFET', '2² · 0,05 = 0,2 W'], ['Bipolárny', '0,3 · 2 = 0,6 W'], ['Prúd bázy', '2 A / 10 = 200 mA, a to trvalo']], v: 'Pri miliampéroch v tejto hre je bipolárny tranzistor úplne v poriadku.' },
    ulohy: [['Tranzistor spína 80 mA z výstupu 5 V. Aký R<sub>B</sub> dáš? (β v nasýtení 10, U<sub>BE</sub> 0,8 V)', 'I<sub>B</sub> = 8 mA, R<sub>B</sub> = 4,2 V / 8 mA = 525 Ω, použi 470 Ω']]
  },
  55: {
    znaky: [['U₀', 'skutočné napätie meraného miesta', 'V'], ['R<sub>S</sub>', 'odpor zdroja, ktorý meriaš', 'Ω'], ['R<sub>V</sub>', 'vstupný odpor voltmetra, tu 10 MΩ', 'Ω'], ['U', 'nameraný údaj, U = U₀ · R<sub>V</sub> / (R<sub>S</sub> + R<sub>V</sub>)', 'V']], obr2: 'voltmeter',
    viac: [['Ako chybu odhaliť', 'Pripoj paralelne k voltmetru rezistor 10 MΩ. Ak údaj viditeľne klesne, prístroj obvod zaťažuje.'],
      ['Aj ampérmeter zaťažuje', 'Prúd sa meria ako úbytok na malom rezistore, bočníku. Na miliampérovom rozsahu to môže byť 10 Ω, v tejto hre je to 1 Ω. V obvode s malým napätím tak prístroj zmení prúd, ktorý má merať.'],
      ['Čítaj presnosť', 'Údaj ±(0,5 % + 2 číslice) znamená dve chyby: časť z hodnoty a pevný počet posledných miest. Pri 2,380 V s krokom 1 mV je to 12 + 2 = 14 mV.'],
      ['Voľ rozsah', 'Najlepšia presnosť je v hornej polovici rozsahu.'],
      ['Bezpečnosť', 'Na sieťovom napätí používaj len prístroj s vyhovujúcou kategóriou (CAT III alebo CAT IV) a nepoškodené hroty.']],
    pr: { q: 'Aká je chyba pri zdroji s odporom 1 MΩ?', dane: 'U₀ = 10 V, R<sub>S</sub> = 1 MΩ, R<sub>V</sub> = 10 MΩ', kroky: [['Delič', '10 · 10 / (1 + 10) = 9,09 V'], ['Chyba', '−0,91 V, teda −9,1 %'], ['Oprava', 'U₀ = 9,09 · (1 + 1 / 10) = 10 V']], v: 'Známu chybu vieš prepočítať späť.' },
    ulohy: [['Multimeter 10 MΩ ukazuje na zdroji s odporom 470 kΩ 4,77 V. Aké je skutočné napätie?', '4,77 · (1 + 0,47 / 10) = 4,99 V'], ['Prístroj má presnosť ±(1 % + 3 číslice) a ukazuje 5,00 V s krokom 10 mV. Aká je najväčšia chyba?', '50 + 30 = 80 mV']]
  },
  66: {
    znaky: [['T', 'perióda, čas jedného bliknutia', 's'], ['f', 'frekvencia, f = 1 / T', 'Hz (hertz)'], ['R<sub>A</sub>', 'rezistor medzi + a vývodom 7', 'Ω'], ['R<sub>B</sub>', 'rezistor medzi vývodmi 7 a 6', 'Ω'], ['C', 'kondenzátor medzi vývodom 6 a mínusom', 'F'], ['0,693', 'prirodzený logaritmus z 2', 'bez jednotky']], obr2: 'p555',
    viac: [['Napájanie sa vykráti', 'Prahy sú podielom napájania, takže čas od neho nezávisí. Nabíja sa cez R<sub>A</sub> + R<sub>B</sub>, vybíja len cez R<sub>B</sub>. Preto je zapnutý čas vždy dlhší než vypnutý.'],
      ['Jeden impulz', 'V monostabilnom zapojení krátky impulz do nuly na vývode 2 spustí jeden výstupný impulz s dĺžkou t = 1,1 · R · C.'],
      ['Dlhé časy', 'Veľký elektrolyt má zvodový prúd porovnateľný s nabíjacím. Minúty preto odmeriavaj počítadlom, nie veľkým kondenzátorom.'],
      ['Vývod 5', 'Je na ňom horný prah. Pripoj k nemu 10 nF proti zemi, inak zachytí rušenie. Ak naň privedieš signál, mení sa frekvencia a vznikne siréna.'],
      ['Klasický alebo CMOS', 'Bipolárny NE555 potrebuje aspoň 4,5 V a výstup dodá až 200 mA. Verzia CMOS pracuje od asi 2 V, výstup je však slabší.']],
    pr: { q: 'Blikač s 1 kΩ, 10 kΩ a 10 µF', dane: 'R<sub>A</sub> = 1 kΩ, R<sub>B</sub> = 10 kΩ, C = 10 µF', kroky: [['Zapnutý čas', '0,693 · 11 kΩ · 10 µF = 76 ms'], ['Vypnutý čas', '0,693 · 10 kΩ · 10 µF = 69 ms'], ['Perióda', '146 ms'], ['Frekvencia', '6,9 Hz']], v: 'Maják v príbehu má 100 µF, bliká teda desaťkrát pomalšie, raz za 1,46 s.' },
    tab: { hl: ['Vývod', 'Úloha'], riadky: [['1', 'mínus napájania'], ['2', 'spúšťanie, prah jedna tretina'], ['3', 'výstup'], ['4', 'nulovanie, patrí na plus'], ['5', 'nastavenie prahu'], ['6', 'prah dve tretiny'], ['7', 'vybíjanie kondenzátora'], ['8', 'plus napájania']] },
    ulohy: [['Aký kondenzátor dá s 1 kΩ a 10 kΩ frekvenciu 1 kHz?', '1 / (1000 · 0,693 · 21 kΩ) = 69 nF, použi 68 nF'], ['Aká je strieda tohto blikača?', '11 / 21 = 52 %'], ['Navrhni R pre jeden impulz 1 s s kondenzátorom 10 µF.', '1 / (1,1 · 10 µF) = 91 kΩ']]
  },
  87: {
    znaky: [['R<sub>X</sub>', 'neznámy odpor', 'Ω'], ['R<sub>A</sub>', 'odpor ampérmetra, v hre 1 Ω', 'Ω'], ['R<sub>V</sub>', 'odpor voltmetra, 10 MΩ', 'Ω'], ['√(R<sub>A</sub> · R<sub>V</sub>)', 'hranica medzi malým a veľkým odporom', 'Ω']], obr2: 'va',
    viac: [['Kedy ktoré zapojenie', 'Pri malom R<sub>X</sub> pripoj voltmeter priamo na rezistor, jeho prúd je zanedbateľný. Pri veľkom R<sub>X</sub> daj voltmeter pred ampérmeter, úbytok ampérmetra sa stratí.'],
      ['Chyba sa dá spočítať', 'Je sústavná: R<sub>X</sub> = U / (I − U / R<sub>V</sub>) v prvom zapojení, R<sub>X</sub> = U / I − R<sub>A</sub> v druhom.'],
      ['Štyri vodiče', 'Pri miliohmoch zavadzajú meracie šnúry. Jeden pár privádza prúd, druhý sníma napätie priamo na súčiastke. Volá sa to aj Kelvinovo zapojenie.'],
      ['Porovnávacia metóda', 'Známy a neznámy rezistor v sérii vedú rovnaký prúd. Pomer napätí je pomer odporov: R<sub>X</sub> = R<sub>N</sub> · U<sub>X</sub> / U<sub>N</sub>.']],
    pr: { q: 'Aká je chyba metódy?', dane: 'R<sub>V</sub> = 10 MΩ, R<sub>A</sub> = 1 Ω', kroky: [['Hranica', '√(1 · 10⁷) = 3,2 kΩ'], ['100 Ω, voltmeter na rezistore', '100 / 10⁷ = 0,001 %'], ['100 Ω, zlé zapojenie', '1 / 100 = 1 %'], ['1 MΩ, zlé zapojenie', '1 / (1 + 10) = 9,1 %']], v: 'Zle zvolené zapojenie spôsobí chybu, ktorú presnejší prístroj neopraví.' },
    tab: { hl: ['Rozsah odporu', 'Vhodná metóda'], riadky: [['Pod 1 Ω', 'štvorvodičová, mikroohmmeter'], ['1 Ω až 1 MΩ', 'ohmmeter, voltampérová, porovnanie'], ['Nad 1 MΩ', 'merač izolačného odporu']] },
    ulohy: [['R<sub>A</sub> = 0,5 Ω, R<sub>V</sub> = 1 MΩ. Pri akom odpore sú obe chyby rovnaké?', '√(0,5 · 10⁶) = 707 Ω'], ['Na normále 100 Ω je 1,250 V, na neznámom 0,875 V. Aký je R<sub>X</sub>?', '100 · 0,875 / 1,250 = 70 Ω']]
  },
  omyly: {
    tab: { hl: ['Omyl', 'Ako to je', 'Ako si to overíš'], riadky: [['Napätie tečie', 'tečie prúd, napätie je rozdiel medzi dvoma bodmi', 'voltmeter ukáže napätie aj na batérii bez záťaže'], ['Prúd sa v spotrebiči spotrebuje', 'rovnaký prúd vojde aj vyjde, spotrebuje sa energia', 'ampérmeter pred žiarovkou aj za ňou ukáže to isté'], ['Elektróny letia svetelnou rýchlosťou', 'idú zlomky mm/s, rýchle je pole', 'výpočet v téme Čo je prúd'], ['Voda vedie elektrinu', 'vedú ióny v nej, čistá voda takmer nie', 'ohmmeter v destilovanej a osolenej vode'], ['Istič chráni človeka', 'chráni vedenie, človeka chráni chránič 30 mA', '16 A oproti 30 mA'], ['12 V je vždy bezpečných', 'telu väčšinou áno, skrat autobatérie však roztaví kľúč', '12 V / 10 mΩ = 1200 A'], ['Rezistor pri LED musí byť pred ňou', 'v sérii je jedno, na ktorej strane', 'prehoď poradie, prúd sa nezmení']] }
  }
};
for (const k in VIAC) Object.assign(TEORIA[k], VIAC[k]);
TEORIA.omyly.html = '<p>Každý z týchto omylov znie rozumne. A každý už niekomu pokazil obvod alebo deň. Väčšinu z nich si vieš overiť vo voľnej hre.</p>'; // zoznam nahradila podrobná tabuľka

const _r = (x, y, t, zv) => zv ? `<rect class="r" x="${x - 8}" y="${y - 17}" width="16" height="34"/><text x="${x + 14}" y="${y + 5}">${t}</text>` : `<rect class="r" x="${x - 17}" y="${y - 8}" width="34" height="16"/><text x="${x}" y="${y - 13}" text-anchor="middle">${t}</text>`;
const _pr = (x, y, t) => `<circle class="r" cx="${x}" cy="${y}" r="13"/><text x="${x}" y="${y + 5}" text-anchor="middle">${t}</text>`;
const _u555 = t => { const a = 76.2, T = 145.5, s = t % T; return s < a ? 5 - 3.333 * Math.exp(-s / 110) : 3.333 * Math.exp(-(s - a) / 100); }; // ustálený chod: 1,67 až 3,33 V
const _zavity = (x, n, y = 72) => `<path class="os" stroke-width="3" d="M${x} ${y}${'a13 26 0 0 1 26 0a5 12 0 0 1 -10 0'.repeat(n - 1)}a13 26 0 0 1 26 0"/>`; // vinutie, každý závit posunie o 16
Object.assign(OBRAZKY, {
  pole: ['Magnetické pole cievky ide zo severného pólu okolo cievky k južnému', () => '<path class="k2" stroke-width="2" d="M96 66C20 20 60 6 150 6S280 20 204 66M96 78C20 124 60 138 150 138S280 124 204 78M150 6m-7 -5l-9 5l9 5M150 138m-7 -5l-9 5l9 5"/><rect class="r" x="96" y="52" width="108" height="40" rx="3"/>' + [0, 1, 2, 3, 4, 5].map(i => `<path class="k1" d="M${108 + i * 15} 94L${116 + i * 15} 50"/>`).join('') + '<text x="82" y="77" text-anchor="middle">J</text><text x="218" y="77" text-anchor="middle">S</text>'],
  cievka: ['Magnet sa pohybuje do cievky a voltmeter ukáže napätie', () => '<rect class="r" x="14" y="60" width="38" height="24"/><rect x="52" y="60" width="38" height="24" fill="#a3202f"/><text x="33" y="77" text-anchor="middle">J</text><text class="t2" x="71" y="77" text-anchor="middle">S</text><path class="k2" d="M26 44H84m-9 -6l9 6l-9 6"/>' + _zavity(122, 6) + '<path class="os" d="M122 72V126H162M228 72V126H188"/>' + _pr(175, 126, 'V') + '<text x="175" y="30" text-anchor="middle">cievka s N závitmi</text>'],
  cievkaPrud: ['Prúd s rezistorom nabehne hneď, s cievkou postupne', () => _osi('čas 0 až 50 ms', 'prúd') + `<path class="k2" d="M40 130V40H280"/><path class="k1" d="${_krivka(t => 1 - Math.exp(-t / 10), 50, 1.222)}"/><text x="130" y="33">s rezistorom</text><text x="112" y="84">s cievkou</text>`],
  rl: ['Po zapnutí prúd cievkou rastie a napätie na nej klesá, po jednej časovej konštante 63 % a 37 %', () => _osi('čas 0 až 5 τ', '') + `<path class="k1" d="${_krivka(t => 1 - Math.exp(-t), 5, 1.1)}"/><path class="k2" d="${_krivka(t => Math.exp(-t), 5, 1.1)}"/><path class="mr" d="M88 32V130"/><text x="200" y="48">prúd</text><text x="146" y="106">napätie na cievke</text><text x="98" y="80">63 %</text><text x="94" y="125">37 %</text><text x="84" y="148">τ</text>`],
  potencial: ['Tri články v sérii, potenciál rastie po 1,5 V od zeme', () => [0, 1, 2].map(i => `<path class="os" d="M70 ${130 - i * 36}v-14m0 -8v-14M52 ${116 - i * 36}h36"/><path class="os" d="M60 ${108 - i * 36}h20" stroke-width="5"/>`).join('') + [0, 1, 2, 3].map(i => `<path class="mr" d="M96 ${130 - i * 36}H190"/><text x="200" y="${135 - i * 36}">${['0 V (zem)', '1,5 V', '3,0 V', '4,5 V'][i]}</text>`).join('')],
  rezistory: ['Rezistory v sérii a paralelne', () => '<path class="os" d="M14 60H132"/>' + _r(48, 60, 'R1') + _r(100, 60, 'R2') + '<text x="73" y="112" text-anchor="middle">séria: R1 + R2</text><path class="os" d="M164 60H186V34H252V86H186V60M252 60H284"/>' + _r(219, 34, 'R1') + _r(219, 86, 'R2') + '<text x="224" y="122" text-anchor="middle">paralelne: R klesne</text>'],
  kond: ['Doskový kondenzátor, na doskách opačné náboje, medzi nimi izolant', () => '<rect x="124" y="24" width="52" height="96" fill="#f0dca6"/><path class="os" d="M20 72H118M182 72H280"/><rect class="r" x="114" y="20" width="10" height="104"/><rect class="r" x="176" y="20" width="10" height="104"/>' + [38, 60, 82, 104].map(y => `<text x="100" y="${y + 5}" text-anchor="middle">+</text><text x="200" y="${y + 5}" text-anchor="middle">−</text>`).join('') + '<text x="150" y="142" text-anchor="middle">izolant</text>'],
  uzol: ['Do uzla tečie 6 mA, odteká 2 mA a 4 mA', () => '<path class="k1" d="M30 72H136m-10 -7l10 7l-10 7"/><path class="k2" d="M150 72L236 26m-12 -1l12 1l-6 11"/><path class="k2" d="M150 72L236 118m-6 -11l6 11l-12 1"/><circle cx="147" cy="72" r="7" fill="#2c1a10"/><text x="80" y="60" text-anchor="middle">6 mA</text><text x="246" y="30">2 mA</text><text x="246" y="124">4 mA</text>'],
  led: ['Prúd LED od napätia: infračervená, červená a modrá', () => _osi('napätie 0 až 3,4 V', 'prúd do 20 mA') + [[1.25, 1], [1.8, 1], [3, 2]].map(([u, k], i) => `<path class="k${[3, 1, 2][i]}" d="${_krivka(x => 10 * Math.exp((x - u) / .0517), 3.4, 20)}"/>`).join('') + '<text x="122" y="60" text-anchor="end">infra</text><text x="176" y="60">červená</text><text x="246" y="90" text-anchor="end">modrá</text>'],
  tranz: ['Tranzistor NPN, malý prúd do bázy, veľký z kolektora do emitora', () => '<path class="os" d="M60 76H132M132 48V104M132 62L176 34V10M132 90L176 118V142"/><path d="M176 118l-14 -3l7 -10z" fill="#2c1a10"/><path class="k2" d="M70 92H116m-8 -6l8 6l-8 6"/><path class="k1" d="M200 18V132m-7 -10l7 10l7 -10"/><text x="46" y="81">B</text><text x="160" y="20">C</text><text x="160" y="144">E</text><text x="93" y="116" text-anchor="middle">I_B</text><text x="214" y="80">I_C = β · I_B</text>'.replace(/_([BC])/g, '<tspan dy="4" font-size="10">$1</tspan><tspan dy="-4">\u200b</tspan>')],
  voltmeter: ['Údaj voltmetra 10 MΩ klesá s odporom zdroja: 91 % pri 1 MΩ, 50 % pri 10 MΩ', () => _osi('odpor zdroja 1 kΩ až 100 MΩ', 'nameraný podiel') + `<path class="k1" d="${_krivka(x => 1 / (1 + 10 ** (x - 4)), 5, 1.15)}"/><path class="mr" d="M184 34V130M232 14V130"/><text x="178" y="60" text-anchor="end">1 MΩ: 91 %</text><text x="226" y="104" text-anchor="end">10 MΩ: 50 %</text>`],
  p555: ['Napätie na kondenzátore časovača kolíše medzi tretinou a dvoma tretinami napájania', () => _osi('čas 0 až 400 ms', 'napájanie 5 V') + `<path class="mr" d="M40 56.7H285M40 93.3H285"/><path class="k1" d="${_krivka(_u555, 400, 5)}"/><text x="46" y="50">2/3 = 3,33 V</text><text x="46" y="110">1/3 = 1,67 V</text>`],
  va: ['Dve zapojenia voltampérovej metódy', () => '<path class="os" d="M14 30H128V118H14M84 30V118"/>' + _pr(48, 30, 'A') + _pr(84, 74, 'V') + _r(128, 74, '', 1) + '<text x="76" y="142" text-anchor="middle">malé odpory</text><path class="os" d="M164 30H280V118H164M196 30V118"/>' + _pr(240, 30, 'A') + _pr(196, 74, 'V') + _r(280, 74, '', 1) + '<text x="226" y="142" text-anchor="middle">veľké odpory</text>']
});
