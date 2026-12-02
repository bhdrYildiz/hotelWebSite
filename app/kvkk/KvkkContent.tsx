import Header from "../components/Header";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";

export default function KvkkContent({
  locale = "tr",
}: {
  locale?: "tr" | "en";
}) {
  const isEnglish = locale === "en";

  return (
    <>
      <Header />
      <main lang={locale} className="bg-white font-cormorant">
        <PageHero
          title={
            isEnglish
              ? "PERSONAL DATA PROTECTION NOTICE"
              : "KVKK AYDINLATMA METNİ"
          }
          subtitle={
            isEnglish
              ? "- PROTECTION OF PERSONAL DATA -"
              : "- KİŞİSEL VERİLERİN KORUNMASI -"
          }
          backgroundImage="/images/otelBahce/resim3.jpg"
          breadcrumbs={[
            { label: isEnglish ? "HOME" : "ANA SAYFA", href: isEnglish ? "/en" : "/" },
            {
              label: isEnglish
                ? "PERSONAL DATA PROTECTION NOTICE"
                : "KVKK AYDINLATMA",
            },
          ]}
        />
        <article className="mx-auto max-w-[900px] px-6 py-16 text-[#1c2c34] md:py-20">
          <div className="space-y-10 leading-relaxed">
            <section className="space-y-4">
              <h2 className="text-3xl">
                {isEnglish ? "Identity of the Data Controller" : "Veri Sorumlusunun Kimliği"}
              </h2>
              <p>
                {isEnglish
                  ? "Under the Personal Data Protection Law No. 6698, the data controller is Yıldız Hotel Cappadocia."
                  : <>6698 sayılı Kişisel Verilerin Korunması Kanunu kapsamında veri sorumlusu Yıldız Otel Kapadokya&apos;dır.</>}
              </p>
              <p>
                Kavaklıönü Mah., Atatürk Blv. No:61, Ürgüp / Nevşehir<br />
                {isEnglish ? "Phone" : "Telefon"}: 0 (384) 341 46 10<br />
                {isEnglish ? "Email" : "E-posta"}: info@yildizhotelcappadocia.com
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl">
                {isEnglish ? "Personal Data Processed" : "İşlenen Kişisel Veriler"}
              </h2>
              <p>
                {isEnglish
                  ? "Through the contact forms on this website, we may process your full name, email address, telephone number, subject and message. As part of Google Analytics, device, browser, approximate location and website usage information may be processed through cookies."
                  : "Web sitesindeki iletişim formları aracılığıyla ad-soyad, e-posta adresi, telefon numarası, konu ve mesaj içeriği işlenebilir. Google Analytics analizi kapsamında cihaz, tarayıcı, yaklaşık konum ve site kullanım bilgileri çerezler aracılığıyla işlenebilir."}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl">
                {isEnglish
                  ? "Purposes and Legal Grounds for Processing"
                  : "İşleme Amaçları ve Hukuki Sebepler"}
              </h2>
              <p>
                {isEnglish
                  ? "Personal data is processed to assess contact requests, provide information about reservations or tours, improve service quality and security, and analyze website usage. Processing is carried out under KVKK provisions on the basis of your explicit consent, the establishment or performance of a contract, compliance with legal obligations, and legitimate interests."
                  : "Kişisel veriler; iletişim taleplerini değerlendirmek, rezervasyon veya tur ile ilgili bilgi vermek, hizmet kalite ve güvenliğini geliştirmek ve site kullanımını analiz etmek amacıyla işlenmektedir. İşleme, açık rızanız, sözleşmenin kurulması veya ifası, hukuki yükümlülüklerin yerine getirilmesi ve meşru menfaatler dahilindeki KVKK hükümlerine göre gerçekleştirilir."}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl">{isEnglish ? "Data Transfers" : "Aktarım"}</h2>
              <p>
                {isEnglish
                  ? "Data may be transferred to service providers to the extent necessary to fulfil your request or provide services. Google Analytics data is processed only if you give consent to analytics cookies."
                  : "Veriler, talebin yerine getirilmesi veya hizmetlerin sunulması için gerekli ölçüde hizmet sağlayıcılara aktarılabilir. Google Analytics verileri yalnızca analitik çerezlere açık onay vermeniz halinde işlenir."}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl">{isEnglish ? "Your Rights" : "Haklarınız"}</h2>
              <p>
                {isEnglish
                  ? "Under Article 11 of KVKK, you have the right to learn whether your personal data is being processed, request information about its processing, review whether it is used for its intended purposes, request correction of inaccurate data and, under the conditions set out in the law, request its deletion or destruction."
                  : "KVKK'nın 11. maddesi kapsamında kişisel verilerinizin işlenip işlenmediğini öğrenme, bilgilendirme talep etme, amaçlara uygun kullanılmasını inceleme, yanlış verilerin düzeltilmesini isteme ve kanunda öngörülen koşullarda verilerin silinmesini veya yok edilmesini talep etme haklarına sahipsiniz."}
              </p>
              <p>
                {isEnglish
                  ? "You may send your requests to info@yildizhotelcappadocia.com or submit them in writing to the hotel's address."
                  : "Taleplerinizi info@yildizhotelcappadocia.com adresine veya otel adresine yazılı olarak gönderebilirsiniz."}
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer locale={locale} />
    </>
  );
}
