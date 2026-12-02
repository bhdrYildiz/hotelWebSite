# Ölçüm planı — Google, site ve Reseliva

24 Kasım 2026, sürüm 1.1. GSC ve iki GA4 dışa aktarımından başlangıç değerleri okundu; ayrıntı docs/RAPOR_ANALIZI.md içinde. Bu belge kurulumun tasarımıdır; hesapta uygulanmış ayar değildir.

## 1. Önce mevcut ölçümü doğrula

Kodda GA4 kimliği G-SFGQLN589J var. Kullanıcının bağlantısı GA4 mülk 497445651'e işaret ediyor; bu kimliğin o mülkteki doğru web veri akışına ait olup olmadığı akış ekranından teyit edilmeli. GA4 mülk numarası ile G- ölçüm kimliği aynı tür kimlik değildir. Kodda GTM- konteyner kurulumu bu taramada bulunmadı. gtag'nin googletagmanager.com üzerinden yüklenmesi tek başına GTM kurulumu değildir.

Önce mevcut otomatik page_view ve geliştirilmiş ölçüm davranışını, varsa Vercel/Reseliva/hesap tarafındaki diğer etiketleri kontrol et. Aynı event'i hem gtag hem GTM hem sağlayıcıyla tekrar gönderme. GTM kullanılacaksa mevcut gtag'yi planlı devret; GTM eklemek veya daha çok tag üretmek trafik yaratmaz.

Canlı/önizleme/test verilerini ayır. Çerez/izin davranışını ve gerekiyorsa Consent Mode düzenini mevcut hedef pazar ve izin yönetimiyle birlikte incele. İzin verilmeyen veri toplama gerçekleşmesin. Raporlarda izin ve reklam engelleyicilere bağlı eksik ölçüm olabileceğini açıkla.

## 2. Olay sözleşmesi

Aşağıdaki özel isimler proje kararıdır; Google'ın tamamı için zorunlu standart isimleri değildir. purchase, generate_lead ve view_item kullanılıyorsa Google'ın ilgili parametre sözleşmesine uyulur. İşletme sonucunu değil etkileşimi temsil eden olaylar birincil rezervasyon dönüşümü yapılmaz.

| Event | Tam tetikleyici | Parametreler | Sonuç / tekilleştirme |
|---|---|---|---|
| page_view | İlk açılış ve gerçek App Router sayfa geçişi | page_location, page_title; yerel dil analizde ayrıştırılır | Mevcut otomatik ölçüm yeterliyse manuel ekleme. Her gerçek görüntüleme bir kez. |
| view_item | Oda detayının görüntülenmesi | items: item_id, item_name, item_category; site_language | Aynı render/yeniden render için tekrar yok; mevcut oda kimliği ortak |
| reservation_cta_click | Site içindeki rezervasyon CTA'sına kullanıcı tıklaması | cta_location, room_id varsa, site_language | Niyet metriği; /reservation görüntülemesi veya satış değildir |
| booking_engine_open | Gerçek dış Reseliva linkine kullanıcı tıklaması | cta_location, room_id varsa, site_language, booking_provider | Widget görünmesi ya da script yüklenmesi için gönderilmez; yönlendirme niyeti |
| whatsapp_click | Gerçek WhatsApp bağlantısına tıklama | cta_location, room_id varsa, site_language | Mesaj gönderildiği veya lead olduğu varsayılmaz |
| phone_click | tel bağlantısına tıklama | cta_location, site_language | Aramanın bağlandığı veya rezervasyon olduğu varsayılmaz |
| generate_lead | İletişim/teklif formu sunucu tarafından başarıyla kabul edildi | lead_source, site_language; kişisel bilgi yok | Submit düğmesine basınca değil başarılı sonuçta; tekrar gönderimler kontrollü |
| purchase | Sağlayıcıdan doğrulanmış gerçek rezervasyon işlemi | transaction_id, value, currency, items | Yalnızca teyitli işlem; işlem kimliğiyle tekilleştirme. Destek yoksa kurulmaz |

cta_location değerleri kontrollü: header, mobile_menu, room_detail, home_banner, footer, floating_button, contact. site_language: tr/en. room_id: ortak oda veri kaynağından. Tanımsız room_id için yanlış oda kimliği üretme.

Telefon numarası, isim, e-posta, WhatsApp mesaj metni, form metni, kişisel rezervasyon verisi event parametresi veya URL olarak gönderilmez. page_location kişisel sorgu parametreleri taşıyorsa analitik gönderiminde temizlenir; sağlayıcının çalışmasını bozacak biçimde gerçek rezervasyon URL'si değiştirilmez. İşlem kimliği kişisel bilgi içermeyen sağlayıcı referansı olmalı.

Telefon/WhatsApp niyetleri yardımcı KPI olarak raporlanır. Key event olarak işaretlenecekler iş hedefiyle seçilir; reklamlarda birincil dönüşüm varsayılanı bütün tıklamalar değildir. Rezervasyon hedefli teklif verme, gerçek ve doğrulanmış sonuç ölçümüne dayanmalı.

## 3. Reseliva: sağlayıcıya bağlı çalışma

Mevcut widget başka alan adındaki içeriği gömüyor. Ebeveyn sayfa iframe içindeki işlemleri serbestçe okuyamaz. Sağlayıcı desteği doğrulanmadan iframe click dinleyicisiyle rezervasyon ölçüldüğünü iddia etme.

Reseliva'ya sorulacaklar:

1. Tesis hesabımızda aynı GA4 veri akışı/ölçüm kimliği kurulabiliyor mu? Onay/izin davranışı nasıl destekleniyor?
2. Domainler arası ölçüm ve _gl parametresi destekleniyor mu? Gerçek kullanılan booking domainleri hangileri?
3. Rezervasyon başlangıç ve başarı/teyit event'leri, işlem tutarı/para birimi ve tekil referans sağlanıyor mu?
4. Widget, dış rezervasyon sayfası ve ödeme dönüşlerinde ölçüm kapsamı aynı mı? postMessage desteği varsa belgelenmiş origin ve mesaj sözleşmesi nedir?
5. İngilizce widget/rezervasyon dili ve tarih/kişi/oda aktarımı nasıl destekleniyor?
6. Google ücretsiz rezervasyon bağlantısı aktif mi? Otel/profil eşleşmesi, fiyat/müsaitlik ve Google kaynak atfı nasıl doğrulanıyor?

İki tarafta uyumlu aynı web veri akışı/etiket ve gerekli erişim varsa cross-domain yapılandırılır; _gl parametresinin rezervasyon yolunda korunduğu test edilir. Yalnızca GA4'e reseliva.com eklemek uçtan uca rezervasyon ölçümü sağlamaz. İstenmeyen yönlendirmeleri dışlama ayarı cross-domain kurulumunun yerine geçmez.

Sağlayıcı desteği yoksa dürüst alternatif: sitede CTA ve dış bağlantı tıklaması, Reseliva'da teyitli rezervasyon raporu, haftalık toplu karşılaştırma. Kesin kullanıcı düzeyinde kanal atfı yapılamadığı raporlanır. API/başarı bildirimi destekleniyorsa belgelenmiş yetkiyle ayrı entegrasyon tasarlanabilir; mevcutmuş gibi varsayılmaz.

## 4. Search Console

Son 90 gün ve önceki 90 gün; mümkünse 16 ay toplam veri veya önceki yıl aynı dönem. Sorgu, sayfa, ülke, cihaz kırılımlarını dışa aktar. URL-prefix mülkünün sadece kendi kapsamını gösterdiğini unutma; www/non-www ve http/https yönlendirmeleri incelensin. Domain property gerekiyorsa mevcut veriyi kaybetmeden ayrıca değerlendir.

Marka varyantlarını ayır: yıldız otel, yildiz hotel, yildiz hotel cappadocia vb.; çakışan genel 'yıldız' sorgularını tek başına kör filtreleme. Marka dışı hedef aramalar, /en performansı, oda sayfaları ve sorgu-sayfa uyumu ayrı raporlansın. Arama hacmi verisi ile GSC'deki gösterim aynı kavram değildir.

Sayfa indeksleme raporunda ana/oda/rezervasyon/EN URL'lerini örnekle. Canonical, noindex, yönlendirme veya bulunamadı nedenlerini URL bazında doğrula. Sitemap gönderimi indekslenme garantisi değildir. Ortalama konum belirli kişinin gördüğü sabit sıra değildir.

## 5. Haftalık pano

| Gösterge | Kaynak | Başlangıç | Hedef / karar |
|---|---|---|---|
| Marka dışı organik tıklama ve gösterim | GSC | Tüm sorgular: 305 tıklama / 29.123 gösterim; marka dışı tam pay yok | Ülke/cihaz/sezon ayrımı |
| Hedef EN sayfaların tıklamaları | GSC | Bekliyor | Yayın tarihiyle birlikte izlenir |
| Oda -> rezervasyon sayfası geçişi | GA4 | Bekliyor | Event tanımı sabitlendikten sonra karşılaştırılır |
| WhatsApp ve telefon tıklamaları | GA4 | Bekliyor | Niyet metriği; satış değil |
| Teyitli doğrudan rezervasyon | Reseliva + işletme kaydı | Bilinmiyor; GA4 84 önemli etkinlik rezervasyon diye kullanılamaz | İptal ve mükerrer kayıt ayrılır |
| Doğrudan rezervasyon geliri | Reseliva + işletme kaydı | Bekliyor | Para birimi/vergi temeli tanımlı |
| İşletme Profili etkileşimleri | Google profil performansı | Bekliyor | Profilin sağladığı mevcut metriklerle |
| Rezervasyon başına reklam maliyeti | Ads + teyitli rezervasyon | Bütçe yok | Ölçüm ve bütçe sonrası |

Her raporda tarih, örneklem, ölçüm değişiklikleri ve veri boşlukları yazılır. GA4 ziyaretçisi ile GSC tıklaması bire bir eşleşmek zorunda değildir. Önceki günün gerçek zamanlı/test verisiyle aylık iş sonucu çıkarılmaz.

## 6. UTM ilkeleri

Dış kanal örneği: utm_source=instagram, utm_medium=organic_social, utm_campaign=honeymoon_en, utm_content=pool_room_reel. İşletme profili site bağlantısına öneri: utm_source=google, utm_medium=organic, utm_campaign=business_profile. Uygulamadan önce mevcut etiketlerle tutarlılığı incele.

Site içi sayfa bağlantılarına UTM ekleme. Tarihi geçmiş örnek rezervasyon linkini kopyalama. Google ücretsiz rezervasyon bağlantısının source/fbl parametrelerini doğrulamadan silme veya başka kaynakmış gibi yeniden etiketleme. URL'lere kişisel bilgi koyma.

## 7. Kabul kontrolü

Tek bir test oturumunda: TR oda sayfası aç, CTA'ya bas, geri dön, EN eşdeğerine geç, telefon ve WhatsApp'a birer kez bas, formu başarı/hata ile dene. İzin verilen durumda DebugView'da beklenen olayların tekil gönderildiğini; hata submit'inin generate_lead üretmediğini; SPA geçişlerinin çift page_view üretmediğini kontrol et. İzin reddinde beklenen davranışı ayrıca kontrol et. Widget yüklenmesi purchase oluşturmamalı.

Sağlayıcı test/preview imkânıyla test rezervasyonu yapılacaksa ücret/iptal koşulları önceden netleşmeli; gerçek ücretli rezervasyonu doğrulama bahanesiyle kendiliğinden oluşturma. Desteklenen test ortamında teyitli purchase, para birimi, tutar ve refresh tekilleştirmesi doğrulanır. Sonuçlar 'geçti/kaldı/erişim yok' olarak kaydedilir.

## 8. Sağlanan raporlardaki ölçüm uyarısı
GA4 toplam 599 oturum ve 84 önemli etkinlik gösteriyor; sayfa dağılımı contact 62/about 22. Rezervasyon sayfası 132 görüntüleme/81 etkin kullanıcı fakat 0 önemli etkinlik. Raporlarda gelir 0; gerçek gelir çıkarımı yapılmaz. Mevcut kurulum silinmeden önce event adları/tetikleyicileri incelenir. Bu doğrulama yeni event kurulumu için başlangıç görevidir.
