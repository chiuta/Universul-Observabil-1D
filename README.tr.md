# Observable Universe 1D · The Cosmic Ray™

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tamamen çevrimdışı

Arayüz dilleri: **Romence, İngilizce, Fransızca, İtalyanca, İspanyolca, Portekizce (PT), Almanca, Macarca**

Gözlemlenebilir evrenin 1B haritası: tek bir radyal eksene yansıtılmış 112 galaksi.

**Canlı uygulama:** https://chiuta.github.io/Universul-Observabil-1D/

![Ekran görüntüsü](screenshot.en.png)

## Nedir

112 galaksiyi mesafeye göre tek bir eksen üzerine yerleştiren, tek bir HTML dosyasında (v1.3.1) bir görselleştirme; evrenin "en dürüst" izdüşümü: açısal bozulma yok, ancak aynı yönde bulunan galaksiler aynı noktada üst üste biniyor. 2B ve 3B sürümlerin eşlikçisi olan 1B sürümdür. Veriler Planck 2018 ΛCDM kozmolojisini kullanır (H₀ = 67,4 km/s/Mpc); uygulama kendini "eğitsel" olarak tanımlar ve bazı metinlerde ironik bir ton taşır (bilimsel bir yayın değildir); değerler, Credits bölümündeki kaynaklara göre yuvarlanmış veya yaklaşıktır. Arayüz 8 dillidir (RO, EN, FR, IT, ES, PT, DE, HU); sayfa tarayıcı diliyle, yoksa İngilizce ile açılır.

**Diller:** tüm metin (kılavuz, 8 duraklı rehberli tur, seçenekleri ve açıklamalarıyla sınav, 112 galaksinin açıklamaları) 8 dilde mevcuttur; yalnızca özel adlar, atıf yapılan kaynaklar ve dışa aktarma biçimleri olduğu gibi bırakılmıştır. Çeviriler otomatiktir; özellikle astronomi terminolojisi için anadil konuşuru tarafından gözden geçirilmesi önerilir.

## Özellikler

- Dört eksen modu: geriye bakış süresi (lookback time), eş-hareketli mesafe (comoving distance), kırmızıya kayma (z) ve ölçek çarpanı (a = 1/(1+z)).
- Galaksi yoğunluğunun logaritmik histogramı.
- Eksende yakınlaştırma, üzerine gelince açılan ipucu, bir galaksiye tıklayınca açılan ayrıntı paneli.
- **Veri tablosu** (📊 veya `D` tuşu): mevcut H₀ ile hesaplanmış mesafe, z, geriye bakış ve eş-hareketli değerleriyle tüm 112 galaksi; sıralanabilir sütunlar, ada/türe göre filtre, CSV dışa aktarma (`observable-universe-1d-h0-<H₀>.csv`). Aynı zamanda haritanın erişilebilir alternatifidir (ekran okuyucular, klavye ile gezinme).
- **Işık yolculuğu** (💡 veya `J` tuşu, v2.0): bir foton eksen boyunca yola çıkar; ya bir galaksiden bize, yolculuğun zaman çizelgesiyle (yayılma anındaki Evren yaşı, yolculuk süresi, öz ve eş-hareketli mesafe, aradaki Dünya olayları) ya da bizden, bugünden geleceğe doğru kozmik olay ufkuna kadar (sabit karanlık enerjili ΛCDM'de ≈16,5 Gly eş-hareketli). Galaksi panelindeki “💡 YOLCULUK” düğmesi doğrudan açar; veri tablosunda artık “2D ↗” bağlantıları da vardır.
- Galaksi arama (🔍), rehberli tur (🚀), puanlı 10 soruluk kozmik sınav (🧩), Giriş, Gezinme, Eksen modları, Neden 1B?, Terimler, Sınırlar, Değişiklik günlüğü, Credits bölümlerini içeren kılavuz (📖).
- Dil seçici ve görünümü sıfırlamak için ⌂.
- "SHARE" görünüm durumunu URL parçasında (`#s=`) taşıyan kalıcı bir bağlantı oluşturur; "COPY" metni panoya kopyalar.
- Sayfada beyan edilen erişilebilirlik: `prefers-reduced-motion` ayarına uyar, renk körlüğü modu, klavye ile gezinme.

## Kullanım kılavuzu

1. Sayfayı açın; harita başlığından eksen modunu seçin (geriye bakış süresi, eş-hareketli mesafe, kırmızıya kayma, ölçek çarpanı) — `M` tuşu bunlar arasında döner.
2. Gezinme: yakınlaştırmak için fare tekerleği veya `+` / `-`, bir galaksiden diğerine geçmek için sol/sağ oklar, ayrıntılar için bir galaksiye tıklayın.
3. Arama: 🔍 düğmesine, `/` tuşuna veya `Ctrl/Cmd+K` tuşlarına basın; yukarı/aşağı oklar sonucu seçer, `Enter` onaylar.
4. Tuşlar: `G` (kılavuz), `T` (tur), `Q` (sınav), `D` (veri tablosu), `L` (dil), `Esc` (panelleri kapat).
5. Bir galaksinin panelinde bağlantı için "SHARE", metin için "COPY" düğmesine basın.
6. ⌂ düğmesi görünümü sıfırlar.

## Gizlilik ve ağ

- Yerel: tercihler `localStorage` içinde tutulur (anahtar `universul-observabil-1d.prefs`). Paylaşım bağlantısı durumu yalnızca URL içinde saklar.
- Ağ: hiçbir `fetch` çağrısı, harici betik veya yazı tipi bulamadım; galaksi verileri dosyanın içindedir. Destek ve atıf bağlantıları (alexio.tf, Buy Me a Coffee) yalnızca tıklarsanız açılır.
- Kılavuzda atıflar bölümü veri kaynakları olarak şunları listeler: Planck 2018, NASA/IPAC NED, SIMBAD, JWST/JADES ve Naidu et al. 2025. Çalışma sırasında sorgulanmazlar.

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; internet olmadan çalışır.

## Lisans

MIT — LICENSE dosyasına bakın

## Serideki katalog boyutları (2.0.1)

- **Sayılar.** Hub: 112 kayıt (1B kataloğunun aynı kopyası). 1B: 112. 2B: 112 (111 galaksi + CMB ufku; bazı metinler 111 der). 3B: 118 (açıklamalarda "115'ten fazla"). Sayılar, bir sayım hatasından değil, kataloglar ayrı olduğu için farklıdır.
- **Birleştirilmedi.** 3B'nin farklı bir yapıda kendi kataloğu vardır (RA saat cinsinden, başka adlar ve yazımlar), bu nedenle adları 1B/2B ile yalnızca kısmen örtüşür. Tek bir ortak dosyada birleştirme yapılmadı: her uygulama ortak bir derleme adımı olmayan tek bir çevrimdışı dosyadır ve birleştirme, üç uygulamadaki verileri burada doğrulama imkânı olmadan değiştirirdi. Yazar için işaretlendi.
- **1B ↔ 2B çelişkisi (2026-10-28'de çözüldü; kaynaklar ve formüller hub'ın `docs/DISCREPANTE.md` dosyasında).** 8 mesafe (NGC 1132, IC 310, 3C 48, Abell 370, CL 0024+1654, SDSS J1004+4112, IC 4296, Abell 1689) artık her iki uygulamada tek bir kurala uyar: d = lb = lookback(z), Mly cinsinden, düz ΛCDM Planck 2018 (H₀ = 67,4, Ωm = 0,315), z en az 2 kaynakla doğrulanmış; 2B, 1B değerlerini benimsedi (330, 270, 4150, 4200, 4400, 10050, 180, 2330). Andromeda'nın (M31) kırmızıya kayması her ikisinde −0,001'dir (M31 maviye kaymıştır, −301 km/s). "Perseus (BCG IC 310)" etiketi "IC 310 (Perseus)" oldu: IC 310 kümenin en parlak galaksisi değildir (o, ayrı bir kayıt olan NGC 1275'tir).

## JWST rekorları yeniden doğrulandı (27.10.2026)

- **MoM-z14:** z = 14,44, hâlâ spektroskopik olarak doğrulanmış en uzak galaksi (Naidu et al., arXiv:2505.11263; Open Journal of Astrophysics'te yayımlandı, Oca. 2026).
- **JADES-GS-z14-0:** NIRSpec z = 14,32 (+0,08/−0,20) (Carniani et al. 2024, Nature); ALMA [OIII] 88 µm z = 14,1793 ± 0,0007 (Schouws et al. 2025, arXiv:2409.20549), bununla tutarlı. Katalog NIRSpec değerini korur; ALMA değeri açıklamada belirtilmiştir.
- **PAN-z14-1:** z = 13,53 (+0,05/−0,06), JWST/NIRSpec (Donnan et al., arXiv:2601.11515, Oca. 2026): uzaklıkta dördüncü, rekor değil. Kataloğa eklenmedi (koordinatları doğrulanmadı), yalnızca MoM-z14 notunda anıldı.

## 8 dilde JWST notları ve tutarsızlıklar (2.1.0)

- 27 Eki 2026'da yeniden kontrol edilen JWST notları (JADES-GS-z14-0 için ALMA [OIII] 88 µm, z = 14,1793; MoM-z14 notunda PAN-z14-1) artık fr/it/es/pt/de/hu dillerinde de **metinde işaretlenmiş makine çevirileri** olarak mevcuttur; çeviri anahtarları değiştirilmedi (`tests/jwst-notes.test.mjs`).
- 2B ile tutarsızlıklar (8 mesafe, Andromeda'nın z işareti) üretilmiş bir tabloda: [`docs/DISCREPANTE.md`](docs/DISCREPANTE.md). **Hiçbir değer seçilmedi** (NED/SIMBAD oturumda erişilemezdi); 1B değerleri, kataloğun kendi z değerinden hesaplanan geriye bakışla uyuşur ki bu bir **kaynak değildir**.
- Katalogları tek bir ortak dosyada birleştirme: yapılmadı (çelişen değerler arasında seçim yapmayı gerektirirdi).

## Geçmiş / Değişiklik günlüğü

### 2.1.2 — 2026-10-28
- Katalog mesafeleri z ve kaynaklarla uyumlu hale getirildi (gözden geçirme 4): 3C 273 2.440→2.050, Mrk 421 397→430, 3C 279 5.800→5.470, PKS 2155-304 1.400→1.550, TON 618 10.400→10.840, MACS J0025 5.200→5.810, NGC 1277 220→240 Mly (z 0,0169). "RXCJ0232 (Pandora)" iki kümeyi karıştırıyordu: artık "Abell 2744 (Pandora)" (RA 3,59°, Dec −30,4°, z 0,308, 3.620 Mly; çeviri anahtarları yeniden adlandırıldı). Stephan's Quintet, NGC 4874 ve Arp 220 kontrol edildi ve değiştirilmedi; NGC 1275 çözümsüz kalıyor (tek kaynak). Ayrıntılar ve URL'ler: `docs/DISCREPANTE.md`.


### 2.1.1 — 2026-10-28
- "Perseus (BCG IC 310)" etiketi → "IC 310 (Perseus)" (IC 310 BCG değildir; çeviri anahtarları tüm dillerde yeniden adlandırıldı); 1B mesafeleri kaynaklarla doğrulandı (`docs/DISCREPANTE.md`); `tests/catalog.test.mjs` ve `tests/blueshift.test.mjs` testleri.


### 2.1.0 — 2026-10-27
- JWST notları 6 dile makine çevirisiyle çevrildi; `docs/DISCREPANTE.md`.


### 2.0.0 — 2026-10-26
- Işık yolculuğu (eksen üzerinde foton, her iki yönde) ve veri tablosunda 2B haritaya bağlantı sütunu.

### 1.3.10 — 2026-10-23
- Sağlamlık: `localStorage` içindeki bozuk tercihler (ör. `null`) başlatmayı bozmak yerine yok sayılır; başlıkta, Kılavuz'da ve öz-testte gösterilen sürüm yeniden gerçek sürümdür.

### 1.3.9 — 2026-10-23
- fff-kit 1.2.0: tercih anahtarı artık `universul-observabil-1d.prefs`; eski `uv1d_prefs_v1` başlangıçta, ayrıca eski bir .fff.json yedeği içe aktarıldıktan sonra da otomatik olarak taşınır. "Bağlantıyı kopyala / ayrıntıları kopyala" yedeği artık yerel tarayıcı istemini değil, erişilebilir bir iletişim kutusunu kullanır.

### 1.3.6 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu; dokunma hedefleri/metin düzeltildi

### 1.3.5 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama saldırısı (clickjacking) koruması.

### 1.3.4 — 2026-10-22
- Erişilebilirlik: sayfada artık tam olarak bir H1 var (başlık çubuğu) ve galaksi arama alanının ekran okuyucular tarafından duyurulan bir adı var (8 dil).
- Mobil: sıfırlama düğmesi ve Hubble sabiti kaydırıcısı daha büyük dokunma hedeflerine sahip.
- Ayrıntı çekmecesi kapalıyken klavyeden ve ekran okuyuculardan gizlenir (artık ekran dışı içerik yok).

- **1.3.3 — 2026-10-22:** veri tablosu filtre alanı (yer tutucu ve erişilebilirlik etiketi) artık yalnızca tablo açıldıktan sonra değil, baştan çevrilmiş durumda.
- 1.3.2 — 2026-10-22: galaksilerin ve nesnelerin yerelleştirilmiş adları 8 dilin hepsinde (Samanyolu, Pinwheel, Whirlpool vb. artık Romence kalmıyor); sayfa başlığı ve meta açıklamalar arayüz dilini izler.

- 1.3.1 — 2026-10-19: kılavuz, rehberli tur, sınav (12 soru türünün tümü, seçenekler ve açıklamalar) ve 112 galaksi açıklaması fr, it, es, pt, de, hu dillerine çevrildi; uzun metinlerin "ro/en'de kaldığı" ifadesi kaldırıldı.
- 1.2.0 — 2026-10-19: galaksi panelinde "🗺️ 2D HARİTA ↗" düğmesi (aynı galaksi, geçerli dil); `#s=` kalıcı bağlantısı `gn` korumasını kabul eder.

- 1.1.0 — 2026-10-14: Yedekleme ve veri etiketleme (fff-kit).

- 1.0.4 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir.

v1.0.3 (11 Ekim 2026):
- Düzeltildi: `Esc` sınavı kapatmıyordu (artık kapatıyor; sınav klavyeyle de oynanabilir: `1`–`4`, Tab + Enter, odak doğru taşınıyor); veri tablosu ve ayrıntı paneli kaydırıcı hareket ettirildikten sonra eski H₀'ı koruyordu (artık anında güncelleniyor); RO modunda ayrıntı paneli açıklamayı İngilizce de gösteriyordu (artık tek dil, EN metni olmayan kayıtlar için RO yedeğiyle); "CMB · kozmolojik ufuk" çevrildi.
- Katalog mesafeleri v1.0.2'deki yöntemle z ile uyumlu hale getirildi: IC 4296 (130 → ≈ 180 Mly), 3C 48 (5.200 → ≈ 4.150 Mly), Abell 370 (5.900 → ≈ 4.200 Mly), CL 0024+1654 (5.500 → ≈ 4.400 Mly). Daha küçük sapmaları olan diğer kayıtlar (ör. 3C 273) katalog değerlerinde kalır.
- CSP karması yeniden hesaplandı; axe-core = 1280 ve 360 px'te 0 ihlal.

v1.0.2 (11 Ekim 2026):
- Yeni: CSV dışa aktarmalı sıralanabilir/filtrelenebilir veri tablosu ("Özellikler" bölümüne bakın).
- Katalog mesafeleri, tutarsız değerlere sahip dört kayıt için yayımlanmış kırmızıya kaymayla uyumlu hale getirildi: NGC 1132 (z = 0,0232: 1.020 → ≈ 330 Mly), Perseus / IC 310 (z = 0,0189: 780 → ≈ 270 Mly), Abell 1689 (z = 0,183: 7.200 → ≈ 2.330 Mly), SDSS J1004+4112 (z = 1,734: 7.000 → ≈ 10.050 Mly). Değerler, uygulamanın ΛCDM kozmolojisinde z için geriye bakış süresidir (H₀ = 67,4); z değerleri 11.10.2026'da doğrulandı (NGC 1132 ve Abell 1689 için Wikipedia, SDSS J1004+4112 için Inada et al. 2003). Diğer kayıtların (ör. Abell 370, 3C 48) mesafeleri z'deki geriye bakıştan %20–40 farklıdır, ancak geriye bakış ile eş-hareketli mesafe arasında kalır; bu yüzden değiştirilmedi.
- CSP: betiğe artık karma ile izin verilir (`script-src 'sha256-…'`), `'unsafe-inline'` olmadan; uygulamada satır içi işleyici yoktur.

v1.0.1 (11 Ekim 2026):
- Yakın galaksiler (d < 100 Mly) için doğru türetilmiş değerler: Andromeda artık geriye bakış ≈ 2,5 Myr ve eş-hareketli ≈ 2,5 Mly gösteriyor (önceden z'den türetilen 14 Myr / 15 Mly); z = −0,001 (maviye kayma), +0,001 değil. Eksendeki konumlar aynı değerleri kullanır.
- Romence tür etiketi: "SPIRALĂ GALAXY" yerine "Spirală galaxie".
- Eksen etiketlerinde dış çizgi var; başlık ve bağış bileşeni artık 360 px'te denetimleri örtmüyor. axe-core = 0 ihlal (`region` dahil).
- Kırmızıya kayma rekorları "katalog tarihi itibarıyla (Mayıs 2026)" olarak kalır; 11.10.2026'daki bir web araması MoM-z14'ten (z = 14,44) daha yeni bir spektroskopik rekor bulmadı, ancak katalog sistematik olarak yeniden kontrol edilmedi.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf. Uygulama, atıflarında Centrul StrING'i de anar.

## Denetim

Denetim: 2026-10-10; 2. tur: 2026-10-11 — alıntıdan sahte bir değere sahip "DOI" alanı kaldırıldı (gerçek bir DOI yoktur); "hicivli ve eğitsel" / "tüm veriler doğrudur" ifadesi yeniden düzenlendi (RO+EN kılavuz ve README). Viewport ve kontrast 1. turda düzeltildi. 3. tur (2026-10-11): geçici iddialar ("mutlak/güncel rekor", "YENİ", "en yakın/en uzak"), kaynağıyla birlikte (MoM-z14 için Naidu et al. 2025; EGS-z11-R0 için arXiv 2603.15841) "katalog tarihi itibarıyla (Mayıs 2026)" olarak yeniden ifade edildi. Rekorlar bu tarihten sonra aşılmış olabilir.

## English summary

Gözlemlenebilir evrenin tek dosyalık 1B haritası: tek bir radyal eksende 112 galaksi; geriye bakış süresi, eş-hareketli mesafe, kırmızıya kayma ve ölçek çarpanı arasında geçiş yapılabilir; logaritmik yoğunluk histogramı, arama, rehberli tur, 10 soruluk sınav, 8 dilli arayüz ve paylaşılabilir kalıcı bağlantılar içerir. Tercihler localStorage içinde tutulur; kodda harici istek bulunmadı. MIT lisansı.
