# Universi i Vëzhgueshëm 1D · The Cosmic Ray™

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.2.3 · **Përditësuar së fundi:** 2026-11-22

**Statusi:** i qëndrueshëm · **Offline:** plotësisht offline

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një hartë 1D e universit të vëzhgueshëm: 112 galaktika të projektuara mbi një bosht të vetëm radial.

**Aplikacioni drejtpërdrejt:** https://chiuta.github.io/Universul-Observabil-1D/

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Një vizualizim në një skedar të vetëm HTML (v1.3.1) që vendos 112 galaktika në një bosht sipas distancës, projeksioni "më i ndershmi" i universit: pa shtrembërim këndor, por me galaktikat që shtrihen në të njëjtin drejtim të mbivendosura në të njëjtën pikë. Është versioni 1D, shoqërues i versioneve 2D dhe 3D. Të dhënat përdorin kozmologjinë ΛCDM të Planck 2018 (H₀ = 67,4 km/s/Mpc); aplikacioni e përshkruan veten si "edukativ", me ton ironik në disa tekste (nuk është publikim shkencor); vlerat janë të rrumbullakosura ose të përafërta, sipas burimeve te Kredite. Ndërfaqja ka 8 gjuhë (RO, EN, FR, IT, ES, PT, DE, HU); faqja hapet në gjuhën e shfletuesit, përndryshe në anglisht.

**Gjuhët:** i gjithë teksti (udhëzuesi, turi i udhëhequr me 8 stacionet e tij, kuizi me opsione dhe shpjegime, përshkrimet e 112 galaktikave) është i disponueshëm në 8 gjuhët; vetëm emrat e përveçëm, burimet e cituara dhe formatet e eksportit lihen siç janë. Përkthimet janë automatike; rekomandohet një rishikim nga folës amtarë, sidomos për terminologjinë astronomike.

## Veçoritë

- Katër mënyra të boshtit: koha e kthimit prapa (lookback), distanca bashëlëvizëse (comoving), zhvendosja drejt së kuqes (z) dhe faktori i shkallës (a = 1/(1+z)).
- Histogram logaritmik i dendësisë së galaktikave.
- Zmadhim mbi bosht, këshillë me kalimin e miut (hover), panel detajesh me klikimin e një galaktike.
- **Tabela e të dhënave** (📊 ose tasti `D`): të 112 galaktikat me distancë, z, lookback dhe distancë bashëlëvizëse të llogaritura me H₀ aktuale; kolona të renditshme, filtër sipas emrit/llojit, eksport CSV (`observable-universe-1d-h0-<H₀>.csv`). Është edhe alternativa e aksesueshme ndaj hartës (lexues ekrani, lundrim me tastierë).
- **Udhëtimi i dritës** (💡 ose tasti `J`, v2.0): një foton nis përgjatë boshtit, ose nga një galaktikë drejt nesh me kronologjinë e udhëtimit (mosha e Universit në emetim, koha e udhëtimit, distanca e vërtetë dhe bashëlëvizëse, ngjarjet në Tokë gjatë kësaj kohe) ose nga ne, sot, drejt së ardhmes deri te horizonti kozmik i ngjarjeve (≈16,5 Gly bashëlëvizëse në ΛCDM me energji të errët konstante). Butoni “💡 UDHËTIMI” në panelin e galaktikës e hap drejtpërdrejt; tabela e të dhënave tani ka edhe lidhje “2D ↗”.
- Kërkim galaktikash (🔍), tur i udhëhequr (🚀), kuiz kozmik me 10 pyetje me pikë (🧩), udhëzues me seksionet Hyrje, Lundrimi, Mënyrat e boshtit, Pse 1D?, Terma, Kufizime, Ditari i ndryshimeve, Kredite (📖).
- Zgjedhës gjuhe dhe ⌂ për rivendosjen e pamjes.
- "SHPËRNDAJ" gjeneron një lidhje të përhershme me gjendjen e pamjes në fragmentin e URL-së (`#s=`); "KOPJO" kopjon tekstin në clipboard.
- Aksesueshmëri e deklaruar në faqe: respekton `prefers-reduced-motion`, mënyrë për daltonikë, lundrim me tastierë.

## Udhëzues përdorimi

1. Hapni faqen; zgjidhni mënyrën e boshtit nga kreu i hartës (koha e kthimit prapa, distanca bashëlëvizëse, zhvendosja drejt së kuqes, faktori i shkallës) — tasti `M` i kalon ato me radhë.
2. Lundroni: rrotëza e miut ose `+` / `-` për zmadhim, shigjetat majtas/djathtas për të kaluar nga një galaktikë te tjetra, klikoni një galaktikë për detaje.
3. Kërkoni: shtypni 🔍, tastin `/` ose `Ctrl/Cmd+K`; shigjetat lart/poshtë zgjedhin rezultatin, `Enter` e përzgjedh.
4. Tastet `G` (udhëzuesi), `T` (turi), `Q` (kuizi), `D` (tabela e të dhënave), `L` (gjuha), `Esc` (mbyll panelet).
5. Në panelin e një galaktike shtypni "SHPËRNDAJ" për një lidhje ose "KOPJO" për tekst.
6. Butoni ⌂ rivendos pamjen.

## Privatësia dhe rrjeti

- Lokale: preferencat ruhen në `localStorage` (çelësi `universul-observabil-1d.prefs`). Lidhja e shpërndarjes e ruan gjendjen vetëm në URL.
- Rrjeti: nuk gjeta asnjë thirrje `fetch` dhe asnjë skript apo shkronja të jashtme; të dhënat e galaktikave janë të përfshira në skedar. Lidhjet e mbështetjes dhe të krediteve (alexio.tf, Buy Me a Coffee) hapen vetëm nëse klikohen.
- Në udhëzues, seksioni i krediteve rendit si burime të dhënash: Planck 2018, NASA/IPAC NED, SIMBAD, JWST/JADES dhe Naidu et al. 2025. Ato nuk kërkohen gjatë ekzekutimit.

## Ekzekutimi lokal / offline

Shkarkoni `index.html` dhe hapeni në një shfletues; funksionon pa internet.

## Licenca

MIT — shihni skedarin LICENSE

## Madhësitë e katalogëve në seri (2.0.1)

- **Numrat.** Hub: 112 hyrje (kopje e katalogut 1D, identike). 1D: 112. 2D: 112 (111 galaktika + horizonti CMB; disa tekste thonë 111). 3D: 118 ("mbi 115" në përshkrime). Numrat ndryshojnë sepse katalogët janë të ndarë, jo për shkak të një gabimi numërimi.
- **Të pabashkuar.** 3D ka katalogun e vet në një strukturë tjetër (RA në orë, emra dhe shkrime të tjera), kështu që emrat e tij përputhen vetëm pjesërisht me 1D/2D. Bashkimi në një skedar të përbashkët nuk u bë: çdo aplikacion është një skedar i vetëm offline pa hap ndërtimi të përbashkët, dhe bashkimi do të ndryshonte të dhëna në tri aplikacione pa mundësi vleftësimi këtu. I sinjalizuar për autorin.
- **Konflikti 1D ↔ 2D (zgjidhur më 2026-10-28; burimet dhe formulat te `docs/DISCREPANTE.md` i hub-it).** 8 distancat (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) tani ndjekin një konvencion të vetëm në të dyja aplikacionet: d = lb = lookback(z), në Mly, ΛCDM i rrafshët Planck 2018 (H₀ = 67,4, Ωm = 0,315), me z të konfirmuar nga të paktën 2 burime; 2D miratoi vlerat e 1D (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Zhvendosja drejt së kuqes e Andromedës (M31) është −0,001 në të dyja (M31 ka zhvendosje drejt së kaltrës, −301 km/s). Etiketa "Perseus (BCG IC 310)" u bë "IC 310 (Perseus)": IC 310 nuk është galaktika më e ndritshme e grumbullit (ajo është NGC 1275, hyrje më vete).

## Rekordet e JWST të rikontrolluara (27.10.2026)

- **MoM-z14:** z = 14,44, ende galaktika më e largët e konfirmuar spektroskopikisht (Naidu et al., arXiv:2505.11263; botuar te Open Journal of Astrophysics, jan. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), në përputhje me të. Katalogu mban vlerën NIRSpec; vlera ALMA shënohet në përshkrim.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, jan. 2026): e katërta për nga distanca, jo rekord. Nuk u shtua në katalog (koordinatat e saj nuk u verifikuan), vetëm përmendet te shënimi i MoM-z14.

## Shënimet e JWST në 8 gjuhë dhe mospërputhjet (2.1.0)

- Shënimet e JWST të rikontrolluara më 27 tet. 2026 (ALMA [OIII] 88 µm për JADES-GS-z14-0, z = 14,1793; PAN-z14-1 te shënimi i MoM-z14) tani ekzistojnë edhe në fr/it/es/pt/de/hu si **përkthime automatike të shënuara në tekst**; çelësat e përkthimit nuk u ndryshuan (`tests/jwst-notes.test.mjs`).
- Mospërputhjet ndaj 2D (8 distancat, shenja e z të Andromedës) janë në një tabelë të gjeneruar: [`docs/DISCREPANTE.md`](docs/DISCREPANTE.md). **Asnjë vlerë nuk u zgjodh** (NED/SIMBAD të paarritshme gjatë sesionit); vlerat 1D përputhen me lookback të llogaritur nga z e vetë katalogut, i cili **nuk është burim**.
- Bashkimi i katalogëve në një skedar të përbashkët: nuk u bë (do të kishte kërkuar zgjedhjen mes vlerave në konflikt).

## Historiku / Ditari i ndryshimeve

### 2.1.2 — 2026-10-28
- Distancat e katalogut u përafruan me z dhe me burimet (rishikimi 4): 3C 273 2,440→2,050, Mrk 421 397→430, 3C 279 5,800→5,470, PKS 2155-304 1,400→1,550, TON 618 10,400→10,840, MACS J0025 5,200→5,810, NGC 1277 220→240 Mly (z 0,0169). "RXCJ0232 (Pandora)" përzinte dy grumbuj: tani është "Abell 2744 (Pandora)" (RA 3,59°, Dec −30,4°, z 0,308, 3,620 Mly; çelësat e përkthimit u riemërtuan). Kuinteti i Stefanit, NGC 4874 dhe Arp 220 janë kontrolluar dhe të pandryshuar; NGC 1275 mbetet e pazgjidhur (një burim). Detaje dhe URL: `docs/DISCREPANTE.md`.


### 2.1.1 — 2026-10-28
- Etiketa "Perseus (BCG IC 310)" → "IC 310 (Perseus)" (IC 310 nuk është BCG; çelësat e përkthimit u riemërtuan në të gjitha gjuhët); distancat 1D janë konfirmuar nga burimet (`docs/DISCREPANTE.md`); testet `tests/catalog.test.mjs` dhe `tests/blueshift.test.mjs`.


### 2.1.0 — 2026-10-27
- Shënimet e JWST të përkthyera automatikisht në 6 gjuhë; `docs/DISCREPANTE.md`.


### 2.0.0 — 2026-10-26
- Udhëtimi i dritës (fotoni mbi bosht, në të dyja drejtimet) dhe një kolonë me lidhje drejt hartës 2D në tabelën e të dhënave.

### 1.3.10 — 2026-10-23
- Qëndrueshmëri: preferencat e dëmtuara në `localStorage` (p.sh. `null`) shpërfillen në vend që të prishin nisjen; versioni i shfaqur në titull, te Udhëzuesi dhe te vetëtesti është sërish ai i vërteti.

### 1.3.9 — 2026-10-23
- fff-kit 1.2.0: çelësi i preferencave tani është `universul-observabil-1d.prefs`; i vjetri `uv1d_prefs_v1` migrohet automatikisht në nisje, edhe pas importimit të një kopjeruajtjeje të vjetër .fff.json. Alternativa “kopjo lidhjen / kopjo detajet” nuk përdor më dritaren origjinale të shfletuesit, por një dialog të aksesueshëm.

### 1.3.6 — 2026-10-22
- fff-kit 1.1.4: zona prekëse dhe madhësia minimale e tekstit; zona prekëse/teksti u rregulluan

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 me 600,000 iteracione, mbrojtje kundër clickjacking.

### 1.3.4 — 2026-10-22
- Aksesueshmëri: faqja ka tani saktësisht një H1 (shiriti i titullit), dhe fusha e kërkimit të galaktikave ka një emër që shpallet nga lexuesit e ekranit (8 gjuhë).
- Celular: butoni i rivendosjes dhe rrëshqitësi i konstantes së Hubble-it kanë zona prekëse më të mëdha.
- Sirtari i detajeve është i fshehur nga tastiera dhe lexuesit e ekranit kur është i mbyllur (nuk ka më përmbajtje jashtë ekranit).

- **1.3.3 — 2026-10-22:** fusha e filtrit të tabelës së të dhënave (teksti shembull dhe etiketa e aksesueshmërisë) tani përkthehet që në fillim, jo vetëm pas hapjes së tabelës.
- 1.3.2 — 2026-10-22: emra të lokalizuar të galaktikave dhe objekteve në të 8 gjuhët (Rruga e Qumështit, Rrota e Zjarrit, Vorbulla etj. nuk mbeten më në rumanisht); titulli i faqes dhe meta-përshkrimet ndjekin gjuhën e ndërfaqes.

- 1.3.1 — 2026-10-19: udhëzuesi, turi i udhëhequr, kuizi (të 12 llojet e pyetjeve, opsionet dhe shpjegimet) dhe 112 përshkrimet e galaktikave u përkthyen në fr, it, es, pt, de, hu; deklarata se tekstet e gjata "mbeten në ro/en" u hoq.
- 1.2.0 — 2026-10-19: butoni "🗺️ HARTA 2D ↗" në panelin e galaktikës (e njëjta galaktikë, gjuha aktuale); lidhja e përhershme `#s=` pranon mbrojtjen `gn`.

- 1.1.0 — 2026-10-14: Kopjeruajtje dhe etiketim i të dhënave (fff-kit).

- 1.0.4 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion.

v1.0.3 (11 tetor 2026):
- Rregulluar: `Esc` nuk e mbyllte kuizin (tani e mbyll; kuizi mund të luhet edhe me tastierë: `1`–`4`, Tab + Enter, fokusi lëviz saktë); tabela e të dhënave dhe paneli i detajeve mbanin H₀ të vjetër pas lëvizjes së rrëshqitësit (tani përditësohen menjëherë); në mënyrën RO paneli i detajeve shfaqte edhe përshkrimin në anglisht (tani një gjuhë e vetme, me alternativë RO për hyrjet pa tekst EN); "CMB · horizonti kozmologjik" u përkthye.
- Distancat e katalogut u përafruan me z, me të njëjtën metodë si në v1.0.2: IC 4296 (130 → ≈ 180 Mly), 3C 48 (5,200 → ≈ 4,150 Mly), Abell 370 (5,900 → ≈ 4,200 Mly), CL 0024+1654 (5,500 → ≈ 4,400 Mly). Hyrje të tjera me devijime më të vogla (p.sh. 3C 273) mbeten në vlerat e katalogut.
- Hashi CSP u rillogarit; axe-core = 0 shkelje në 1280 dhe 360 px.

v1.0.2 (11 tetor 2026):
- E re: tabelë e të dhënave e renditshme/filtrueshme me eksport CSV (shihni "Veçoritë").
- Distancat e katalogut u përafruan me zhvendosjen e publikuar drejt së kuqes për katër hyrje me vlera jopërputhëse: NGC 1132 (z = 0,0232: 1,020 → ≈ 330 Mly), Perseus / IC 310 (z = 0,0189: 780 → ≈ 270 Mly), Abell 1689 (z = 0,183: 7,200 → ≈ 2,330 Mly), SDSS J1004+4112 (z = 1,734: 7,000 → ≈ 10,050 Mly). Vlerat janë koha e kthimit prapa te z në kozmologjinë ΛCDM të aplikacionit (H₀ = 67,4); vlerat z u konfirmuan më 11.10.2026 (Wikipedia për NGC 1132 dhe Abell 1689, Inada et al. 2003 për SDSS J1004+4112). Hyrje të tjera (p.sh. Abell 370, 3C 48) kanë distanca që ndryshojnë nga lookback te z me 20–40%, por mbeten mes lookback dhe distancës bashëlëvizëse, ndaj nuk u ndryshuan.
- CSP: skripti tani lejohet me hash (`script-src 'sha256-…'`), pa `'unsafe-inline'`; aplikacioni nuk ka trajtues inline.

v1.0.1 (11 tetor 2026):
- Vlera të sakta të derivuara për galaktikat e afërta (d < 100 Mly): Andromeda tani tregon lookback ≈ 2,5 Myr dhe bashëlëvizëse ≈ 2,5 Mly (më parë 14 Myr / 15 Mly, derivuar nga z); z = −0,001 (zhvendosje drejt së kaltrës), jo +0,001. Pozicionet mbi bosht përdorin të njëjtat vlera.
- Etiketa e llojit në rumanisht: "Spirală galaxie" në vend të "SPIRALĂ GALAXY".
- Etiketat e boshtit kanë kontur; kreu dhe vegla e donacioneve nuk i mbulojnë më kontrollet në 360 px. axe-core = 0 shkelje (përfshirë `region`).
- Rekordet e zhvendosjes drejt së kuqes mbeten ato "në datën e katalogut (maj 2026)"; një kërkim në web më 11.10.2026 nuk gjeti rekord spektroskopik më të ri se MoM-z14 (z = 14,44), por katalogu nuk u rikontrollua sistematikisht.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikacioni përmend në kredite edhe Centrul StrING.

## Auditimi

Auditimi: 2026-10-10; raundi 2: 2026-10-11 — hequr nga citimi fusha "DOI" me vlerë fiktive (nuk ka DOI të vërtetë); riformuluar deklarata "satirike dhe edukative" / "të gjitha të dhënat janë të sakta" (udhëzuesi RO+EN dhe README). Viewport dhe kontrasti u rregulluan në raundin 1. Raundi 3 (2026-10-11): pretendimet e prishshme ("rekord absolut/aktual", "E RE", "më i afërti/më i largëti") u riformuluan si "në datën e katalogut (maj 2026)", me burimin (Naidu et al. 2025 për MoM-z14; arXiv 2603.15841 për EGS-z11-R0). Rekordet mund të kapërcehen pas kësaj date.

## Përmbledhje në anglisht

Një hartë 1D me skedar të vetëm e universit të vëzhgueshëm: 112 galaktika mbi një bosht radial, e ndërrueshme mes kohës së kthimit prapa, distancës bashëlëvizëse, zhvendosjes drejt së kuqes dhe faktorit të shkallës, me histogram logaritmik të dendësisë, kërkim, tur të udhëhequr, kuiz me 10 pyetje, ndërfaqe në 8 gjuhë dhe lidhje të përhershme të shpërndarshme. Preferencat ruhen në localStorage; në kod nuk u gjetën kërkesa të jashtme. Licenca MIT.
