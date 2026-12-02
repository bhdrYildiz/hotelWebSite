# İlk sprint içerik teslimi — MKT-H19-01 / MKT-H19-02

**Tarih:** 24 Kasım 2026  
**Durum:** Frontend'e uygulanmak üzere hazırlanmış metin taslağı; henüz siteye eklenmedi.  
**Kapsam:** Ana sayfa, oda listesi, mevcut yedi online oda ve trafik alan iki Türkçe gezi rehberi. Her metin için EN karşılığı verildi. İngilizce URL'ler henüz uygulamada bulunmadığından EN hedefler planlanan rotalardır; route'lar çalışır olmadan EN bağlantıları yayımlanmamalı.

## Dayanak ve metin kararları

- [Rapor analizi](./RAPOR_ANALIZI.md): GSC döneminde 305 tıklamanın 162'si blog detaylarında; oda detayları toplam 1 tıklama, oda listesi 0 tıklama almış. “Kapadokya gezilecek yerler” 78, “Kapadokya'da yapılacak aktiviteler” 71 tıklama almış.
- [SEO ilk denetimi](./SEO_ILK_DENETIM.md): GSC sorgu ve sayfa tabloları birbirine bağlanmış değil. “Ürgüp otelleri” (0 tıklama/222 gösterim), “Ürgüp jakuzili oteller” (0/74), “Ürgüp jakuzili oda” (0/21), “Kapadokya jakuzili oda” (0/22) sorgu verileri var. Özel havuz sorgusu raporlanan sorgular arasında yok; oda 105 URL'si 0 tıklama/2 gösterim almış. Bu nedenle aşağıdaki kelime-sayfa eşleştirmesi mevcut sayfa/özellik uyumuna dayalı öneridir; sorgu→URL eşleşmesi iddiası değildir.
- Güncel oda verisi: online listede 105 (özel havuz), 301/103/202/203 (jakuzi), 104 ve 106 (jakuzi/havuz özelliği belirtilmeyen oda kayıtları) bulunuyor. Webde yedi oda korunur. Standart odalara jakuzi/havuz eklenmez.
- 203 kaydında ek yatak metni ile `capacity: 2` bilgisi birlikte bulunduğu için aile/üç kişi/ek yatak vaadi bu metinlere alınmadı.
- Fiyat, indirim, garanti, kahvaltı, iptal/iade, manzara, transfer, yorum/puan veya “cave hotel” iddiası eklenmedi. Bu metinler satış/rezervasyon garantisi vermez.

## MKT-H19-01 — Mevcut sayfalar için kelime→sayfa yönlendirmesi

| Arama ihtiyacı | Önerilen mevcut hedef | Kanıt durumu |
|---|---|---|
| Yıldız Hotel / Ürgüp marka araması | Ana sayfa `/` | Marka+konum sorgusu 33 tıklama/717 gösterim; sorgu raporunda URL eşleşmesi yok. |
| Ürgüp'te otel/konaklama seçenekleri | Ana sayfa `/` ve oda keşfi için `/rooms` | “Ürgüp otelleri” 0/222. Hangi URL'nin gösterildiği bilinmiyor. |
| Ürgüp/Kapadokya jakuzili oda | `/rooms` ve mevcut jakuzi sayfaları `/rooms/room-301`, `/rooms/room-103`, `/rooms/room-202`, `/rooms/room-203` | Jakuzi sorguları raporda var; tek tek oda URL'lerine atfedilmemiş. Yeni kopya kategori sayfası açılmıyor. |
| Özel havuzlu oda | `/rooms/room-105`, oda listesinden bağlantı | Özel havuz sorgusu raporda görünmüyor; oda URL'sinin 2 gösterimi hangi sorgudan geldiği bilinmeden yorumlanmıyor. |
| Oda düzeni / iki ayrı yatak | `/rooms/room-106` | Mevcut oda kaydında iki tek kişilik yatak bilgisi var; bu niyet için GSC sorgu verisi paylaşılmamış. |

GSC'de sorgu ve sayfa boyutları aynı raporda/filtrede dışa aktarılınca eşleşme yeniden kontrol edilmeli. Mevcut metinler; gösterim veya sıralama garantisi değil, kullanıcının aradığı oda bilgisini doğru sayfada bulmasına yönelik içerik teslimidir.

## Ana sayfa — `/`

**Yerleşim:** Ana sayfa slider'ının ilk ekrandaki mevcut “YILDIZ OTEL'E / Hoş Geldiniz” metin alanı. Başlık H1, kısa açıklama altında; iki CTA metin alanının altında. Slider görsellerini koru, görselde görünmeyen balon/manzara/oda özelliğini metne ekleme.

**TR**

- **SEO title:** Ürgüp Otel Odaları | Yıldız Hotel Cappadocia
- **Meta description:** Yıldız Hotel Cappadocia'nın Ürgüp'teki oda seçeneklerini inceleyin. Jakuzi bulunan odaları, özel havuzu olan oda 105'i ve farklı yatak düzenine sahip oda 106'yı keşfedin.
- **H1:** Ürgüp'te konaklama için oda seçeneklerini keşfedin
- **Kısa açıklama:** Yıldız Hotel Cappadocia'nın web sitesinde listelenen yedi odayı karşılaştırın. Jakuzi bulunan odaları, özel havuzlu oda 105'i ve iki ayrı yataklı oda 106'yı inceleyin.
- **Birincil buton:** Odaları İncele → `/rooms`
- **İkincil buton:** Müsaitliği Kontrol Et → `/reservation`

**EN**

- **SEO title:** Rooms in Ürgüp | Yıldız Hotel Cappadocia
- **Meta description:** Explore the room options listed online at Yıldız Hotel Cappadocia in Ürgüp, including rooms with a jacuzzi, room 105 with a private pool and twin room 106.
- **H1:** Explore room options for your stay in Ürgüp
- **Short description:** Compare the seven rooms listed online at Yıldız Hotel Cappadocia. Explore rooms with a jacuzzi, room 105 with a private pool, and twin room 106.
- **Primary button:** Explore the Rooms → `/en/rooms` *(planned; route must exist before publishing)*
- **Secondary button:** Check Availability → `/en/reservation` *(planned; route must exist before publishing)*

**Görsel ihtiyacı:** Yeni görsel gerekmiyor. Mevcut slider varlıkları korunabilir; oda özelliğini anlatan bir görsel kullanılacaksa ilgili oda klasöründen odayla birebir eşleşen ve kullanım izni olan gerçek fotoğraf seçilmeli.

## Oda listesi — `/rooms`

**Yerleşim:** PageHero başlığı ve alt metni; ardından mevcut “Neden Web Sitemizden Rezervasyon?” başlığı/açıklaması ve iddia içeren avantaj kartlarının yerine yeni giriş ve oda kartları. Doğrulanmamış garanti/indirim/iptal/otopark/kahvaltı kartlarını yeni metne taşımayın. Mevcut yedi oda kartının her birinde başlık, kısa açıklama ve detay butonu kullanın.

**TR**

- **SEO title:** Ürgüp'te Odalar | Jakuzili ve Özel Havuzlu Seçenekler | Yıldız Hotel
- **Meta description:** Yıldız Hotel Cappadocia'nın Ürgüp'te listelenen yedi oda seçeneğini inceleyin. Jakuzi bulunan odaları, özel havuzu olan oda 105'i ve iki ayrı yataklı oda 106'yı karşılaştırın.
- **H1:** Ürgüp'te oda seçenekleri
- **Giriş başlığı:** Odanıza uygun seçeneği karşılaştırın
- **Giriş metni:** Online oda listemizde jakuzi bulunan farklı odalar, özel havuzlu oda 105 ve iki ayrı yataklı oda 106 yer alıyor. Özellikler oda bazında değişir; karar vermeden önce her odanın detayını inceleyin.
- **Sayfa CTA:** Müsaitliği Kontrol Et → `/reservation`
- **İletişim CTA:** Telefon ve WhatsApp seçenekleri → `/contact` *(yayın öncesi iletişim sayfasındaki hedefler işletme onaylı numaralarla doğrulanmalı)*

**EN**

- **SEO title:** Rooms in Ürgüp | Jacuzzi and Private Pool Options | Yıldız Hotel
- **Meta description:** Explore seven room options listed online at Yıldız Hotel Cappadocia in Ürgüp. Compare rooms with a jacuzzi, room 105 with a private pool and twin room 106.
- **H1:** Room options in Ürgüp
- **Intro heading:** Compare the rooms and choose an option that suits you
- **Intro text:** The rooms listed online include rooms with a jacuzzi, room 105 with a private pool, and twin room 106. Features vary by room, so review each room's details before choosing.
- **Page CTA:** Check Availability → `/en/reservation` *(planned; route must exist before publishing)*
- **Contact CTA:** Phone and WhatsApp options → `/en/contact` *(planned; route and contact destinations must be verified before publishing)*

### Oda kartları

Kart başlığı H3 olmalı; açıklama başlığın altında; her karttaki buton doğrudan ilgili mevcut oda URL'sini açmalı. EN rotaları aşağıdaki gibi planlanır ve EN sayfaları yayımlanmadan hedef olarak kullanılmaz.

| Oda / hedef | TR başlık ve kısa açıklama | TR buton | EN heading and short description | EN button / target |
|---|---|---|---|---|
| 105 — `/rooms/room-105` | **Özel havuzlu oda 105.** Oda 105'in havuz ve diğer oda özelliklerini kendi detay sayfasında inceleyin. | Oda 105'i İncele → `/rooms/room-105` | **Room 105 with a private pool.** Review the pool and other listed features on the room details page. | View Room 105 → `/en/rooms/room-105` *(planned)* |
| 301 — `/rooms/room-301` | **Teraslı ve jakuzili king suit 301.** Oda 301'de teras ve jakuzi bulunur. | Oda 301'i İncele → `/rooms/room-301` | **King Suite 301 with a terrace and jacuzzi.** Room 301 has a terrace and a jacuzzi. | View Room 301 → `/en/rooms/room-301` *(planned)* |
| 103 — `/rooms/room-103` | **Balkonlu ve jakuzili suit 103.** Oda 103'te balkon ve jakuzi bulunur. | Oda 103'ü İncele → `/rooms/room-103` | **Suite 103 with a balcony and jacuzzi.** Room 103 has a balcony and a jacuzzi. | View Room 103 → `/en/rooms/room-103` *(planned)* |
| 202 — `/rooms/room-202` | **Jakuzili oda 202.** Oda 202'nin jakuzi özelliğini ve diğer bilgilerini inceleyin. | Oda 202'yi İncele → `/rooms/room-202` | **Room 202 with a jacuzzi.** Review the jacuzzi and other listed room details. | View Room 202 → `/en/rooms/room-202` *(planned)* |
| 203 — `/rooms/room-203` | **Jakuzili oda 203.** Jakuzi banyo bölümündedir; diğer oda bilgilerini detay sayfasında inceleyin. | Oda 203'ü İncele → `/rooms/room-203` | **Room 203 with a jacuzzi in the bathroom.** See the room page for other details. | View Room 203 → `/en/rooms/room-203` *(planned)* |
| 104 — `/rooms/room-104` | **Taş oda 104.** Oda 104'ün mevcut donanım ve ölçü bilgilerini inceleyin. | Oda 104'ü İncele → `/rooms/room-104` | **Stone Room 104.** Review the listed room features and size. | View Room 104 → `/en/rooms/room-104` *(planned)* |
| 106 — `/rooms/room-106` | **İki ayrı yataklı taş oda 106.** Oda kaydında iki tek kişilik yatak belirtilmiştir. | Oda 106'yı İncele → `/rooms/room-106` | **Twin Stone Room 106.** The room listing specifies two single beds. | View Room 106 → `/en/rooms/room-106` *(planned)* |

**Kart görselleri:** Her kartta yalnızca ilgili oda klasöründeki gerçek oda fotoğrafı kullanılmalı. Oda özelliğini göstermeyen genel görseli jakuzi/havuz kanıtı gibi sunmayın; görsel üretimiyle odaya özellik eklemeyin.

## Oda detay sayfaları

**Yerleşim:** Her sayfada PageHero H1'i ve mevcut “{oda adı} sizi bekliyor” başlığı/açıklama bloğu aşağıdaki metinle değiştirilsin. Müsaitlik CTA'sı aynı oda detayındaki rezervasyon bölümünde yer alsın. Hedef şimdilik ortak `/reservation`; bu linkin oda seçimini Reseliva'ya aktardığı iddia edilmemeli.

| Sayfa | TR H1 | TR kısa açıklama | EN H1 | EN short description | CTA ve hedef |
|---|---|---|---|---|---|
| 105 | Özel havuzlu oda 105 | Oda 105, özel havuzlu seçenektir. Havuz ve diğer oda özelliklerini inceleyin; konaklama tarihleriniz için müsaitliği kontrol edin. | Room 105 with a private pool | Room 105 is the hotel's room with a private pool. Review its listed features and check availability for your dates. | **Müsaitliği Kontrol Et** → `/reservation`; EN **Check Availability** → `/en/reservation` *(planned)* |
| 301 | Teraslı ve jakuzili king suit 301 | Oda 301'de teras ve jakuzi bulunur. Odanın diğer özelliklerini inceleyip tarihleriniz için müsaitliği kontrol edin. | King Suite 301 with a terrace and jacuzzi | Room 301 has a terrace and a jacuzzi. Review the other room details and check availability for your dates. | **Müsaitliği Kontrol Et** → `/reservation`; EN **Check Availability** → `/en/reservation` *(planned)* |
| 103 | Balkonlu ve jakuzili suit 103 | Oda 103'te balkon ve jakuzi bulunur. Odanın diğer özelliklerini inceleyip tarihleriniz için müsaitliği kontrol edin. | Suite 103 with a balcony and jacuzzi | Room 103 has a balcony and a jacuzzi. Review the other room details and check availability for your dates. | **Müsaitliği Kontrol Et** → `/reservation`; EN **Check Availability** → `/en/reservation` *(planned)* |
| 202 | Jakuzili oda 202 | Oda 202'de jakuzi bulunur. Odanın mevcut özelliklerini ve görsellerini inceleyip tarihleriniz için müsaitliği kontrol edin. | Room 202 with a jacuzzi | Room 202 has a jacuzzi. Review its listed features and photos, then check availability for your dates. | **Müsaitliği Kontrol Et** → `/reservation`; EN **Check Availability** → `/en/reservation` *(planned)* |
| 203 | Jakuzili oda 203 | Oda 203'ün banyo bölümünde jakuzi bulunur. Diğer özellikler için oda detaylarını inceleyip tarihleriniz için müsaitliği kontrol edin. | Room 203 with a jacuzzi in the bathroom | The jacuzzi in room 203 is in the bathroom. Review the other listed features and check availability for your dates. | **Müsaitliği Kontrol Et** → `/reservation`; EN **Check Availability** → `/en/reservation` *(planned)* |

**Ortak ikincil CTA:** Tüm Oda Seçenekleri → `/rooms`; EN All Room Options → `/en/rooms` *(planned)*. Telefon/WhatsApp butonu metni gerekiyorsa “Telefon ve WhatsApp seçenekleri” → `/contact` kullanılsın; mevcut iletişim hedefleri onaylanmadan doğrudan `tel:` veya `wa.me` adresi kopyalanmasın.

## Gezi rehberi 1 — Kapadokya’da Gezilecek Yerler

- **Sayfa:** `/blog/kapadokya-gezilecek-yerler`
- **Yerleşim:** Mevcut “Özet Rota Akışı” maddelerinden ve kapanış paragrafından sonra, yazının sonuna yeni H2 bölümü.
- **İç link hedefleri:** `/rooms`, `/rooms/room-105`, `/reservation`.

**TR — başlık ve metin**

```markdown
## Kapadokya Rotanız İçin Ürgüp'te Oda Seçenekleri

Kapadokya'da gezeceğiniz durakları planlarken konaklama seçeneğinizi de ihtiyaçlarınıza göre değerlendirin. Yıldız Hotel Cappadocia'nın Ürgüp'te listelenen [oda seçeneklerini](/rooms) inceleyebilir; jakuzi bulunan odalarla [özel havuzlu oda 105'in](/rooms/room-105) özelliklerini ayrı ayrı karşılaştırabilirsiniz. Oda özellikleri değiştiği için seçim yapmadan önce ilgili oda detayını okuyun.
```

- **Birincil buton:** Oda Seçeneklerini İncele → `/rooms`
- **İkincil buton:** Tarihler İçin Müsaitliği Kontrol Et → `/reservation`

**EN — future `/en` article equivalent**

```markdown
## Room Options in Ürgüp for Your Cappadocia Itinerary

As you plan the places to visit in Cappadocia, consider which room features suit your stay. Browse the [room options listed at Yıldız Hotel Cappadocia in Ürgüp](/en/rooms), and compare the jacuzzi room options with [room 105, which has a private pool](/en/rooms/room-105). Features vary by room, so review the relevant room details before choosing.
```

- **Primary button:** Explore Room Options → `/en/rooms` *(planned)*
- **Secondary button:** Check Availability for Your Dates → `/en/reservation` *(planned)*

## Gezi rehberi 2 — Kapadokya’da Yapılacak Aktiviteler

- **Sayfa:** `/blog/kapadokyada-yapilacak-aktiviteler`
- **Yerleşim:** Yazının mevcut son paragrafından sonra, kapanış bölümü olarak yeni H2.
- **İç link hedefleri:** `/rooms`, `/rooms/room-301`, `/reservation`.

**TR — başlık ve metin**

```markdown
## Günlük Planınıza Uygun Bir Oda Seçin

Balon, yürüyüş, müze ve tur planınızı yaptıktan sonra konaklama tercihinizi de nasıl bir odada kalmak istediğinize göre belirleyin. Ürgüp'te listelenen [oda seçenekleri arasında](/rooms) jakuzi bulunan odalar yer alıyor; örneğin [oda 301'de teras ve jakuzi](/rooms/room-301) bulunuyor. Oda özelliklerini kendi sayfasında inceleyin ve tarihleriniz için müsaitliği kontrol edin.
```

- **Birincil buton:** Odaları Karşılaştır → `/rooms`
- **İkincil buton:** Müsaitliği Kontrol Et → `/reservation`

**EN — future `/en` article equivalent**

```markdown
## Choose a Room to Suit Your Itinerary

Once you have planned your balloon flight, walks, museums or tours, consider which room features suit your stay. The [room options listed in Ürgüp](/en/rooms) include rooms with a jacuzzi; for example, [room 301 has a terrace and a jacuzzi](/en/rooms/room-301). Review the individual room details and check availability for your dates.
```

- **Primary button:** Compare the Rooms → `/en/rooms` *(planned)*
- **Secondary button:** Check Availability → `/en/reservation` *(planned)*

**Görsel ihtiyacı:** Yeni görsel zorunlu değil. Bölüm oda fotoğrafıyla desteklenecekse yalnızca kullanım izni olan, bağlantı verilen odaya ait mevcut gerçek fotoğraf kullanılmalı; gezi rehberinin mevcut kapak görseli değiştirilmek zorunda değil.

## Frontend uygulama teslimi

**Görev kimliği:** `FE-MKT-H19-01`  
**Sorumlu:** Frontend.  
**Dayanak:** Bu dosyadaki MKT-H19-01 kelime-sayfa yönlendirmesi ve MKT-H19-02 nihai TR/EN kopyaları.

**Yapılacak iş**

1. Ana sayfa slider'ına H1, kısa açıklama ve `/rooms`, `/reservation` CTA'larını yerleştir; homepage title/description'ı yukarıdaki TR metinle eşleştir.
2. `/rooms` PageHero ve giriş/avantaj alanını yeni başlık, açıklama ve kart kopyalarıyla değiştir; mevcut yedi online oda kartını koru. Doğrulanmamış indirim/garanti/iptal/otopark/kahvaltı iddialarını bu içerik alanında yayımlama.
3. Yedi oda kartını mevcut oda URL'lerine bağla. Beş jakuzi/özel havuz detayında H1 ve kısa açıklamayı bu dosyadaki oda metinleriyle eşleştir; diğer iki oda kaydına jakuzi/havuz niteliği ekleme.
4. İki Türkçe rehberin sonuna verilen Markdown bölümlerini ekle; iç link ve butonlar aynı hedefe doğru gitsin. Sayfa içi bağlantılara kampanya UTM'si ekleme.
5. İngilizce kopyayı yalnızca karşılık gelen `/en` sayfaları ve hedefleri gerçekten mevcut, çevrilmiş ve kendi canonical/hreflang düzeni tamamlanmışsa yayımla. Şu an bu route'lar taslak hedeflerdir.
6. Telefon/WhatsApp CTA'sı eklenirse `/contact` içindeki hedefleri işletmece onaylı numarayla doğrula; maskelenmiş veya tutarsız `wa.me` adresini kopyalama.

**Tamamlanma koşulları**

- Her içerik doğru sayfa ve bölümde; TR metin Türkçe URL'lerde, EN metin yalnız çalışan EN URL'lerde. Ana sayfa ve oda listesinin ana içerik başlığı tek, sayfaya özgü H1 olmalı.
- Her buton hedefi HTTP 200 veren doğru oda/rezervasyon/iletişim sayfasına gider; EN route'lar yoksa linkler yayımlanmaz.
- Oda başlıkları ve açıklamaları özellikleri oda bazında doğru ayırır; 105 özel havuz, 301/103/202/203 jakuzi; 104/106'ya jakuzi/havuz iddiası eklenmez. 203'e kapasite/ek yatak iddiası eklenmez.
- Kullanılmayan fiyat, indirim, manzara, iptal, kahvaltı, transfer veya paket vaadi yok; yeni/üretilmiş özellik görseli yok.
- Mobil görünümde metin ve CTA'lar okunaklı/tıklanabilir; oda kartı butonları doğru oda detayına gider.
- SEO uygulama sonrası render edilmiş title/H1/description, canonical, iç linkler ve varsa EN hreflang eşleşmesini kontrol eder. Bu metin teslimi sıralama veya rezervasyon artışı garantisi değildir.

## Açık kararlar

- `/contact` sayfasındaki telefon/WhatsApp hedeflerinin işletme tarafından kullanılacak doğru numaralarla teyidi. Teyit gelene kadar yeni doğrudan numara/WhatsApp URL'si yazılmadı.
- 203 numaralı odanın ek yatak ve kapasite koşulları. Mevcut kayıtlardaki farklılık nedeniyle metinde aile/üç kişi vaadi yok.
- EN route'lar şu an uygulamada yok; İngilizce metinler ve link hedefleri hazır taslaklardır, yayına alınmış değildir.

**Değişen dosya:** Yalnızca bu pazarlama içerik teslim belgesi; uygulama kodu değiştirilmedi.
