# Pozorovatelný vesmír 1D · Kosmický paprsek™

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.2.3 · **Poslední aktualizace:** 2026-11-22

**Stav:** stabilní · **Offline:** plně offline

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

1D mapa pozorovatelného vesmíru: 112 galaxií promítnutých na jedinou radiální osu.

**Živá aplikace:** https://chiuta.github.io/Universul-Observabil-1D/

![Screenshot](screenshot.en.png)

## Co to je

Vizualizace v jediném souboru HTML (v1.3.1), která umísťuje 112 galaxií na jednu osu podle vzdálenosti, „nejupřímnější“ projekce vesmíru: bez úhlového zkreslení, ale s galaxiemi ležícími ve stejném směru superponovanými do stejného bodu. Je to 1D verze, doplněk k verzím 2D a 3D. Data používají kosmologii Planck 2018 ΛCDM (H₀ = 67,4 km/s/Mpc); aplikace sama sebe popisuje jako „vzdělávací“, s ironickým tónem v některých textech (nejde o vědeckou publikaci); hodnoty jsou zaokrouhlené nebo přibližné, podle zdrojů uvedených v části Poděkování (Credits). Rozhraní má 8 jazyků (RO, EN, FR, IT, ES, PT, DE, HU); stránka se spouští v jazyce prohlížeče, jinak v angličtině.

**Jazyky:** všechny texty (průvodce, komentovaná prohlídka s 8 zastávkami, kvíz s možnostmi a vysvětleními, popisy 112 galaxií) jsou dostupné v 8 jazycích; beze změny zůstávají pouze vlastní jména, citované zdroje a exportní formáty. Překlady jsou automatické; doporučuje se kontrola rodilým mluvčím, zejména u astronomické terminologie.

## Funkce

- Čtyři režimy osy: zpětný čas (lookback time), komobilní vzdálenost, rudý posuv (z) a škálový faktor (a = 1/(1+z)).
- Logaritmický histogram hustoty galaxií.
- Zoom na ose, tooltip při najetí myší, panel s podrobnostmi po kliknutí na galaxii.
- **Datová tabulka** (📊 nebo klávesa `D`): všech 112 galaxií se vzdáleností, z, zpětným časem a komobilní vzdáleností vypočtenými s aktuálním H₀; třídění podle sloupců, filtr podle názvu/typu, export do CSV (`observable-universe-1d-h0-<H₀>.csv`). Je to také přístupná alternativa k mapě (čtečky obrazovky, ovládání klávesnicí).
- **Cesta světla** (💡 nebo klávesa `J`, v2.0): foton vyráží podél osy, buď z galaxie k nám s časovou osou cesty (stáří vesmíru v okamžiku emise, doba letu, vlastní a komobilní vzdálenost, události na Zemi mezitím), nebo od nás, dnes, do budoucnosti až ke kosmickému horizontu událostí (≈16,5 Gly komobilně v ΛCDM s konstantní temnou energií). Tlačítko „💡 JOURNEY“ v panelu galaxie jej otevře přímo; datová tabulka má nově také odkazy „2D ↗“.
- Vyhledávání galaxií (🔍), komentovaná prohlídka (🚀), kosmický kvíz s 10 otázkami a skóre (🧩), průvodce s částmi Úvod, Navigace, Režimy osy, Proč 1D?, Pojmy, Omezení, Seznam změn, Poděkování (📖).
- Volba jazyka a ⌂ pro obnovení zobrazení.
- „SHARE“ vytvoří trvalý odkaz se stavem zobrazení ve fragmentu URL (`#s=`); „COPY“ zkopíruje text do schránky.
- Přístupnost deklarovaná na stránce: respektuje `prefers-reduced-motion`, režim pro barvoslepé, ovládání klávesnicí.

## Návod k použití

1. Otevřete stránku; v záhlaví mapy vyberte režim osy (zpětný čas, komobilní vzdálenost, rudý posuv, škálový faktor) — klávesa `M` mezi nimi přepíná.
2. Navigace: kolečko myši nebo `+` / `-` pro zoom, šipky vlevo/vpravo pro přechod z jedné galaxie na druhou, kliknutím na galaxii zobrazíte podrobnosti.
3. Hledání: stiskněte 🔍, klávesu `/` nebo `Ctrl/Cmd+K`; šipkami nahoru/dolů vyberete výsledek, `Enter` jej potvrdí.
4. Klávesy `G` (průvodce), `T` (prohlídka), `Q` (kvíz), `D` (datová tabulka), `L` (jazyk), `Esc` (zavřít panely).
5. V panelu galaxie stiskněte „SHARE“ pro odkaz nebo „COPY“ pro text.
6. Tlačítko ⌂ obnoví zobrazení.

## Soukromí a síť

- Lokálně: předvolby se ukládají do `localStorage` (klíč `universul-observabil-1d.prefs`). Sdílený odkaz ukládá stav pouze v URL.
- Síť: nenašel jsem žádná volání `fetch` ani externí skripty či písma; data galaxií jsou součástí souboru. Odkazy na podporu a poděkování (alexio.tf, Buy Me a Coffee) se otevřou, jen pokud na ně kliknete.
- V průvodci uvádí sekce Poděkování jako zdroje dat: Planck 2018, NASA/IPAC NED, SIMBAD, JWST/JADES a Naidu et al. 2025. Za běhu se na ně nikdo nedotazuje.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; funguje bez internetu.

## Licence

MIT — viz soubor LICENSE

## Velikosti katalogů napříč sérií (2.0.1)

- **Počty.** Hub: 112 položek (kopie katalogu 1D, shodná). 1D: 112. 2D: 112 (111 galaxií + horizont CMB; některé texty uvádějí 111). 3D: 118 („přes 115“ v popisech). Čísla se liší, protože katalogy jsou oddělené, nikoli kvůli chybě v počítání.
- **Není sjednoceno.** 3D má vlastní katalog v jiné struktuře (RA v hodinách, jiná jména a pravopis), takže jeho jména se s 1D/2D shodují jen částečně. Sloučení do jednoho sdíleného souboru provedeno nebylo: každá aplikace je jediný offline soubor bez společného kroku sestavení a sloučení by změnilo data ve třech aplikacích bez možnosti je zde ověřit. Označeno pro autora.
- **Rozpor 1D ↔ 2D (vyřešen 2026-10-28; zdroje a vzorce v `docs/DISCREPANTE.md` hubu).** Osm vzdáleností (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) nyní v obou aplikacích sleduje jednu konvenci: d = lb = lookback(z), v Mly, plochá ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), se z potvrzeným alespoň 2 zdroji; 2D převzala hodnoty z 1D (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Rudý posuv Andromedy (M31) je v obou −0,001 (M31 je posunuta k modré, −301 km/s). Označení „Perseus (BCG IC 310)“ se změnilo na „IC 310 (Perseus)“: IC 310 není nejjasnější galaxie kupy (to je NGC 1275, samostatná položka).

## Rekordy JWST znovu ověřeny (27. 10. 2026)

- **MoM-z14:** z = 14,44, stále nejvzdálenější spektroskopicky potvrzená galaxie (Naidu et al., arXiv:2505.11263; publikováno v Open Journal of Astrophysics, leden 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), v souladu s tím. Katalog uchovává hodnotu z NIRSpec; hodnota z ALMA je uvedena v popisu.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, leden 2026): čtvrtá ve vzdálenosti, nikoli rekord. Do katalogu nepřidána (její souřadnice nebyly ověřeny), pouze zmíněna v poznámce k MoM-z14.

## Poznámky k JWST v 8 jazycích a rozpory (2.1.0)

- Poznámky k JWST znovu zkontrolované 27. října 2026 (ALMA [OIII] 88 µm pro JADES-GS-z14-0, z = 14,1793; PAN-z14-1 v poznámce k MoM-z14) nyní existují také v fr/it/es/pt/de/hu jako **strojové překlady označené v textu**; překladové klíče nebyly změněny (`tests/jwst-notes.test.mjs`).
- Rozpory vůči 2D (8 vzdáleností, znaménko z Andromedy) jsou ve vygenerované tabulce: [`docs/DISCREPANTE.md`](docs/DISCREPANTE.md). **Žádná hodnota nebyla zvolena** (NED/SIMBAD nebyly v relaci dostupné); hodnoty 1D odpovídají zpětnému času vypočtenému z vlastního z katalogu, což **není zdroj**.
- Sloučení katalogů do jednoho sdíleného souboru: neprovedeno (vyžadovalo by to výběr mezi si odporujícími hodnotami).

## Historie / Seznam změn

### 2.1.2 — 2026-10-28
- Vzdálenosti v katalogu sladěny se z a se zdroji (revize 4): 3C 273 2 440→2 050, Mrk 421 397→430, 3C 279 5 800→5 470, PKS 2155-304 1 400→1 550, TON 618 10 400→10 840, MACS J0025 5 200→5 810, NGC 1277 220→240 Mly (z 0,0169). „RXCJ0232 (Pandora)“ zaměňovala dvě kupy: nyní je to „Abell 2744 (Pandora)“ (RA 3,59°, Dec −30,4°, z 0,308, 3 620 Mly; překladové klíče přejmenovány). Stephanův kvintet, NGC 4874 a Arp 220 jsou zkontrolovány a beze změny; NGC 1275 zůstává nevyřešena (jediný zdroj). Podrobnosti a URL: `docs/DISCREPANTE.md`.


### 2.1.1 — 2026-10-28
- Označení „Perseus (BCG IC 310)“ → „IC 310 (Perseus)“ (IC 310 není BCG; překladové klíče přejmenovány ve všech jazycích); vzdálenosti 1D jsou potvrzeny zdroji (`docs/DISCREPANTE.md`); testy `tests/catalog.test.mjs` a `tests/blueshift.test.mjs`.


### 2.1.0 — 2026-10-27
- Poznámky k JWST strojově přeloženy do 6 jazyků; `docs/DISCREPANTE.md`.


### 2.0.0 — 2026-10-26
- Cesta světla (foton na ose, v obou směrech) a sloupec odkazů na mapu 2D v datové tabulce.

### 1.3.10 — 2026-10-23
- Robustnost: poškozené předvolby v `localStorage` (např. `null`) se ignorují, místo aby rozbily spuštění; verze zobrazená v titulku, v průvodci a v autotestu je opět skutečná.

### 1.3.9 — 2026-10-23
- fff-kit 1.2.0: klíč předvoleb je nyní `universul-observabil-1d.prefs`; starý `uv1d_prefs_v1` se při spuštění automaticky migruje, i po importu staré zálohy .fff.json. Záložní řešení „zkopírovat odkaz / zkopírovat podrobnosti“ již nepoužívá nativní výzvu prohlížeče, ale přístupný dialog.

### 1.3.6 — 2026-10-22
- fff-kit 1.1.4: dotykové cíle a minimální velikost textu; dotykové cíle/text opraveny

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu.

### 1.3.4 — 2026-10-22
- Přístupnost: stránka má nyní právě jeden H1 (záhlaví) a vyhledávací pole galaxií má název oznamovaný čtečkami obrazovky (8 jazyků).
- Mobil: tlačítko obnovení a posuvník Hubbleovy konstanty mají větší dotykové cíle.
- Zásuvka s podrobnostmi je ve stavu zavřeno skrytá před klávesnicí a čtečkami obrazovky (už žádný obsah mimo obrazovku).

- **1.3.3 — 2026-10-22:** pole filtru datové tabulky (zástupný text a štítek přístupnosti) je nyní přeloženo od začátku, nikoli až po otevření tabulky.
- 1.3.2 — 2026-10-22: lokalizovaná jména galaxií a objektů ve všech 8 jazycích (Mléčná dráha, Větrník, Vír atd. už nezůstávají v rumunštině); titulek stránky a meta popisy následují jazyk rozhraní.

- 1.3.1 — 2026-10-19: průvodce, komentovaná prohlídka, kvíz (všech 12 typů otázek, možnosti a vysvětlení) a 112 popisů galaxií přeloženo do fr, it, es, pt, de, hu; odstraněno tvrzení, že dlouhé texty „zůstávají v ro/en“.
- 1.2.0 — 2026-10-19: tlačítko „🗺️ 2D MAP ↗“ v panelu galaxie (táž galaxie, aktuální jazyk); permalink `#s=` přijímá ochranu `gn`.

- 1.1.0 — 2026-10-14: Záloha a označování dat (fff-kit).

- 1.0.4 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci.

v1.0.3 (11. října 2026):
- Opraveno: `Esc` nezavíral kvíz (nyní ano; kvíz lze hrát i z klávesnice: `1`–`4`, Tab + Enter, fokus správně přesunut); datová tabulka a panel podrobností po pohybu posuvníku držely staré H₀ (nyní se aktualizují okamžitě); v režimu RO panel podrobností zobrazoval popis i anglicky (nyní jen v jednom jazyce, s RO záložním textem pro položky bez EN textu); „CMB · kosmologický horizont“ přeloženo.
- Vzdálenosti v katalogu sladěny se z, stejnou metodou jako ve v1.0.2: IC 4296 (130 → ≈ 180 Mly), 3C 48 (5 200 → ≈ 4 150 Mly), Abell 370 (5 900 → ≈ 4 200 Mly), CL 0024+1654 (5 500 → ≈ 4 400 Mly). Ostatní položky s menšími odchylkami (např. 3C 273) zůstávají na hodnotách katalogu.
- Hash CSP přepočítán; axe-core = 0 porušení při 1280 a 360 px.

v1.0.2 (11. října 2026):
- Nové: datová tabulka s řazením/filtrováním a exportem do CSV (viz „Funkce“).
- Vzdálenosti v katalogu sladěny s publikovaným rudým posuvem u čtyř položek s nekonzistentními hodnotami: NGC 1132 (z = 0,0232: 1 020 → ≈ 330 Mly), Perseus / IC 310 (z = 0,0189: 780 → ≈ 270 Mly), Abell 1689 (z = 0,183: 7 200 → ≈ 2 330 Mly), SDSS J1004+4112 (z = 1,734: 7 000 → ≈ 10 050 Mly). Hodnoty jsou zpětný čas při z v kosmologii ΛCDM aplikace (H₀ = 67,4); hodnoty z byly potvrzeny 11. 10. 2026 (Wikipedie pro NGC 1132 a Abell 1689, Inada et al. 2003 pro SDSS J1004+4112). Ostatní položky (např. Abell 370, 3C 48) mají vzdálenosti, které se od zpětného času při z liší o 20–40 %, ale zůstávají mezi zpětným časem a komobilní vzdáleností, a proto nebyly změněny.
- CSP: skript je nyní povolen hashem (`script-src 'sha256-…'`), bez `'unsafe-inline'`; aplikace nemá žádné inline handlery.

v1.0.1 (11. října 2026):
- Správné odvozené hodnoty pro blízké galaxie (d < 100 Mly): Andromeda nyní ukazuje zpětný čas ≈ 2,5 Myr a komobilní vzdálenost ≈ 2,5 Mly (dříve 14 Myr / 15 Mly, odvozeno ze z); z = −0,001 (posuv k modré), nikoli +0,001. Pozice na ose používají stejné hodnoty.
- Označení typu v rumunštině: „Spirală galaxie“ místo „SPIRALĂ GALAXY“.
- Popisky os mají obrys; záhlaví a widget pro dary již nezakrývají ovládací prvky při 360 px. axe-core = 0 porušení (včetně `region`).
- Rekordy rudého posuvu zůstávají „k datu katalogu (květen 2026)“; webové hledání 11. 10. 2026 nenašlo žádný spektroskopický rekord novější než MoM-z14 (z = 14,44), ale katalog nebyl systematicky znovu zkontrolován.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikace v poděkování uvádí také Centrul StrING.

## Audit

Audit: 2026-10-10; kolo 2: 2026-10-11 — z citace odstraněno pole „DOI“ s fiktivní hodnotou (skutečný DOI neexistuje); přeformulováno tvrzení „satirické a vzdělávací“ / „všechna data jsou správná“ (průvodce RO+EN a README). Viewport a kontrast opraveny v kole 1. Kolo 3 (2026-10-11): pomíjivá tvrzení („absolutní/aktuální rekord“, „NOVÉ“, „nejbližší/nejvzdálenější“) přeformulována na „k datu katalogu (květen 2026)“, se zdrojem (Naidu et al. 2025 pro MoM-z14; arXiv 2603.15841 pro EGS-z11-R0). Rekordy mohou být po tomto datu překonány.

## Shrnutí v angličtině

1D mapa pozorovatelného vesmíru v jediném souboru: 112 galaxií na jedné radiální ose, přepínatelné mezi zpětným časem, komobilní vzdáleností, rudým posuvem a škálovým faktorem, s logaritmickým histogramem hustoty, vyhledáváním, komentovanou prohlídkou, kvízem s 10 otázkami, rozhraním v 8 jazycích a sdílitelnými permalinky. Předvolby se ukládají do localStorage; v kódu nebyly nalezeny žádné externí požadavky. Licence MIT.
