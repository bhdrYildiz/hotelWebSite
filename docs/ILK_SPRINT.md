# Yıldız Hotel Cappadocia — İlk SEO ve rezervasyon sprinti

**Tarih:** 24 Kasım 2026  
**Sprint kimliği:** SEO-RES-01  
**Amaç:** Organik arama, Google Haritalar ve yapay zekâ destekli aramalardan gelen uygun ziyaretçilerin doğru konaklama bilgisine ulaşmasını; telefon, WhatsApp ve rezervasyon yolunu kolayca bulmasını ve sonuçların doğru ölçülmesini sağlamak.  
**Kapsam:** Önce kanıt ve içerik brief'i, ardından görev bazlı uygulama. Bu belge plan teslimidir; site kodu, dış hesap veya canlı yayın değişikliği değildir.

## Başlangıç kanıtı ve sınırları

- [Rapor analizi](./RAPOR_ANALIZI.md), 23 Ağustos–22 Kasım 2026 GSC verisinde 305 tıklama, 29.123 gösterim; blog detaylarında 162, oda detaylarında toplam 1 tıklama bildiriyor. Bu, oda sayfalarının görünürlük/arama niyeti uyumunu öncelemeyi destekler; tek başına indeks sorunu veya neden göstermez.
- Aynı rapordaki GA4 dışa aktarımlarında 26 Ağustos–23 Kasım 2026 için 599 oturum ve 84 önemli etkinlik var. Önemli etkinliklerin /contact ve /about sayfalarındaki dağılımı, 84 rezervasyon veya lead kanıtı değildir; event adları ve tetikleyicileri doğrulanmalı.
- GSC ve GA4 dönemleri, ölçüleri ve kapsamı farklıdır; birbirine eşitlenmemelidir. Haritalar performansı, URL bazında indeksleme nedenleri ve doğrulanmış rezervasyon/gelir bu raporlarda yok.
- Kaynak kodu bu sprint planı hazırlanırken yeniden incelendi: App Router sayfalarında metadata ve canonical örnekleri, `LodgingBusiness` JSON-LD, doğrudan GA4 gtag ve dinamik sitemap mevcut. /en rotası bu incelemede bulunmadı. Sitemap'teki çoğu `lastmod` her istekte günün tarihini alıyor. Bu bulgular, canlı sitede aynı davranışın yayınlandığını kanıtlamaz.
- Gezi yazılarının içeriği `app/data/blogPosts.ts` içinde tutuluyor; iki öncelikli yazının içeriğinde `/rooms` veya `/reservation` hedeflerine doğrudan iç bağlantı bulunmadı. Kod incelemesi canlı HTTP, render edilmiş sayfa, Google indeks durumu veya gerçek kullanıcı akışı testi değildir.
- Kaynaklar ve kararlar: [GELISTIRME_PLANI.md](./GELISTIRME_PLANI.md), [TEKNIK_ON_INCELEME.md](./TEKNIK_ON_INCELEME.md), [OLCUM_PLANI.md](./OLCUM_PLANI.md), [VERI_VE_KARAR_LISTESI.md](./VERI_VE_KARAR_LISTESI.md). Teknik ön inceleme `43b994115aafc7be331f03b78034c2a1198cf4ae` commit'ine dayanıyor; mevcut çalışma ağacının o commit'le aynı olduğu varsayılmamalı.

## Öncelik sırası

1. Konaklama sorguları ve mevcut oda URL'lerinin kanıta dayalı denetimi; oda sayfalarının ve rezervasyona geçişin iyileştirme brief'i.
2. Telefon, WhatsApp, rezervasyon tıklaması ile doğrulanmış lead/rezervasyonun ayrılması ve ölçüm tabanının netleştirilmesi.
3. Trafik alan iki gezi rehberinden ilgili oda ve rezervasyona yararlı, ölçülebilir geçiş.
4. Gerçek çevirilerle İngilizce URL mimarisi ve uluslararası SEO.
5. Yerel profil, işletme bilgisi, otel sağlayıcı bağlantısı ve AI aramalarında doğru/alıntılanabilir tesis bilgisinin doğrulanması.

Fiyat düzenlemesi ve entegrasyonu sonraki aşamadır; bu işleri bekletmez. On fiziksel odanın üçü online satılmadığı için webdeki yedi oda bu sprintin bilinçli kapsamıdır; yeni oda ekleme görevi yoktur. Statik fiyat veya doğrulanmamış özellik/vaat üretilmeyecektir.

## Sprint görevleri

### H19 — Konaklama sorgusu → sayfa eşleştirmesi ve URL denetimi

- **Öncelik:** P0
- **Sorumlu:** SEO; Frontend teknik inceleme ve uygulama için destek verir.
- **Dayanak:** GSC'de blog detayları 162, oda detayları 1 tıklama almış; rapordaki sorgu ve sayfa tabloları birbirine bağlanmış değil. Kodda `/rooms` ve oda detayları için metadata/canonical örnekleri var; bunların varlığı indekslenme veya sorgu uyumunu kanıtlamıyor.
- **Yapılacak iş:** GSC'de mevcut izinli sorgu-sayfa raporunu URL düzeyinde eşleştir; 7 mevcut oda URL'si, oda listesi ve `/reservation` için canlı status, robots/indexability, canonical, title, H1, sitemap ve iç bağlantıları kaydet. GSC URL Inspection/indeksleme nedenlerini sayfa bazında incele. Mevcut adresleri koruyarak sayfa brief'i hazırla. İlk hipotez kümeleri: Ürgüp otel, Ürgüp jakuzili oda, Kapadokya özel havuzlu oda, Ürgüp balayı konaklama; İngilizce eşleri H10 kapsamında. Hacim/zorluk veya sıralama tahmini yazma.
- **Bağımlılık:** GSC/Search Console erişimi veya kişisel veri içermeyen dışa aktarım; URL'ler için canlı HTTP testi. Erişim yoksa kod incelemesi olarak işaretle ve gerekli erişim/dışa aktarımı iste.
- **Tamamlanma koşulu:** Her hedef URL için gözlem ve kaynak kaydedilmiş; sorgu→sayfa eşleşmesi kanıtla ayrılmış; indekslenmeme teşhisi yalnızca URL bazında GSC kanıtıyla yapılmış; her sayfaya benzersiz içerik/başlık/iç bağlantı brief'i verilmiş; kopya hedef sayfa önerilmemiş.

### H06 — GA4 önemli etkinlikleri ve doğrudan talep ölçümünü doğrulama

- **Öncelik:** P0
- **Sorumlu:** SEO ölçüm denetimi; Frontend kod/etiket incelemesi ve test; Reseliva/işletme hesap teyidi.
- **Dayanak:** GA4'te 84 önemli etkinlik /contact (62) ve /about (22) satırlarında; rezervasyon sayfası için önemli etkinlik 0. Kod incelemesinde GA4 gtag var, özel dönüşüm event'i bulunmadı; GTM varlığı doğrulanmış değil.
- **Yapılacak iş:** Mevcut GA4 akış kimliği, otomatik `page_view`, önemli etkinlik adları/tetikleyicileri, consent, etiket tekrarları ve SPA geçişlerini doğrula; mevcut kurulumu denetlemeden silme/değiştirme. Arayüzdeki CTA'ları niyet türüne göre haritala: `phone_click`, `whatsapp_click`, `reservation_cta_click`, gerçek dış Reseliva tıklaması. İsim, telefon, e-posta, WhatsApp mesajı veya rezervasyon kişisel verisini event parametresine koyma. Reseliva iframe'ini ebeveyn sayfadan okuyabildiğini varsayma. Sağlayıcı onaylı teyit ve tekil işlem kimliği yoksa `purchase` kurma.
- **Bağımlılık:** GA4 DebugView/ayar erişimi veya event adlarını içeren dışa aktarım; Reseliva ölçüm ve rapor yeteneğinin sağlayıcı/işletme teyidi.
- **Tamamlanma koşulu:** Her mevcut ve önerilen event için ad, gerçek tetikleyici, parametre ve “niyet / kabul edilmiş lead / teyitli satış” ayrımı belgeli; testte SPA `page_view` ve CTA event'leri çift gönderilmiyor; başarısız form lead sayılmıyor; satın alma yalnızca kanıtlanabilir işlem varsa raporlanıyor. Erişim yokluğu açıkça kaydedilmiş.

### H20 — Gezi rehberlerinden oda ve rezervasyona bağlamlı geçiş

- **Öncelik:** P1
- **Sorumlu:** Pazarlama içerik taslağı; Frontend uygular; SEO iç bağlantı ve ölçüm kontrolü.
- **Dayanak:** GSC'de “Kapadokya gezilecek yerler” 78, “Kapadokya'da yapılacak aktiviteler” 71 tıklama almış. Kod içeriği `app/data/blogPosts.ts` içinde; bu iki yazı içinde doğrudan oda/rezervasyon URL'sine bağlantı bulunmadı.
- **Yapılacak iş:** Önce `/blog/kapadokya-gezilecek-yerler` ve `/blog/kapadokyada-yapilacak-aktiviteler` için kısa, faydaya dayalı konaklama/Ürgüp konum bölümü ve uygun oda kategorisi/rezervasyon CTA'sı taslağı hazırla. Oda seçimine gerçekten uyan hedefe bağla; bütün CTA'ları ana sayfaya yönlendirme. İçeriği reklam metniyle doldurma, oda özelliği veya ulaşım iddiası uydurma.
- **Bağımlılık:** H19'un hedef URL brief'i; konum/oda iddialarında işletme doğrulaması.
- **Tamamlanma koşulu:** İki yazıda bağlamlı, mobilde erişilebilir oda ve rezervasyon bağlantıları yayında; doğru sayfaya gidiyor; her CTA konumu event planında tanımlı ve tıklama başarı/satış olarak raporlanmıyor. Metin doğruluğu pazarlama ve işletme tarafından onaylı.

### H09/H10 — İngilizce ilk faz, URL ve uluslararası SEO

- **Öncelik:** P1
- **Sorumlu:** H09 Pazarlama (çeviri/metin) ve SEO (eş sayfa haritası); H10 Frontend (route/metadata/dil seçici); SEO son kontrol.
- **Dayanak:** Mevcut uygulama incelemesinde `/en` route'u bulunmadı ve kök HTML `lang="tr"`; işletme yabancı turistleri hedef kitle olarak belirledi. GSC'de dış ülke tıklamaları az; ülke milliyet/dil anlamına gelmez ve tek başına ülke hedeflemesi değildir.
- **Yapılacak iş:** Önce ana sayfa, odalar, yedi yayımlanmış oda detayı, about, contact ve reservation için `/en` eşdeğerlerini ve çeviri brief'ini hazırla. Her gerçek çeviri kendi URL'sini canonical göstermeli; TR/EN çiftleri karşılıklı `hreflang="tr"` / `hreflang="en"` içermeli. Dil değiştirici eşdeğer sayfaya gitmeli. Türkçe mevcut URL'lerini değiştirme. `x-default` yalnızca gerçekten dil seçen nötr bir giriş sayfası/uygun yönlendirme davranışı varsa tanımlansın; otomatik olarak TR veya tüm EN sayfaları Türkçe canonical'e bağlanmasın. Henüz yayımlanmamış çeviri sitemap/hreflang'e eklenmesin.
- **Bağımlılık:** Pazarlama onaylı özgün İngilizce metin; oda/politika/olanak iddialarının doğrulanması; Reseliva'nın EN arayüzü ayrıca teyit edilir.
- **Tamamlanma koşulu:** Her yayımlanan TR/EN eşleşmesi için URL tablosu; doğru `html lang`, self-canonical, karşılıklı hreflang, dil değiştirici, 200 yanıt, sitemap ve iç bağlantı doğrulaması; gerçek olmayan “cave room”, ısıtmalı havuz/manzara/fiyat/iptal iddiası yok.

### H08 — Oda sayfaları, metadata, yapılandırılmış veri ve sitemap doğruluğu

- **Öncelik:** P1
- **Sorumlu:** SEO gereksinim ve doğrulama; Frontend uygulama; işletme tesis verisi teyidi.
- **Dayanak:** Oda/listing sayfalarında title, canonical ve robots metadata'sı var; `app/layout.tsx` içinde `LodgingBusiness` schema'sı var. Ana sayfada Metadata API ile `next/head` birlikte kullanılıyor. Sitemap route'u statik ve oda/tur URL'lerinde her isteğin gününü `lastmod` olarak veriyor.
- **Yapılacak iş:** H19 sayfa brief'lerini uygula: oda kategorisi ve oda farklarını tutarlı anlat; başlık/H1/description ve CTA'yı gerçek kullanıcı niyetine göre düzenle. Gerçek içerik güncelleme tarihi yoksa `lastmod` uydurmak yerine çıkar; sabit değişiklik sıklığı/tarih göndermeyi görev kapsamında düzelt. Canlı sitemap'teki URL, status, canonical ve indexability'yi kontrol et. Yapılandırılmış veride işletme adı, telefon, adres, pin, oda/olanak bilgilerini tek doğrulanmış kaynaktan besle; lokasyon için mevcut schema koordinatı ile önceki incelemede görülen harita pini uyuşmazlığını kaynağından doğrula. Sahte `AggregateRating`, `Offer`, yıldız/puan veya fiyat üretme.
- **Bağımlılık:** H19 sayfa brief'i; H03 işletme konum/iletişim teyidi; gerçek içerik tarihi.
- **Tamamlanma koşulu:** Üretim veya test URL'lerinde yanıt/canonical/robots/sitemap eşleşmesi kayıtlı; `lastmod` yalnız gerçek değişikliği gösteriyor veya yok; schema ile sayfa içeriği aynı doğrulanmış veri kaynağına dayanıyor; ana sayfada render edilen başlık/meta tek ve tutarlı.

### H03/H13 — Yerel profil, harita pini ve işletme varlığı tutarlılığı

- **Öncelik:** P1
- **Sorumlu:** SEO denetim ve öneri; işletme profili sahibi profil/tesis bilgilerini teyit eder; Frontend site/schema düzeltmesini uygular.
- **Dayanak:** Haritalar/Google İşletme Profili performans raporu bu pakette yok. Ön teknik incelemede schema koordinatıyla kullanıcı tarafından paylaşılan harita pini arasında fark not edilmiş; mevcut schema'da telefon/adres/koordinat tanımlı. Farkın doğru kaynak koordinatı hangisi olduğunu kanıtlamaz.
- **Yapılacak iş:** Google İşletme Profili'nde gerçek işletme adı ve uygun otel kategorisi, pin/adres/telefon/site, otel için desteklenen özellikler, oda/fotoğraf doğruluğu, yorum yanıtları ve doğrudan rezervasyon bağlantısını denetle. İsim alanına anahtar kelime ekleme; yorum, puan veya sıralama uydurma; yorum karşılığı teşvik/olumlu yorum seçimi önerme. Profil raporu yoksa sayısal yerel performans iddiası kurma. NAP ve konum verisini site/schema ile aynı onaylı kaynağa bağla.
- **Bağımlılık:** İşletme/Profil sahibi erişimi ya da kişisel veri içermeyen profil ekran çıktısı; resmi harita pini teyidi.
- **Tamamlanma koşulu:** Profil denetim tablosu her alan için gözlem/kanıt/karar içeriyor; gerçek ad, pin, adres, telefon, URL tutarlı; yalnız otele özgü desteklenen alanlar kullanılmış; site ve schema'da değişiklik varsa SEO doğrulamış. Erişim yoksa görev dış profil performansı için “bekliyor” olarak raporlanmış.

### H14 — Reseliva ve Google ücretsiz otel bağlantısı teyidi

- **Öncelik:** P1
- **Sorumlu:** SEO koordinasyon; işletme/Reseliva sağlayıcı teyidi; Frontend yalnız onaylı entegrasyonu uygular.
- **Dayanak:** Site kodunda Reseliva widget'ı mevcut. Rezervasyon URL'sinde Google `fbl` parametresi olma ihtimali, Hotel Center bağlantısının veya fiyat/müsaitlik aktarımının aktif olduğuna kanıt değildir.
- **Yapılacak iş:** Sağlayıcı/işletmeden tesis eşleşmesi, Hotel Center/ücretsiz rezervasyon bağlantısı durumu, fiyat ve müsaitlik beslemesi, para birimi, kullanılan alan adları, EN widget ve ölçüm/teyit event desteğini doğrulat. Gizli bilgi veya şifre isteme; rapor/ekran çıktısında misafir kişisel verisini alma. Fiyat güncelleme/entegrasyonu sonraki fazda kalır.
- **Bağımlılık:** Tesis sahibi ve Reseliva sağlayıcı yanıtı.
- **Tamamlanma koşulu:** Bağlantının aktif/pasif/bilinmiyor durumu ve kanıt kaydedilmiş; örnek tarihlerde tesis/para birimi/fiyat/müsaitlik tutarlılığı teyit edilmiş veya eksik alanlar yazılmış; parametreden hareketle bağlantı var sonucu çıkarılmamış.

### H12 — Mobil oda → iletişim/rezervasyon akışının kullanılabilirliği

- **Öncelik:** P1
- **Sorumlu:** Frontend; SEO kritik giriş noktalarını ve akışları kontrol eder.
- **Dayanak:** GSC raporunda tıklamaların %66,9'u mobil cihazlardan. Kodda üst menü ve oda/rezervasyon CTA'ları var; canlı cihaz testi bu plan hazırlanırken yapılmadı. Kaynakta `CallToActionBanner` üzerindeki “REZERVASYON” bağlantısı `/contact`'a gidiyor; iletişim sayfasında maskelenmiş WhatsApp hedefi ve farklı bileşenlerde tutarsız WhatsApp hedefleri görülüyor.
- **Yapılacak iş:** En az 360px genişlikte oda detayından telefon, WhatsApp ve Reseliva/rezervasyon seçeneklerine erişimi; bağlantıların doğru hedefini; menü/dil seçici/tema ile çakışmayı ve widget hata/yedek bağlantı davranışını test et. Telefon araması veya WhatsApp mesajı gönderildi şeklinde sonuç varsayma. UX tema gereksinimini erişilebilir, mevcut temayla uyumlu olarak ele al; sıralama artışı vaat etme.
- **Bağımlılık:** H19 CTA/sayfa brief'i; H06 event isimleri; onaylı telefon/WhatsApp hedefi ve sağlayıcı fallback bağlantısı.
- **Tamamlanma koşulu:** 360px ve masaüstü tarayıcıda temel akışlar taşmasız ve klavyeyle kullanılabilir; doğru tel/WhatsApp/rezervasyon hedefleri açılıyor; hata durumunda kullanıcıya görünür alternatif var; test sonucu ve cihaz/tarayıcı kaydı teslim edilmiş.

## Google, Haritalar ve AI aramaları için ortak kalite ölçütleri

- **Google organik:** URL bazında indeks/canonical/sitemap kontrolü; oda niyetine özgü benzersiz, taranabilir içerik; rehber → uygun oda → rezervasyon iç bağlantısı. Başlık tek başına veya anahtar kelime eklemek çözüm sayılmaz.
- **Google Haritalar:** Gerçek profil/konum ve iletişim tutarlılığı; güncel ve gerçek oda/tesis fotoğrafları; doğru kategori ve yalnızca otel için desteklenen alanlar; doğrulanmış rezervasyon bağlantısı. Profil performans verisi olmadan etki/sıra iddiası yok.
- **AI destekli arama (GEO):** Otelin adı, Ürgüp konumu, gerçek oda farkları, telefon/rezervasyon yolu ve politikalar tüm resmi yüzeylerde tutarlı ve sayfada erişilebilir metin olarak sunulsun. Oda ve konum sorularına açık, kaynaklanabilir cevaplar üret; yalnız doğrulanmış özellikleri kullan. Yapılandırılmış veri sayfa içeriğiyle aynı gerçeği temsil etsin. AI bot erişimi veya belirli bir yanıtta görünme garantisi verilmez; mevcut GA4 AI Assistant kanalı belirli bir platformu veya alıntılanmayı kanıtlamaz. Referral/atıf ve nitelikli talep, erişilebilen raporlarla ayrı izlenir.

## Sprint teslim sırası ve kapanış

1. SEO H19 brief'i ve H06 mevcut ölçüm denetimi teslim eder.
2. Pazarlama, H20 rehber metinlerini ve H09 İngilizce sayfa metinlerini doğrulanmış bilgilerle teslim eder.
3. Frontend görevleri H20, H10, H08 ve H12'yi ayrı, incelenebilir değişiklikler olarak uygular; kod değişiklikleri bu belge görevinin kapsamında değildir.
4. SEO; üretim/önizleme URL'lerinde status, indexability, canonical, hreflang, sitemap, schema ve iç bağlantıları doğrular. Ölçüm testleri izin/ortam koşullarıyla kaydedilir.
5. H03/H13 ve H14 dış hesap/sağlayıcı işleri erişim yoksa bekleyen karar olarak raporlanır; bu durum diğer işleri durdurmaz.

**Sprint çıkış kriteri:** Oda URL'leri için kanıtlı sorun/brief; rehberlerden ilgili oda ve rezervasyona ölçülebilir bağlantı; EN URL ve metadata eşlemesi; telefon/WhatsApp/rezervasyon niyeti ile teyitli işlemin ayrıldığı ölçüm sözleşmesi; Haritalar ve AI aramaları için doğrulanmış veri kaynağı/eksik listesi. SEO performans artışı, belirli indekslenme süresi, rezervasyon sayısı veya sıralama garantisi değildir.

**Açık kararlar:** Harita pininin teyitli koordinatı; onaylı telefon ve WhatsApp hedefleri; oda kapasiteleri/özellik ayrıntıları; GA4 event tanımları ve izin davranışı; Reseliva EN ve dönüşüm desteği; profil/Hotel Center erişimi. Şifre, OTP, misafir kişisel verisi veya reklam harcaması istenmiyor.
