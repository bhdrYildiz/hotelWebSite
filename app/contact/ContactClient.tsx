'use client';

import {
  MapPin,
  Phone,
  Navigation,
  ChevronDown
} from 'lucide-react';
import { Facebook, Instagram } from "lucide-react";
import { FaTripadvisor, FaWhatsapp } from "react-icons/fa";
import { useState, type FormEvent } from 'react';
import Footer from '../components/Footer';
import Header from '../components/Header';
import Link from 'next/link';
import PageHero from '../components/PageHero';
import Image from 'next/image';

const englishApiErrors: Record<string, string> = {
  "Lütfen ad, e-posta ve mesaj alanlarını doldurun.":
    "Please complete the name, email and message fields.",
  "Sunucu mail ayarları eksik (ENV).":
    "The server email settings are incomplete. Please contact us directly by phone or email.",
  "Mail gönderilemedi. SMTP ayarlarını kontrol edin.":
    "We couldn't send your message. Please contact us directly by phone or email.",
};

export default function ContactClient({
  locale = "tr",
}: {
  locale?: "tr" | "en";
}) {
  const isEnglish = locale === "en";
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<null | { type: "ok" | "error"; msg: string }>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    const formEl = e.currentTarget;
    setStatus(null);

    const form = new FormData(formEl);

    const name = String(form.get("fullName") || "").trim();
    const email = String(form.get("email") || "").trim();
    const phone = String(form.get("phone") || "").trim();
    const message = String(form.get("message") || "").trim();

    const validPhone = /^05[0-9]{9}$/.test(phone);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name) {
      setStatus({
        type: "error",
        msg: isEnglish ? "Please enter your full name." : "Lütfen ad soyad giriniz.",
      });
      return;
    }

    if (!validPhone) {
      setStatus({
        type: "error",
        msg: isEnglish
          ? "Please enter a valid phone number (05XXXXXXXXX)."
          : "Lütfen geçerli bir telefon numarası giriniz (05XXXXXXXXX).",
      });
      return;
    }

    if (!emailRegex.test(email)) {
      setStatus({
        type: "error",
        msg: isEnglish
          ? "Please enter a valid email address."
          : "Lütfen geçerli bir e-posta adresi giriniz.",
      });
      return;
    }

    if (!message) {
      setStatus({
        type: "error",
        msg: isEnglish
          ? "Please enter a message."
          : "Lütfen mesaj alanını doldurunuz.",
      });
      return;
    }

    setIsSending(true);

    const payload = {
      source: "contact",
      name: String(form.get("fullName") || "").trim(),
      email: String(form.get("email") || "").trim(),
      phone: String(form.get("phone") || "").trim(),
      subject: String(form.get("subject") || "").trim(),
      message: String(form.get("message") || "").trim(),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok || !data.ok) {
        const apiError = data.error || "";
        setStatus({
          type: "error",
          msg: isEnglish
            ? englishApiErrors[apiError] ?? "Unable to send your message. Please try again."
            : apiError || "Gönderim başarısız.",
        });
        return;
      }

      setStatus({
        type: "ok",
        msg: isEnglish
          ? "Your message has been received. We will get back to you as soon as possible."
          : "Mesajınız alındı. En kısa sürede dönüş yapacağız.",
      });
      formEl.reset()
    } catch (err) {
      console.error("FETCH_ERROR:", err);
      setStatus({
        type: "error",
        msg: isEnglish
          ? "Connection error. Please try again."
          : "Bağlantı hatası. Lütfen tekrar deneyin.",
      });
    } finally {
      setIsSending(false);
    }
  }

  const faqs = isEnglish
    ? [
      {
        question: "How can I request an early check-in or late check-out?",
        answer:
          "Requests for early check-in or late check-out are subject to availability. Please contact us before your arrival.",
      },
      {
        question: "What is the cancellation policy?",
        answer:
          "Cancellation terms may vary depending on your selected dates and promotion. Please contact us for details.",
      },
      {
        question: "Is there an age limit for making a reservation?",
        answer:
          "The primary guest must be at least 18 years old to make a reservation.",
      },
      {
        question: "Can I reserve more than one room at a time?",
        answer:
          "Yes, you can reserve more than one room for the same dates. Our reservations team can help with the details.",
      },
      {
        question: "How can I share special requests?",
        answer:
          "You can add a note during your reservation or contact us directly with your special requests.",
      },
    ]
    : [
    {
      question: 'Otele erken giriş veya geç çıkış talebini nasıl iletebilirim?',
      answer:
        'Erken giriş veya geç çıkış talepleri müsaitliğe göre değerlendirilmektedir. Lütfen varışınızdan önce bizimle iletişime geçin.'
    },
    {
      question: 'İptal politikası nedir?',
      answer:
        'Rezervasyon iptal koşulları, seçtiğiniz tarihler ve kampanyaya göre değişiklik gösterebilir. Detaylı bilgi için bizimle iletişime geçebilirsiniz.'
    },
    {
      question: 'Rezervasyon için yaş sınırı var mı?',
      answer:
        'Rezervasyon işlemlerinde ana misafirin 18 yaşını doldurmuş olması gerekmektedir.'
    },
    {
      question: 'Aynı anda birden fazla oda rezerve edebilir miyim?',
      answer:
        'Evet, aynı tarihler için birden fazla oda rezerve edebilirsiniz. Detaylar için rezervasyon ekibimiz size yardımcı olur.'
    },
    {
      question: 'Özel isteklerimi nasıl iletebilirim?',
      answer:
        'Rezervasyon sırasında not düşebilir veya doğrudan bize ulaşarak özel isteklerinizi iletebilirsiniz.'
    }
  ];

  return (
    <>
      <Header />
      <main lang={locale} className="bg-[#ffffff] font-cormorant text-[#1c2c34]">
        <PageHero
          title={isEnglish ? "CONTACT" : "İLETİŞİM"}
          subtitle={isEnglish ? "- GET IN TOUCH WITH US -" : "- BİZİMLE İLETİŞİME GEÇİN -"}
          backgroundImage="/images/banner.jpg"
          breadcrumbs={[
            { label: isEnglish ? "HOME" : "ANA SAYFA", href: isEnglish ? "/en" : "/" },
            { label: isEnglish ? "CONTACT" : "İLETİŞİM" },
          ]}
        />

        <section className="bg-white">
          <div className="max-w-[1400px] mx-auto px-6 py-16">
            <div className="grid lg:grid-cols-2 gap-12 items-start">
              <div className="w-full h-[420px] sm:h-[620px] border border-black/10">
                <iframe
                  title={isEnglish ? "Yıldız Hotel Location" : "Yıldız Hotel Konumu"}
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3055.67950900664!2d34.91486377633296!3d38.63261497177908!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x152a5cdd1a34f68b%3A0xfba04847217ba7b8!2sY%C4%B1ld%C4%B1z%20Hotel!5e0!3m2!1str!2str!4v1718123456789!5m2!1str!2str"
                  width="100%"
                  height="100%"
                  className="w-full h-full"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>

              <div className="space-y-8">
                <div className="space-y-4">
                  <h2 className="text-3xl md:text-3xl tracking-wide leading-relaxed text-[#1c2c34] font-bold">
                    {isEnglish
                      ? "WOULD YOU LIKE TO BOOK ONLINE OR ASK US A QUESTION?"
                      : "ONLINE REZERVASYON VEYA BİLGİ ALMAK MI İSTİYORSUNUZ?"}
                  </h2>
                  <p className="text-base leading-relaxed tracking-wide text-[#1c2c34]">
                    {isEnglish
                      ? "You can make an online reservation directly or contact us if you need more information."
                      : "Otelimize direkt olarak online rezervasyon yapabilir veya bilgi almak istediğiniz konular hakkında bizimle iletişime geçebilirsiniz."}
                  </p>
                  <Link
                    href={isEnglish ? "/en/reservation" : "/reservation"}
                    className="inline-flex min-h-11 items-center justify-center bg-[#1c2c34] px-5 py-2 text-sm text-white hover:bg-[#ab9a8b] transition-colors"
                  >
                    {isEnglish ? "Check Availability" : "Müsaitliği Kontrol Et"}
                  </Link>
                </div>

                <div className="space-y-6 text-[#1c2c34]">
                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-full border border-black/10 flex items-center justify-center text-[#ab9a8b] transition-colors duration-200 hover:border-black/30 hover:text-black">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-base tracking-wide uppercase text-[#1c2c34] mb-1">
                        {isEnglish ? "Location" : "Konum"}
                      </p>
                      <p className="text-sm text-[#1c2c34]">
                        Kavaklıönü Mah., Atatürk Blv. No:61, 50400 Ürgüp/Nevşehir
                      </p>
                      <Link
                        href="https://www.google.com/maps/place//data=!4m2!3m1!1s0x152a5cdd1a34f68b:0xfba04847217ba7b8"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-[#ab9a8b] font-bold hover:underline inline-block mt-2 hover:text-black transition-colors"
                      >
                        {isEnglish ? "Get Directions" : "Yol Tarifi Al"}
                      </Link>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-full border border-black/10 flex items-center justify-center text-[#ab9a8b] transition-colors duration-200 hover:border-black/30 hover:text-black">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-base tracking-wide uppercase text-[#1c2c34] mb-1">
                        {isEnglish ? "Reservations" : "Rezervasyon"}
                      </p>
                      <a href="tel:+903843414610" className="block text-sm text-[#1c2c34] hover:underline">0 (384) 341 46 10</a>
                      <a href="tel:+905325645277" className="block text-sm text-[#1c2c34] hover:underline">+90 532 564 52 77</a>
                      <a href="mailto:info@yildizhotelcappadocia.com" className="block text-sm text-[#1c2c34] hover:underline">info@yildizhotelcappadocia.com</a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="h-12 w-12 rounded-full border border-black/10 flex items-center justify-center text-[#ab9a8b] transition-colors duration-200 hover:border-black/30 hover:text-black">
                      <Navigation className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-base tracking-wide uppercase text-[#1c2c34] mb-1">
                        {isEnglish ? "Social" : "Sosyal"}
                      </p>
                      <p className="text-sm text-[#1c2c34]">
                        {isEnglish
                          ? "Follow us on social media."
                          : "Sosyal medyada bizi takip edin."}
                      </p>
                      <div className="flex items-center gap-3 mt-3">
                        <Link
                          href="https://www.facebook.com/urgupyildizhotel"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-10 w-10 rounded-full border border-black/10 flex items-center justify-center text-[#6b6b6b] transition-colors hover:text-black hover:border-black/30"
                          aria-label="Facebook"
                        >
                          <Facebook className="h-4 w-4" />
                        </Link>

                        <Link
                          href="https://www.instagram.com/urgupyildizhotel/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-10 w-10 rounded-full border border-black/10 flex items-center justify-center text-[#6b6b6b] transition-colors hover:text-black hover:border-black/30"
                          aria-label="Instagram"
                        >
                          <Instagram className="h-4 w-4" />
                        </Link>

                        <Link
                          href="https://www.tripadvisor.com.tr/Hotel_Review-g297989-d3161070-Reviews-Yildiz_Hotel-Urgup_Cappadocia.html"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-10 w-10 rounded-full border border-black/10 flex items-center justify-center text-[#6b6b6b] transition-colors hover:text-black hover:border-black/30"
                          aria-label="TripAdvisor"
                        >
                          <FaTripadvisor className="h-4 w-4" />
                        </Link>
                        <Link
                          href="https://wa.me/905325645277"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="h-10 w-10 rounded-full border border-black/10 flex items-center justify-center text-[#6b6b6b] transition-colors hover:text-black hover:border-black/30"
                          aria-label="WhatsApp"
                        >
                          <FaWhatsapp className="h-4 w-4" />
                        </Link>
                      </div>

                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white border-t border-black/10">
          <div className="max-w-[1200px] mx-auto px-6 py-16">
            <div className="text-center text-[#1c2c34] mb-10">
              <p className="text-base tracking-widest uppercase text-[#1c2c34] mb-4">
                {isEnglish
                  ? "Frequently Asked Questions About Reservations"
                  : "Rezervasyon ile ilgili sıkça sorulan sorular"}
              </p>
              <div className="h-px w-full bg-black/10" />
            </div>

            <div className="space-y-0">
              {faqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div
                    key={faq.question}
                    className="border-b border-black/10"
                  >
                    <button
                      className="w-full flex items-center justify-between py-6 text-left text-[#1c2c34] hover:text-black transition-transform duration-600"
                      onClick={() =>
                        setOpenIndex(isOpen ? null : index)
                      }
                      aria-expanded={isOpen}
                      aria-controls={`faq-answer-${index}`}
                    >
                      <span className="text-lg md:text-xl tracking-wide text-[#1c2c34] font-bold">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 transition-transform duration-600 ${isOpen ? 'rotate-180' : ''
                          }`}
                      />
                    </button>
                    <div
                      id={`faq-answer-${index}`}
                      aria-hidden={!isOpen}
                      className={`grid transition-all duration-500 ease-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pb-6 text-sm leading-relaxed font-semibold tracking-wide text-[#1c2c34]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="max-w-[1400px] mx-auto px-6 py-16">
            <div className="grid lg:grid-cols-2 gap-12 items-stretch">
              <div className="space-y-10">
                <div className="space-y-3">
                  <h2 className="text-4xl md:text-5xl tracking-wide text-[#1c2c34] font-bold">
                    {isEnglish ? "Have a Question?" : "Bir Sorunuz mu Var?"}
                  </h2>
                  <p className="text-base text-[#1c2c34] tracking-wide">
                    {isEnglish
                      ? "Fill out the form and we will get back to you as soon as possible."
                      : "Formu doldurun, en kısa sürede size dönüş yapalım."}
                  </p>
                </div>

                <form className="space-y-8" onSubmit={handleSubmit}>
                  <label className="block">
                    <span className="text-sm tracking-wide text-black">
                      {isEnglish ? "Your Name" : "Adınız"}
                    </span>
                    <input
                      type="text"
                      name="fullName"
                      className="mt-4 w-full bg-transparent border-b border-black/40 focus:border-black outline-none py-2 text-base text-black placeholder:text-[#ab9a8b]"
                      placeholder={isEnglish ? "Full Name" : "Ad Soyad"}
                      required
                    />
                  </label>

                  <label className="block">
                    <span className="text-sm tracking-wide text-black">
                      {isEnglish ? "Email" : "E-posta"}
                    </span>
                    <input
                      type="email"
                      name="email"
                      placeholder={isEnglish ? "Email (example@mail.com)" : "E-posta (ornek@mail.com)"}
                      pattern="^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$"
                      title={isEnglish ? "Please enter a valid email address" : "Geçerli bir e-posta adresi giriniz"}
                      className="mt-4 w-full bg-transparent border-b border-black/40 focus:border-black outline-none py-2 text-base text-black placeholder:text-[#ab9a8b]"
                      required
                    />
                  </label>

                  <label className="block">
                    <span className="text-sm tracking-wide text-black">
                      {isEnglish ? "Phone" : "Telefon"}
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      placeholder={isEnglish ? "Phone (05XXXXXXXXX)" : "Telefon (05XXXXXXXXX)"}
                      inputMode="numeric"
                      maxLength={11}
                      pattern="^05[0-9]{9}$"
                      title={
                        isEnglish
                          ? "The phone number must start with 05 and contain 11 digits"
                          : "Telefon numarası 05 ile başlamalı ve 11 haneli olmalıdır"
                      }
                      onInput={(e) => {
                        e.currentTarget.value = e.currentTarget.value.replace(
                          /[^0-9]/g,
                          ""
                        );
                      }}
                      className="mt-4 w-full bg-transparent border-b border-black/40 focus:border-black outline-none py-2 text-base text-black placeholder:text-[#ab9a8b]"
                      required
                    />
                  </label>

                  <label className="block">
                    <span className="text-sm tracking-wide text-black">
                      {isEnglish ? "Subject" : "Konu"}
                    </span>
                    <input
                      type="text"
                      name="subject"
                      className="mt-4 w-full bg-transparent border-b border-black/40 focus:border-black outline-none py-2 text-base text-black placeholder:text-[#ab9a8b]"
                      placeholder={isEnglish ? "Reservation / Enquiry" : "Rezervasyon / Bilgi"}
                      required
                    />
                  </label>

                  <label className="block">
                    <span className="text-sm tracking-wide text-black">
                      {isEnglish ? "Your Message" : "Mesajınız"}
                    </span>
                    <textarea
                      name="message"
                      rows={4}
                      placeholder={
                        isEnglish
                          ? "Your message (at least 10 characters)"
                          : "Mesajiniz (En az 10 karakter)"
                      }
                      minLength={10}
                      title={
                        isEnglish
                          ? "Your message must be at least 10 characters"
                          : "Mesaj en az 10 karakter olmalıdır"
                      }
                      className="mt-4 w-full bg-transparent border-b border-black/40 focus:border-black outline-none py-2 text-base text-black placeholder:text-[#ab9a8b] resize-none"
                      required
                    />
                  </label>

                  <button
                    type="submit"
                    disabled={isSending}
                    className={`inline-flex items-center gap-2 border border-black/40 px-8 py-3 text-sm tracking-widest text-[#1c2c34] transition-all duration-300 hover:border-black hover:bg-[#1c2c34] hover:text-white hover:-translate-y-0.5 hover:shadow-lg
                                        ${isSending ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
                  >
                    {isSending
                      ? isEnglish
                        ? "SENDING..."
                        : "GÖNDERİLİYOR..."
                      : isEnglish
                        ? "SEND"
                        : "GÖNDER"}
                  </button>
                  {status && (
                    <div
                      className={`text-sm tracking-wide ${status.type === "ok" ? "text-green-700" : "text-red-700"
                        }`}
                      role={status.type === "ok" ? "status" : "alert"}
                      aria-live="polite"
                    >
                      {status.msg}
                    </div>
                  )}
                </form>
              </div>

              <div className="relative w-full h-[420px] md:h-[620px] mt-8 md:mt-32 overflow-hidden border border-black/10 bg-white">
                <Image
                  src="/images/otelBahce/resim12.jpeg"
                  alt={isEnglish ? "Contact" : "İletişim"}
                  fill
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 300px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className="max-w-[1400px] mx-auto px-6 py-20">
            <div className="space-y-6 text-[#1c2c34] text-center">
              <h2 className="text-4xl md:text-6xl tracking-wide">
                {isEnglish ? "Follow Us on Social Media" : "Sosyal Medya'da Takip Edin"}
              </h2>
              <p className="text-base text-[#1c2c34]/80">
                {isEnglish
                  ? "Find our latest photos and updates on social media:"
                  : "Güncel görseller ve son haberlerimiz sosyal medya hesaplarımızda:"}
              </p>
              <div className="flex items-center justify-center gap-6 text-sm tracking-widest uppercase">
                <Link
                  href="https://www.instagram.com/urgupyildizhotel/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  Instagram
                </Link>
                <Link
                  href="https://www.facebook.com/urgupyildizhotel/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4"
                >
                  Facebook
                </Link>
              </div>
            </div>

            <div className="mt-12 bg-white p-10 w-full">
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
                {[
                  '/images/room-106/106-4.jpeg',
                  '/images/otelBahce/resim2.jpg',
                  '/images/room-104/104-1.jpg',
                  '/images/otelBahce/resim4.jpg'
                ].map((src, index) => (
                  <div
                    key={index}
                    className="relative aspect-square hover:scale-105 transition-all duration-300 overflow-hidden bg-white"
                  >
                    <Image
                      src={src}
                      alt={`Instagram ${index + 1}`}
                      fill
                      sizes="(max-width: 768px) 50vw, (max-width: 1024px) 25vw, 300px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>

              <div className="mt-10 flex justify-center">
                <Link
                  href="https://www.instagram.com/urgupyildizhotel/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-black/40 px-8 py-3 text-sm tracking-widest text-[#1c2c34] transition-all duration-300 hover:border-black hover:bg-[#1c2c34] hover:text-white hover:-translate-y-0.5 hover:shadow-lg"
                >
                  {isEnglish ? "FOLLOW US ON INSTAGRAM" : "INSTAGRAM'DA TAKİP ET"}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer locale={locale} />
    </>

  );
}
