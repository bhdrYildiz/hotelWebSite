# Veriler ve karar durumu — sürüm 1.1

24 Kasım 2026. GSC Excel, GA4 trafik edinme ve sayfa raporu alındı, incelendi. Analiz: docs/RAPOR_ANALIZI.md. İlk geliştirmelere başlamak için yeniden dosya istemek gerekmiyor.

## Kapanan konular

- 10 fiziksel oda, 7 online oda: 3 oda bilinçli olarak online satılmıyor. Eksik oda sorunu yok; tekrar eşleştirme açıklaması isteme.
- Fiyatlar güncel değil, kullanıcı ilk öncelik olarak görmüyor. Sonraki aşamaya bırak. Öneri: sağlayıcı destekli canlı fiyat yoksa statik tutar yerine Reseliva üzerinden fiyat/müsaitlik.
- Teknik yapı: Next.js, Vercel; kod incelemesi yapıldı.
- Dil: EN yeterli. Tema: açık/koyu; sistem tercihi önerisi.
- Kitle: balayı çiftleri, aileler, yabancı turistler. Logo sağlandı.
- Search Console ve iki GA4 başlangıç raporu sağlandı. Bunları tekrar isteme.

## Görev sırasında gerekirse doğrulanacak bilgiler

Bu maddelerin tamamının gelmesini bekleyerek EN/tema/SEO çalışmalarını durdurma. İlgili işi yaparken gerekeni sor.

| Konu | Neden gerekir | Ne zaman |
|---|---|---|
| GA4 etkinlik adları ve önemli etkinlik tetikleyicileri | 84 önemli etkinliğin anlamını ayırmak | H06 ölçüm denetimi |
| GSC oda URL denetimi / indeksleme | Düşük görünürlüğün teknik nedenini test etmek | H19 |
| Harita pini, telefon ve ticari ad | Kod/sayfa/profil tutarlılığı | H03 |
| Oda bazında kapasite/ek yatak, havuz/jakuzi kapsamı | Yeni içerikte yanlış vaat vermemek | H09/H15 |
| İptal, giriş/çıkış, garanti ve kampanya koşulları | TR/EN politikaları doğru anlatmak | İlgili içerik hazırlanırken |
| Reseliva GA4/cross-domain/teyit event ve EN desteği | Gerçek rezervasyon takibi ve EN akışı | H07/H14 |
| İşletme Profili performansı | Haritalar için sayısal başlangıç | H13 |
| Gerçek rezervasyon ve iptal sonrası gelir | İş sonucu ve yatırım getirisi | Sonuç raporlamasında |
| Hedef ülkeler, dönem ve reklam bütçesi | Reklam taslağı | H17; harcama öncesi |

Şifre, OTP, gizli anahtar veya misafir kişisel verisi isteme. Gerekli ekranlar/kişisel veri içermeyen dışa aktarımlar yeterlidir. Bütçe verilmeden reklam açma; mevcut fiyatları uydurma; online satılmayan odaları ekleme.
