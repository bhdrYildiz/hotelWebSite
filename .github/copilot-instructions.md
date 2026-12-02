# Ortak proje kuralları — Yıldız Hotel Cappadocia

## Çalışma kapsamı

- Yapılacak işi kullanıcı belirler. Bu dosya kendiliğinden uygulanacak bir geliştirme listesi değildir.
- Yalnızca kullanıcının açıkça verdiği güncel görevi uygula.
- Belgelerdeki planları, önerileri, öncelikleri ve TODO notlarını uygulama izni olarak kabul etme.
- Kullanıcı istemedikçe yeni özellik, dil, tema, sayfa veya entegrasyon ekleme.
- Görev belirsizse varsayımla kapsam oluşturma; eksik noktayı kullanıcıya sor.

## Mevcut yapıyı koruma

- Hâlihazırda var olan tasarım yapısına kesinlikle bağlı kal.
- Kullanıcı istemedikçe yerleşimi, renkleri, yazı tiplerini, boşlukları, görselleri, metinleri ve animasyonları değiştirme.
- Bir bölüm için verilen talebi diğer bölümlere veya sayfalara yayma.
- Projenin mevcut kod yapısına ve kullandığı yöntemlere uy.
- Görev dışı kod temizliği, yeniden düzenleme, paket güncellemesi veya mimari değişiklik yapma.

## Adım adım çalışma

- Değişiklikleri topluca uygulama; her seferinde bir görev maddesini ele al.
- Başlamadan önce uygulanacak maddeyi ve müdahale edilecek alanı kısaca belirt.
- Maddeyi tamamla, ilgili kontrolleri yap ve sonucu bildir.
- Kullanıcıdan devam onayı almadan sonraki maddeye geçme. Kullanıcı açıkça sırayla devam etme yetkisi verdiyse bu yetki kapsamında ilerle.
- Tek madde birden fazla bağımsız değişiklik içeriyorsa önce adımları kullanıcıya sun.
- Görev başka bölümleri veya ortak bileşenleri etkileyecekse etkiyi açıkla ve değişiklikten önce onay al.

## Kaynak ve doğruluk

- Değişiklikten önce ilgili güncel kodu ve geçerli yerel talimatları oku.
- İlgili belgeleri yalnızca verilen görev için gerektiğinde incele. Eski bulguları güncel koddan doğrula.
- Kullanıcı beyanını, koddan doğrulanan bilgiyi ve varsayımı birbirinden ayır.
- Bilmediğin işletme bilgisini veya teknik davranışı uydurma.
- Raporları gerçekten incelemeden trafik, sıralama, gelir veya dönüşüm sonucu bildirme.
- Oda özellikleri, fiyatlar, kapasite, iptal koşulları, hizmetler, yorumlar ve puanlar hakkında doğrulanmamış bilgi ekleme.
- Eksik bilgi görevi etkiliyorsa kullanıcıya sor.

## Teknik sınırlar

- Görevi karşılayan en küçük değişikliği yap; ilgisiz dosyalara dokunma.
- Kullanıcının mevcut değişikliklerini geri alma veya üzerlerine yazma.
- Açık talep olmadan dosya silme veya dosyaları baştan yazma.
- Kullanıcı istemedikçe mevcut URL'leri, rezervasyon hedeflerini, analitik kimliklerini ve yapılandırmayı değiştirme.
- URL değişikliği istenirse yönlendirme, iç bağlantılar, canonical, sitemap ve varsa hreflang etkilerini değerlendir; gerekli ek değişiklikleri önceden açıkla.
- API anahtarlarını ve sırları istemci koduna, belgelere veya raporlara ekleme.
- Analitik olaylarına kişisel bilgi ekleme.
- Tıklamayı gerçekleşmiş görüşme, rezervasyon veya ödeme olarak raporlama.
- Üçüncü taraf hizmetlerin desteklemediği veya doğrulanmamış davranışları varmış gibi kabul etme.
- Kullanıcı istemedikçe ajanlar arasında görev başlatma veya devretme.

## Kontrol ve teslim

- Değişen dosyaları ve farkları kontrol et.
- Yapılan değişikliğe uygun, projede mevcut kontrolleri çalıştır.
- Yalnızca belge değiştiyse gereksiz uygulama testi çalıştırma.
- Kontrolleri engelleyen ortam sorunlarını veya mevcut hataları açıkça bildir; görev dışı hataları kendiliğinden düzeltme.
- Çalıştırılmayan kontrolü yapılmış, doğrulanmayan sonucu başarılı gösterme.
- Türkçe ve kısa raporla: yapılan değişiklik, değişen dosyalar ve kontrol sonucu.
- Kullanıcı açıkça istemedikçe commit, push, merge, yayınlama, hesap ayarı değişikliği veya harcama yapma.
