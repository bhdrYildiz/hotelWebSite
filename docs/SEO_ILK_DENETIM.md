# İlk SEO ve ölçüm denetimi — H19 / H06

**Tarih:** 24 Kasım 2026  
**Görev kimliği:** H19, H06  
**Kapsam:** Mevcut oda sayfalarının kaynak kod ve sağlanan GSC raporu üzerinden incelenmesi; mevcut GA4 kod kurulumunun rapordaki önemli etkinlikleri açıklayıp açıklayamayacağının belirlenmesi. Bu belge denetim ve ajan teslimidir; uygulama kodu değiştirilmemiş, canlı sayfa/Google hesaplarına giriş yapılmamıştır.

## Yönetici özeti

- **H19:** Mevcut yedi oda URL'sinde metadata, self-canonical ve `index/follow` yönergesi kodda tanımlı; `robots.ts` genel taramaya izin veriyor ve sitemap oda kayıtlarını veri kaynağından üretiyor. Bunlar sayfaların canlıda 200 döndüğünü veya Google tarafından indekslendiğini kanıtlamaz. Sağlanan GSC raporunda oda detayları toplam 1 tıklama/56 gösterim, `/rooms` listesi 0 tıklama/99 gösterim almış. Sorgu ve sayfa raporları ayrı olduğundan tekil sorguların hangi URL'ye gittiği doğrulanamıyor.
- **H19 hedef sayfalar:** Ürgüp otel niyeti için ana sayfa ile `/rooms` birlikte; jakuzili oda niyeti için mevcut `/rooms` kategori anlatımı ve 301, 103, 202, 203 detayları; özel havuz niyeti için `/rooms/room-105` ve oda listesinden bağlantısı önerilir. Bu, mevcut sayfa/özellik eşlemesine dayalı hedefleme önerisidir; kesin GSC sorgu→URL eşleşmesi değildir. Yeni, benzer amaçlı sayfa açmak için kanıt yok.
- **H06:** Sağlanan GA4 raporu 84 önemli etkinlik bildiriyor (contact 62, about 22), ancak event adlarını ve tetikleyicilerini göstermiyor. Kaynak kodda GA4 kimliğiyle gtag yükleme/configuration var; özel `gtag('event', ...)`, key event kuralı veya event adı tanımı bulunmadı. **Bu erişimle 84 etkinliğin neyi ölçtüğü doğrulanamaz.** Sayfa dağılımından etkinlik türü çıkarılamaz; bunlar rezervasyon sayısı olarak raporlanmamalı.

## Kanıt kapsamı

| Kanıt | İnceleme |
|---|---|
| [RAPOR_ANALIZI.md](./RAPOR_ANALIZI.md) | 24 Kasım 2026 tarihli GSC/GA4 dışa aktarım analizi; GSC dönemi 23 Ağustos–22 Kasım 2026, GA4 dönemi 26 Ağustos–23 Kasım 2026 |
| Oda sayfaları ve veri | [rooms/page.tsx](../app/rooms/page.tsx), [rooms/[roomId]/page.tsx](../app/rooms/[roomId]/page.tsx), [RoomsClient.tsx](../app/rooms/RoomsClient.tsx), [RoomDetailClient.tsx](../app/rooms/%5BroomId%5D/RoomDetailClient.tsx), [rooms.ts](../app/data/rooms.ts) |
| Taramaya/sitemap'e ilişkin kaynak | [robots.ts](../app/robots.ts), [sitemap route.ts](../app/sitemap.xml/route.ts) |
| GA4 kod araması | [layout.tsx](../app/layout.tsx) ve uygulama kaynaklarında gtag/GTM/event çağrısı araması |
| Ölçüm tanımı | [OLCUM_PLANI.md](./OLCUM_PLANI.md) |

Üretim URL'lerine HTTP isteği, Google Search Console URL Inspection, GA4 yönetici ekranı, Tag Assistant/DebugView veya Reseliva raporu bu denetimde kullanılmadı. Bu nedenle aşağıdaki status, Google indeks durumu ve hesap konfigürasyonu tespiti değildir.

## H19 — Oda sayfaları

### URL ve teknik SEO envanteri (kod incelemesi)

[`PageHero`](../app/components/PageHero.tsx) sayfa başlığını `<h1>` olarak render ediyor. Oda detaylarının [`generateMetadata`](../app/rooms/%5BroomId%5D/page.tsx) fonksiyonu başlık/açıklama, `robots: index/follow` ve her oda için kendi URL'sini canonical olarak veriyor. Oda listesi de index/follow ve `/rooms` canonical tanımlıyor. [`robots.ts`](../app/robots.ts) tüm yolları taramaya açıp yalnız `/api/` yolunu dışlıyor. [Sitemap route](../app/sitemap.xml/route.ts) yedi oda kaydını ekliyor. Bu gözlemler dosya içeriğine dayalıdır; gerçek response header/HTML head/crawler çıktısı değildir.

| URL | H1 (kodda) | Title (metadata) | İçerik ve niyet | Kaynak kodda iç bağlantılar |
|---|---|---|---|---|
| `/rooms` | `ODALAR` | “Odalar | Yıldız Otel Kapadokya - Ürgüp’te Havuzlu ve Jakuzili Taş Oda Seçenekleri” | Yedi odayı listeler; jakuzi/havuz seçeneklerini üst metadata'da belirtir. Sayfa içeriğinde doğrudan rezervasyon CTA'sı ve oda detaylarına “Odayı Keşfet” linkleri var. | `/reservation` ve her `/rooms/{roomId}` |
| `/rooms/room-105` | Havuzlu King Suit | “Havuzlu King Suit \| Özel Havuzlu Oda Kapadokya - Yıldız Otel Ürgüp” | Oda verisinde havuz; özel havuz araması için mevcut en uygun detay URL'si. Raporlanan GSC sayfa satırı: 0 tıklama, 2 gösterim; bu gösterimlerin özel havuz sorgusundan geldiği bilinmiyor. | `/rooms` breadcrumb, `/reservation`, benzer oda kartları |
| `/rooms/room-301` | Özel Teraslı ve Jakuzili King Suit | “Özel Teraslı Jakuzili King Suit \| Ürgüp Manzaralı - Yıldız Otel Kapadokya” | Jakuzi ve teras; metaveri Kayakapı manzarası/kahvaltı iddiası içeriyor. Raporlanan GSC sayfa satırı: 1 tıklama, 29 gösterim. | `/rooms` breadcrumb, `/reservation`, benzer oda kartları |
| `/rooms/room-103` | Jakuzili ve Balkonlu Suit | “Jakuzili Balkonlu Suit \| Bahçe Manzaralı Oda Ürgüp - Yıldız Otel Kapadokya” | Oda verisinde jakuzi ve balkon; metadata bahçe manzarası iddiası içeriyor. | `/rooms` breadcrumb, `/reservation`, benzer oda kartları |
| `/rooms/room-202` | Deluxe Room 202 | “Deluxe Jakuzili Oda 202 \| Kapadokya Taş Mimarili Oda - Yıldız Otel Ürgüp” | Oda verisinde jakuzi; H1 tek başına bu ayrımı anlatmıyor. | `/rooms` breadcrumb, `/reservation`, benzer oda kartları |
| `/rooms/room-203` | Deluxe Room 203 | “Deluxe Jakuzili Oda 203 \| Ekstra Yataklı Aile Odası Ürgüp - Yıldız Otel” | Oda verisinde jakuzi ve ek yatak bilgisi var; aynı veri kaynağında kapasite 2 yazıyor. Üç kişi/aile kapasitesi iddiası yayımdan önce işletmece teyit edilmeli. | `/rooms` breadcrumb, `/reservation`, benzer oda kartları |
| `/rooms/room-104` | Deluxe Room | “Deluxe Taş Oda \| Doğal Taş Mimarili 3 Kişilik Oda Ürgüp - Yıldız Otel” | Standart oda; veri kapasitesi 3. Jakuzi/havuz olarak sunulmamalı. | `/rooms` breadcrumb, `/reservation`, benzer oda kartları |
| `/rooms/room-106` | Twin Taş Oda | “Twin Taş Oda \| İki Ayrı Yataklı Oda Kapadokya - Yıldız Otel Ürgüp” | İki ayrı yataklı standart oda; bu yönü açıklayan mevcut detay sayfası. | `/rooms` breadcrumb, `/reservation`, benzer oda kartları |

**URL envanterinin sınırları:** `generateStaticParams()` oda veri kaynağındaki yedi ID'yi üretir; geçersiz ID `notFound()` akışına gider. Bu, canlı URL'lerin durum kodunu kanıtlamaz. Canonical hedefleri kodda açık ve kendine işaretli; gerçek render edilmiş canonical, redirect zinciri, `X-Robots-Tag`, `noindex`, sitemap'in canlı response'u ve Search Console indeks durumu ayrıca test edilmelidir. URL başına indekslenmeme nedeni şu an bilinmiyor.

### Sorgu verisi ve hedef sayfa kararı

GSC raporunda sorgu tablosu sayfa tablosundan ayrı sunulduğundan aşağıdaki sorguların hangi URL'ye gösterim/tıklama verdiğini kesin olarak eşleştiremiyoruz. Sorgu satırları aynı rapordaki metriklerdir; hacim tahmini değildir.

| Raporlanan sorgu | GSC sonucu | Önerilen mevcut hedef | Yorum |
|---|---:|---|---|
| `yıldız otel ürgüp` | 33 tıklama, 717 gösterim, ort. konum 11,19 | Ana sayfa; `/rooms` destekleyici | Marka/konum araması. Hangi URL'nin gösterildiği sorgu+sayfa filtreli GSC raporuyla doğrulanmalı. |
| `ürgüp otelleri` | 0 tıklama, 222 gösterim, ort. konum 18,95 | Ana sayfa ve `/rooms` | Yerel konaklama niyetini; gerçek konum, mevcut oda farkları ve doğrudan rezervasyon yolu ile anlat. Rapor URL eşlemesi vermiyor. |
| `ürgüp jakuzili oteller` | 0 tıklama, 74 gösterim, ort. konum 7,46 | Öncelikle `/rooms`; 301/103/202/203 detayları | Oda listesi jakuzi özelliğini hangi odalarda bulunduğunu açıkça ayırmalı; her detay benzersiz oda farkına cevap vermeli. |
| `ürgüp jakuzili oda` | 0 tıklama, 21 gösterim, ort. konum 8,76 | 301/103/202/203; liste sayfasından bağlantı | Tek bir oda URL'siyle eşleştiği kanıtlanmış değil. H1 ve ilk içerik bölümünde odaya ait jakuzi türü netleştirilmeli. |
| `kapadokya jakuzili oda` | 0 tıklama, 22 gösterim, ort. konum 9,18 | Aynı mevcut jakuzi detayları ve `/rooms` | Gösterim az; kesin performans çıkarımı veya yeni sayfa gerekçesi değildir. |
| Özel havuzlu oda niyeti | Raporlanan sorgu örneklerinde özel havuz sorgusu yok. `/rooms/room-105` sayfasında 0 tıklama, 2 gösterim var. | `/rooms/room-105`; `/rooms` üzerinden görünür bağlantı | Sayfa gösterimini özel havuz arama sorgusu diye yorumlayamayız. Sorgu için GSC'de sorgu filtresi veya ayrıntılı dışa aktarım gerekir. |

**H19 önerisi:** Genel Ürgüp konaklama niyetini ana sayfa ve `/rooms` arasında anlaşılır biçimde ayır; `/rooms` oda kategorisi keşfi olsun. Jakuzi için yeni benzer landing page açmak yerine listede doğru odaları açıkça işaretle ve mevcut dört oda detayını güçlendir. Özel havuzda mevcut 105 detayını kullan. Balayı sayfası bu verilerle zorunlu değil; ancak mevcut oda sayfalarının cevaplamadığı farklı planlama ihtiyacına özgün içerikle karşılık verirse daha sonra değerlendirilebilir.

### H19 içerik ve dönüşüm bulguları

- Oda detaylarında H1, [`rooms.ts`](../app/data/rooms.ts) veri kaynağındaki ad; başlık/açıklama, [`roomSeoMap`](../app/rooms/%5BroomId%5D/page.tsx) üzerinden geliyor. 202 ve 203 gibi H1'ler jakuzi farkını yansıtmıyor; 301/103 title ve açıklamalarında manzara/kahvaltı gibi teyit gerektiren iddialar var. Bunların doğruluğu koddan kanıtlanamaz.
- Oda detay gövdesinde veri kaynağındaki açıklama/özellikler ve rezervasyon CTA'sı var. Telefon numarası bu bölümde metin olarak gösteriliyor; `tel:` linki değil. Telefon araması önceliği için tıklanabilir telefon bağlantısı değerlendirilmelidir.
- Oda listesi tüm yedi oda detayına link veriyor; oda detayları breadcrumb ile listeye, benzer oda kartlarıyla diğer oda detaylarına ve `/reservation`'a bağlanıyor. Önceki kod taramasında iki trafik alan gezi yazısının içeriğinde doğrudan `/rooms` veya `/reservation` URL'si bulunmadı; rehber → oda geçişi ayrı bir içerik/iç bağlantı işidir.
- `/rooms` metadata ve sayfa içeriğinde “en iyi fiyat garantisi”, indirim, ücretsiz iptal/iade ve kahvaltı gibi ticari/politika iddiaları bulunuyor. Kodda yer alması bunları doğrulanmış politika yapmaz. Bu aşamada fiyat entegrasyonu kapsam dışı; bu iddialar kullanılacaksa işletme/pazarlama koşulları ayrıca teyit etmeli.
- Oda detaylarında bazı metin/özellik farklılıkları vardır; jakuzi/havuz yalnızca ilgili oda kayıtlarında tutulmalı. 203 kapasite/ek yatak bilgisindeki tutarsızlık çözülmeden aile/üç kişi vaadi verilmemeli.

## H06 — GA4 kurulumu ve 84 önemli etkinlik

### Kodda doğrulayabildiklerim

- [`layout.tsx`](../app/layout.tsx) içinde doğrudan gtag.js yükleniyor ve `G-SFGQLN589J` kimliğiyle `gtag('config', ...)` çağrılıyor.
- Uygulama kaynak kodu aramasında `gtag('event', ...)`, `phone_click`, `whatsapp_click`, `reservation_cta_click`, `generate_lead` veya `purchase` event çağrısı bulunmadı.
- Uygulama kaynak kodunda GTM konteyner kimliği (`GTM-...`) bulunmadı. Bu yalnızca uygulama kaynak kodu bulgusudur; Vercel/başka script/GA4 arayüzü veya dış etiket yöneticisinde ek kurulum olmadığını kanıtlamaz.
- Bu kurulum tek başına GA4'te hangi event'lerin key event işaretlendiğini, UI'dan oluşturulmuş event kurallarını, event parametrelerini, veri akışı eşleşmesini veya gerçek ortamda event gönderildiğini göstermez. Otomatik `page_view` davranışının SPA gezintisindeki fiili sonucu da hesap ayarı/DebugView olmadan doğrulanamaz.

### 84 etkinlik hakkında sonuç

**Hayır. Mevcut kod ve sağlanan dışa aktarımlar ile 84 önemli etkinliğin neyi ölçtüğü doğrulanamıyor.** Dışa aktarımlar toplam önemli etkinlik sayısını ve sayfa yoluna göre 62 `/contact`, 22 `/about` dağılımını veriyor; event adını, tetikleyiciyi veya event parametrelerini vermiyor. Bu sayılar contact/about görüntülemesi, otomatik event, kullanıcı etkileşimi ya da bir hesap kuralı olabilir; mevcut kanıt bunlardan birini seçmeye yetmez. Bu olasılıkları teşhis gibi sunmuyoruz.

Dolayısıyla:

- 84, 84 telefon araması, WhatsApp mesajı, lead veya rezervasyon değildir.
- `/contact` ve `/about` satırlarına dağılım event'in o sayfa görüntülemesinde tetiklendiğini tek başına ispatlamaz.
- GA4 dışa aktarımında gelir 0 görünmesi gerçek ticari gelirin sıfır olduğunu göstermez.
- G-SFGQLN589J'nin doğru GA4 mülkündeki doğru web stream'e ait olduğu hesap tarafından teyit edilmelidir. Ölçüm planında mülk numarası 497445651 not edilmiştir; property ID ile `G-` ölçüm ID'si farklı kimliklerdir.

### H06 için istenen hesap kanıtı

Hesap parolası, OTP, misafir kişisel verisi veya yönetici erişim anahtarı göndermeyin. Aşağıdaki ekran görüntüleri veya kişisel veriden arındırılmış CSV/PDF dışa aktarımı yeterlidir. Ekran görüntülerinde e-posta/hesap sahibi bilgisi ve misafir verisi görünüyorsa gizleyin.

1. **GA4 mülk ve stream eşleşmesi:** GA4 → **Yönetici (Admin) → Veri akışları (Data streams) → Web stream ayrıntısı**. Mülk numarası ve web stream'deki ölçüm kimliği görünmeli. `G-SFGQLN589J` bu mülkün doğru web stream'i mi teyit edilmeli.
2. **Key event işaretleri:** GA4 → **Yönetici → Veri görüntüleme (Data display) → Etkinlikler (Events) / Önemli etkinlikler (Key events)** ekranları. Event adları ve key event açık/kapalı durumu gerekli. Varsa oluşturulmuş/değiştirilmiş event kuralları da ilgili ekranla birlikte gönderilmeli.
3. **Event adetleri:** **Raporlar → Etkileşim → Etkinlikler** raporunu 26 Ağustos–23 Kasım 2026 aralığında `event name`, `event count` ve `key events` metrikleri görünür şekilde dışa aktarın. Mümkünse Keşif/Explore raporunda `page path` ve `event name` boyutlarını, `event count` ve `key events` metrikleriyle birlikte verin. URL query string veya kişisel veri eklemeyin.
4. **Tetikleyicinin test kanıtı:** Bir test oturumunda Tag Assistant/GA4 DebugView çıktısı; test sırasında açılan sayfa ve yapılan etkileşim ile oluşan event adı/parametreleri eşleşmeli. Test gerçek misafir verisi veya ücretli rezervasyon içermemeli.
5. **GTM veya başka etiket varsa:** GTM konteyner kimliği ve yayımlanmış sürümde GA4 tag'leri, tetikleyicileri ve varsa key event gönderen kuralların görünümü. GTM kullanılmıyorsa hesap/dağıtım tarafında başka etiket bulunmadığının teyidi.

Bu bilgiler geldikten sonra mevcut 84 etkinliğin tetikleyicisi açıklanabilir. Hesap ekranı gelene kadar event türü tahmin edilmeyecek, var olan GA4 kurulumu silinmeyecek ve yeni key event işaretlenmeyecek.

## Ajan teslimleri

### Frontend ajanına

#### FE-H19-01 — Onaylı oda sayfası SEO/içerik brief'ini uygulama

- **İş:** SEO ve Pazarlama'nın onaylı metin/URL eşlemesine göre mevcut `/rooms` ve oda detaylarında title, description, H1/ilk ekran metni ve kategori bağlantılarını düzenle. Türkçe slug'ları koru. `/rooms`'tan oda 105 ve jakuzi özellikli 301/103/202/203 sayfalarına anlamlı bağlantı ver; standart 104/106'ya jakuzi/havuz ekleme. Sayfa içinde görünen telefon CTA'sını onaylı numaraya `tel:` bağlantısı olarak sun. Yeni benzer oda landing page açma.
- **Bağımlılık:** MKT-H19-01/02 metin ve oda iddia teyidi; telefon hedefinin işletme onayı.
- **Tamamlanma koşulu:** Mevcut URL'ler değişmeden kalır; her hedef sayfanın render edilmiş title/H1/description'ı onaylı ve kendi oda niyetine uygun; canonical self ve index/follow korunmuş; oda listesi ve detay bağlantıları doğru; mobilde rezervasyon/telefon CTA çalışır. Canlıya/önizlemeye çıktıktan sonra SEO URL başına status, canonical, robots ve sitemap'i tekrar doğrular.

#### FE-H06-01 — GA4 hesabı doğrulandıktan sonra ölçümü ele alma

- **İş:** Önce H06'da istenen stream/event/etiket kanıtıyla mevcut kurulumu eşleştir. İkinci gtag/GTM veya manuel `page_view` ekleyerek çift ölçüm yaratma. SEO'nun onayladığı event sözleşmesi varsa yalnızca gerçek telefon/WhatsApp/rezervasyon tıklama niyetini ölç; iframe içindeki rezervasyon tamamlanmasını varsayma.
- **Bağımlılık:** H06 hesap ekranları, SEO tarafından onaylanmış event sözleşmesi ve consent/izin davranışı.
- **Tamamlanma koşulu:** DebugView/Tag Assistant'ta ilgili etkileşim başına tek event; SPA geçişinde çift `page_view` yok; event parametrelerinde kişisel veri yok; telefon/WhatsApp/CTA event'i satış olarak sınıflanmıyor. `purchase` yalnızca sağlayıcıdan doğrulanmış ve tekilleştirilebilir işlem kanıtı varsa uygulanıyor; aksi durumda kurulmamış kalıyor.

### Pazarlama ajanına

#### MKT-H19-01 — Ürgüp ve oda araması için sorgu→sayfa brief'i

- **İş:** `yıldız otel ürgüp`, `ürgüp otelleri`, `ürgüp jakuzili oteller`, `ürgüp jakuzili oda`, `kapadokya jakuzili oda` sorgularını uygun mevcut URL'lerle eşleştirmek için GSC'den sorgu ve sayfa boyutlarının birlikte görülebildiği URL bazlı dışa aktarım iste/incele. Özel havuz sorgusu raporda görünmüyorsa bunu açıkça “veri yok” yaz; `/rooms/room-105` gösterimini sorgu kanıtı olarak sunma. Ana sayfa, `/rooms`, `/rooms/room-105`, `/rooms/room-301`, `/rooms/room-103`, `/rooms/room-202`, `/rooms/room-203` için benzersiz hedef ve iç bağlantı haritası hazırla.
- **Bağımlılık:** GSC sorgu→sayfa raporu; özellik/kapasite/politika iddialarında işletme teyidi.
- **Tamamlanma koşulu:** Her sorgu için kanıtlı eşleşme veya açıkça “eşleşme bilinmiyor”; her URL için hedef kullanıcı ihtiyacı, benzersiz değer, önerilen bağlantı ve CTA; arama hacmi/zorluğu uydurulmamış; yeni sayfa ancak farklı ve karşılanmamış niyet kanıtıyla önerilmiş.

#### MKT-H19-02 — Oda sayfalarının gerçeklere dayalı metin taslakları

- **İş:** `/rooms` için oda kategorilerini ve hangi odada jakuzi/havuz bulunduğunu açıkça ayıran kısa giriş ve oda kartı metinleri; 105 için özel havuz oda açıklaması; 301/103/202/203 için oda bazında farklı jakuzi metinleri hazırla. Ana sayfanın Ürgüp konaklama/marka metni için de H19 sorgu eşleşmesine göre öneri ver. Title/H1/meta description önerilerini uygulama hedefiyle ayrı teslim et. Görünüm/manzara, kahvaltı, iptal/iade, fiyat garantisi, indirim, kişi kapasitesi gibi iddiaları yazmadan önce doğrula. Taş odayı otomatik olarak “cave room” diye çevirecek brief verme.
- **Bağımlılık:** MKT-H19-01 sayfa haritası; işletmenin teyit ettiği oda özellikleri ve politikalar.
- **Tamamlanma koşulu:** Her metin kendi URL'sine özgü ve odaya uygun; standart odalara havuz/jakuzi niteliği eklenmemiş; kapasite/olanak/politika yalnızca doğrulanmış; başlık, H1, description, iç bağlantı metni ve CTA Frontend'e uygulanabilir biçimde teslim edilmiş.

**Pazarlama H06 sorumluluğu:** Bu denetim için GA4 event tanımı pazarlama tarafından çıkarılamaz; event adları/tetikleyicileri hesap kanıtına bağlıdır. Pazarlama, ölçülmemiş tıklamaları lead/rezervasyon diye raporlamamalıdır.

## Sonraki adım ve açık erişimler

1. GA4'ten yukarıdaki beş kanıt setini alın; 84 önemli etkinlik ancak event adı ve tetikleyicisiyle açıklanabilir.
2. GSC sorgu+sayfa eşleşmesini tamamlayın; özellikle özel havuz araması için veri yokluğunu doğrulayın.
3. Önce MKT-H19-01/02 brief'leri, sonra FE-H19-01 uygulaması; FE-H06-01 yalnız hesap/event sözleşmesi netleşince.
4. Uygulama sonrasında HTTP status, render edilmiş H1/title/description, canonical, robots, sitemap ve iç bağlantıları URL bazında yeniden denetleyin.

**Açık karar/kanıt:** GA4 mülk/stream eşleşmesi ve event kuralları; GTM veya üçüncü taraf etiket teyidi; sorgu→URL GSC eşlemesi; oda 203 kapasitesi ve metadata içindeki ticari/özellik iddialarının doğruluğu. Şifre, OTP, kişisel misafir verisi veya fiyat güncellemesi bu denetim için istenmiyor.
