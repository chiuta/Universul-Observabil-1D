# Obserwowalny Wszechświat 1D · Promień Kosmiczny™

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.2.3 · **Ostatnia aktualizacja:** 2026-11-22

**Status:** stabilna · **Offline:** w pełni offline

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Mapa 1D obserwowalnego Wszechświata: 112 galaktyk zrzutowanych na jedną oś promieniową.

**Aplikacja online:** https://chiuta.github.io/Universul-Observabil-1D/

![Screenshot](screenshot.en.png)

## Czym jest

Wizualizacja w jednym pliku HTML (v1.3.1), która umieszcza 112 galaktyk na jednej osi według odległości — „najuczciwsza” projekcja Wszechświata: bez zniekształceń kątowych, ale z galaktykami leżącymi w tym samym kierunku nałożonymi w tym samym punkcie. To wersja 1D, towarzysząca wersjom 2D i 3D. Dane wykorzystują kosmologię Planck 2018 ΛCDM (H₀ = 67,4 km/s/Mpc); aplikacja sama określa się jako „edukacyjna”, z ironicznym tonem w niektórych tekstach (nie jest to publikacja naukowa); wartości są zaokrąglone lub przybliżone, zgodnie ze źródłami podanymi w Autorach i źródłach (Credits). Interfejs ma 8 języków (RO, EN, FR, IT, ES, PT, DE, HU); strona uruchamia się w języku przeglądarki, a w przeciwnym razie po angielsku.

**Języki:** cały tekst (przewodnik, wycieczka z przewodnikiem z 8 przystankami, quiz z opcjami i wyjaśnieniami, opisy 112 galaktyk) jest dostępny w 8 językach; bez zmian pozostają tylko nazwy własne, cytowane źródła i formaty eksportu. Tłumaczenia są automatyczne; zalecana jest weryfikacja przez native speakera, zwłaszcza pod kątem terminologii astronomicznej.

## Funkcje

- Cztery tryby osi: czas wsteczny (lookback time), odległość współporuszająca się (comoving), przesunięcie ku czerwieni (z) i czynnik skali (a = 1/(1+z)).
- Logarytmiczny histogram gęstości galaktyk.
- Powiększenie na osi, podpowiedź po najechaniu kursorem, panel szczegółów po kliknięciu galaktyki.
- **Tabela danych** (📊 lub klawisz `D`): wszystkie 112 galaktyk z odległością, z, czasem wstecznym i odległością comoving obliczonymi dla bieżącego H₀; sortowanie kolumn, filtr według nazwy/typu, eksport CSV (`observable-universe-1d-h0-<H₀>.csv`). Jest to także dostępna alternatywa dla mapy (czytniki ekranu, nawigacja klawiaturą).
- **Podróż światła** (💡 lub klawisz `J`, v2.0): foton rusza wzdłuż osi, albo z galaktyki do nas wraz z osią czasu podróży (wiek Wszechświata w chwili emisji, czas podróży, odległość właściwa i comoving, wydarzenia na Ziemi w międzyczasie), albo od nas, dziś, w przyszłość aż do kosmicznego horyzontu zdarzeń (≈16,5 Gly comoving w ΛCDM ze stałą ciemną energią). Przycisk „💡 JOURNEY” w panelu galaktyki otwiera ją bezpośrednio; tabela danych ma teraz także linki „2D ↗”.
- Wyszukiwarka galaktyk (🔍), wycieczka z przewodnikiem (🚀), kosmiczny quiz z 10 pytaniami i wynikiem (🧩), przewodnik z sekcjami Wstęp, Nawigacja, Tryby osi, Dlaczego 1D?, Pojęcia, Ograniczenia, Historia zmian, Autorzy i źródła (📖).
- Wybór języka i ⌂ do przywracania widoku.
- „SHARE” generuje stały link ze stanem widoku we fragmencie URL (`#s=`); „COPY” kopiuje tekst do schowka.
- Dostępność zadeklarowana na stronie: respektuje `prefers-reduced-motion`, tryb dla osób z daltonizmem, nawigację klawiaturą.

## Instrukcja obsługi

1. Otwórz stronę; wybierz tryb osi w nagłówku mapy (czas wsteczny, odległość comoving, przesunięcie ku czerwieni, czynnik skali) — klawisz `M` przełącza je cyklicznie.
2. Nawigacja: kółko myszy lub `+` / `-` do powiększania, strzałki w lewo/w prawo do przechodzenia między galaktykami, kliknięcie galaktyki pokazuje szczegóły.
3. Wyszukiwanie: naciśnij 🔍, klawisz `/` lub `Ctrl/Cmd+K`; strzałki w górę/w dół wybierają wynik, `Enter` go zatwierdza.
4. Klawisze `G` (przewodnik), `T` (wycieczka), `Q` (quiz), `D` (tabela danych), `L` (język), `Esc` (zamknięcie paneli).
5. W panelu galaktyki naciśnij „SHARE”, aby uzyskać link, lub „COPY”, aby skopiować tekst.
6. Przycisk ⌂ przywraca widok.

## Prywatność i sieć

- Lokalnie: preferencje są przechowywane w `localStorage` (klucz `universul-observabil-1d.prefs`). Link do udostępniania zapisuje stan wyłącznie w URL.
- Sieć: nie znalazłem wywołań `fetch` ani zewnętrznych skryptów czy czcionek; dane galaktyk są zawarte w pliku. Linki wsparcia i autorów (alexio.tf, Buy Me a Coffee) otwierają się tylko po kliknięciu.
- W przewodniku sekcja autorów i źródeł wymienia jako źródła danych: Planck 2018, NASA/IPAC NED, SIMBAD, JWST/JADES i Naidu et al. 2025. Nie są one odpytywane w czasie działania.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; działa bez internetu.

## Licencja

MIT — zobacz plik LICENSE

## Rozmiary katalogów w serii (2.0.1)

- **Liczby.** Hub: 112 wpisów (kopia katalogu 1D, identyczna). 1D: 112. 2D: 112 (111 galaktyk + horyzont CMB; niektóre teksty podają 111). 3D: 118 („ponad 115” w opisach). Liczby różnią się, ponieważ katalogi są oddzielne, a nie z powodu błędu w liczeniu.
- **Brak ujednolicenia.** 3D ma własny katalog o innej strukturze (RA w godzinach, inne nazwy i pisownie), więc jego nazwy tylko częściowo zgadzają się z 1D/2D. Nie scalono ich w jeden wspólny plik: każda aplikacja to pojedynczy plik offline bez wspólnego kroku budowania, a scalenie zmieniłoby dane w trzech aplikacjach bez możliwości ich tu zweryfikowania. Oznaczone dla autora.
- **Konflikt 1D ↔ 2D (rozwiązany 2026-10-28; źródła i wzory w `docs/DISCREPANTE.md` w hubie).** 8 odległości (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) stosuje teraz w obu aplikacjach jedną konwencję: d = lb = lookback(z), w Mly, płaskie ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), ze z potwierdzonym przez co najmniej 2 źródła; 2D przyjęło wartości z 1D (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Przesunięcie ku czerwieni Andromedy (M31) wynosi w obu −0,001 (M31 jest przesunięta ku niebieskiemu, −301 km/s). Etykieta „Perseus (BCG IC 310)” zmieniła się na „IC 310 (Perseus)”: IC 310 nie jest najjaśniejszą galaktyką gromady (jest nią NGC 1275, osobny wpis).

## Rekordy JWST sprawdzone ponownie (27.10.2026)

- **MoM-z14:** z = 14,44, nadal najodleglejsza galaktyka potwierdzona spektroskopowo (Naidu et al., arXiv:2505.11263; opublikowano w Open Journal of Astrophysics, styczeń 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), zgodne z tym. Katalog zachowuje wartość z NIRSpec; wartość z ALMA jest odnotowana w opisie.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, styczeń 2026): czwarta pod względem odległości, nie rekord. Nie dodano do katalogu (jej współrzędne nie zostały zweryfikowane), jedynie wspomniano w uwadze do MoM-z14.

## Uwagi o JWST w 8 językach i rozbieżności (2.1.0)

- Uwagi o JWST sprawdzone ponownie 27 października 2026 (ALMA [OIII] 88 µm dla JADES-GS-z14-0, z = 14,1793; PAN-z14-1 w uwadze do MoM-z14) istnieją teraz także w fr/it/es/pt/de/hu jako **tłumaczenia maszynowe oznaczone w tekście**; klucze tłumaczeń nie zostały zmienione (`tests/jwst-notes.test.mjs`).
- Rozbieżności względem 2D (8 odległości, znak z Andromedy) znajdują się w wygenerowanej tabeli: [`docs/DISCREPANTE.md`](docs/DISCREPANTE.md). **Nie wybrano żadnej wartości** (NED/SIMBAD były niedostępne w sesji); wartości 1D zgadzają się z czasem wstecznym obliczonym z własnego z katalogu, które **nie jest źródłem**.
- Scalenie katalogów w jeden wspólny plik: niewykonane (wymagałoby wyboru między sprzecznymi wartościami).

## Historia / Dziennik zmian

### 2.1.2 — 2026-10-28
- Odległości w katalogu dostosowane do z i do źródeł (przegląd 4): 3C 273 2 440→2 050, Mrk 421 397→430, 3C 279 5 800→5 470, PKS 2155-304 1 400→1 550, TON 618 10 400→10 840, MACS J0025 5 200→5 810, NGC 1277 220→240 Mly (z 0,0169). „RXCJ0232 (Pandora)” myliło dwie gromady: teraz to „Abell 2744 (Pandora)” (RA 3,59°, Dec −30,4°, z 0,308, 3 620 Mly; klucze tłumaczeń zmieniono). Kwintet Stephana, NGC 4874 i Arp 220 sprawdzone i bez zmian; NGC 1275 pozostaje nierozstrzygnięta (jedno źródło). Szczegóły i adresy URL: `docs/DISCREPANTE.md`.


### 2.1.1 — 2026-10-28
- Etykieta „Perseus (BCG IC 310)” → „IC 310 (Perseus)” (IC 310 nie jest BCG; klucze tłumaczeń zmieniono we wszystkich językach); odległości 1D potwierdzone źródłami (`docs/DISCREPANTE.md`); testy `tests/catalog.test.mjs` i `tests/blueshift.test.mjs`.


### 2.1.0 — 2026-10-27
- Uwagi o JWST przetłumaczone maszynowo na 6 języków; `docs/DISCREPANTE.md`.


### 2.0.0 — 2026-10-26
- Podróż światła (foton na osi, w obu kierunkach) i kolumna linków do mapy 2D w tabeli danych.

### 1.3.10 — 2026-10-23
- Odporność: uszkodzone preferencje w `localStorage` (np. `null`) są ignorowane zamiast psuć uruchomienie; wersja widoczna w tytule, w Przewodniku i w autoteście jest znów rzeczywista.

### 1.3.9 — 2026-10-23
- fff-kit 1.2.0: klucz preferencji to teraz `universul-observabil-1d.prefs`; stary `uv1d_prefs_v1` jest migrowany automatycznie przy uruchomieniu, także po zaimportowaniu starej kopii zapasowej .fff.json. Rozwiązanie awaryjne „kopiuj link / kopiuj szczegóły” nie używa już natywnego okna przeglądarki, lecz dostępnego okna dialogowego.

### 1.3.6 — 2026-10-22
- fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu; poprawiono cele dotykowe/tekst

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem.

### 1.3.4 — 2026-10-22
- Dostępność: strona ma teraz dokładnie jeden H1 (pasek tytułu), a pole wyszukiwania galaktyk ma nazwę odczytywaną przez czytniki ekranu (8 języków).
- Mobile: przycisk resetowania i suwak stałej Hubble’a mają większe cele dotykowe.
- Szuflada szczegółów jest ukryta przed klawiaturą i czytnikami ekranu, gdy jest zamknięta (koniec z treścią poza ekranem).

- **1.3.3 — 2026-10-22:** pole filtra tabeli danych (tekst zastępczy i etykieta dostępności) jest teraz tłumaczone od początku, a nie dopiero po otwarciu tabeli.
- 1.3.2 — 2026-10-22: zlokalizowane nazwy galaktyk i obiektów we wszystkich 8 językach (Droga Mleczna, Wiatraczek, Wir itd. nie pozostają już po rumuńsku); tytuł strony i opisy meta podążają za językiem interfejsu.

- 1.3.1 — 2026-10-19: przewodnik, wycieczka z przewodnikiem, quiz (wszystkie 12 typów pytań, opcje i wyjaśnienia) oraz 112 opisów galaktyk przetłumaczono na fr, it, es, pt, de, hu; usunięto stwierdzenie, że długie teksty „pozostają w ro/en”.
- 1.2.0 — 2026-10-19: przycisk „🗺️ 2D MAP ↗” w panelu galaktyki (ta sama galaktyka, bieżący język); permalink `#s=` akceptuje zabezpieczenie `gn`.

- 1.1.0 — 2026-10-14: Kopia zapasowa i oznaczanie danych (fff-kit).

- 1.0.4 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji.

v1.0.3 (11 października 2026):
- Naprawiono: `Esc` nie zamykał quizu (teraz zamyka; w quiz można też grać z klawiatury: `1`–`4`, Tab + Enter, fokus przenoszony prawidłowo); tabela danych i panel szczegółów zachowywały stare H₀ po przesunięciu suwaka (teraz aktualizują się natychmiast); w trybie RO panel szczegółów pokazywał też opis po angielsku (teraz tylko w jednym języku, z rezerwą RO dla wpisów bez tekstu EN); przetłumaczono „CMB · horyzont kosmologiczny”.
- Odległości w katalogu dostosowane do z, tą samą metodą co w v1.0.2: IC 4296 (130 → ≈ 180 Mly), 3C 48 (5 200 → ≈ 4 150 Mly), Abell 370 (5 900 → ≈ 4 200 Mly), CL 0024+1654 (5 500 → ≈ 4 400 Mly). Inne wpisy z mniejszymi odchyleniami (np. 3C 273) pozostają przy wartościach katalogowych.
- Przeliczono hash CSP; axe-core = 0 naruszeń przy 1280 i 360 px.

v1.0.2 (11 października 2026):
- Nowość: sortowalna/filtrowalna tabela danych z eksportem CSV (zob. „Funkcje”).
- Odległości w katalogu dostosowane do opublikowanego przesunięcia ku czerwieni dla czterech wpisów z niespójnymi wartościami: NGC 1132 (z = 0,0232: 1 020 → ≈ 330 Mly), Perseus / IC 310 (z = 0,0189: 780 → ≈ 270 Mly), Abell 1689 (z = 0,183: 7 200 → ≈ 2 330 Mly), SDSS J1004+4112 (z = 1,734: 7 000 → ≈ 10 050 Mly). Wartości to czas wsteczny dla z w kosmologii ΛCDM aplikacji (H₀ = 67,4); wartości z potwierdzono 11.10.2026 (Wikipedia dla NGC 1132 i Abell 1689, Inada et al. 2003 dla SDSS J1004+4112). Inne wpisy (np. Abell 370, 3C 48) mają odległości różniące się od czasu wstecznego dla z o 20–40%, ale mieszczą się między czasem wstecznym a odległością comoving, więc nie zostały zmienione.
- CSP: skrypt jest teraz dopuszczony przez hash (`script-src 'sha256-…'`), bez `'unsafe-inline'`; aplikacja nie ma obsługi zdarzeń inline.

v1.0.1 (11 października 2026):
- Poprawne wartości pochodne dla pobliskich galaktyk (d < 100 Mly): Andromeda pokazuje teraz czas wsteczny ≈ 2,5 Myr i comoving ≈ 2,5 Mly (wcześniej 14 Myr / 15 Mly, wyprowadzone ze z); z = −0,001 (przesunięcie ku niebieskiemu), a nie +0,001. Pozycje na osi używają tych samych wartości.
- Etykieta typu po rumuńsku: „Spirală galaxie” zamiast „SPIRALĂ GALAXY”.
- Etykiety osi mają obrys; nagłówek i widżet darowizn nie zasłaniają już kontrolek przy 360 px. axe-core = 0 naruszeń (łącznie z `region`).
- Rekordy przesunięcia ku czerwieni pozostają „na datę katalogu (maj 2026)”; wyszukiwanie w sieci 11.10.2026 nie znalazło rekordu spektroskopowego nowszego niż MoM-z14 (z = 14,44), ale katalog nie został systematycznie sprawdzony ponownie.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf. Aplikacja wymienia w podziękowaniach także Centrul StrING.

## Audyt

Audyt: 2026-10-10; runda 2: 2026-10-11 — z cytowania usunięto pole „DOI” z fikcyjną wartością (nie ma prawdziwego DOI); przeformułowano stwierdzenie „satyryczna i edukacyjna” / „wszystkie dane są poprawne” (przewodnik RO+EN i README). Viewport i kontrast poprawione w rundzie 1. Runda 3 (2026-10-11): twierdzenia nietrwałe („absolutny/aktualny rekord”, „NOWE”, „najbliższa/najdalsza”) przeformułowano na „na datę katalogu (maj 2026)”, ze wskazaniem źródła (Naidu et al. 2025 dla MoM-z14; arXiv 2603.15841 dla EGS-z11-R0). Rekordy mogą zostać pobite po tej dacie.

## Streszczenie po angielsku

Jednoplikowa mapa 1D obserwowalnego Wszechświata: 112 galaktyk na jednej osi promieniowej, z możliwością przełączania między czasem wstecznym, odległością comoving, przesunięciem ku czerwieni i czynnikiem skali, z logarytmicznym histogramem gęstości, wyszukiwarką, wycieczką z przewodnikiem, quizem z 10 pytaniami, interfejsem w 8 językach i udostępnialnymi permalinkami. Preferencje są przechowywane w localStorage; w kodzie nie znaleziono żadnych zewnętrznych żądań. Licencja MIT.
