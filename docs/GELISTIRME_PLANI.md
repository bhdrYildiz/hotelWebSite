# Yıldız Hotel Cappadocia — geliştirme ve büyüme planı

Sürüm 1.1 | 24 Kasım 2026 | Durum: kaynak kod, kullanıcı kararları ve GSC/GA4 raporlarıyla güncellendi.

## 1. Amaç ve başarı ölçütü

Otelin Ürgüp ve Kapadokya aramalarında ilgili misafirlere ulaşmasını, sitenin TR/EN kullanımını ve doğrudan rezervasyon verimini geliştirmek. Google Haritalar, organik web sonuçları ve Google otel fiyat/rezervasyon bağlantıları farklı yüzeylerdir; ayrı takip edilir. Reklam konumu organik sıralama değildir. Tek kelimede/her konumda birincilik taahhüdü verilmez.

Birincil iş sonuçları: teyitli doğrudan rezervasyon adedi, iptaller ayrıştırılarak gelir ve nitelikli talep. İkincil: marka dışı organik tıklama, hedef ülke trafiği, rezervasyon başlatma oranı, telefon/WhatsApp niyetleri. Çok event göndermek veya ziyaretçi sayısını yapay artırmak hedef değildir.

Başlangıç verileri docs/RAPOR_ANALIZI.md içinde: GSC 23 Ağustos–22 Kasım 2026, 305 tıklama/29.123 gösterim; GA4 26 Ağustos–23 Kasım, 599 oturum. Bloglar 162 Google tıklaması, oda detayları yalnızca 1 tıklama almış. Gerçek rezervasyon ve gelir atfı henüz bilinmiyor; büyüme hedefleri buna göre temkinli seçilir. Son 28 gün/önceki 28 gün ve sezon etkisi için mümkünse önceki yıl aynı dönem kıyaslanır. 10 odalı işletmede küçük örneklemlerin oynaklığı raporlanır.

## 2. Doğrulanmış kapsam ve açıklar

| Alan | Bilgi | Kaynak / durum |
|---|---|---|
| İşletme | Yıldız Hotel Cappadocia, Ürgüp/Nevşehir | İşletme sahibi; site |
| Envanter | 10 fiziksel oda; 4 jakuzili, 1 özel havuzlu, 5 standart | İşletme sahibi doğruladı: 3 oda online satılmıyor; 7 web kaydı bilinçli tercih |
| Kitle | Balayı çiftleri, aileler, yabancı turistler | İşletme sahibi |
| Teknoloji | Next.js App Router, TypeScript, Tailwind; Vercel | Kaynak kod; Vercel kullanıcı beyanı |
| Rezervasyon | Reseliva, WhatsApp, telefon | Kullanıcı; Reseliva bileşeni kodda mevcut |
| Dil | TR mevcut; EN eklenecek | Kullanıcı; kod incelemesi |
| Tema | Açık/koyu; sistem tercihi öneriliyor | Açık/koyu kullanıcı talebi; sistem öneri |
| Marka | Gönderilen yıldız simgeli lacivert/altın logo | Kullanıcının dosyası |
| Raporlar | GSC Excel ve iki GA4 CSV incelendi | docs/RAPOR_ANALIZI.md; hesap ayarları ve gerçek satış sonucu henüz okunmadı |
| Bütçe | Reklam bütçesi verilmedi | Reklam sadece taslak; bütçe kararı sonrası |

## 3. Uygulama ilkeleri

Önce konaklama niyetli görünürlük, rehberlerden oda/rezervasyona geçiş ve mevcut önemli etkinliklerin denetimi; ardından EN, mobil/tema ve büyüme denemeleri. Küçük bağlantı düzeltmeleri aynı akışta yapılır. Online satılmayan 3 oda ve fiyat kararı ana işleri durdurmaz. Mevcut iyi altyapıyı koru. Bütün siteyi yeniden yazma. Açık/koyu tema kullanıcı deneyimi işidir; doğrudan SEO sıralama artışı vaadiyle gerekçelendirilmez.

Mevcut TR adresleri korunur: /, /about, /rooms, /rooms/room-105 gibi detaylar, /tours, /gallery, /contact, /reservation, /blog. EN karşılıkları /en, /en/about, /en/rooms ve /en/rooms/room-105 gibi olur. İçerik kimlikleri ortak; sunulan metin, meta ve dil bilgisi yereldir. Türkçe URL'leri /tr altına taşıma ilk fazın parçası değildir.

Ajan görev dosyaları otomatik orkestrasyon kurmaz. Önce SEO brief'i, ardından Frontend uygulaması, sonra SEO doğrulaması; Pazarlama aynı planın doğrulanmış bilgileriyle içerik üretir. Eşzamanlı kod düzenlemesi yerine görev bazlı teslim kullanılır.

## 4. Görev listesi ve kabul koşulları

P0: ilk ele alınacak doğruluk/rezervasyon/ölçüm işleri. P1: çekirdek iyileştirmeler. P2: ölçüm sonrası büyüme. Süreler erişim ve kararların sağlanmasına bağlı öneridir.

| ID | Öncelik / sahip | İş | Bağımlılık | Tamamlanma koşulu |
|---|---|---|---|---|
| H01 | Tamam / SEO | GSC ve iki GA4 dışa aktarımının ilk analizi | Dosyalar alındı | docs/RAPOR_ANALIZI.md hazır; profil/gerçek satış ve event tanımı halen bekliyor |
| H02 | P0 / Frontend, SEO kontrol | Boş WhatsApp hedefi ve CTA tutarlılığı | Telefon teyidi | Tüm ilgili bağlantılar doğru numara/rezervasyon sayfasını açıyor; mobil kontrol var |
| H03 | P0 / SEO + işletme; Frontend uygular | Konum, telefon, adres tek kaynağı | Tesis pini teyidi | Schema, iletişim ve harita aynı onaylı tesisi gösteriyor |
| H04 | P2 / işletme + Frontend | Güncel olmayan statik fiyat ve para birimi | Kullanıcı erteledi; ana işlere bağımlılık değil | Sonraki aşamada öneri: canlı destek yoksa Müsaitliği ve Fiyatı Gör üzerinden Reseliva |
| H05 | Kapalı / kullanıcı kararı | 7 online oda kapsamı | Kullanıcı açıkladı | 3 oda online satılmıyor; 7 kayıt korunur, ek oda açma görevi yok |
| H06 | P0 / SEO, Frontend desteği | Mevcut 84 önemli etkinliğin tetikleyicileri ve ölçüm tabanı | Event adları/ayar doğrulaması görev sırasında | contact 62/about 22 açıklanmış; niyet ve gerçek sonuç ayrılmış; çift ölçüm yok |
| H07 | P1 / Frontend | Reseliva dayanıklılığı | Sağlayıcı yetenek teyidi | Mobilde çalışan akış, yüklenme/hata görünümü, desteklenmeyen widget için çalışan doğrudan link |
| H08 | P1 / SEO; Frontend uygular | Metadata, H1, schema ve sitemap düzeltmeleri | H03 ve canlı URL testi | Tek tutarlı title/description/canonical; gerçek lastmod; sitemap URL'leri 200 ve indexlenebilir |
| H09 | P1 / SEO + Pazarlama | TR/EN sayfa haritası ve İngilizce metinler | Mevcut 7 online oda, gerekli politika bilgileri | İlk fazdaki her sayfa için eksiksiz TR/EN içerik, meta ve eş URL tablosu |
| H10 | P1 / Frontend, SEO kontrol | /en altyapısı ve dil seçici | H09 | HTML'de EN içerik; html lang; karşılıklı hreflang; self canonical; eş sayfaya geçiş |
| H11 | P1 / Frontend | Açık/koyu/sistem tema ve logo | Logo varyantı gerekiyorsa işletme kararı | Kalıcı tercih, yenilemede tutarlı tema, kontrast, klavye kullanımı; logo okunur; fotoğraflar doğal |
| H12 | P1 / Frontend | Mobil rezervasyon ve performans | Ölçümler | 360/768/1440 px kritik akışlar geçiyor; taşma yok; önce/sonra ölçüm koşulları kayıtlı |
| H13 | P1 / SEO + işletme | İşletme Profili denetimi | Profil raporları/yetki | Gerçek isim, doğru pin/olanaklar, tutarlı iletişim; değişiklikler kanıtla kayıtlı |
| H14 | P1 / SEO + Reseliva | Google ücretsiz rezervasyon bağlantısı kontrolü | Sağlayıcı/hesap teyidi | Tesis eşleşmesi ve seçilen tarihte fiyat/müsaitlik/para birimi tutarlı; aktiflik teyidi |
| H15 | P1 / Pazarlama; SEO kontrol | Oda ve hedef kitle sayfa içerikleri | H09; mevcut 7 oda kapsamı | Benzersiz, gerçek, TR/EN metin; ilgili oda ve rezervasyon bağlantısı; iddialar onaylı |
| H16 | P2 / Pazarlama + SEO | 4 haftalık içerik ve yerel iş birliği planı | H01/H06 | Her içeriğin hedefi, varış sayfası, CTA ve ölçümü belli |
| H17 | P2 / Pazarlama | Bütçeli reklam taslağı | Bütçe + doğrulanmış dönüşüm | Ülke, dönem, bütçe sınırı ve durdurma kuralı tanımlı; kullanıcı istemeden harcama yok |
| H18 | P2 / SEO + Pazarlama | Haftalık iyileştirme raporu | H01/H06 | Gerçek sonuçlar, mevsimsellik, yapılan değişiklik ve bir sonraki hipotez kayıtlı |

### Rapora göre ek görevler

| ID | Sahip / öncelik | İş | Kabul koşulu |
|---|---|---|---|
| H19 | SEO / P0 | Jakuzili/Ürgüp konaklama sorguları ile mevcut sayfaları eşleştir | Sorgu-sayfa eşleşmesi doğrulanmış; oda URL indeks/canonical kontrolü; gereksiz kopya sayfa yok |
| H20 | Pazarlama + Frontend, SEO kontrol / P1 | İki güçlü rehberden oda ve rezervasyona bağlamlı geçiş | /blog/kapadokya-gezilecek-yerler ve /blog/kapadokyada-yapilacak-aktiviteler üzerinde uygun metin/CTA; ölçüm yerleşimi belirli |
| H21 | SEO + Pazarlama / P1 | Oda ve marka görünürlüğü için 28 günlük izleme | Mevcut başlangıç tablosu sabit; aynı dönem uzunluğu, sorgu/sayfa/ülke ayrımı; küçük örneklem belirtilmiş |

## 5. Sayfa ve içerik tasarımı

Ana sayfa: ilk ekranda otelin adı, Ürgüp konumu ve gerçek oda farkı; belirgin 'Müsaitliği Gör' çağrısı; oda kategorileri; kısa konum/ulaşım; doğrulanmış misafir deneyimi; rezervasyon bağlantısı. Örnek TR değer önerisi: 'Ürgüp merkezde, size uygun bir Kapadokya konaklaması.' Alt metinde jakuzili ve özel havuzlu seçeneklerin yalnızca belirli odalarda olduğu açık olsun.

Oda listesi: jakuzi, özel havuz, standart ve kapasite filtreleri. Filtrelerin indexlenebilir yeni URL üretmesi gerekiyorsa SEO önce canonical/noindex stratejisini belirlesin. Sonsuz düşük değerli filtre sayfası açılmasın.

Oda detayı: gerçek fotoğraflar, alan, azami kişi, yatak, ek yatak/çocuk koşulu, banyodaki veya oda içindeki jakuzi farkı, özel havuz kapsamı, dahil hizmetler, koşullar ve doğrudan rezervasyon. Aynı sabit fiyat farklı para birimlerinde gösterilmesin.

Hakkımızda: aile işletmesi geçmişi ve yenileme bilgisi teyitli anlatılsın. Ulaşım: otogar, merkez ve havaalanlarına gerçek rota; bütün Kapadokya gezilerini tek bir 10-15 dakika iddiasına indirmeden yer bazlı açıklama. Politikalar: giriş/çıkış, iptal ve çocuk koşulları tarife farklılıklarıyla tutarlı olsun.

EN ilk faz: ana sayfa, odalar, yayımlanmış oda detayları, about, contact, reservation. TR blogların tümü aynı anda çevrilmek zorunda değil. Yayınlanmayan çeviriye hreflang veya sitemap kaydı verilmesin. Oda adları doğal İngilizce olsun; doğrulanmadıkça 'cave hotel', 'heated pool', 'balloon view' kullanılmasın.

Yeni balayı sayfası yalnızca oda bilgisini kopyalamadan gerçek planlama sorularını yanıtlıyorsa açılsın. Aile sayfası azami kapasite teyidine bağlıdır. İngilizce yerel rehberler hedef ülkeler ve sorgu verileri geldikten sonra seçilsin.

## 6. Görsel ve tema gereksinimleri

Gönderilen logo temel varlıktır. Kaynak dosyası değiştirilmez. Tasarım tokenlarıyla lacivert/altın ve aydınlık nötr zeminler kullanılır; kesin renkler kaynak logodan uygulama sırasında ölçülür. Küçük mobil kullanımda slogan/yıl okunurluğu incelenir. Koyu zeminde mevcut lacivert yazı kayboluyorsa önce açık rozet/zemin seçeneği; gerekiyorsa onaylı açık renk logo varyantı değerlendirilir.

Açık/koyu/sistem seçimi erişilebilir bir düğme/menüyle sunulur; tercih hatırlanır. Tema, EN/TR ve mobil menü birbirinin önünü kapatmaz. Reseliva iframe temasını sağlayıcı desteği olmadan değiştirme sözü verilmez. Fotoğraflara ters renk veya oda ışığını yanlış yansıtan filtre uygulanmaz.

## 7. Ölçüm ve raporlama

Detaylı olay şeması docs/OLCUM_PLANI.md'de. Önce GA4 akışı, otomatik ölçüm ve varsa başka etiketler denetlenir. Özel click event'leri yalnızca tanımlanmış amaçla eklenir. Tag Manager zorunlu bir SEO aracı değildir; tercih edilirse tek etiket mimarisiyle geçilir.

Reseliva üzerindeki gerçek rezervasyon teyidi yoksa purchase ölçümü 'bekliyor' kalır. Cross-domain için iki tarafta aynı veri akışı/etiket ve sağlayıcı desteği gerekir. Linkte Google/fbl parametrelerinin bulunması tek başına Hotel Center veya atıf doğrulaması değildir.

Haftalık pano: organik tıklama/gösterim, marka dışı sorgular, hedef ülke ve mobil performans; oda -> rezervasyon akışı; tıklamalar ayrı, teyitli rezervasyonlar ayrı; iptal sonrası gelir ve doğrudan kanal payı. GTM'de daha çok tag olması KPI değildir.

## 8. Önerilen 90 günlük sıra

- Gün 1-7: H01 rapor analizi tamam. H06 mevcut ölçüm denetimi, H19 konaklama/oda SEO brief'i, H20 güçlü rehberlerden odaya geçiş taslağı. H02/H03 kısa düzeltmeleri araya alınır. H04 ertelenmiş, H05 kapalıdır; bunlar EN/tema işlerini bekletmez.
- Gün 8-21: H07-H12 ve H15/H20; temel teknik SEO, oda içerikleri, EN ve tema. Tek büyük değişiklik yerine incelenebilir parçalara ayır.
- Gün 22-30: H13-H15; profil ve sağlayıcı teyitleri, hedef kitle/oda metinleri. İngilizce ilk fazın kalite kontrolü.
- Gün 31-60: H16 ve gerekirse H17; ölçüme göre içerik ve bütçeli kampanya denemeleri. Teknik sorun çıkarsa büyümeden önce düzelt.
- Gün 61-90: H18; sorgu/sayfa/ülke ve rezervasyon sonuçlarına göre devam, revize veya durdur kararı. Organik sonuçların bu sürede belirli seviyeye ulaşacağı garanti edilmez.

## 9. Yayın ve doğrulama

Değişiklikler ayrı dal ve Vercel önizlemesiyle incelenir. Önizleme yanlışlıkla indekslenmez. Build/lint/TypeScript; telefon, WhatsApp ve Reseliva; TR/EN ve tema; URL/metadata/schema/sitemap; event tekilleştirme kontrol edilir. DNS veya mevcut TR URL'ler gereksiz değiştirilmez. Canlıya geçildiğinde temel akışlar ve ölçüm tekrar doğrulanır. Sorun halinde önceki çalışır dağıtıma dönüş yolu hazır tutulur. Bu belgeyi hazırlamak yayın işlemi değildir.

## 10. Kaynaklar ve güncellik

- Kaynak kod incelemesi: https://github.com/bhdrYildiz/hotelWebSite/tree/43b994115aafc7be331f03b78034c2a1198cf4ae
- İşletme hakkında: https://www.yildizhotelcappadocia.com/about
- Rezervasyon: https://www.yildizhotelcappadocia.com/reservation
- Google yerel sıralama: https://support.google.com/business/answer/7091
- Dil URL'leri: https://developers.google.com/search/docs/specialty/international/managing-multi-regional-sites
- hreflang: https://developers.google.com/search/docs/specialty/international/localized-versions
- Sitemap: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
- GA4 domainler arası ölçüm: https://support.google.com/analytics/answer/10071811
- GA4 önerilen event'ler: https://support.google.com/analytics/answer/9267735
- Otel fiyat/bağlantı kurulumu: https://support.google.com/hotelprices/answer/11946931
- Copilot ajanları: https://docs.github.com/en/copilot/how-tos/copilot-in-your-ide/use-copilot-agents/use-custom-agents?tool=vscode

Resmi kaynaklar 24 Kasım 2026'da incelendi. Uygulama sırasında araç/sağlayıcı yetenekleri ve belgeler yeniden doğrulanır. Öneriler işletme raporları geldikçe güncellenir.

## 11. Bu sürümün veri dayanağı
Üç raporun dönemleri, toplam uzlaştırmaları, sorgu fırsatları ve yorum sınırları docs/RAPOR_ANALIZI.md içinde. /reservation 132 görüntüleme ve 81 etkin kullanıcı almıştır; bu rezervasyon sayısı değildir. 84 önemli etkinliğin tamamı contact/about satırlarında; gelir raporu 0 fakat gerçek gelir bilinmiyor. GSC raporu Haritalar sıralaması hakkında ölçüm sağlamaz.
