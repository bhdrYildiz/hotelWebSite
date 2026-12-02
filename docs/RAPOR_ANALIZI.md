# Yıldız Hotel Cappadocia — Search Console ve Analytics incelemesi

24 Kasım 2026 | Üç kullanıcı raporuna dayalı analiz | Geliştirme planı 1.1 eki.

## Sonuç ve yön

Google görünürlüğünün önemli bölümü gezi içeriklerine ait; oda ve rezervasyon sayfalarının doğrudan organik erişimi zayıf. Öncelik yeni blog sayısını hızla artırmak yerine mevcut içerikten otelin oda ve rezervasyon seçeneklerine doğal geçiş oluşturmak, konaklama niyetli sayfaları güçlendirmek ve İngilizceyi tamamlamaktır. Ölçümdeki önemli etkinliklerin neyi saydığı ayrıca doğrulanmalıdır. Bu bir ölçüm denetimidir; 84 önemli etkinlik 84 rezervasyon demek değildir.

İşletmenin açıklaması plana işlendi: 10 fiziksel odanın 3'ü online satışa kapalıdır. Webde 7 oda bulunması bilinçli tercihtir, hata veya geliştirmeyi durduran eksik sayılmaz. Güncel olmayan fiyatların düzenlenmesi sonraki iş grubundadır. Öneri: desteklenen canlı fiyat entegrasyonu yoksa statik fiyat yerine 'Müsaitliği ve Fiyatı Gör' üzerinden Reseliva'ya yönlendirme; tercih henüz uygulanmadı.

## 1. Kaynaklar ve dönemler

| Kaynak | Dosya | İncelenen dönem |
|---|---|---|
| Google Search Console | https___www.yildizhotelcappadocia.com_-Performance-on-Search-2026-11-24(1).xlsx | Grafik sekmesinde 23 Ağustos–22 Kasım 2026, 92 gün |
| GA4 trafik edinme | Trafik_edinme_Oturumla_ilişkilendirilen_birincil_kanal_grubu_(Varsayılan_Kanal_Grubu).csv | 26 Ağustos–23 Kasım 2026, 90 gün |
| GA4 sayfa raporu | Sayfalar_ve_ekranlar_Sayfa_yolu_ve_ekran_sınıfı.csv | 26 Ağustos–23 Kasım 2026, 90 gün |

Dönemler aynı değil. GA4'teki Organic Search bütün arama motorlarını kapsayabilir ve oturum sayar; GSC dosyası Google Web aramasındaki tıklamaları sayar. Bu nedenle 340 GA4 organik oturum ile 305 GSC tıklamasının eşit olması beklenmez. GSC Analytics ziyaretçisi/rezervasyon sayısı değildir. Google Haritalar performansı, indeksleme raporu, event isimleri, gerçek rezervasyon ve gelir raporu bu dosyalarda yok.

## 2. Search Console başlangıç tablosu

| Ölçü | Sonuç | Hesap / kaynak |
|---|---:|---|
| Google Web tıklaması | 305 | Grafik günlük tıklama toplamı |
| Gösterim | 29.123 | Grafik günlük gösterim toplamı |
| Tıklama oranı | %1,05 | 305 / 29.123; günlük CTR ortalaması değil |
| Yaklaşık ortalama konum | 10,12 | Günlük, gösterim ağırlıklı; günlük değerler yuvarlatılmış |
| Blog detaylarının tıklamaları | 162 | Sayfa sayısı sekmesi /blog/ satırları |
| Blog payı | %53,1 | 162 / 305 |
| Ana sayfa tıklaması | 131 | Sayfa sayısı sekmesi |
| Yedi oda detayının toplamı | 1 tıklama, 56 gösterim | /rooms/ satırları |
| Oda listesi | 0 tıklama, 99 gösterim | /rooms |
| Mobil | 204 tıklama, 22.916 gösterim | Cihazlar; toplam tıklamanın %66,9'u |
| Türkiye | 298 tıklama | Ülkeler; toplam tıklamanın %97,7'si |
| Türkiye dışı | 7 tıklama | Ülkeler; toplam tıklamanın %2,3'ü |

Bunlar Web arama verileridir. Ortalama konum 10,12, her aramada otelin 10. sırada olduğu anlamına gelmez. Az gösterimli oda sayfalarının tek haneli ortalama konumları güçlü genel görünürlük olarak yorumlanmaz. İndeksleme raporu olmadan düşük gösterime bakıp 'odalar indekslenmiyor' denemez.

Ülke, ziyaretçinin dili veya milliyeti değildir. Türkiye dışından az tıklama İngilizce işini önceliklendirmek için gerekçedir; tek başına belirli yabancı ülkeye reklam bütçesi ayırma kanıtı değildir.

## 3. Hangi sayfalar çalışıyor?

| Sayfa | Google tıklaması | Gösterim | CTR | Ortalama konum |
|---|---:|---:|---:|---:|
| Ana sayfa | 131 | 5.304 | %2,47 | 10,34 |
| Kapadokya gezilecek yerler | 78 | 15.222 | %0,51 | 10,13 |
| Kapadokya'da yapılacak aktiviteler | 71 | 5.220 | %1,36 | 7,55 |
| Kapadokya'da ne yenir | 10 | 1.407 | %0,71 | 10,75 |
| Odalar listesi | 0 | 99 | %0 | 32,74 |
| Özel havuzlu oda 105 | 0 | 2 | %0 | 2,50 |
| Teraslı/jakuzili oda 301 | 1 | 29 | %3,45 | 7,55 |

Öneriler:

1. Gezi yazıları korunmalı; aynı URL'lerde içerik kalitesi, güncellik, okunabilirlik ve ilk ekran yanıtı iyileştirilmeli.
2. 'Gezilecek yerler' rehberine Ürgüp'te konaklama için gerçek konum ve ulaşım bilgisi; uygun yerde oda seçenekleri ve rezervasyon bağlantısı eklenmeli. Otel reklamını rehberin her paragrafına yayma.
3. Aktiviteler rehberine bir günlük gezi sonrası konaklama/oda seçimiyle ilgili doğal bir bölüm eklenmeli. Var olan oda sayfasına doğru bağlantı verilmeli; bütün bağlantılar yalnızca ana sayfaya gitmemeli.
4. İç bağlantıların etkisi view_item ve rezervasyon CTA event'leriyle izlenmeli. Toplu sayfa raporu kullanıcının rehberden odaya geçip geçmediğini göstermiyor; henüz böyle bir akış kanıtlanmadı.
5. Oda sayfalarının metin, görsel açıklaması, başlık, iç bağlantı, mobil deneyim ve indeks/canonical durumu birlikte incelenmeli. Yalnızca meta keywords eklemek yeterli sayılmamalı.

## 4. Verinin işaret ettiği arama fırsatları

| Sorgu | Tıklama | Gösterim | Ort. konum | Önerilen çalışma |
|---|---:|---:|---:|---|
| yıldız otel ürgüp | 33 | 717 | 11,19 | Marka + konum tutarlılığı; bu sorguya gösterilen URL ve güncel sonuçlar kontrol edilsin |
| ürgüp otelleri | 0 | 222 | 18,95 | Ana sayfa ve konaklama teklifinin kapsamını güçlendir; orta vadeli takip |
| ürgüp jakuzili oteller | 0 | 74 | 7,46 | Gerçek jakuzili seçenekleri açık anlatan sayfa/bölüm ve ilgili oda bağlantıları |
| ürgüp jakuzili oda | 0 | 21 | 8,76 | Jakuzili oda niyetini oda içerikleriyle karşıla |
| kapadokya jakuzili oda | 0 | 22 | 9,18 | Yerel bağlamı ve oda farklarını geliştirme |
| ürgüp aile otelleri | 0 | 29 | 15,03 | Gerçek yatak/kapasite ve aile ihtiyaçlarını anlatan içerik |
| kapadokya otelleri | 0 | 102 | 65,21 | Geniş ve rekabetli hedef; ilk başarıyı buna bağlama |
| kapadokya gezilecek yerler | 29 | 5.934 | 10,76 | Mevcut rehberi geliştirme; CTR ve konaklamaya geçişi ayrı izle |

Bu dosyada sorgu ve sayfa tabloları ayrı boyutlardır. Bir sorgunun hangi URL'ye ait olduğunu bu tablolardan kesin eşleştiremeyiz. SEO ajanı ilgili sorguya sayfa filtresi ekleyerek veya uygun dışa aktarmayla eşleştirmeyi doğrulamalı. Küçük gösterim sayıları nedeniyle ilk sayfaya yakın konumu kesin büyüme vaadine çevirmemeli.

Yeni jakuzili/balayı sayfası ancak mevcut sayfaların karşılamadığı farklı kullanıcı ihtiyacına yeterli özgün içerikle cevap verecekse açılmalı. Mevcut odalar sayfasına güçlü bir bölüm eklemek de seçenek. Birbirini kopyalayan sayfalar oluşturulmamalı.

## 5. Yakın dönem eğilimi

Aynı GSC dosyasında tam 28 günlük iki dönem:

| Dönem | Tıklama | Gösterim | CTR |
|---|---:|---:|---:|
| 28 Eylül–25 Ekim 2026 | 108 | 9.482 | %1,14 |
| 26 Ekim–22 Kasım 2026 | 72 | 8.511 | %0,85 |

Tıklamalar %33,3, gösterimler %10,2 azalmış; CTR yaklaşık 0,29 yüzde puan düşmüş. Bu, incelenecek bir düşüştür. Sezon, sorgu karışımı, talep değişimi, sıralama veya sayfa değişiklikleri ayrıştırılmadığından teknik ceza, algoritma güncellemesi ya da tek bir SEO hatası sonucuna varılamaz. Önceki yıl aynı dönem ve sayfa/sorgu bazlı dönem karşılaştırması yok. Ağustos/Kasım kısmi aylarını Eylül/Ekim tam aylarıyla doğrudan kıyaslayarak sonuç çıkarılmadı.

## 6. Analytics kanal görünümü

| Kanal | Oturum | Pay | Etkileşimli oturum |
|---|---:|---:|---:|
| Organic Search | 340 | %56,8 | 216 |
| Direct | 169 | %28,2 | 83 |
| AI Assistant | 43 | %7,2 | 27 |
| Organic Social | 39 | %6,5 | 22 |
| Referral | 4 | %0,7 | 1 |
| Unassigned | 4 | %0,7 | 0 |
| Toplam | 599 | %100 | 349 |

Organik arama mevcut oturumların en büyük kaynağı. AI Assistant etiketiyle 43 oturum var; kaynak/aracı raporu olmadığı için belirli yapay zekâ ürününe atfedilemez. Direct yalnızca adresi elle yazan kişiler demek değildir; etiketsiz kaynaklar da bu gruba girebilir. Bu kanalların gerçek rezervasyon verimi henüz bilinmiyor.

Kanal yüzdeleri yuvarlandığı için toplamları %100,1 görünebilir. Oturumlara ait tekil kullanıcı sayısı bu rapordan türetilmedi.

## 7. Analytics sayfa ve ölçüm bulguları

GA4 sayfa satırlarının görüntüleme toplamı 1.114. Ana sayfa 371, oda listesi 137, rezervasyon 132, iletişim 62 görüntüleme almış. Özel havuzlu oda 105: 54 görüntüleme ve 46 etkin kullanıcı. Rezervasyon sayfası: 132 görüntüleme ve 81 etkin kullanıcı.

GSC'de oda 105'e doğrudan organik tıklama 0 görünürken GA4'te 54 görüntüleme olması çelişki değildir: dönemler farklıdır; diğer kanallar ve site içi gezinti GA4 görüntülemelerini oluşturabilir. Bu iki sayıdan tek bir kullanıcının yolculuğu çıkarılamaz.

### Önemli etkinlikler

- Trafik raporunda toplam 84 önemli etkinlik var.
- Sayfa raporunda bu 84'ün tamamı /contact (62) ve /about (22) satırlarında.
- /reservation ve oda sayfalarında önemli etkinlik 0.
- Raporlarda toplam gelir 0 görünüyor.

Yorum: Bu dağılım, önemli etkinlik tanımlarının incelenmesini gerektiriyor. İletişim/hakkımızda görüntüleme veya farklı bir etkileşim önemli etkinlik olarak işaretlenmiş olabilir; event adları olmadığı için bu yalnızca hipotezdir. Etkinlik adı ve tetiklenme koşulu kontrol edilmeden 84 lead/rezervasyon denemez. /contact'ın 62 görüntüleme ve 62 önemli etkinlik göstermesi aynı tetikleyiciye işaret edebilir, ama kanıtlamaz.

0 gelir ve rezervasyon sayfasında 0 önemli etkinlik, gerçek işletme gelirinin veya rezervasyonun sıfır olduğu anlamına gelmez. Reseliva/telefon/WhatsApp sonuçlarının GA4'e aktarılmaması olasılığı araştırılmalı. 81 rezervasyon sayfası kullanıcısını 81 rezervasyon ya da tamamlanmayan 81 satış olarak yorumlama. Sayfa kullanıcıları toplanarak toplam kullanıcı veya funnel dönüşümü hesaplanmaz.

## 8. Veriye göre ilk sprint ve ajan teslimleri

| Sıra | İş | Sorumlu | Kabul koşulu |
|---|---|---|---|
| 1 | Mevcut 84 önemli etkinliğin isim ve tetikleyicilerini denetle; mevcut kurulumu körlemesine sıfırlama | SEO, Frontend desteği | Sayfa görüntüleme / niyet / gerçek sonuç ayrımı belgeli; çift ölçüm testi |
| 2 | Sorgu-sayfa eşleştirmesi ve oda URL'lerinin indeks/canonical denetimi | SEO | Tahmin yerine URL bazlı kanıt; sorgu ve sayfa brief'i |
| 3 | İki güçlü gezi rehberinden oda ve rezervasyona doğal bağlantı | Pazarlama metin, Frontend uygular, SEO kontrol | İlgili bağlam, mobil çalışır CTA, ölçülebilir yerleşim |
| 4 | Oda listesi ve özel havuzlu/jakuzili oda içeriklerini güçlendir | Üç ajan | Doğru özellik, açıklayıcı başlık, gerçek görsel, ilgili rezervasyon CTA'sı |
| 5 | /en ana sayfa, odalar, oda detayları, iletişim ve rezervasyon | Pazarlama çeviri, Frontend, SEO kontrol | Tam EN içerik, self canonical, karşılıklı hreflang ve dil geçişi |
| 6 | Açık/koyu tema, logo ve mobil rezervasyon erişimi | Frontend | Tutarlı ve erişilebilir tema; rezervasyon ve dil seçimi görünür |
| 7 | Profil/Reseliva ücretsiz bağlantı ve nitelikli trafik değerlendirmesi | SEO + Pazarlama | Sağlayıcı ve profil teyidi; bütçe varsa ayrı reklam taslağı |

Bağlantı ve koordinat gibi küçük düzeltmeler aynı sprintte yapılabilir; bunlar işin stratejik odağını ve EN/tema çalışmalarını durdurmaz. Fiziksel oda sayısı yeniden sorgulanmayacak; fiyat entegrasyonu ilk sprinti bloke etmeyecek.

## 9. Şimdilik gerekli olmayan ek yük

Yeni raporlar veya hesap yetkisi, bu plana başlamak için şart değil. GSC indeksleme ve GA4 etkinlik adı ekranı, ilgili teknik denetim sırasında gerekirse istenir. Google İşletme Profili/Haritalar ve gerçek Reseliva rezervasyon verileri gelmeden oralardaki performans hakkında sayısal teşhis yapılmaz.

İlk başarı ölçütleri: tutarlı ölçüm, ana TR/EN konaklama sayfalarının erişilebilir olması, içerikten odaya geçişin izlenebilmesi, oda sayfalarının görünürlüğünün gelişmesi. Trafik artış yüzdesi veya birincilik garantisi verilmez. İlk kontrol 28 günlük kıyas; SEO etkisi için daha uzun dönem de gerekebilir.

## 10. Hesap ve yorum denetimi

- GSC Grafik, Cihazlar ve Ülkeler: 305 tıklama ve 29.123 gösterimle uzlaşıyor.
- GSC sayfa tablosu: 305 tıklama, 29.631 gösterim. Sayfa ve mülk bazında toplama farkı nedeniyle gösterimler başlık toplamı yerine kullanılmadı.
- Görünen sorgular: 167 tıklama, 19.992 gösterim. Başlık toplamının tamamını açıklamıyor. Bu nedenle görünen marka sorgularından bütün trafiğin marka/markasız payı hesaplanmadı.
- Günlük CTR basit ortalaması yerine toplam tıklama / toplam gösterim kullanıldı.
- Günlük yuvarlatılmış konumlar gösterimle ağırlıklandırıldı; sonuç yaklaşık olarak etiketlendi.
- Trafik raporu ve sayfa raporunun önemli etkinlik toplamı aynı: 84. Etkin kullanıcılar sayfalar arasında toplanmadı.

Google'ın toplama farkları ve anonim sorgu açıklaması: https://support.google.com/webmasters/answer/17010575
Google önemli etkinlik kurulum rehberi: https://support.google.com/analytics/answer/12966437

Not: Dosyaların orijinalleri değiştirilmedi. Bu analiz ve paket güncellemesi canlı site/Google hesaplarında uygulama yapıldığı anlamına gelmez.

## 11. 2 Aralık 2026 GSC dışa aktarımı — güncelleme

**Kaynak ve kapsam:** Kullanıcının 2 Aralık 2026'da sağladığı Search Console CSV dışa aktarımı ve Performans ekran görüntüsü. Arama türü Web; tarih filtresi “Son 3 ay”. Önceki dönem karşılaştırması seçili değil. Ekran görüntüsündeki tarih ekseni yaklaşık 30 Ağustos–28 Kasım 2026'yı gösteriyor; bu rapor için önceki 90 gün veya önceki yıl karşılaştırması mevcut değil. 24 Kasım raporundaki 23 Ağustos–22 Kasım aralığıyla doğrudan performans değişimi hesabı yapılmadı.

### Özet

| Ölçü | Sonuç |
|---|---:|
| Tıklama | 281 |
| Gösterim | 28,2 bin |
| TO | %1 |
| Ortalama konum | 10,2 |
| Türkiye | 276 tıklama / 27.371 gösterim |
| Mobil | 186 tıklama / 22.053 gösterim |

Üç ana URL (`/`, `/blog/kapadokya-gezilecek-yerler`, `/blog/kapadokyada-yapilacak-aktiviteler`) toplam 258 tıklama, yani 281 tıklamanın yaklaşık %91,8'ini alıyor. Bu dağılım, organik ziyaretin ağırlıkla ana sayfa ve gezi içeriğinde toplandığını; oda sayfalarının ise henüz anlamlı organik giriş noktası olmadığını gösteriyor.

| Sayfa | Tıklama | Gösterim | TO | Ortalama konum |
|---|---:|---:|---:|---:|
| `/` | 125 | 5.236 | %2,39 | 10,54 |
| `/blog/kapadokya-gezilecek-yerler` | 69 | 14.678 | %0,47 | 10,2 |
| `/blog/kapadokyada-yapilacak-aktiviteler` | 64 | 5.160 | %1,24 | 7,56 |
| `/rooms` | 0 | 98 | %0 | 32,01 |
| Yedi oda detayının toplamı | 1 | 60 | — | URL'lere göre değişiyor |
| `/reservation` | 0 | 119 | %0 | 23,47 |

Rezervasyon sayfasının organik arama sonucu olarak tıklama almaması tek başına dönüşüm sorunu kanıtı değildir; sayfanın temel rolü site içinden rezervasyon akışına devam etmektir. Arama performansı ile rezervasyon dönüşümü ayrı ölçülmelidir.

### Sorgu bulguları

Marka sorguları arasında `yıldız otel ürgüp` 33 tıklama/716 gösterim, `ürgüp yıldız otel` 11/167, `yıldız otel kapadokya` 9/53 ve `yıldız hotel ürgüp` 5/140 aldı. Bunlar marka görünürlüğünün mevcut olduğunu gösterir; sorgu tablosu tek başına toplam marka dışı payı hesaplamaya yeterli değildir.

Görünen konaklama niyetli sorgulardan bazıları:

| Sorgu | Tıklama | Gösterim | TO | Ortalama konum |
|---|---:|---:|---:|---:|
| `ürgüp otelleri` | 0 | 219 | %0 | 18,16 |
| `ürgüp otel` | 0 | 65 | %0 | 18,85 |
| `ürgüp jakuzili oteller` | 0 | 86 | %0 | 7,42 |
| `ürgüp bölgesindeki jakuzili oteller` | 0 | 65 | %0 | 16,71 |
| `urgup otelleri` | 0 | 51 | %0 | 7,41 |
| `kapadokya otelleri` | 0 | 99 | %0 | 65,45 |

Bu değerler GSC'deki sorgu gösterimleridir; arama hacmi veya zorluk ölçüsü değildir. Ortalama konum sabit bir sıra değildir. Özellikle 51–99 gösterimli sorgularda sıfır tıklama tek başına başlık değişikliği gerekçesi yapılmamalıdır. “Kapadokya gezilecek yerler” sorgusu 6.024 gösterim, 30 tıklama, %0,5 TO ve 10,75 ortalama konum aldı; bu sorgu konaklama değil gezi bilgisi niyetindedir. TO, konum ve sorgu niyetiyle birlikte değerlendirilmelidir.

Sorgu ve sayfa tabloları ayrı dışa aktarıldığından belirli bir sorgunun hangi URL'ye gittiği bu rapordan kesinleştirilemiyor. Konaklama sorgularının URL eşleşmesi için GSC'de ilgili sayfa filtresi uygulanmış sorgu raporu veya sorgu+sayfa boyutlarını birlikte veren dışa aktarım gerekir.

### Teknik indeksleme sinyali ve kod kontrolü

Sağlanan indeksleme ekran görüntüsünde 4 URL “Tarandı - şu anda dizine eklenmiş değil” durumunda:

- `/tours/at-tour`
- `/rooms/room-202`
- `/rooms/room-203`
- `/rooms/room-105`

`/tours/at-tour` için paylaşılan URL Inspection ekranında son tarama 26 Eylül 2026; Googlebot akıllı telefonla tarama izni verilmiş, sayfa getirme başarılı ve dizine eklenmesine izin verilmiş görünüyor. Bulunma kısmında `/tours` yönlendiren sayfa, sitemap için “Geçici işleme hatası” yer alıyor. Bu tek ekran, sitemap hatasının kalıcı olduğunu veya indekslenmemenin nedeni olduğunu kanıtlamıyor. Diğer üç URL için URL Inspection ayrıntısı paylaşılmadığından aynı tarama bulguları onlara genellenemez.

Altı URL “Doğru standart etikete sahip alternatif sayfa” durumunda; ekran görüntüsünde örnek olarak `?tag=Aktiviteler` sayfasının beyan edilen canonical'ı ve Google'ın seçtiği canonical `/blog` olarak aynı. 2 Aralık 2026 tarihli canlı URL testi bu filtre URL'sini “Google tarafından kullanılabilir” gösteriyor; bu, taranabilir/indexlenebilir olduğunu söyler, ayrı URL olarak dizine eklendiğini değil. Google `/blog` adresini canonical seçtiği için filtre URL'sinin ayrı sonuç olarak görünmemesi beklenir. Bu filtre URL'si için indeksleme hatası yok; canonical'ı kaldırmak doğru olmaz. Kullanıcı tarafından seçilen standart sayfa olmadan kopya sayfa sayısı 0.

Güncel kaynak kod tekrar kontrolünde:

- [`app/rooms/page.tsx`](../app/rooms/page.tsx) title ve description içinde Ürgüp, jakuzi ve özel havuz oda niyetlerini zaten hedefliyor. Bu nedenle yalnızca daha fazla anahtar kelime eklemek çözüm olarak önerilmiyor.
- [`app/rooms/RoomsClient.tsx`](../app/rooms/RoomsClient.tsx) oda detaylarına bağlantı veriyor; ancak ilk ekran başlığı genel “ODALAR”, devamındaki ilk ana bölüm doğrudan rezervasyon avantajları. Sitede görünen bu içerik, oda farklarını ilk bakışta anlatmıyor. GSC'deki 0/98 ve 1/60 sonuçlarıyla birlikte, mevcut `/rooms` ve oda detaylarının sayfa içeriği, indekslenebilirliği ve sorgu eşleşmesinin incelenmesini destekliyor; tek başına sıralama nedeni kanıtlamıyor.
- [`app/data/blogPosts.ts`](../app/data/blogPosts.ts) içindeki iki yüksek gösterimli rehberde (`kapadokya-gezilecek-yerler`, `kapadokyada-yapilacak-aktiviteler`) oda veya rezervasyon sayfasına doğrudan içerik bağlantısı bulunmuyor. Başka bir yeni rehberde bu bağlantıların bulunması, söz konusu iki sayfada da var olduğu anlamına gelmiyor.
- [`app/robots.ts`](../app/robots.ts) bu yolları engellemiyor; [`app/sitemap.xml/route.ts`](../app/sitemap.xml/route.ts) mevcut oda ve tur verisinden `/rooms/room-105`, `/rooms/room-202`, `/rooms/room-203` ve `/tours/at-tour` adreslerini üretiyor. [`app/rooms/[roomId]/page.tsx`](../app/rooms/%5BroomId%5D/page.tsx) ve [`app/tours/[tourId]/page.tsx`](../app/tours/%5BtourId%5D/page.tsx) incelenen detaylar için self-canonical ve `index/follow` üretiyor. Bunlar kaynak kod bulgularıdır; canlı yanıt, render edilmiş HTML veya GSC'deki güncel URL Inspection sonucunun yerine geçmez.

### Yorum ve uygulama sınırları

Buradaki ana öncelik, genel %1 TO'yu tek başına “rezillik” olarak ele almak değil; gösterimlerin hangi niyetten geldiğini ve arama ziyaretçisinin uygun oda sayfasına ulaşıp ulaşmadığını düzeltmektir. Gezi niyetli iki yazı çok gösterim alıyor; `/rooms` ile oda detayları ise az gösterim ve çok az tıklama alıyor. Mevcut sayfaları güçlendirmek, bloglardan ilgili oda ve rezervasyon sayfalarına doğal bağlantı vermek ve teknik indeksleme sinyallerini URL bazında doğrulamak yeni, benzer hedefli sayfalar açmaktan önce gelir. Belirli bir sıralama veya trafik artışı garanti edilmez.

| Görev kimliği | Öncelik / sahip | Kanıt ve beklenen etki | Bağımlılık | Kabul koşulu |
|---|---|---|---|---|
| `GSC-2026-12-02-01` | P0 / SEO; URL kontrolünde Frontend desteği | `/tours/at-tour`, `/rooms/room-202`, `/rooms/room-203`, `/rooms/room-105` “Tarandı - şu anda dizine eklenmiş değil”. `at-tour` taraması başarılı ve indeks izni açık; sitemap için tek incelemede geçici hata görülmüş. URL bazında doğrulama yanlış teşhis ve gereksiz değişikliği önler. | Dört URL için güncel URL Inspection; `at-tour` sitemap'inin Search Console'daki durumunun tekrar kontrolü. | Her URL için canlı HTTP durumu, robots/noindex, Google ve kullanıcı canonical'ı, sitemap içinde bulunma/işleme ve iç bağlantılar kaydedilmiş; yalnız kanıtlanan engel düzeltilmiş. `?tag`/`?category` canonical'ları `/blog` ile aynı olduğu için, bu filtreler indekslenmek üzere tasarlanmamışsa değiştirilmemiş. |
| `GSC-2026-12-02-02` | P1 / SEO brief'i ve Pazarlama içerik kontrolü; Frontend uygular | `/rooms`: 0 tıklama/98 gösterim, ortalama konum 32,01; yedi oda detayı: toplam 1 tıklama/60 gösterim. Ürgüp otel ve jakuzili otel sorguları görünürlük alıyor ancak tıklama almıyor. Mevcut oda sayfalarının gerçek özellikleri daha anlaşılır sunması ve doğru niyetle eşleşmesi hedeflenir. | GSC'de `/rooms` ve her oda URL'si için sorgu filtresi; oda/olanak iddialarının doğrulanması. | Mevcut URL'ler korunmuş; her oda kategorisi ve detay sayfası için sorgu→sayfa eşleşmesi kanıtlı veya “bilinmiyor” diye işaretli; title/H1/ilk ekran ve iç bağlantılar benzersiz ve gerçek bilgilere dayalı; yeni kopya landing page açılmamış. |
| `GSC-2026-12-02-03` | P1 / Pazarlama metni; Frontend uygular; SEO doğrular | En çok gösterim alan iki rehber sırasıyla 14.678 ve 5.160 gösterim alıyor; güncel kaynakta bu yazılardan oda/rezervasyon sayfasına doğrudan içerik bağlantısı yok. İlgili konaklama niyetine geçiş kolaylaştırılır. | Oda hedeflerinin `GSC-2026-12-02-02` ile belirlenmesi; metindeki tesis/oda iddialarının doğruluğu. | İki yazıda bağlamlı ve doğru oda/rezervasyon bağlantıları yayında; mobilde çalışıyor; tıklama niyeti gerçek rezervasyon olarak raporlanmıyor. |
| `GSC-2026-12-02-04` | P0 / SEO raporlama | Yeni dışa aktarımda yalnız “Son 3 ay” seçili; düşüş/eğilim veya mevsimsellik kıyası yapılamıyor. | Son 3 ay / önceki 3 ay karşılaştırmalı GSC sorgu ve sayfa raporu; mümkünse önceki yıl aynı dönem. | Dönem ve arama türü açıkça kaydedilmiş; marka/markasız, ülke, cihaz ve sayfa kırılımları ayrılmış; örneklem küçük olduğunda sonuç kesin teşhis gibi sunulmamış. |

### Beklenen takip verisi

Sonraki rapor için GSC Performans ekranında tarih karşılaştırmasını açarak son 3 ayı önceki 3 ayla karşılaştırın; **Sorgular** ve **Sayfalar** sekmelerini ayrı dışa aktarın. Oda sorgularını URL'lerle eşleştirmek için `/rooms` ve oda detayları üzerinde sayfa filtresi uygulayıp sorguları ayrıca dışa aktarın. Dört URL için yeni URL Inspection ekranlarını paylaşın; özellikle `at-tour` sitemap durumunun tekrar kontrolünü yapın. Bu rapor, hesapta bir değişiklik yapıldığı veya URL'lerin canlıda test edildiği anlamına gelmez.

## İlk uygulama brief'i — oda detayları

**Görev:** `GSC-2026-12-02-02a` — `/rooms/room-105`, `/rooms/room-202` ve `/rooms/room-203` sayfalarının Türkçe görünür başlık ve oda açıklamalarını oda niyetine göre netleştirme. Bu, Google'ın bu URL'leri kesin dizine alacağı anlamına gelmez.

**Kanıt:** Üç URL de “Tarandı - şu anda dizine eklenmiş değil” örnekleri arasında. Oda detaylarının tamamı GSC'de 1 tıklama/60 gösterim almış; 202 ve 203'in görünen oda adları `Deluxe Room 202/203`, 105'inki `Havuzlu King Suit`. Kaynakta 202 için oda içinde jakuzi ve 40 m²; 203 için banyoda jakuzi ve 35 m²; 105 için havuz ve 45 m² bilgisi var. Kodda bu sayfalar `RoomDetailClient` ortak bileşenini ve ortak oda verisini kullanıyor.

**Frontend teslimi:**

- `room-105`: görünür H1 ve ilk oda açıklaması havuzlu oda farkını açıkça anlatsın; yalnız işletmece doğrulanmış “özel havuz” ifadesi kullanılsın.
- `room-202`: H1 ve ilk açıklamada jakuzili oda olduğu ve 40 m² bilgisi anlatılsın; mevcut jakuzi/ayrı banyo ayrıntısı korunup daha anlaşılır sunulsun.
- `room-203`: H1 ve ilk açıklamada jakuzili oda ve 35 m² bilgisi anlatılsın; jakuzi konumu banyo olarak belirtilebilir. Kapasite 2 iken ek yatak/aile/3 kişi iddiası çelişkili olduğundan, işletme teyidine kadar bu iddialar başlık ve tanıtım metninde kullanılmasın.
- Her sayfada yalnız o odaya ait gerçek içerik kullanılsın; yeni landing page, sabit fiyat vaadi, yorum/puan, garanti veya doğrulanmamış olanak eklenmesin. URL, canonical, `index/follow`, sitemap kaydı ve İngilizce içerik bu görevde değiştirilmesin.
- `RoomDetailClient` ortak bileşenindeki değişiklikler hedef dışı odaların ve İngilizce sayfaların görünümünü etkilememeli; değişiklik yalnız bu üç Türkçe URL ile sınırlandırılmalı.

**Öncelik:** P1 — oda niyeti ve indekslenme kalitesi.  
**Bağımlılıklar:** Oda 105'in özel havuz bilgisi işletme tarafından daha önce doğrulanmış proje verisidir. Oda 203'ün ek yatak/azami kapasite bilgisi ise oda verisinde çelişkili; doğrulama gelene kadar kapasite vaadi kullanılmamalı.  
**Kabul koşulları:** Üç URL'nin mevcut adresleri korunur; render edilen H1 ve ilk görünür metin oda farkını doğru anlatır; her oda metni benzersiz ve doğrulanmış veriye dayanır; 203'te çelişkili kapasite iddiası kalmaz; hedef dışı oda ve EN sayfaları değişmez. Yayın sonrası status/canonical/robots/sitemap ve GSC URL Inspection tekrar kontrol edilir; indekslenme garantisi verilmez.

**Uygulama durumu — 2 Aralık 2026:** Türkçe oda adları, hero alt başlıkları ve açıklamaları yalnızca bu üç ID için [`RoomDetailClient.tsx`](../app/rooms/%5BroomId%5D/RoomDetailClient.tsx) içinde güncellendi; ilgili title/description ve eski kapasite iddiaları [`page.tsx`](../app/rooms/%5BroomId%5D/page.tsx) içinde düzenlendi. İngilizce route ayrı metadata kullanıyor ve bileşene `locale="en"` gönderiyor; İngilizce içerik değiştirilmedi. Oda veri kaynağı, diğer oda sayfaları, URL, canonical, robots, sitemap ve fiyat alanı değiştirilmedi.

**Doğrulama:** Kaynak incelemesiyle hedef içerik ve İngilizce fallback kontrol edildi. Build/lint çalıştırılamadı; bu ortamda komut çalıştırma aracı mevcut değil. Üretim deploy'u ve Google URL Inspection henüz doğrulanmadı. 203'ün ek yatak metni ortak oda veri kaynağında duruyor ve oda listesi/ana sayfa gibi bu kapsam dışındaki yüzeylerde görünebilir; bu görev yalnızca üç detay URL'sini kapsadı.

