# Observable Universe 1D · The Cosmic Ray™

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.3 · **Soñki yañartuv:** 2026-11-22

**Vaziyet:** sabit · **Oflayn:** tamamen oflayn

Interfeys tilleri: **romanca, inglizce, fransuzca, italyanca, ispanca, portugalca (PT), almanca, macarca**

Közetilir ülemniñ 1B haritası: bir radial okqa proyeksiya etilgen 112 galaktika.

**Canlı ilova:** https://chiuta.github.io/Universul-Observabil-1D/

![Ekran körünişi](screenshot.en.png)

## Bu nedir

Bir HTML dosyasında (v1.3.1) 112 galaktikanı mesafege köre bir okqa yerleştirgen körüntilev; ülemniñ "eñ doğru" proyeksiyası: açılıq burmalanuv yoqtır, amma bir yönde yatqan galaktikalar bir noqtada üst-üste çıqa. Bu 2B ve 3B nusqalarnıñ yoldaşı olğan 1B nusqadır. Malümatlar Planck 2018 ΛCDM kosmologiyasını qullana (H₀ = 67,4 km/s/Mpc); ilova özüni "maarif" dep tasvirley, bazı metinlerde ironik ton bar (ilmiy neşir degil); qıymetler Credits bölüminde körsetilgen membalarğa köre yuvarlaqlanğan yaki yaqınlaştırılğandır. Interfeys 8 tilli (RO, EN, FR, IT, ES, PT, DE, HU); saife brauzer tilinde, olmasa inglizcede açıla.

**Tiller:** bütün metin (rehber, 8 toqtavlı rehberli sayahat, cevap variantları ve añlatmalı viktorina, 112 galaktikanıñ tasvirleri) 8 tilde mevcut; yalıñız hususiy adlar, keltirilgen membalar ve eksport formatları olğanı kibi qaldırıldı. Tercimeler avtomatik; ana tili sahibiniñ közden keçirüvi tevsiye etile, ayrıca astronomiya terminologiyası içün.

## Imkânlar

- Tört ok rejimi: keriye baqış vaqtı (lookback time), birlikte-areketli mesafe (comoving distance), qırmızığa kayma (z) ve ölçek çarpanı (a = 1/(1+z)).
- Galaktika yoğunlığınıñ logaritmik histogramı.
- Okta yaqınlaştıruv, üstüne kelgende ipucu, galaktikağa çertkende tafsilât paneli.
- **Malümat cedveli** (📊 yaki `D` tuşı): cari H₀ ile esaplanğan mesafe, z, lookback ve comoving ile bütün 112 galaktika; tizilüvi mümkün sütunlar, ad/tür boyunca süzgeç, CSV eksport (`observable-universe-1d-h0-<H₀>.csv`). Bu, ayrıca, haritanıñ irişilir alternatividir (ekran oqıcılar, klaviatura ile gezinüv).
- **Yaruq seyahatı** (💡 yaki `J` tuşı, v2.0): foton ok boyunca yola çıqa; yaki galaktikadan bizge, seyahatnıñ zaman çizgisi ile (nurlanuv anında Ülemniñ yaşı, yol vaqtı, hususiy ve comoving mesafe, aradaki Yer vaqialarını), yaki bizden, bugün, kelecekke doğru kosmik ufuqqa qadar (daimiy qara enerjili ΛCDM'de ≈16,5 Gly comoving). Galaktika panelindeki “💡 SEYAHAT” düğmesi onı toğrudan açar; malümat cedvelinde endi “2D ↗” bağlantıları da bar.
- Galaktika qıdıruvı (🔍), rehberli sayahat (🚀), puanlı 10 suallik kosmik viktorina (🧩), Kirizüv, Gezinüv, Ok rejimleri, Niçün 1B?, Terminler, Çeklemeler, Deñişiklikler jurnalı, Credits bölümlerinden ibaret rehber (📖).
- Til saylayıcı ve körünüşni sıfırlamaq içün ⌂.
- "SHARE" körünüş vaziyetini URL parçasında (`#s=`) saqlağan daimiy bağlantı yaratır; "COPY" metnini panoğa köçüre.
- Saifede bildirilgen irişilirlik: `prefers-reduced-motion` ayarını hürmet eter, renk körlüğü rejimi, klaviatura ile gezinüv.

## Qullanıcı rehberi

1. Saifeni açıñız; harita başlığından ok rejimini saylañız (keriye baqış vaqtı, comoving mesafe, qırmızığa kayma, ölçek çarpanı) — `M` tuşı olar arasında deñiştire.
2. Gezinüv: yaqınlaştırmaq içün sıçqan tekerleği yaki `+` / `-`, bir galaktikadan digerine keçmek içün sol/oñ oqlar, tafsilât içün galaktikağa çertiñiz.
3. Qıdıruv: 🔍, `/` tuşı yaki `Ctrl/Cmd+K` basıñız; yuqarı/aşağı oqlar neticeni saylay, `Enter` tasdıqlay.
4. Tuşlar: `G` (rehber), `T` (sayahat), `Q` (viktorina), `D` (malümat cedveli), `L` (til), `Esc` (panellerni qapat).
5. Galaktika panelinde bağlantı içün "SHARE", metin içün "COPY" basıñız.
6. ⌂ düğmesi körünüşni sıfırlay.

## Mahremiyet ve şebeke

- Yerli: tercihler `localStorage` içinde saqlana (açar `universul-observabil-1d.prefs`). Paylaşuv bağlantısı vaziyetni yalıñız URL içinde saqlay.
- Şebeke: hiç bir `fetch` çağırışı, haricî skript yaki şrift tapmadım; galaktika malümatları dosyanıñ içindedir. Destek ve minnetdarlıq bağlantıları (alexio.tf, Buy Me a Coffee) yalıñız çertseñiz açıla.
- Rehberde minnetdarlıq bölümi malümat membaları olaraq şunları sıralay: Planck 2018, NASA/IPAC NED, SIMBAD, JWST/JADES ve Naidu et al. 2025. Işlev vaqtında sorğulanmaylar.

## Yerli / oflayn çalıştıruv

`index.html` dosyasını endiriñiz ve brauzerde açıñız; internetsiz çalışa.

## Lisenziya

MIT — LICENSE dosyasına baqıñız

## Serialardaki katalog büyüklikleri (2.0.1)

- **Sanlar.** Hub: 112 yazma (1B katalogınıñ ayni kopiyası). 1B: 112. 2B: 112 (111 galaktika + CMB ufuqı; bazı metinler 111 deyler). 3B: 118 (tasvirlerde "115'ten çoq"). Sanlar sayım hatasından degil, kataloglar ayrı olğanı içün farqlı.
- **Birleştirilmedi.** 3B'niñ başqa yapıda öz katalogı bar (RA saatte, başqa adlar ve yazılışlar), şunıñ içün adları 1B/2B ile yalıñız qısmen kelişe. Bir umumiy dosyağa birleştirüv yapılmadı: er ilova ortaq yığım adımı olmağan bir oflayn dosyadır ve birleştirüv üç ilovadaki malümatlarnı bunda tasdıqlamaq imkânsız deñiştirir edi. Müellif içün işaretlendi.
- **1B ↔ 2B ziddiyeti (2026-10-28 tarihında çözüldi; membalar ve formullar hubnıñ `docs/DISCREPANTE.md` dosyasında).** 8 mesafe (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) endi eki ilovada bir qaideni tutalar: d = lb = lookback(z), Mly olaraq, yassı ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), z eñ az 2 membağa köre tasdıqlanğan; 2B, 1B qıymetlerini qabul etti (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Andromedanıñ (M31) qırmızığa kaymasi ekisinde de −0,001 (M31 moravığa kayğan, −301 km/s). "Perseus (BCG IC 310)" yazması "IC 310 (Perseus)" oldı: IC 310 küme eñ parlaq galaktikası degil (o, ayrı yazma olğan NGC 1275'tir).

## JWST rekordları yañıdan tekşerildi (27.10.2026)

- **MoM-z14:** z = 14,44, alâ daa spektroskopik tasdıqlanğan eñ uzaq galaktika (Naidu et al., arXiv:2505.11263; Open Journal of Astrophysics'te neşir etildi, yan. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), oña uyğun. Katalog NIRSpec qıymetini saqlay; ALMA qıymeti tasvirde qayd etilgen.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, yan. 2026): uzaqlıqta dördünci, rekord degil. Kataloğa qoşulmadı (koordinatları tasdıqlanmadı), yalıñız MoM-z14 notasında zikir etildi.

## 8 tilde JWST notaları ve tafavutlar (2.1.0)

- 27 Oct 2026 tarihında yañıdan tekşerilgen JWST notaları (JADES-GS-z14-0 içün ALMA [OIII] 88 µm, z = 14,1793; MoM-z14 notasında PAN-z14-1) endi fr/it/es/pt/de/hu tillerinde de **metinde işaretlengen mashina tercimeleri** olaraq bar; tercime açarları deñiştirilmedi (`tests/jwst-notes.test.mjs`).
- 2B ile tafavutlar (8 mesafe, Andromeda z işaretı) yaratılğan cedvelde: [`docs/DISCREPANTE.md`](docs/DISCREPANTE.md). **Hiç bir qıymet saylanmadı** (NED/SIMBAD seansta irişilmezdi); 1B qıymetleri katalogtıñ öz z-inden esaplanğan keriye baqışqa tuş kele, bu ise **membağa degil**.
- Katalogları bir umumiy dosyağa birleştirüv: yapılmadı (ziddiyetli qıymetler arasında saylamaq lâzim olur edi).

## Tarih / Deñişiklikler jurnalı

### 2.1.2 — 2026-10-28
- Katalog mesafeleri z ve membalarğa köre tenkleştirildi (tekşerüv 4): 3C 273 2.440→2.050, Mrk 421 397→430, 3C 279 5.800→5.470, PKS 2155-304 1.400→1.550, TON 618 10.400→10.840, MACS J0025 5.200→5.810, NGC 1277 220→240 Mly (z 0,0169). "RXCJ0232 (Pandora)" eki kümeni qarıştıra edi: endi "Abell 2744 (Pandora)" (RA 3,59°, Dec −30,4°, z 0,308, 3.620 Mly; tercime açarları yañıdan adlandırıldı). Stephan's Quintet, NGC 4874 ve Arp 220 tekşerildi ve deñiştirilmedi; NGC 1275 çözülmegen qala (bir memba). Tafsilât ve URL'ler: `docs/DISCREPANTE.md`.


### 2.1.1 — 2026-10-28
- "Perseus (BCG IC 310)" yazması → "IC 310 (Perseus)" (IC 310 BCG degil; tercime açarları bütün tillerde yañıdan adlandırıldı); 1B mesafeleri membalar ile tasdıqlandı (`docs/DISCREPANTE.md`); `tests/catalog.test.mjs` ve `tests/blueshift.test.mjs` testleri.


### 2.1.0 — 2026-10-27
- JWST notaları 6 tilge mashina tercimesi ile tercime etildi; `docs/DISCREPANTE.md`.


### 2.0.0 — 2026-10-26
- Yaruq seyahatı (okta foton, eki yönde) ve malümat cedvelinde 2B haritağa bağlantı sütunı.

### 1.3.10 — 2026-10-23
- Berkilik: `localStorage` içindeki bozulğan tercihler (meselâ `null`) başlatuvnı bozmaq yerine ğayrı itibar etile; başlıqta, Rehberde ve öz-sınavda körsetilgen sürüm yañıdan aqiqiydir.

### 1.3.9 — 2026-10-23
- fff-kit 1.2.0: tercih açarı endi `universul-observabil-1d.prefs`; eski `uv1d_prefs_v1` başlanğıçta, ayrıca eski .fff.json yedegi ithal etilgennen soñ da avtomatik köçürile. "Bağlantını kopiyala / tafsilâtnı kopiyala" yedek yolu endi brauzerniñ yerli sorav penceresini degil, irişilir diyalognı qullana.

### 1.3.6 — 2026-10-22
- fff-kit 1.1.4: tutunuv nişanları ve eñ küçük metin ölçüsi; tutunuv nişanları/metin tüzetildi

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 tekrarlav, clickjacking'den qorçalav.

### 1.3.4 — 2026-10-22
- Irişilirlik: saifede endi tamamen bir H1 bar (başlıq çubuğı) ve galaktika qıdıruv sayası ekran oqıcılar tarafından ayttırılğan adqa saip.
- Mobil: sıfırlav düğmesi ve Hubble sabiti sürgüsi büyükräk tutunuv nişanlarına saip.
- Tafsilât çekmecesi yapıq ikende klaviaturadan ve ekran oqıcılardan gizlenä (ekran taşındaki mazmun yoq).

- **1.3.3 — 2026-10-22:** malümat cedveli süzgeç sayası (yer tutıcı ve irişilirlik etiketi) endi cedvel açılğanından soñ degil, başından tercime etilgen.
- 1.3.2 — 2026-10-22: galaktikalar ve obyektlerniñ yerlileştirilgen adları 8 tilniñ erkesinde (Samanyolu, Pinwheel, Whirlpool ve ilâh. endi romancada qalmay); saife başlığı ve meta tasvirler interfeys tilini ardınca bara.

- 1.3.1 — 2026-10-19: rehber, rehberli sayahat, viktorina (12 sual türüniñ ayrısı, variantlar ve añlatmalar) ve 112 galaktika tasviri fr, it, es, pt, de, hu tillerine tercime etildi; uzun metinlerniñ "ro/en'de qalğanı" tezi çıqarıldı.
- 1.2.0 — 2026-10-19: galaktika panelinde "🗺️ 2B HARİTA ↗" düğmesi (ayni galaktika, cari til); `#s=` daimiy bağlantısı `gn` qorçalavını qabul ete.

- 1.1.0 — 2026-10-14: Yedeklev ve malümat işaretlev (fff-kit).

- 1.0.4 — 2026-10-12: sürüm ve soñki yañartuv tarihı ilovada körsetile.

v1.0.3 (2026 senesi oktâbrniñ 11-i):
- Tüzetildi: `Esc` viktorinanı qapatmay edi (endi qapata; viktorina klaviaturadan da oynalıp olur: `1`–`4`, Tab + Enter, odaq doğru köçe); malümat cedveli ve tafsilât paneli sürgü oynatılğanından soñ eski H₀'nı saqlay edi (endi derhal yañarta); RO rejiminde tafsilât paneli tasvirni inglizce de köstere edi (endi bir til, EN metni olmağan yazmalar içün RO yedegi ile); "CMB · kosmologik ufuq" tercime etildi.
- Katalog mesafeleri v1.0.2'deki usul ile z ile tenkleştirildi: IC 4296 (130 → ≈ 180 Mly), 3C 48 (5.200 → ≈ 4.150 Mly), Abell 370 (5.900 → ≈ 4.200 Mly), CL 0024+1654 (5.500 → ≈ 4.400 Mly). Daa küçük farqlı diger yazmalar (meselâ 3C 273) katalog qıymetlerinde qala.
- CSP heşi yañıdan esaplandı; axe-core = 1280 ve 360 px'te 0 bozuv.

v1.0.2 (2026 senesi oktâbrniñ 11-i):
- Yañı: CSV eksportlı tizilüvi ve süzülüvi mümkün malümat cedveli ("Imkânlar" bölümine baqıñız).
- Katalog mesafeleri tutarsız qıymetli dört yazma içün neşir etilgen qırmızığa kayma ile tenkleştirildi: NGC 1132 (z = 0,0232: 1.020 → ≈ 330 Mly), Perseus / IC 310 (z = 0,0189: 780 → ≈ 270 Mly), Abell 1689 (z = 0,183: 7.200 → ≈ 2.330 Mly), SDSS J1004+4112 (z = 1,734: 7.000 → ≈ 10.050 Mly). Qıymetler ilovanıñ ΛCDM kosmologiyasında z içün keriye baqış vaqtıdır (H₀ = 67,4); z qıymetleri 11.10.2026'da tasdıqlandı (NGC 1132 ve Abell 1689 içün Vikipediya, SDSS J1004+4112 içün Inada et al. 2003). Diger yazmalarnıñ (meselâ Abell 370, 3C 48) mesafeleri z'deki keriye baqıştan %20–40 farqlana, amma keriye baqış ve comoving mesafe arasında qala; şunıñ içün deñiştirilmedi.
- CSP: skriptke endi heş ile izin berile (`script-src 'sha256-…'`), `'unsafe-inline'` olmadan; ilovada satır içi işleyiciler yoq.

v1.0.1 (2026 senesi oktâbrniñ 11-i):
- Yaqın galaktikalar (d < 100 Mly) içün doğru türetilgen qıymetler: Andromeda endi keriye baqış ≈ 2,5 Myr ve comoving ≈ 2,5 Mly köstere (evelce z'den türetilgen 14 Myr / 15 Mly); z = −0,001 (moravığa kayma), +0,001 degil. Okta mevkiler ayni qıymetlerni qullana.
- Romanca tür yazması: "SPIRALĂ GALAXY" yerine "Spirală galaxie".
- Ok yazmaları kontur ile; başlıq ve bağış vidjeti endi 360 px'te idare elementlerini örtmey. axe-core = 0 bozuv (`region` da dahil).
- Qırmızığa kayma rekordları "katalog tarihına köre (mayıs 2026)" olaraq qala; 11.10.2026'daki bir web qıdıruvı MoM-z14'ten (z = 14,44) yañı spektroskopik rekord tapmadı, amma katalog sistemli şekilde yañıdan tekşerilmedi.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, bağlantı: alexio@trom.tf. Ilova minnetdarlıqlarında Centrul StrING'ni de zikir ete.

## Denetleme

Denetleme: 2026-10-10; 2-nci devir: 2026-10-11 — iqtibastan hayalî qıymetli "DOI" saası çıqarıldı (aqiqiy DOI yoq); "satirik ve maarif" / "bütün malümatlar doğrudır" tezi yañıdan yazıldı (RO+EN rehber ve README). Viewport ve kontrast 1-nci devirde tüzetildi. 3-nci devir (2026-10-11): ötkünçi tezler ("mutleq/cari rekord", "YAÑI", "eñ yaqın/eñ uzaq") membası ile (MoM-z14 içün Naidu et al. 2025; EGS-z11-R0 içün arXiv 2603.15841) "katalog tarihına köre (mayıs 2026)" olaraq yañıdan yazıldı. Rekordlar bu tarihtan soñ aşılğan olabilir.

## English summary

Közetilir ülemniñ bir dosyalı 1B haritası: bir radial okta 112 galaktika, keriye baqış vaqtı, comoving mesafe, qırmızığa kayma ve ölçek çarpanı arasında deñiştirilebile; logaritmik yoğunlıq histogramı, qıdıruv, rehberli sayahat, 10 suallik viktorina, 8 tilli interfeys ve paylaşıla bilgen daimiy bağlantılar bar. Tercihler localStorage içinde saqlana; kodda haricî istekler tapılmadı. MIT lisenziyası.
