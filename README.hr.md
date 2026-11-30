# Vidljivi svemir 1D · The Cosmic Ray™

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.2.3 · **Zadnje ažuriranje:** 2026-11-22

**Status:** stabilna · **Izvan mreže:** potpuno izvan mreže

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

1D karta vidljivog svemira: 112 galaktika projiciranih na jednu radijalnu os.

**Aplikacija uživo:** https://chiuta.github.io/Universul-Observabil-1D/

![Snimka zaslona](screenshot.en.png)

## Što je to

Vizualizacija u jednoj HTML datoteci (v1.3.1) koja postavlja 112 galaktika na jednu os prema udaljenosti, „najiskrenija” projekcija svemira: bez kutnog izobličenja, ali s galaktikama koje leže u istom smjeru i preklapaju se u istoj točki. To je 1D verzija, pratilica 2D i 3D verzija. Podaci koriste kozmologiju Planck 2018 ΛCDM (H₀ = 67,4 km/s/Mpc); aplikacija sama sebe opisuje kao „edukativnu”, s ironičnim tonom u nekim tekstovima (nije znanstvena publikacija); vrijednosti su zaokružene ili približne, prema izvorima navedenima u Zahvalama. Sučelje ima 8 jezika (RO, EN, FR, IT, ES, PT, DE, HU); stranica se pokreće na jeziku preglednika, a inače na engleskom.

**Jezici:** sav tekst (vodič, vođena tura s 8 postaja, kviz s opcijama i objašnjenjima, opisi 112 galaktika) dostupan je na 8 jezika; samo vlastita imena, citirani izvori i formati izvoza ostavljeni su kakvi jesu. Prijevodi su strojni; preporučuje se pregled izvornog govornika, osobito za astronomsku terminologiju.

## Značajke

- Četiri načina osi: vrijeme povratnog pogleda (lookback), pokretna udaljenost (comoving), crveni pomak (z) i faktor skale (a = 1/(1+z)).
- Logaritamski histogram gustoće galaktika.
- Zumiranje na osi, napomena pri prelasku mišem, ploča s detaljima pri kliku na galaktiku.
- **Tablica podataka** (📊 ili tipka `D`): svih 112 galaktika s udaljenošću, z, lookback i comoving izračunatima s trenutnim H₀; stupci koji se mogu sortirati, filtar po imenu/tipu, izvoz u CSV (`observable-universe-1d-h0-<H₀>.csv`). To je ujedno pristupačna alternativa karti (čitači zaslona, navigacija tipkovnicom).
- **Putovanje svjetlosti** (💡 ili tipka `J`, v2.0): foton kreće duž osi, ili od galaktike prema nama s vremenskom crtom putovanja (starost svemira u trenutku emisije, vrijeme putovanja, vlastita i pokretna udaljenost, zemaljski događaji u međuvremenu) ili od nas, danas, u budućnost do kozmičkog horizonta događaja (≈16,5 Gly pokretno u ΛCDM s konstantnom tamnom energijom). Gumb „💡 JOURNEY” u ploči galaktike otvara ga izravno; tablica podataka sada ima i poveznice „2D ↗”.
- Pretraživanje galaktika (🔍), vođena tura (🚀), kozmički kviz s 10 pitanja i rezultatom (🧩), vodič s odjeljcima Uvod, Navigacija, Načini osi, Zašto 1D?, Pojmovi, Ograničenja, Popis promjena, Zahvale (📖).
- Odabir jezika i ⌂ za vraćanje prikaza.
- „SHARE” generira trajnu poveznicu sa stanjem prikaza u fragmentu URL-a (`#s=`); „COPY” kopira tekst u međuspremnik.
- Pristupačnost deklarirana na stranici: poštuje `prefers-reduced-motion`, način za daltoniste, navigaciju tipkovnicom.

## Korisnički vodič

1. Otvorite stranicu; odaberite način osi u zaglavlju karte (lookback, comoving, crveni pomak, faktor skale) — tipka `M` ih ciklički izmjenjuje.
2. Navigacija: kotačić miša ili `+` / `-` za zumiranje, strelice lijevo/desno za prelazak s jedne galaktike na drugu, klik na galaktiku za detalje.
3. Pretraživanje: pritisnite 🔍, tipku `/` ili `Ctrl/Cmd+K`; strelice gore/dolje biraju rezultat, `Enter` ga odabire.
4. Tipke `G` (vodič), `T` (tura), `Q` (kviz), `D` (tablica podataka), `L` (jezik), `Esc` (zatvaranje ploča).
5. U ploči galaktike pritisnite „SHARE” za poveznicu ili „COPY” za tekst.
6. Gumb ⌂ vraća prikaz.

## Privatnost i mreža

- Lokalno: postavke se čuvaju u `localStorage` (ključ `universul-observabil-1d.prefs`). Poveznica za dijeljenje stanje čuva samo u URL-u.
- Mreža: nisam pronašao pozive `fetch` niti vanjske skripte ili fontove; podaci o galaktikama uključeni su u datoteku. Poveznice za podršku i zahvale (alexio.tf, Buy Me a Coffee) otvaraju se samo ako kliknete na njih.
- U vodiču odjeljak Zahvale navodi kao izvore podataka: Planck 2018, NASA/IPAC NED, SIMBAD, JWST/JADES i Naidu et al. 2025. Oni se ne upituju tijekom rada.

## Lokalno pokretanje / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; radi bez interneta.

## Licencija

MIT — vidi datoteku LICENSE

## Veličine kataloga u seriji (2.0.1)

- **Brojke.** Hub: 112 unosa (identična kopija kataloga 1D). 1D: 112. 2D: 112 (111 galaktika + horizont CMB; neki tekstovi kažu 111). 3D: 118 („preko 115” u opisima). Brojke se razlikuju jer su katalozi odvojeni, a ne zbog pogreške u brojanju.
- **Nije ujednačeno.** 3D ima vlastiti katalog u drugačijoj strukturi (RA u satima, druga imena i pravopisi), pa se njegova imena samo djelomično podudaraju s 1D/2D. Spajanje u jednu zajedničku datoteku nije provedeno: svaka je aplikacija jedna datoteka izvan mreže bez zajedničkog koraka izgradnje, a spajanje bi promijenilo podatke u tri aplikacije bez mogućnosti provjere ovdje. Označeno za autora.
- **Proturječje 1D ↔ 2D (riješeno 2026-10-28; izvori i formule u `docs/DISCREPANTE.md` huba).** 8 udaljenosti (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) sada slijedi jednu konvenciju u obje aplikacije: d = lb = lookback(z), u Mly, ravni ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), sa z potvrđenim iz najmanje 2 izvora; 2D je preuzeo vrijednosti iz 1D (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Crveni pomak Andromede (M31) je −0,001 u obje (M31 je plavo pomaknuta, −301 km/s). Oznaka „Perseus (BCG IC 310)” postala je „IC 310 (Perseus)”: IC 310 nije najsjajnija galaktika skupa (to je NGC 1275, zaseban unos).

## Rekordi JWST-a ponovno provjereni (27.10.2026)

- **MoM-z14:** z = 14,44, i dalje najudaljenija spektroskopski potvrđena galaktika (Naidu et al., arXiv:2505.11263; objavljeno u Open Journal of Astrophysics, sij. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), u skladu s tim. Katalog zadržava vrijednost NIRSpec; vrijednost ALMA zabilježena je u opisu.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, sij. 2026): četvrta po udaljenosti, nije rekord. Nije dodana u katalog (njezine koordinate nisu provjerene), samo spomenuta u bilješci o MoM-z14.

## Bilješke o JWST-u na 8 jezika i nesuglasja (2.1.0)

- Bilješke o JWST-u ponovno provjerene 27. lis. 2026 (ALMA [OIII] 88 µm za JADES-GS-z14-0, z = 14,1793; PAN-z14-1 u bilješci o MoM-z14) sada postoje i na fr/it/es/pt/de/hu kao **strojni prijevodi označeni u tekstu**; ključevi prijevoda nisu mijenjani (`tests/jwst-notes.test.mjs`).
- Nesuglasja u odnosu na 2D (8 udaljenosti, predznak z Andromede) nalaze se u generiranoj tablici: [`docs/DISCREPANTE.md`](docs/DISCREPANTE.md). **Nijedna vrijednost nije odabrana** (NED/SIMBAD bili su nedostupni u sesiji); vrijednosti iz 1D podudaraju se s lookback izračunatim iz vlastitog z kataloga, što **nije izvor**.
- Spajanje kataloga u jednu zajedničku datoteku: nije provedeno (zahtijevalo bi odabir između proturječnih vrijednosti).

## Povijest / Popis promjena

### 2.1.2 — 2026-10-28
- Udaljenosti u katalogu usklađene sa z i s izvorima (pregled 4): 3C 273 2,440→2,050, Mrk 421 397→430, 3C 279 5,800→5,470, PKS 2155-304 1,400→1,550, TON 618 10,400→10,840, MACS J0025 5,200→5,810, NGC 1277 220→240 Mly (z 0,0169). „RXCJ0232 (Pandora)” miješalo je dva skupa: sada je „Abell 2744 (Pandora)” (RA 3,59°, Dec −30,4°, z 0,308, 3,620 Mly; ključevi prijevoda preimenovani). Stephan's Quintet, NGC 4874 i Arp 220 provjereni su i nepromijenjeni; NGC 1275 ostaje neriješena (jedan izvor). Detalji i URL-ovi: `docs/DISCREPANTE.md`.


### 2.1.1 — 2026-10-28
- Oznaka „Perseus (BCG IC 310)” → „IC 310 (Perseus)” (IC 310 nije BCG; ključevi prijevoda preimenovani u svim jezicima); udaljenosti u 1D potvrđene su izvorima (`docs/DISCREPANTE.md`); testovi `tests/catalog.test.mjs` i `tests/blueshift.test.mjs`.


### 2.1.0 — 2026-10-27
- Bilješke o JWST-u strojno prevedene na 6 jezika; `docs/DISCREPANTE.md`.


### 2.0.0 — 2026-10-26
- Putovanje svjetlosti (foton na osi, u oba smjera) i stupac poveznica na 2D kartu u tablici podataka.

### 1.3.10 — 2026-10-23
- Robusnost: oštećene postavke u `localStorage` (npr. `null`) ignoriraju se umjesto da prekinu pokretanje; verzija prikazana u naslovu, Vodiču i samotestu opet je stvarna.

### 1.3.9 — 2026-10-23
- fff-kit 1.2.0: ključ postavki sada je `universul-observabil-1d.prefs`; stari `uv1d_prefs_v1` automatski se migrira pri pokretanju, također i nakon uvoza stare sigurnosne kopije .fff.json. Pričuvno rješenje „kopiraj poveznicu / kopiraj detalje” više ne koristi izvorni prozorčić preglednika, nego pristupačan dijalog.

### 1.3.6 — 2026-10-22
- fff-kit 1.1.4: ciljevi dodira i minimalna veličina teksta; ciljevi dodira/tekst popravljeni

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 sa 600 000 iteracija, zaštita od clickjackinga.

### 1.3.4 — 2026-10-22
- Pristupačnost: stranica sada ima točno jedan H1 (naslovna traka), a polje za pretraživanje galaktika ima naziv koji najavljuju čitači zaslona (8 jezika).
- Mobilni uređaji: gumb za vraćanje i klizač Hubbleove konstante imaju veće ciljeve dodira.
- Ladica s detaljima skrivena je od tipkovnice i čitača zaslona dok je zatvorena (više nema sadržaja izvan zaslona).

- **1.3.3 — 2026-10-22:** polje filtra tablice podataka (placeholder i pristupačna oznaka) sada je prevedeno od početka, a ne tek nakon otvaranja tablice.
- 1.3.2 — 2026-10-22: lokalizirana imena galaktika i objekata na svih 8 jezika (Mliječna staza, Pinwheel, Whirlpool itd. više ne ostaju na rumunjskom); naslov stranice i meta opisi prate jezik sučelja.

- 1.3.1 — 2026-10-19: vodič, vođena tura, kviz (svih 12 vrsta pitanja, opcije i objašnjenja) i 112 opisa galaktika prevedeni na fr, it, es, pt, de, hu; uklonjena tvrdnja da dugi tekstovi „ostaju na ro/en”.
- 1.2.0 — 2026-10-19: gumb „🗺️ 2D MAP ↗” u ploči galaktike (ista galaktika, trenutni jezik); trajna poveznica `#s=` prihvaća zaštitu `gn`.

- 1.1.0 — 2026-10-14: Sigurnosna kopija i označavanje podataka (fff-kit).

- 1.0.4 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazani su u aplikaciji.

v1.0.3 (11. listopada 2026):
- Popravljeno: `Esc` nije zatvarao kviz (sada zatvara; kviz se može igrati i tipkovnicom: `1`–`4`, Tab + Enter, fokus ispravno premješten); tablica podataka i ploča s detaljima zadržavale su stari H₀ nakon pomicanja klizača (sada se odmah ažuriraju); u načinu RO ploča s detaljima prikazivala je i opis na engleskom (sada samo jedan jezik, s pričuvom RO za unose bez teksta EN); „CMB · kozmološki horizont” preveden.
- Udaljenosti u katalogu usklađene sa z istom metodom kao u v1.0.2: IC 4296 (130 → ≈ 180 Mly), 3C 48 (5,200 → ≈ 4,150 Mly), Abell 370 (5,900 → ≈ 4,200 Mly), CL 0024+1654 (5,500 → ≈ 4,400 Mly). Ostali unosi s manjim odstupanjima (npr. 3C 273) ostaju na vrijednostima iz kataloga.
- Hash CSP-a ponovno izračunat; axe-core = 0 povreda pri 1280 i 360 px.

v1.0.2 (11. listopada 2026):
- Novo: tablica podataka koja se može sortirati/filtrirati s izvozom u CSV (vidi „Značajke”).
- Udaljenosti u katalogu usklađene s objavljenim crvenim pomakom za četiri unosa s nedosljednim vrijednostima: NGC 1132 (z = 0,0232: 1,020 → ≈ 330 Mly), Perseus / IC 310 (z = 0,0189: 780 → ≈ 270 Mly), Abell 1689 (z = 0,183: 7,200 → ≈ 2,330 Mly), SDSS J1004+4112 (z = 1,734: 7,000 → ≈ 10,050 Mly). Vrijednosti su vrijeme povratnog pogleda pri z u ΛCDM kozmologiji aplikacije (H₀ = 67,4); vrijednosti z potvrđene su 11.10.2026 (Wikipedija za NGC 1132 i Abell 1689, Inada et al. 2003 za SDSS J1004+4112). Ostali unosi (npr. Abell 370, 3C 48) imaju udaljenosti koje se od lookback pri z razlikuju za 20–40 %, ali ostaju između lookback i comoving udaljenosti, pa nisu mijenjani.
- CSP: skripta je sada dopuštena prema hashu (`script-src 'sha256-…'`), bez `'unsafe-inline'`; aplikacija nema inline obrađivače.

v1.0.1 (11. listopada 2026):
- Ispravne izvedene vrijednosti za bliske galaktike (d < 100 Mly): Andromeda sada prikazuje lookback ≈ 2,5 Myr i comoving ≈ 2,5 Mly (prije 14 Myr / 15 Mly, izvedeno iz z); z = −0,001 (plavi pomak), a ne +0,001. Položaji na osi koriste iste vrijednosti.
- Oznaka tipa na rumunjskom: „Spirală galaxie” umjesto „SPIRALĂ GALAXY”.
- Oznake osi imaju obrub; zaglavlje i widget donacija više ne prekrivaju kontrole pri 360 px. axe-core = 0 povreda (uključujući `region`).
- Rekordi crvenog pomaka ostaju oni „na datum kataloga (svibanj 2026)”; web pretraga od 11.10.2026 nije pronašla spektroskopski rekord noviji od MoM-z14 (z = 14,44), ali katalog nije sustavno ponovno provjeren.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikacija u zahvalama spominje i Centrul StrING.

## Revizija

Revizija: 2026-10-10; 2. krug: 2026-10-11 — iz citata uklonjeno polje „DOI” s izmišljenom vrijednošću (ne postoji pravi DOI); preformulirana tvrdnja „satirično i edukativno” / „svi su podaci točni” (vodič RO+EN i README). Viewport i kontrast popravljeni u 1. krugu. 3. krug (2026-10-11): kvarljive tvrdnje („apsolutni/trenutni rekord”, „NOVO”, „najbliža/najudaljenija”) preformulirane kao „na datum kataloga (svibanj 2026)”, s izvorom (Naidu et al. 2025 za MoM-z14; arXiv 2603.15841 za EGS-z11-R0). Rekordi mogu biti nadmašeni nakon ovog datuma.

## Sažetak na engleskom

1D karta vidljivog svemira u jednoj datoteci: 112 galaktika na jednoj radijalnoj osi, s mogućnošću prebacivanja između vremena povratnog pogleda, pokretne udaljenosti, crvenog pomaka i faktora skale, s logaritamskim histogramom gustoće, pretraživanjem, vođenom turom, kvizom od 10 pitanja, sučeljem na 8 jezika i dijeljivim trajnim poveznicama. Postavke se čuvaju u localStorage; u kodu nisu pronađeni vanjski zahtjevi. Licencija MIT.
