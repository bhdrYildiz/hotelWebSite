"use client";

import Header from "../components/Header";
import Footer from "../components/Footer";
import PageHero from "../components/PageHero";

export default function CookiePolicyClient({
  locale = "tr",
}: {
  locale?: "tr" | "en";
}) {
  const isEnglish = locale === "en";

  const openPreferences = () => {
    window.dispatchEvent(new Event("open-cookie-preferences"));
  };

  return (
    <>
      <Header />
      <main lang={locale} className="bg-white font-cormorant">
        <PageHero
          title={isEnglish ? "COOKIE POLICY" : "ÇEREZ POLİTİKASI"}
          subtitle={isEnglish ? "- WEBSITE COOKIES -" : "- WEB SİTESİ ÇEREZLERİ -"}
          backgroundImage="/images/otelBahce/resim3.jpg"
          breadcrumbs={[
            { label: isEnglish ? "HOME" : "ANA SAYFA", href: isEnglish ? "/en" : "/" },
            { label: isEnglish ? "COOKIE POLICY" : "ÇEREZ POLİTİKASI" },
          ]}
        />
        <article className="mx-auto max-w-[900px] px-6 py-16 text-[#1c2c34] md:py-20">
          <div className="space-y-10 leading-relaxed">
            <section className="space-y-4">
              <h2 className="text-3xl">
                {isEnglish ? "What Are Cookies?" : "Çerezler Nelerdir?"}
              </h2>
              <p>
                {isEnglish
                  ? "Cookies are small text files that a website you visit may save on your device or browser. They may be used for functions such as maintaining a session, remembering preferences and measuring website performance."
                  : "Çerezler, ziyaret ettiğiniz web sitesinin cihazınıza veya tarayıcınıza kaydedebileceği küçük metin dosyalarıdır. Çerezler; oturumun sürdürülmesi, tercihler ve site performansının ölçümü gibi işlevler için kullanılabilir."}
              </p>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl">Google Analytics</h2>
              <p>
                {isEnglish
                  ? "We use Google Analytics to measure visit counts, page views, approximate location, device and browser types, and general usage of the website. This information is used to improve website performance and user experience."
                  : "Sitemizde Google Analytics kullanılarak ziyaret sayıları, sayfa görüntülenmeleri, yaklaşık konum, cihaz ve tarayıcı türleri ile site içindeki genel kullanım verileri ölçülmektedir. Bu veriler site performansını ve kullanıcı deneyimini geliştirmek amacıyla kullanılır."}
              </p>
              <p>
                {isEnglish
                  ? "Google Analytics cookies are disabled by default and run only if you select “Accept” in the cookie banner."
                  : "Google Analytics çerezleri varsayılan olarak devre dışıdır ve yalnızca çerez bandında “Kabul Et” seçeneğini seçmeniz hâlinde çalışır."}
              </p>
            </section>

            <section
              className="space-y-4"
              aria-label={isEnglish ? "Cookie preferences" : "Çerez tercihleri"}
            >
              <h2 className="text-3xl">
                {isEnglish ? "Managing Your Preferences" : "Tercihlerinizi Yönetme"}
              </h2>
              <p>
                {isEnglish
                  ? "You can change your analytics cookie consent at any time."
                  : "Daha önce verdiğiniz analitik çerez onayını istediğiniz zaman değiştirebilirsiniz."}
              </p>
              <button
                type="button"
                onClick={openPreferences}
                className="mt-2 cursor-pointer bg-[#1c2c34] px-6 py-3 text-sm text-white transition hover:bg-[#ab9a8b]"
              >
                {isEnglish ? "Manage Cookie Preferences" : "Çerez Tercihlerini Yönet"}
              </button>
            </section>

            <section className="space-y-4">
              <h2 className="text-3xl">
                {isEnglish ? "Your Browser Settings" : "Tarayıcı Ayarlarınız"}
              </h2>
              <p>
                {isEnglish
                  ? "You can delete or block cookies in your browser settings. Blocking cookies may affect how some website features work."
                  : "Çerezleri tarayıcı ayarlarınızdan silebilir veya engelleyebilirsiniz. Çerezlerin engellenmesi sitenin bazı özelliklerinin çalışma şeklini etkileyebilir."}
              </p>
            </section>
          </div>
        </article>
      </main>
      <Footer locale={locale} />
    </>
  );
}
