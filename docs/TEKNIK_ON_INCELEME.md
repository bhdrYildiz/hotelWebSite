# Teknik ön inceleme

Tarih: 24 Kasım 2026. Kaynak: bhdrYildiz/hotelWebSite, commit `43b994115aafc7be331f03b78034c2a1198cf4ae`.

## Kapsam ve kanıt düzeyi

Depo klonlandı ve aşağıdaki dosyalar okundu. Canlı ana sayfa, oda ve iletişim sayfaları önceki incelemede; /about ve /reservation bu incelemede metin üzerinden okundu. GitHub ana dalındaki kodun canlı Vercel yayınıyla aynı commit olduğu doğrulanmadı. İlk kod incelemesinde hesap raporları yoktu. Sürüm 1.1'de kullanıcı GSC Excel ve iki GA4 CSV sağladı; bunların sayısal analizi docs/RAPOR_ANALIZI.md içine eklendi. Hesap ayarları, GTM, İşletme Profili ve Reseliva yönetim raporları, gerçek ciro, otel puanı, indeks sayısı ve Core Web Vitals henüz incelenmedi. Uygulama build/lint çalıştırılmadı; bu çalışma kaynak okuması ve belge hazırlığıdır.

## Mevcut ve korunacak altyapı

- package.json: Next.js 15.3.8, React 18.3.1, TypeScript, Tailwind 4; Node 20.x tanımı. Güncel uyumluluk ve destek durumu uygulama sırasında kontrol edilmeli; bu kayıt güvenlik değerlendirmesi değildir.
- app/page.tsx ve diğer route dosyalarında title, description, canonical ve Open Graph var. 'SEO hiç yok' teşhisi doğru değil.
- app/robots.ts taramaya izin veriyor ve sitemap adresini bildiriyor.
- app/sitemap.xml/route.ts statik, oda, tur ve blog URL'lerini üretiyor. Canlı sitemap bu araştırma aracında açılamadı; bu durum sitemap'in bozuk olduğunu kanıtlamaz.
- next.config.ts içinde non-www -> www kalıcı yönlendirme tanımı var. Canlı HTTP davranışı ayrıca ölçülmeli.
- app/layout.tsx içinde LodgingBusiness JSON-LD ve doğrudan GA4 gtag kurulumu mevcut.
- app/reservation/ altında Reseliva widget sayfası mevcut. Header zaten /reservation'a gidiyor. 'Hiç online rezervasyon yok' teşhisi doğru değil.

## Kanıtlı bulgular

| Kimlik | Kanıt | Bulgu / etkisi | Öncelik ve işlem |
|---|---|---|---|
| A01 | app/layout.tsx, localBusinessSchema.geo | Kod 38.6416, 34.9147 kullanıyor; kullanıcının harita bağlantısındaki tesis pini 38.6326155, 34.9160521. Aynı koordinat değiller. | P0: giriş/tesis konumunu doğrula, tek veri kaynağına al. Doğrudan sıralama sebebi olarak sunma. |
| A02 | app/contact/ContactClient.tsx | Bir WhatsApp bağlantısı https://wa.me/905XXXXXXXXX. Sabit WhatsApp bileşeninde 905325645277 var. | P0: onaylı tek numaraya bağla ve tıklama hedefini test et. |
| A03 | app/components/CallToActionBanner.tsx | 'REZERVASYON' /contact'a gidiyor; Header /reservation'a gidiyor. | P0: online rezervasyon ve iletişim çağrılarını açıkça ayır, ortak CTA uygula. |
| A04 | app/data/rooms.ts; app/rooms/[roomId]/RoomDetailClient.tsx | Sayısal fiyatlar veri dosyasında sabit; ana fiyat € ile, ilgili oda kartı $ ile gösteriliyor. Güncel fiyat kaynağı ve birimi teyit edilmedi. | P2: kullanıcı fiyatların güncel olmadığını doğruladı ve işi erteledi. Ana hedefleri bloke etmez; ileride Reseliva fiyat bağlantısı değerlendirilecek. |
| A05 | app/data/rooms.ts | 7 kayıt: 105, 301, 103, 202, 203, 104, 106. Kullanıcı 10 fiziksel oda bildirdi. Havuz 105; jakuzi açıklamaları 301/103/202/203. | Kapalı: kullanıcı 3 odayı online satmadığını açıkladı. 7 kayıt bilinçli seçimdir; eksik oda görevi açma. |
| A06 | app/layout.tsx ve app genelinde gtag/event araması | G-SFGQLN589J ile temel gtag config var; kodda özel dönüşüm event çağrıları bulunmadı. GTM konteyner kurulumu bu taramada bulunmadı. | P0: DebugView ve ağ üzerinden gerçek gönderimleri doğrula. Reseliva ve hesap tarafı event'leri ayrıca olabilir. |
| A07 | app/sitemap.xml/route.ts | Statik/oda/tur lastmod alanları içerik tarihinden değil GET çalıştığı günden üretiliyor. | P1: içerik updatedAt kaynağı kullan veya bilinmeyen lastmod'u çıkar. |
| A08 | app/page.tsx | App Router generateMetadata yanında next/head da kullanılmış. | P1: render edilen head'i kontrol et; Metadata API'yi tek kaynak yap. |
| A09 | app/layout.tsx; app/reservation/ReselivaWidget.tsx; route ağacı | html lang tr; widget dili tr sabit; /en route veya dil sözlüğü bu incelemede bulunmadı. | P1: EN URL, içerik, meta ve rezervasyon dilini birlikte tasarla. Sağlayıcı EN desteğini ayrıca teyit et. |
| A10 | app/components/Header.tsx; app/reservation/ReservationClient.tsx | Sabit açık renkler var; tema seçici ve tema sağlayıcı bu kapsamda bulunmadı. | P1: ortak tasarım tokenlarıyla açık/koyu/sistem uygula. |
| A11 | app/components/Header.tsx | Marka metni h1 olarak her sayfada kullanılıyor. Menü açma düğmesinde erişilebilir ad/aria-expanded yok. | P1: marka bağlantısını başlıktan ayır; ana H1'i sayfa içeriğine ver; menü erişilebilirliğini kontrol et. |
| A12 | app/reservation/ReselivaWidget.tsx | Script ile gömülü widget yükleniyor; bileşende görünür hata/fallback akışı yok. | P1: yüklenmeme durumu, doğrudan rezervasyon linki ve mobil kullanılabilirlik kontrolü. |
| A13 | app/rooms/[roomId]/page.tsx ve app/data/rooms.ts | 203 metadata üçlü/aile kullanımına işaret ediyor; capacity 2, açıklamada ek yatak olasılığı var. | İçerik kontrolü: aile odası metni hazırlanırken ek yatak ve azami kapasiteyi teyit et; diğer işleri durdurma. |

## Doğrulanacak ticari iddialar

Canlı /about sayfasında 1989 açılışı ve 2025 yenilemesi yanında '24 saat iptal hakkı', fiyat garantisi, oda yükseltme ve yeme-içme indirimi ifadeleri var. Bunlar sitede yazıyor olması nedeniyle doğrulanmış işletme politikası sayılmaz. Koşulları, oda/tarife kapsamı ve Reseliva politikasıyla tutarlılığı teyit edilmeli. Ana sayfa açıklamasındaki balon manzaralı teras iddiası da görsel ve işletme teyidi gerektirir.

## Sonraki teknik denetim

- Üretim dağıtım commit'i, HTTP durumları, robots/sitemap ve gerçek render edilen metadata.
- Mobil/masaüstü PageSpeed laboratuvar verisi; varsa CrUX saha verisi. Veri yokluğunu başarısızlık olarak yorumlama.
- Görsel boyutları, LCP görseli, JS yükü, formlar, 404 ve bağlantı hedefleri.
- Gerçek cihazda Reseliva ve /en akışı; iframe yetenekleri, desteklenen dil/tarih/kişi parametreleri.
- GA4 DebugView, SPA page_view tekilleştirme, izin davranışı, reklam ve yönlendirme atıfları.
- Paket komutları, lint/TypeScript/build tabanı ve Vercel önizlemesinin indeks kontrolü.
