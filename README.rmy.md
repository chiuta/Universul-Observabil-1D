# Observable Universe 1D · The Cosmic Ray™

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.2.3 · **Angli peravdji nevo:** 2026-11-22

**Statusi:** stabilo · **Offline:** sa offline

Čhibja e interfaćakre: **rumunikani, angliciki, francuziki, italiaki, spaniolika, portugaliaki (PT), nemćeski, ungrika**

Jekh-dimensionali harta e dikhimaskere sumnale: 112 galaxie ukisardine pe jekh radialo axa.

**Aplikacia dži-dživdi:** https://chiuta.github.io/Universul-Observabil-1D/

![Screenshot](screenshot.en.png)

## So si

Jekh vizualizacia ande jekh HTML fajla (v1.3.1) so thol 112 galaxie pe jekh axa pala dur, "e maj čačuni" proiecția e sumnale: bi ungliko pharuvipen, ama e galaxie so si ande jekh direkcia si thode jekh pe aver ando kodoj punkto. Si e 1D versia, jekh amal e 2D thaj 3D versiengo. E datura chalaven e ΛCDM kosmologia Planck 2018 (H₀ = 67,4 km/s/Mpc); e aplikacia korkori phenel pe "educativo", e ironikane glasosa ande nesave teksturi (naj ši sientifiko publikacia); e valori si zaokrugline vaj približne, pala e izvora andar e Credits. E interfaća si ande 8 čhibja (RO, EN, FR, IT, ES, PT, DE, HU); e vorba lel e čhib e brauzerosqi, a te naj, anglicika.

**Čhibja:** sa o teksto (o vodić, e turneja vodimi e 8 ačhimasa, o kviz e alternativenca thaj e objasnimasa, e deskripcie e 112 galaxiengere) si ande 8 čhibja; samo e themutne nava, e citirime izvora thaj e formati e eksportosqe ačhon sar si. E prevodurja si automatike; mangela te dikhel len jekh manuš savo vorbil e čhib sar dej-čhib, maj but pala e astronomiki terminologia.

## Funkcie

- Štar modurja e axakre: vrama palal (lookback time), comoving dur, redshift (z) thaj o faktori e skalakro (a = 1/(1+z)).
- Logaritmiko histogram e galaxiengre gustoćakro.
- Zoom pe axa, tooltip kana ćhuves o miš opral, panel e detaljenca kana pritisines pe jekh galaxia.
- **Tabela e daturengiri** (📊 vaj o thagar `D`): sa e 112 galaxie e durenca, z, lookback thaj comoving računime e akanutne H₀; kolone so šaj te sortiren, filtro pala nav/tipo, eksporto CSV (`observable-universe-1d-h0-<H₀>.csv`). Si the e prisupno alternativa e hartake (čitača e ekranosqe, navigacia e tastaturaha).
- **Phirdipe e svetlostakro** (💡 vaj o thagar `J`, v2.0): jekh foton ikljol pe axa, vaj andar jekh galaxia ke amende, e timelineha e phirdipnaskro (e phuredipe e Sumnalesko ando momento e emisiakro, vrama e phirdipnaskri, proprio thaj comoving dur, e Phuvjakre događaji maškar), vaj andar amende, avdive, ando avutnipe dži ko kosmiko horizonto e događajengo (≈16,5 Gly comoving ande ΛCDM e konstantna tunjari energiaha). O buton “💡 PHIRDIPE” ando panel e galaxiakro phravol les direkt; i tabela e daturengiri akana si the “2D ↗” linkurja.
- Zoruvipe e galaxiengro (🔍), turneja vodimi (🚀), kosmiko kviz e 10 pučhimasa e rezultatoha (🧩), vodić e sekcienca Intro, Navigacia, Modurja e axakre, Sostar 1D?, Termenurja, Limiturja, Changelog, Credits (📖).
- Selektori e čhibjakro thaj ⌂ vaš te resetirinel o dikhipe.
- "SHARE" kerel jekh permanento link e stavosqe e dikhipnaskro ando fragmenti e URL-osko (`#s=`); "COPY" kopirinel o teksto ando clipboard.
- Prisupnost phendi ando strana: respektirinel `prefers-reduced-motion`, modo vaš e manuša so na dikhen e ranga, navigacia e tastaturaha.

## Vodić e xasnaritoskro

1. Phrav i strana; ikal o modo e axakro andar o kapo e hartakro (vrama palal, comoving dur, redshift, faktori e skalakro) — o thagar `M` bičhalel pe lenge.
2. Navigacia: o rotica e miškro vaj `+` / `-` vaš zoom, e šipke ki çerhaj/ko ščeto te ćhives jekh galaxia ke aver, kliknis pe jekh galaxia vaš detalja.
3. Zoruvipe: pritisin 🔍, o thagar `/` vaj `Ctrl/Cmd+K`; e šipke opre/tele ikalen o rezultato, `Enter` ikalel les.
4. E thagara `G` (vodić), `T` (turneja), `Q` (kviz), `D` (tabela e daturengiri), `L` (čhib), `Esc` (phandel e panelurja).
5. Ando panel e galaxiakro pritisin "SHARE" vaš jekh link vaj "COPY" vaš teksto.
6. O buton ⌂ resetirinel o dikhipe.

## Privatnost thaj rjeća

- Lokalno: e preferince si ikhlardine ande `localStorage` (thagar `universul-observabil-1d.prefs`). O link vaš te del avri ikhlarel e stavos samo ando URL.
- Rjeća: na arakhlem nisave `fetch` zvonurja thaj nisave avrutne skriptura vaj fontura; e datura e galaxiengre si ande fajla. E linkurja vaš e podrška thaj e credits (alexio.tf, Buy Me a Coffee) phravon pe samo te kliknis pe lende.
- Ando vodić, i sekcia Credits delel sar izvora e daturengre: Planck 2018, NASA/IPAC NED, SIMBAD, JWST/JADES thaj Naidu et al. 2025. Na pučhen pe ande runtime.

## Te chalavel pe lokalno / offline

Ikal o `index.html` thaj phrav les ando brauzeri; kerel buti bi internetosqo.

## Licenca

MIT — dikh o fajla LICENSE

## Baripe e katalogurengo ande seria (2.0.1)

- **Dženimata.** Hub: 112 vpisurja (jekh kopia e katalogosqi 1D, jekh sar jekh). 1D: 112. 2D: 112 (111 galaxie + o CMB horizonti; nesave teksturi phenen 111). 3D: 118 ("maj but sar 115" ando deskripcie). E numerja si alag ke e katalogurja si alag, na ke si greška ando dženipe.
- **Na unifikuime.** E 3D ćhol peskoro katalogo ande aver struktura (RA ande ore, aver nava thaj ćhinipa), kanci leskre nava ašunen pe samo ćiro ćiro e 1D/2D. Na kerdilo jekh fajla e sakoneske: sakone aplikacia si jekh offline fajla bi jekh build koraki e sakoneske, a o mešavipe šaj te ćhinel o datura ande trin aplikacie bi jekh drom te vališinel pe kate. Ćhudino pala o autori.
- **Konflikto 1D ↔ 2D (rezolvime 2026-10-28; izvora thaj formule ando `docs/DISCREPANTE.md` e hub-ostar).** E 8 dura (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) akana ačhon pala jekh konvencia ande duj aplikacie: d = lb = lookback(z), ande Mly, flat ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), e z potvrdime katar sa o tikno 2 izvora; i 2D lija e 1D valori (330, 270, 4150, 4200, 4400, 10050, 180, 2330). O redshift e Andromedakro (M31) si −0,001 ande duj (M31 si blueshifted, −301 km/s). O nav "Perseus (BCG IC 310)" ulo "IC 310 (Perseus)": IC 310 naj i maj sijandi galaxia e grupakri (kodoj si NGC 1275, jekh alag vpiso).

## Rekordurja JWST palal dikhle (27.10.2026)

- **MoM-z14:** z = 14,44, ćeda i maj dur spektroskopikane potvrdime galaxia (Naidu et al., arXiv:2505.11263; publikuime ando Open Journal of Astrophysics, jan. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), so si ande jekhipe lesa. O katalogo ikhlarel i NIRSpec valori; i ALMA valori si phendi ando deskripcia.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, jan. 2026): i štarto pala dur, na rekordo. Na ćhuvdi ando katalogo (leskre koordinate na si verifikuime), samo phendi ando MoM-z14 nota.

## JWST notes ande 8 čhibja thaj diferencie (2.1.0)

- E JWST notes palal dikhle 27 okt 2026 (ALMA [OIII] 88 µm vaš JADES-GS-z14-0, z = 14,1793; PAN-z14-1 ando MoM-z14 nota) akana si the ande fr/it/es/pt/de/hu sar **mašinake prevodurja phende ando teksto**; e thagara e prevodoskre na ćhinde (`tests/jwst-notes.test.mjs`).
- E diferencie e 2D-ha (8 dura, o semno e z e Andromedakro) si ande jekh generime tabela: [`docs/DISCREPANTE.md`](docs/DISCREPANTE.md). **Naj ikalde nisavi valori** (NED/SIMBAD na šaj te ahalinen ande sesia); e 1D valori si sar e lookback računime katar e peskoro z e katalogosko, so **naj izvor**.
- Te kerel pe jekh fajla e katalogurenge: na kerdilo (kamlas te ikalel pe maškar e konfliktuoso valori).

## Istoria / Changelog

### 2.1.2 — 2026-10-28
- E katalogosqe dura ande jekhipe e z-ha thaj e izvorenca (review 4): 3C 273 2,440→2,050, Mrk 421 397→430, 3C 279 5,800→5,470, PKS 2155-304 1,400→1,550, TON 618 10,400→10,840, MACS J0025 5,200→5,810, NGC 1277 220→240 Mly (z 0,0169). "RXCJ0232 (Pandora)" mešavisardas duj grupurja: akana si "Abell 2744 (Pandora)" (RA 3,59°, Dec −30,4°, z 0,308, 3,620 Mly; e thagara e prevodoskre nav-ćhinde). Stephan's Quintet, NGC 4874 thaj Arp 220 si verifikuime thaj na ćhinde; NGC 1275 ačhel na rezolvime (jekh izvor). Detalja thaj URL: `docs/DISCREPANTE.md`.


### 2.1.1 — 2026-10-28
- O nav "Perseus (BCG IC 310)" → "IC 310 (Perseus)" (IC 310 naj BCG; e thagara e prevodoskre nav-ćhinde ande sa e čhibja); e 1D dura si potvrdime e izvorenca (`docs/DISCREPANTE.md`); testurja `tests/catalog.test.mjs` thaj `tests/blueshift.test.mjs`.


### 2.1.0 — 2026-10-27
- JWST notes mašinake prevodime ande 6 čhibja; `docs/DISCREPANTE.md`.


### 2.0.0 — 2026-10-26
- Phirdipe e svetlostakro (foton pe axa, ande duj rigi) thaj jekh kolona e linkurengiri ki 2D harta ando tabela e daturengiri.

### 1.3.10 — 2026-10-23
- Zorapen: e xasnime preferince ando `localStorage` (p.e. `null`) na lena pe ando ahalipe, na ćhinen o startosko; i versia dikhli ando titlo, ando Vodić thaj ando self-test si palpale i čačuni.

### 1.3.9 — 2026-10-23
- fff-kit 1.2.0: o thagar e preferincakro akana si `universul-observabil-1d.prefs`; o purano `uv1d_prefs_v1` si migrime korkori ke startosko, the palal importo e purane .fff.json backup. O fallback "kopirin o link / kopirin e detalja" na maj xasnarel o nativo brauzerosko prompt, ama jekh prisupno dialogo.

### 1.3.6 — 2026-10-22
- fff-kit 1.1.4: touch targets thaj minimalno baripe e tekstosqo; touch targets/teksto thode ando ladž

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracie, arakhipe anda clickjacking.

### 1.3.4 — 2026-10-22
- Prisupnost: i strana akana ćhol čačes jekh H1 (o rig e titlosqo), thaj o than vaš zoruvipe e galaxiengro ćhol nav so phenel pe o čitači e ekranosqo (8 čhibja).
- Mobilo: o buton vaš reset thaj o slajderi e Hubble-ostar konstantakro ćhon maj baro touch target.
- O drawer e detaljengo si garavdo katar i tastatura thaj o čitači e ekranosqo dok si phandlo (naj maj but sadržaj avri andar o ekrano).

- **1.3.3 — 2026-10-22:** o than e filtrosko e tabelakro (placeholder thaj prisupno label) si akana prevodime katar o startos, na samo palal e phravipe e tabelakro.
- 1.3.2 — 2026-10-22: lokalizime nava e galaxiengre thaj e objektengre ande sa e 8 čhibja (Milky Way, Pinwheel, Whirlpool, thaj aver na ačhon maj ande rumunikani); o titlo e stranakro thaj e meta deskripcie džan pala i čhib e interfaćakri.

- 1.3.1 — 2026-10-19: vodić, turneja vodimi, kviz (sa e 12 tipuri pučhimasqe, alternative thaj objasnimata) thaj e 112 deskripcie e galaxiengre prevodime ande fr, it, es, pt, de, hu; o phenipe kaj e lungo teksturi "ačhon ande ro/en" si ikalde.
- 1.2.0 — 2026-10-19: buton "🗺️ 2D HARTA ↗" ando panel e galaxiakro (i ista galaxia, akanutni čhib); o permalink `#s=` lel o `gn` guard.

- 1.1.0 — 2026-10-14: Backup thaj označimo e daturengo (fff-kit).

- 1.0.4 — 2026-10-12: i versia thaj i data e peravdji nevi si dikhline ande aplikacia.

v1.0.3 (11 oktombri 2026):
- Thodo ando ladž: `Esc` na phandlas o kviz (akana phandel les; o kviz šaj te kelel pe the katar i tastatura: `1`–`4`, Tab + Enter, o fokuso si ćhuto sar trubul); i tabela e daturengiri thaj o panel e detaljengo ikhlardine o purano H₀ palal te mištinel o slajderi (akana nevisaren pe odoleste); ando RO modo o panel e detaljengo sikavlas the e deskripcia ande anglicka (akana jekh čhib, jekh RO fallback vaš e vpisurja bi EN teksto); "CMB · kosmologiko horizonti" prevodime.
- E katalogosqe dura anende ande jekhipe e z-ha, i ista metoda sar ande v1.0.2: IC 4296 (130 → ≈ 180 Mly), 3C 48 (5,200 → ≈ 4,150 Mly), Abell 370 (5,900 → ≈ 4,200 Mly), CL 0024+1654 (5,500 → ≈ 4,400 Mly). Aver vpisurja e tikne diferencienca (p.e. 3C 273) ačhon e katalogoskre valorenca.
- CSP hash palpale računime; axe-core = 0 violacie ko 1280 thaj 360 px.

v1.0.2 (11 oktombri 2026):
- Nevo: tabela e daturengiri so šaj te sortirel pe thaj te filtrirel pe e CSV eksportosa (dikh "Funkcie").
- E katalogosqe dura anende ande jekhipe e publikuime redshift vaš štar vpisurja e na-jekhutne valorenca: NGC 1132 (z = 0,0232: 1,020 → ≈ 330 Mly), Perseus / IC 310 (z = 0,0189: 780 → ≈ 270 Mly), Abell 1689 (z = 0,183: 7,200 → ≈ 2,330 Mly), SDSS J1004+4112 (z = 1,734: 7,000 → ≈ 10,050 Mly). E valori si e lookback vrama ko z ande ΛCDM kosmologia e aplikaciakri (H₀ = 67,4); e z valori si potvrdime 11.10.2026 (Wikipedia vaš NGC 1132 thaj Abell 1689, Inada et al. 2003 vaš SDSS J1004+4112). Aver vpisurja (p.e. Abell 370, 3C 48) ćhon dura so si alag katar o lookback ko z e 20–40%, ama ačhon maškar o lookback thaj o comoving dur, deka na ćhinde.
- CSP: o skripto si akana ačhado pala hash (`script-src 'sha256-…'`), bi `'unsafe-inline'`; i aplikacia naj inline handlerurja.

v1.0.1 (11 oktombri 2026):
- Čačuni valori e deričivne vaš e galaxie pašo (d < 100 Mly): i Andromeda akana sikavel lookback ≈ 2,5 Myr thaj comoving ≈ 2,5 Mly (maj anglal 14 Myr / 15 Mly, deričivne katar z); z = −0,001 (blueshift), na +0,001. E pozicie pe axa chalaven e isti valori.
- Etiketa e tiposkiri ande rumunikani: "Spirală galaxie" ando than "SPIRALĂ GALAXY".
- E etikete e axakre si e konturenca; o kapo thaj o widgeto vaš e donacie na maj ačhon opre e kontrolurja ko 360 px. axe-core = 0 violacie (the `region`).
- E rekordurja e redshift-akre ačhon "ka data e katalogosqi (majo 2026)"; jekh web zoruvipe 11.10.2026 na arakhlas nisavo spektroskopiko rekordo maj nevo katar MoM-z14 (z = 14,44), ama o katalogo na si sistematiko palpale dikhlo.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf. I aplikacia the phenel o Centrul StrING ande peskre credits.

## Audit

Audit: 2026-10-10; runda 2: 2026-10-11 — ikalde katar o citato o than "DOI" e fiktivno valorea (naj čačuno DOI); alav-palal vakerde o phenipe "satirikano thaj educativo" / "sa e datura si čače" (RO+EN vodić thaj README). Viewport thaj kontrasto thode ando ladž ande runda 1. Runda 3 (2026-10-11): e perišabilne phenimata ("absoluto/akanutno rekordo", "NEVO", "maj pašutno/maj dur") alav-palal vakerde sar "ka data e katalogosqi (majo 2026)", e izvorea (Naidu et al. 2025 vaš MoM-z14; arXiv 2603.15841 vaš EGS-z11-R0). E rekordurja šaj te ovel upral perdine palal kaja data.

## English summary

Jekh-fajlosko 1D harta e dikhimaskere sumnale: 112 galaxie pe jekh radialo axa, so šaj te mištinel pe maškar lookback time, comoving dur, redshift thaj faktori e skalakro, e log density histogramoha, zoruvipe, turneja vodimi, kviz e 10 pučhimasa, UI ande 8 čhibja thaj permalinkurja so šaj te del pe avri. E preferince si ikhlardine ande localStorage; naj arakhline avrutne zahtevurja ande kodo. MIT licenca.
