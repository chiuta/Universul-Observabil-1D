# Observebla Universo 1D · The Cosmic Ray™

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.2.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** tute senrete

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

1D-mapo de la observebla universo: 112 galaksioj projekciitaj sur unu radiusan akson.

**Reta aplikaĵo:** https://chiuta.github.io/Universul-Observabil-1D/

![Ekrankopio](screenshot.en.png)

## Kio ĝi estas

Bildigo en unu HTML-dosiero (v1.3.1), kiu metas 112 galaksiojn sur unu akson laŭ distanco, la „plej honesta“ projekcio de la universo: sen angula distordo, sed kun galaksioj situantaj en la sama direkto supermetitaj en la sama punkto. Ĝi estas la 1D-versio, kunulo de la 2D- kaj 3D-versioj. La datenoj uzas la ΛCDM-kosmologion de Planck 2018 (H₀ = 67,4 km/s/Mpc); la aplikaĵo mem priskribas sin kiel „edukan“, kun ironia tono en kelkaj tekstoj (ĝi ne estas scienca publikaĵo); la valoroj estas rondigitaj aŭ proksimumaj, laŭ la fontoj en la Dankoj. La interfaco havas 8 lingvojn (RO, EN, FR, IT, ES, PT, DE, HU); la paĝo startas en la lingvo de la foliumilo, alie en la angla.

**Lingvoj:** la tuta teksto (gvidilo, gvidata turo kun siaj 8 haltoj, kvizo kun elektoj kaj klarigoj, priskriboj de la 112 galaksioj) estas havebla en la 8 lingvoj; nur propraj nomoj, citataj fontoj kaj eksportaj formatoj restas kiel ili estas. La tradukoj estas aŭtomataj; denaska kontrolo estas rekomendata, precipe por astronomia terminologio.

## Funkcioj

- Kvar aksaj reĝimoj: retrorigarda tempo (lookback), kunmova distanco (comoving), ruĝenŝoviĝo (z) kaj skalfaktoro (a = 1/(1+z)).
- Logaritma histogramo de galaksia denseco.
- Zomo sur la akso, ŝveba ilokonsilo (hover), detala panelo post klako sur galaksio.
- **Datumtabelo** (📊 aŭ la klavo `D`): ĉiuj 112 galaksioj kun distanco, z, lookback kaj kunmova distanco kalkulitaj per la nuna H₀; ordigeblaj kolumnoj, filtrilo laŭ nomo/tipo, CSV-eksporto (`observable-universe-1d-h0-<H₀>.csv`). Ĝi estas ankaŭ la alirebla alternativo al la mapo (ekranlegiloj, klavara navigado).
- **Vojaĝo de lumo** (💡 aŭ la klavo `J`, v2.0): fotono ekiras laŭ la akso, aŭ de galaksio al ni kun la templinio de la vojaĝo (aĝo de la Universo ĉe la elsendo, vojaĝdaŭro, propra kaj kunmova distanco, intertempaj eventoj sur la Tero) aŭ de ni, hodiaŭ, en la estontecon ĝis la kosma eventohorizonto (≈16,5 Gly kunmova en ΛCDM kun konstanta malluma energio). La butono „💡 VOJAĜO“ en la galaksia panelo malfermas ĝin rekte; la datumtabelo nun havas ankaŭ ligilojn „2D ↗“.
- Galaksia serĉo (🔍), gvidata turo (🚀), kosma kvizo kun 10 demandoj kaj poentaro (🧩), gvidilo kun la sekcioj Enkonduko, Navigado, Aksaj reĝimoj, Kial 1D?, Terminoj, Limoj, Ŝanĝprotokolo, Dankoj (📖).
- Lingva elektilo kaj ⌂ por restarigi la vidon.
- „DISDONI“ kreas daŭran ligilon kun la stato de la vido en la URL-fragmento (`#s=`); „KOPII“ kopias la tekston al la tondejo.
- Alirebleco deklarita en la paĝo: respektas `prefers-reduced-motion`, reĝimon por kolorblindeco, klavaran navigadon.

## Uzogvido

1. Malfermu la paĝon; elektu la akson-reĝimon el la kapo de la mapo (retrorigarda tempo, kunmova distanco, ruĝenŝoviĝo, skalfaktoro) — la klavo `M` rondiras tra ili.
2. Navigu: musrado aŭ `+` / `-` por zomi, sagoj maldekstren/dekstren por transiri de unu galaksio al alia, alklaku galaksion por detaloj.
3. Serĉu: premu 🔍, la klavon `/` aŭ `Ctrl/Cmd+K`; la sagoj supren/malsupren elektas la rezulton, `Enter` konfirmas ĝin.
4. La klavoj `G` (gvidilo), `T` (turo), `Q` (kvizo), `D` (datumtabelo), `L` (lingvo), `Esc` (fermi panelojn).
5. En la panelo de galaksio premu „DISDONI“ por ligilo aŭ „KOPII“ por teksto.
6. La butono ⌂ restarigas la vidon.

## Privateco kaj reto

- Loke: preferoj estas konservataj en `localStorage` (ŝlosilo `universul-observabil-1d.prefs`). La disdona ligilo konservas la staton nur en la URL.
- Reto: mi trovis neniujn vokojn de `fetch` kaj neniujn eksterajn skriptojn aŭ tiparojn; la galaksiaj datenoj estas inkluzivitaj en la dosiero. La ligiloj de subteno kaj dankoj (alexio.tf, Buy Me a Coffee) malfermiĝas nur se vi klakas ilin.
- En la gvidilo, la sekcio de dankoj listigas kiel datumfontojn: Planck 2018, NASA/IPAC NED, SIMBAD, JWST/JADES kaj Naidu et al. 2025. Ili ne estas pridemandataj dum rultempo.

## Loka / senreta rulado

Elŝutu `index.html` kaj malfermu ĝin en foliumilo; ĝi funkcias sen interreto.

## Permesilo

MIT — vidu la dosieron LICENSE

## Grandoj de la katalogoj tra la serio (2.0.1)

- **Nombroj.** Hub: 112 eroj (kopio de la 1D-katalogo, identa). 1D: 112. 2D: 112 (111 galaksioj + la CMB-horizonto; kelkaj tekstoj diras 111). 3D: 118 („pli ol 115“ en la priskriboj). La nombroj diferencas ĉar la katalogoj estas apartaj, ne pro kalkuleraro.
- **Ne unuigitaj.** 3D havas sian propran katalogon en alia strukturo (RA en horoj, aliaj nomoj kaj literumoj), tial ĝiaj nomoj nur parte kongruas kun 1D/2D. Kunfando en unu komunan dosieron ne okazis: ĉiu aplikaĵo estas unu senreta dosiero sen komuna konstrupaŝo, kaj kunfando ŝanĝus datenojn en tri aplikaĵoj sen maniero validigi ĝin ĉi tie. Signalite al la aŭtoro.
- **1D ↔ 2D konflikto (solvita je 2026-10-28; fontoj kaj formuloj en `docs/DISCREPANTE.md` de la hub).** La 8 distancoj (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) nun sekvas unu konvencion en ambaŭ aplikaĵoj: d = lb = lookback(z), en Mly, plata ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), kun z konfirmita de almenaŭ 2 fontoj; 2D adoptis la 1D-valorojn (330, 270, 4150, 4200, 4400, 10050, 180, 2330). La ruĝenŝoviĝo de Andromedo (M31) estas −0,001 en ambaŭ (M31 estas blu-ŝovita, −301 km/s). La etikedo „Perseus (BCG IC 310)“ fariĝis „IC 310 (Perseus)“: IC 310 ne estas la plej hela galaksio de la amaso (tio estas NGC 1275, aparta ero).

## JWST-rekordoj reverifitaj (27.10.2026)

- **MoM-z14:** z = 14,44, ankoraŭ la plej malproksima spektroskopie konfirmita galaksio (Naidu et al., arXiv:2505.11263; publikigita en Open Journal of Astrophysics, jan. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), kongrua kun ĝi. La katalogo konservas la NIRSpec-valoron; la ALMA-valoro estas notita en la priskribo.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, jan. 2026): kvara laŭ distanco, ne rekordo. Ne aldonita al la katalogo (ĝiaj koordinatoj ne estis kontrolitaj), nur menciita en la noto pri MoM-z14.

## JWST-notoj en 8 lingvoj kaj malkongruoj (2.1.0)

- La JWST-notoj reverifitaj je 27 okt. 2026 (ALMA [OIII] 88 µm por JADES-GS-z14-0, z = 14,1793; PAN-z14-1 en la noto pri MoM-z14) nun ekzistas ankaŭ en fr/it/es/pt/de/hu kiel **maŝintradukoj markitaj en la teksto**; tradukŝlosiloj ne estis modifitaj (`tests/jwst-notes.test.mjs`).
- La malkongruoj kun 2D (8 distancoj, la signo de z de Andromedo) estas en generita tabelo: [`docs/DISCREPANTE.md`](docs/DISCREPANTE.md). **Neniu valoro estis elektita** (NED/SIMBAD nealireblaj dum la seanco); la 1D-valoroj kongruas kun la lookback kalkulita el la propra z de la katalogo, kiu **ne estas fonto**.
- Kunfando de la katalogoj en unu komunan dosieron: ne farita (ĝi postulus elekton inter konfliktantaj valoroj).

## Historio / Ŝanĝprotokolo

### 2.1.2 — 2026-10-28
- Katalogaj distancoj akordigitaj kun z kaj kun fontoj (kontrolo 4): 3C 273 2,440→2,050, Mrk 421 397→430, 3C 279 5,800→5,470, PKS 2155-304 1,400→1,550, TON 618 10,400→10,840, MACS J0025 5,200→5,810, NGC 1277 220→240 Mly (z 0,0169). „RXCJ0232 (Pandora)“ konfuzis du amasojn: ĝi nun estas „Abell 2744 (Pandora)“ (RA 3,59°, Dec −30,4°, z 0,308, 3,620 Mly; tradukŝlosiloj renomitaj). La Kvinopo de Stephan, NGC 4874 kaj Arp 220 estas kontrolitaj kaj neŝanĝitaj; NGC 1275 restas nesolvita (unu fonto). Detaloj kaj URL-oj: `docs/DISCREPANTE.md`.


### 2.1.1 — 2026-10-28
- Etikedo „Perseus (BCG IC 310)“ → „IC 310 (Perseus)“ (IC 310 ne estas la BCG; tradukŝlosiloj renomitaj en ĉiuj lingvoj); la 1D-distancoj estas konfirmitaj de fontoj (`docs/DISCREPANTE.md`); testoj `tests/catalog.test.mjs` kaj `tests/blueshift.test.mjs`.


### 2.1.0 — 2026-10-27
- JWST-notoj maŝine tradukitaj en 6 lingvojn; `docs/DISCREPANTE.md`.


### 2.0.0 — 2026-10-26
- Vojaĝo de lumo (fotono sur la akso, en ambaŭ direktoj) kaj kolumno de ligiloj al la 2D-mapo en la datumtabelo.

### 1.3.10 — 2026-10-23
- Fortikeco: difektitaj preferoj en `localStorage` (ekz. `null`) estas ignoritaj anstataŭ rompi la startigon; la versio montrata en la titolo, la Gvidilo kaj la mem-testo denove estas la vera.

### 1.3.9 — 2026-10-23
- fff-kit 1.2.0: la preferŝlosilo nun estas `universul-observabil-1d.prefs`; la malnova `uv1d_prefs_v1` estas migrata aŭtomate dum la starto, ankaŭ post importo de malnova .fff.json-savkopio. La rezerva solvo „kopii ligilon / kopii detalojn“ ne plu uzas la denaskan foliumilan dialogon, sed alireblan dialogon.

### 1.3.6 — 2026-10-22
- fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grando; tuŝcelaj areoj/teksto korektitaj

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 kun 600,000 iteracioj, protekto kontraŭ clickjacking.

### 1.3.4 — 2026-10-22
- Alirebleco: la paĝo nun havas ĝuste unu H1 (la titolstreko), kaj la galaksia serĉkampo havas nomon anoncatan de ekranlegiloj (8 lingvoj).
- Poŝtelefono: la restarigbutono kaj la ŝovilo de la Hubble-konstanto havas pli grandajn tuŝcelajn areojn.
- La detala tirkesto estas kaŝita de klavaro kaj ekranlegiloj dum ĝi estas fermita (ne plu enhavo ekster la ekrano).

- **1.3.3 — 2026-10-22:** la filtrila kampo de la datumtabelo (anstataŭteksto kaj alirebleca etikedo) nun estas tradukita ekde la komenco, ne nur post malfermo de la tabelo.
- 1.3.2 — 2026-10-22: lokalizitaj nomoj de la galaksioj kaj objektoj en ĉiuj 8 lingvoj (Lakta Vojo, Ventumilo, Remburbo ktp. ne plu restas en la rumana); paĝtitolo kaj metaaj priskriboj sekvas la lingvon de la interfaco.

- 1.3.1 — 2026-10-19: gvidilo, gvidata turo, kvizo (ĉiuj 12 demandotipoj, elektoj kaj klarigoj) kaj la 112 galaksiaj priskriboj tradukitaj en fr, it, es, pt, de, hu; la aserto, ke la longaj tekstoj „restas en ro/en“, estis forigita.
- 1.2.0 — 2026-10-19: butono „🗺️ 2D MAPO ↗“ en la galaksia panelo (sama galaksio, nuna lingvo); la daŭra ligilo `#s=` akceptas la gardon `gn`.

- 1.1.0 — 2026-10-14: Savkopio kaj etikedado de datenoj (fff-kit).

- 1.0.4 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo.

v1.0.3 (11 oktobro 2026):
- Riparite: `Esc` ne fermis la kvizon (nun ĝi fermas; la kvizo ludeblas ankaŭ per klavaro: `1`–`4`, Tab + Enter, fokuso movata ĝuste); la datumtabelo kaj la detala panelo konservis la malnovan H₀ post movo de la ŝovilo (nun ili ĝisdatiĝas tuj); en RO-reĝimo la detala panelo montris ankaŭ la priskribon en la angla (nun nur unu lingvo, kun RO-rezerva solvo por eroj sen EN-teksto); „CMB · kosmologia horizonto“ tradukita.
- Katalogaj distancoj akordigitaj kun z, per la sama metodo kiel en v1.0.2: IC 4296 (130 → ≈ 180 Mly), 3C 48 (5,200 → ≈ 4,150 Mly), Abell 370 (5,900 → ≈ 4,200 Mly), CL 0024+1654 (5,500 → ≈ 4,400 Mly). Aliaj eroj kun pli malgrandaj devioj (ekz. 3C 273) restas ĉe la katalogaj valoroj.
- CSP-haketo rekalkulita; axe-core = 0 malobservoj ĉe 1280 kaj 360 px.

v1.0.2 (11 oktobro 2026):
- Nova: ordigebla/filtrebla datumtabelo kun CSV-eksporto (vidu „Funkcioj“).
- Katalogaj distancoj akordigitaj kun la publikigita ruĝenŝoviĝo por kvar eroj kun nekongruaj valoroj: NGC 1132 (z = 0,0232: 1,020 → ≈ 330 Mly), Perseus / IC 310 (z = 0,0189: 780 → ≈ 270 Mly), Abell 1689 (z = 0,183: 7,200 → ≈ 2,330 Mly), SDSS J1004+4112 (z = 1,734: 7,000 → ≈ 10,050 Mly). La valoroj estas la retrorigarda tempo ĉe z en la ΛCDM-kosmologio de la aplikaĵo (H₀ = 67,4); la z-valoroj estis konfirmitaj je 11.10.2026 (Vikipedio por NGC 1132 kaj Abell 1689, Inada et al. 2003 por SDSS J1004+4112). Aliaj eroj (ekz. Abell 370, 3C 48) havas distancojn diferencantajn de la lookback ĉe z je 20–40 %, sed restas inter la lookback kaj la kunmova distanco, tial ili ne estis ŝanĝitaj.
- CSP: la skripto nun estas permesata per haketo (`script-src 'sha256-…'`), sen `'unsafe-inline'`; la aplikaĵo ne havas enliniajn traktilojn.

v1.0.1 (11 oktobro 2026):
- Ĝustaj derivitaj valoroj por proksimaj galaksioj (d < 100 Mly): Andromedo nun montras lookback ≈ 2,5 Myr kaj kunmovan ≈ 2,5 Mly (antaŭe 14 Myr / 15 Mly, derivitaj el z); z = −0,001 (blu-ŝoviĝo), ne +0,001. Pozicioj sur la akso uzas la samajn valorojn.
- Tipa etikedo en la rumana: „Spirală galaxie“ anstataŭ „SPIRALĂ GALAXY“.
- Aksaj etikedoj havas konturon; la kapo kaj la donaca fenestraĵo ne plu kovras la regilojn je 360 px. axe-core = 0 malobservoj (inkluzive `region`).
- La ruĝenŝoviĝaj rekordoj restas tiuj „je la dato de la katalogo (majo 2026)“; reta serĉo je 11.10.2026 trovis neniun spektroskopan rekordon pli novan ol MoM-z14 (z = 14,44), sed la katalogo ne estis sisteme reverifita.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf. La aplikaĵo nomas ankaŭ Centrul StrING en siaj dankoj.

## Revizio

Revizio: 2026-10-10; dua rondo: 2026-10-11 — forigita el la citaĵo la kampo „DOI“ kun fikcia valoro (ne ekzistas reala DOI); reformulita la aserto „satira kaj eduka“ / „ĉiuj datenoj estas ĝustaj“ (gvidilo RO+EN kaj README). Viewport kaj kontrasto korektitaj en la unua rondo. Tria rondo (2026-10-11): paseemaj asertoj („absoluta/aktuala rekordo“, „NOVA“, „plej proksima/plej malproksima“) reformulitaj kiel „je la dato de la katalogo (majo 2026)“, kun la fonto (Naidu et al. 2025 por MoM-z14; arXiv 2603.15841 por EGS-z11-R0). Rekordoj povas esti superitaj post ĉi tiu dato.

## Resumo en la angla

1D-mapo en unu dosiero de la observebla universo: 112 galaksioj sur unu radiusa akso, ŝanĝebla inter retrorigarda tempo, kunmova distanco, ruĝenŝoviĝo kaj skalfaktoro, kun logaritma denseca histogramo, serĉo, gvidata turo, kvizo kun 10 demandoj, interfaco en 8 lingvoj kaj kundividaj daŭraj ligiloj. Preferoj estas konservataj en localStorage; neniuj eksteraj petoj estis trovitaj en la kodo. MIT-permesilo.
