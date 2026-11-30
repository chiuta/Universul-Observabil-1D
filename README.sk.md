# Pozorovateľný vesmír 1D · The Cosmic Ray™

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.2.3 · **Posledná aktualizácia:** 2026-11-22

**Stav:** stabilná · **Offline:** úplne offline

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

1D mapa pozorovateľného vesmíru: 112 galaxií premietnutých na jedinú radiálnu os.

**Živá aplikácia:** https://chiuta.github.io/Universul-Observabil-1D/

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Vizualizácia v jedinom súbore HTML (v1.3.1), ktorá umiestňuje 112 galaxií na jednu os podľa vzdialenosti, „najúprimnejšia“ projekcia vesmíru: bez uhlového skreslenia, ale s galaxiami ležiacimi v rovnakom smere, ktoré sa prekrývajú v tom istom bode. Je to 1D verzia, sesterská aplikácia k verziám 2D a 3D. Údaje používajú kozmológiu Planck 2018 ΛCDM (H₀ = 67,4 km/s/Mpc); aplikácia sa sama opisuje ako „vzdelávacia“, s ironickým tónom v niektorých textoch (nie je to vedecká publikácia); hodnoty sú zaokrúhlené alebo približné, podľa zdrojov uvedených v Poďakovaniach. Rozhranie má 8 jazykov (RO, EN, FR, IT, ES, PT, DE, HU); stránka sa spustí v jazyku prehliadača, inak v angličtine.

**Jazyky:** všetky texty (príručka, sprevádzaná prehliadka s 8 zastávkami, kvíz s možnosťami a vysvetleniami, opisy 112 galaxií) sú dostupné v 8 jazykoch; ponechané sú iba vlastné mená, citované zdroje a exportné formáty. Preklady sú strojové; odporúča sa kontrola rodeným hovorcom, najmä pokiaľ ide o astronomickú terminológiu.

## Funkcie

- Štyri režimy osi: čas spätného pohľadu (lookback), pohybová vzdialenosť (comoving), červený posun (z) a škálový faktor (a = 1/(1+z)).
- Logaritmický histogram hustoty galaxií.
- Priblíženie na osi, tooltip pri prechode myšou, panel s podrobnosťami po kliknutí na galaxiu.
- **Tabuľka údajov** (📊 alebo kláves `D`): všetkých 112 galaxií so vzdialenosťou, z, lookback a comoving vypočítanými s aktuálnym H₀; zoraditeľné stĺpce, filter podľa mena/typu, export CSV (`observable-universe-1d-h0-<H₀>.csv`). Je to zároveň prístupná alternatíva k mape (čítačky obrazovky, navigácia klávesnicou).
- **Cesta svetla** (💡 alebo kláves `J`, v2.0): fotón vyráža pozdĺž osi buď z galaxie k nám s časovou osou cesty (vek vesmíru v čase vyžiarenia, čas cesty, vlastná a pohybová vzdialenosť, medzitým nastalé pozemské udalosti), alebo od nás, dnes, do budúcnosti až po kozmický horizont udalostí (≈16,5 Gly pohybovo v ΛCDM s konštantnou temnou energiou). Tlačidlo „💡 JOURNEY“ v paneli galaxie ju otvorí priamo; tabuľka údajov má teraz aj odkazy „2D ↗“.
- Vyhľadávanie galaxií (🔍), sprevádzaná prehliadka (🚀), kozmický kvíz s 10 otázkami a skóre (🧩), príručka so sekciami Úvod, Navigácia, Režimy osi, Prečo 1D?, Pojmy, Obmedzenia, Zoznam zmien, Poďakovania (📖).
- Výber jazyka a ⌂ na obnovenie zobrazenia.
- „SHARE“ vygeneruje trvalý odkaz so stavom zobrazenia vo fragmente URL (`#s=`); „COPY“ skopíruje text do schránky.
- Prístupnosť deklarovaná na stránke: rešpektuje `prefers-reduced-motion`, režim pre farboslepých, navigáciu klávesnicou.

## Používateľská príručka

1. Otvorte stránku; vyberte režim osi v hlavičke mapy (lookback, comoving, červený posun, škálový faktor) — kláves `M` ich prepína dokola.
2. Navigácia: koliesko myši alebo `+` / `-` na priblíženie, šípky doľava/doprava na presun z jednej galaxie na druhú, kliknutie na galaxiu zobrazí podrobnosti.
3. Vyhľadávanie: stlačte 🔍, kláves `/` alebo `Ctrl/Cmd+K`; šípky hore/dole vyberajú výsledok, `Enter` ho potvrdí.
4. Klávesy `G` (príručka), `T` (prehliadka), `Q` (kvíz), `D` (tabuľka údajov), `L` (jazyk), `Esc` (zatvorenie panelov).
5. V paneli galaxie stlačte „SHARE“ pre odkaz alebo „COPY“ pre text.
6. Tlačidlo ⌂ obnoví zobrazenie.

## Súkromie a sieť

- Lokálne: nastavenia sa ukladajú do `localStorage` (kľúč `universul-observabil-1d.prefs`). Odkaz na zdieľanie ukladá stav iba v URL.
- Sieť: nenašiel som žiadne volania `fetch` ani externé skripty či písma; údaje o galaxiách sú súčasťou súboru. Odkazy na podporu a poďakovania (alexio.tf, Buy Me a Coffee) sa otvoria, iba ak na ne kliknete.
- V príručke sekcia Poďakovania uvádza ako zdroje údajov: Planck 2018, NASA/IPAC NED, SIMBAD, JWST/JADES a Naidu et al. 2025. Za behu sa na ne nevykonávajú dotazy.

## Lokálne spustenie / offline

Stiahnite `index.html` a otvorte ho v prehliadači; funguje bez internetu.

## Licencia

MIT — pozri súbor LICENSE

## Veľkosti katalógov v rámci série (2.0.1)

- **Počty.** Hub: 112 záznamov (identická kópia katalógu 1D). 1D: 112. 2D: 112 (111 galaxií + horizont CMB; niektoré texty uvádzajú 111). 3D: 118 („viac ako 115“ v opisoch). Čísla sa líšia, pretože katalógy sú oddelené, nie kvôli chybe v počítaní.
- **Nezjednotené.** 3D má vlastný katalóg v inej štruktúre (RA v hodinách, iné názvy a pravopisy), takže jeho názvy sa s 1D/2D zhodujú len čiastočne. Zlúčenie do jedného spoločného súboru sa neuskutočnilo: každá aplikácia je jediný offline súbor bez spoločného kroku zostavenia a zlúčenie by zmenilo údaje v troch aplikáciách bez možnosti ich tu overiť. Označené pre autora.
- **Rozpor 1D ↔ 2D (vyriešený 2026-10-28; zdroje a vzorce v `docs/DISCREPANTE.md` hubu).** 8 vzdialeností (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) teraz v oboch aplikáciách dodržiava jednu konvenciu: d = lb = lookback(z), v Mly, plochá ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), pričom z je potvrdené aspoň 2 zdrojmi; 2D prevzalo hodnoty z 1D (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Červený posun Andromedy (M31) je v oboch −0,001 (M31 je posunutá do modra, −301 km/s). Označenie „Perseus (BCG IC 310)“ sa zmenilo na „IC 310 (Perseus)“: IC 310 nie je najjasnejšia galaxia kopy (tou je NGC 1275, samostatný záznam).

## Rekordy JWST znovu overené (27.10.2026)

- **MoM-z14:** z = 14,44, stále najvzdialenejšia spektroskopicky potvrdená galaxia (Naidu et al., arXiv:2505.11263; publikované v Open Journal of Astrophysics, jan. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), v súlade s tým. Katalóg ponecháva hodnotu NIRSpec; hodnota ALMA je uvedená v opise.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, jan. 2026): štvrtá čo do vzdialenosti, nie rekord. Do katalógu nepridaná (jej súradnice neboli overené), iba spomenutá v poznámke k MoM-z14.

## Poznámky JWST v 8 jazykoch a rozpory (2.1.0)

- Poznámky JWST znovu skontrolované 27. okt. 2026 (ALMA [OIII] 88 µm pre JADES-GS-z14-0, z = 14,1793; PAN-z14-1 v poznámke k MoM-z14) existujú teraz aj v fr/it/es/pt/de/hu ako **strojové preklady označené v texte**; kľúče prekladov sa nezmenili (`tests/jwst-notes.test.mjs`).
- Rozpory voči 2D (8 vzdialeností, znamienko z Andromedy) sú vo vygenerovanej tabuľke: [`docs/DISCREPANTE.md`](docs/DISCREPANTE.md). **Žiadna hodnota nebola zvolená** (NED/SIMBAD boli v relácii nedostupné); hodnoty 1D zodpovedajú lookback vypočítanému z vlastného z katalógu, čo **nie je zdroj**.
- Zlúčenie katalógov do jedného spoločného súboru: neuskutočnilo sa (vyžadovalo by výber medzi protichodnými hodnotami).

## História / Zoznam zmien

### 2.1.2 — 2026-10-28
- Vzdialenosti v katalógu zosúladené s z a so zdrojmi (kontrola 4): 3C 273 2,440→2,050, Mrk 421 397→430, 3C 279 5,800→5,470, PKS 2155-304 1,400→1,550, TON 618 10,400→10,840, MACS J0025 5,200→5,810, NGC 1277 220→240 Mly (z 0,0169). „RXCJ0232 (Pandora)“ zamieňalo dve kopy: teraz je to „Abell 2744 (Pandora)“ (RA 3,59°, Dec −30,4°, z 0,308, 3,620 Mly; kľúče prekladov premenované). Stephan's Quintet, NGC 4874 a Arp 220 sú skontrolované a nezmenené; NGC 1275 zostáva nevyriešená (jeden zdroj). Podrobnosti a URL: `docs/DISCREPANTE.md`.


### 2.1.1 — 2026-10-28
- Označenie „Perseus (BCG IC 310)“ → „IC 310 (Perseus)“ (IC 310 nie je BCG; kľúče prekladov premenované vo všetkých jazykoch); vzdialenosti 1D sú potvrdené zdrojmi (`docs/DISCREPANTE.md`); testy `tests/catalog.test.mjs` a `tests/blueshift.test.mjs`.


### 2.1.0 — 2026-10-27
- Poznámky JWST strojovo preložené do 6 jazykov; `docs/DISCREPANTE.md`.


### 2.0.0 — 2026-10-26
- Cesta svetla (fotón na osi, v oboch smeroch) a stĺpec odkazov na mapu 2D v tabuľke údajov.

### 1.3.10 — 2026-10-23
- Robustnosť: poškodené nastavenia v `localStorage` (napr. `null`) sa ignorujú namiesto toho, aby narušili spustenie; verzia zobrazená v názve, v Príručke a v autotestu je opäť skutočná.

### 1.3.9 — 2026-10-23
- fff-kit 1.2.0: kľúč nastavení je teraz `universul-observabil-1d.prefs`; starý `uv1d_prefs_v1` sa pri spustení automaticky migruje, aj po importe starej zálohy .fff.json. Náhradné riešenie „kopírovať odkaz / kopírovať podrobnosti“ už nepoužíva natívne okno prehliadača, ale prístupný dialóg.

### 1.3.6 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; dotykové plochy/text opravené

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu.

### 1.3.4 — 2026-10-22
- Prístupnosť: stránka má teraz presne jeden H1 (záhlavie s názvom) a vyhľadávacie pole galaxií má názov oznamovaný čítačkami obrazovky (8 jazykov).
- Mobil: tlačidlo obnovenia a posuvník Hubblovej konštanty majú väčšie dotykové plochy.
- Zásuvka s podrobnosťami je počas zatvorenia skrytá pred klávesnicou a čítačkami obrazovky (už žiadny obsah mimo obrazovky).

- **1.3.3 — 2026-10-22:** pole filtra tabuľky údajov (zástupný text a prístupnostná menovka) je teraz preložené od začiatku, nielen po otvorení tabuľky.
- 1.3.2 — 2026-10-22: lokalizované názvy galaxií a objektov vo všetkých 8 jazykoch (Mliečna cesta, Pinwheel, Whirlpool atď. už nezostávajú v rumunčine); názov stránky a meta opisy sledujú jazyk rozhrania.

- 1.3.1 — 2026-10-19: príručka, sprevádzaná prehliadka, kvíz (všetkých 12 typov otázok, možnosti a vysvetlenia) a 112 opisov galaxií preložené do fr, it, es, pt, de, hu; odstránené tvrdenie, že dlhé texty „zostávajú v ro/en“.
- 1.2.0 — 2026-10-19: tlačidlo „🗺️ 2D MAP ↗“ v paneli galaxie (tá istá galaxia, aktuálny jazyk); trvalý odkaz `#s=` akceptuje ochranu `gn`.

- 1.1.0 — 2026-10-14: Záloha a označovanie údajov (fff-kit).

- 1.0.4 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii.

v1.0.3 (11. októbra 2026):
- Opravené: `Esc` nezatváral kvíz (teraz zatvára; kvíz sa dá hrať aj klávesnicou: `1`–`4`, Tab + Enter, fokus správne presunutý); tabuľka údajov a panel s podrobnosťami si po posunutí posuvníka ponechávali staré H₀ (teraz sa aktualizujú okamžite); v režime RO zobrazoval panel s podrobnosťami aj opis v angličtine (teraz iba jeden jazyk, s náhradou RO pre záznamy bez textu EN); „CMB · kozmologický horizont“ preložené.
- Vzdialenosti v katalógu zosúladené s z rovnakou metódou ako vo v1.0.2: IC 4296 (130 → ≈ 180 Mly), 3C 48 (5,200 → ≈ 4,150 Mly), Abell 370 (5,900 → ≈ 4,200 Mly), CL 0024+1654 (5,500 → ≈ 4,400 Mly). Ostatné záznamy s menšími odchýlkami (napr. 3C 273) zostávajú pri hodnotách z katalógu.
- Hash CSP prepočítaný; axe-core = 0 porušení pri 1280 a 360 px.

v1.0.2 (11. októbra 2026):
- Nové: zoraditeľná/filtrovateľná tabuľka údajov s exportom CSV (pozri „Funkcie“).
- Vzdialenosti v katalógu zosúladené s publikovaným červeným posunom pre štyri záznamy s nekonzistentnými hodnotami: NGC 1132 (z = 0,0232: 1,020 → ≈ 330 Mly), Perseus / IC 310 (z = 0,0189: 780 → ≈ 270 Mly), Abell 1689 (z = 0,183: 7,200 → ≈ 2,330 Mly), SDSS J1004+4112 (z = 1,734: 7,000 → ≈ 10,050 Mly). Hodnoty sú čas spätného pohľadu pri z v ΛCDM kozmológii aplikácie (H₀ = 67,4); hodnoty z boli potvrdené 11.10.2026 (Wikipédia pre NGC 1132 a Abell 1689, Inada et al. 2003 pre SDSS J1004+4112). Ostatné záznamy (napr. Abell 370, 3C 48) majú vzdialenosti, ktoré sa od lookback pri z líšia o 20–40 %, ale zostávajú medzi lookback a comoving vzdialenosťou, preto sa nemenili.
- CSP: skript je teraz povolený podľa hashu (`script-src 'sha256-…'`), bez `'unsafe-inline'`; aplikácia nemá žiadne inline obslužné rutiny.

v1.0.1 (11. októbra 2026):
- Správne odvodené hodnoty pre blízke galaxie (d < 100 Mly): Andromeda teraz zobrazuje lookback ≈ 2,5 Myr a comoving ≈ 2,5 Mly (predtým 14 Myr / 15 Mly, odvodené z z); z = −0,001 (posun do modra), nie +0,001. Polohy na osi používajú rovnaké hodnoty.
- Označenie typu v rumunčine: „Spirală galaxie“ namiesto „SPIRALĂ GALAXY“.
- Popisky osi majú obrys; záhlavie a widget darov už na 360 px neprekrývajú ovládacie prvky. axe-core = 0 porušení (vrátane `region`).
- Rekordy červeného posunu zostávajú „k dátumu katalógu (máj 2026)“; webové vyhľadávanie z 11.10.2026 nenašlo spektroskopický rekord novší ako MoM-z14 (z = 14,44), katalóg však nebol systematicky znovu skontrolovaný.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikácia v poďakovaniach uvádza aj Centrul StrING.

## Audit

Audit: 2026-10-10; 2. kolo: 2026-10-11 — z citácie odstránené pole „DOI“ s fiktívnou hodnotou (skutočné DOI neexistuje); preformulované tvrdenie „satirické a vzdelávacie“ / „všetky údaje sú správne“ (príručka RO+EN a README). Viewport a kontrast opravené v 1. kole. 3. kolo (2026-10-11): pominuteľné tvrdenia („absolútny/aktuálny rekord“, „NOVINKA“, „najbližšia/najvzdialenejšia“) preformulované ako „k dátumu katalógu (máj 2026)“, so zdrojom (Naidu et al. 2025 pre MoM-z14; arXiv 2603.15841 pre EGS-z11-R0). Rekordy môžu byť po tomto dátume prekonané.

## Zhrnutie v angličtine

1D mapa pozorovateľného vesmíru v jedinom súbore: 112 galaxií na jednej radiálnej osi, prepínateľná medzi časom spätného pohľadu, pohybovou vzdialenosťou, červeným posunom a škálovým faktorom, s logaritmickým histogramom hustoty, vyhľadávaním, sprevádzanou prehliadkou, kvízom s 10 otázkami, rozhraním v 8 jazykoch a zdieľateľnými trvalými odkazmi. Nastavenia sa ukladajú do localStorage; v kóde sa nenašli žiadne externé požiadavky. Licencia MIT.
