"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

const CONSENT_KEY = "yildiz-cookie-consent";
const GA_ID = "G-SFGQLN589J";

type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: Gtag;
  }
}

function loadGoogleAnalytics() {
  if (document.getElementById("google-analytics-script")) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag =
    window.gtag ||
    function gtag(...args: unknown[]) {
      window.dataLayer?.push(args);
    };

  window.gtag("consent", "update", {
    analytics_storage: "granted",
  });
  window.gtag("js", new Date());
  window.gtag("config", GA_ID);

  const script = document.createElement("script");
  script.id = "google-analytics-script";
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
}

export default function CookieConsent() {
  const pathname = usePathname();
  const isEnglish = pathname === "/en" || pathname.startsWith("/en/");
  const [isVisible, setIsVisible] = useState(false);
  const [footerOffset, setFooterOffset] = useState(0);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.gtag =
      window.gtag ||
      function gtag(...args: unknown[]) {
        window.dataLayer?.push(args);
      };

    window.gtag("consent", "default", {
      analytics_storage: "denied",
    });

    const choice = window.localStorage.getItem(CONSENT_KEY);
    if (choice === "accepted") {
      loadGoogleAnalytics();
      setIsVisible(false);
    } else if (choice === "rejected") {
      setIsVisible(false);
    } else {
      setIsVisible(true);
    }

    const openPreferences = () => setIsVisible(true);
    window.addEventListener("open-cookie-preferences", openPreferences);
    return () => window.removeEventListener("open-cookie-preferences", openPreferences);
  }, []);

  useEffect(() => {
    const banner = bannerRef.current;
    const footerStrip = document.getElementById("footer-legal-strip");
    if (!isVisible || !banner || !footerStrip) return;

    const updateFooterOffset = () => {
      const bounds = footerStrip.getBoundingClientRect();
      const overlapsBanner =
        bounds.top < window.innerHeight &&
        bounds.bottom > window.innerHeight - banner.offsetHeight;
      const nextOffset = overlapsBanner ? Math.ceil(bounds.height) : 0;
      setFooterOffset((current) => current === nextOffset ? current : nextOffset);
    };

    window.addEventListener("scroll", updateFooterOffset, { passive: true });
    window.addEventListener("resize", updateFooterOffset);
    const observer = new ResizeObserver(updateFooterOffset);
    observer.observe(banner);
    observer.observe(footerStrip);
    updateFooterOffset();

    return () => {
      window.removeEventListener("scroll", updateFooterOffset);
      window.removeEventListener("resize", updateFooterOffset);
      observer.disconnect();
    };
  }, [isVisible, pathname]);

  const acceptCookies = () => {
    window.localStorage.setItem(CONSENT_KEY, "accepted");
    loadGoogleAnalytics();
    setFooterOffset(0);
    setIsVisible(false);
  };

  const rejectCookies = () => {
    window.localStorage.setItem(CONSENT_KEY, "rejected");
    setFooterOffset(0);
    window.gtag?.("consent", "update", {
      analytics_storage: "denied",
    });
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      ref={bannerRef}
      style={{ bottom: `${footerOffset}px` }}
      className="fixed bottom-0 left-0 right-0 z-[1100] border-t border-black/10 bg-white px-4 py-4 shadow-[0_-8px_30px_rgba(0,0,0,0.12)]"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <p className="max-w-4xl text-sm leading-relaxed text-[#1c2c34]">
          {isEnglish
            ? "We use Google Analytics cookies to measure site usage and improve your experience. Analytics cookies are activated only with your explicit consent."
            : "Google Analytics çerezlerini, site kullanımını ölçmek ve deneyimi geliştirmek amacıyla kullanıyoruz. Analitik çerezler yalnızca açık onayınızla devreye alınır."}
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={rejectCookies}
            className="cursor-pointer border border-[#1c2c34] px-5 py-2.5 text-sm text-[#1c2c34] transition hover:bg-black/5"
          >
            {isEnglish ? "Reject" : "Reddet"}
          </button>
          <button
            type="button"
            onClick={acceptCookies}
            className="cursor-pointer bg-[#1c2c34] px-5 py-2.5 text-sm text-white transition hover:bg-[#ab9a8b]"
          >
            {isEnglish ? "Accept" : "Kabul Et"}
          </button>
        </div>
      </div>
    </div>
  );
}
