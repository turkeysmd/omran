"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useRef } from "react";

export default function HeroSection({ locale }: { locale: string }) {
  const t = useTranslations("hero");
  const isRTL = locale === "ar";
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 12;
      const y = (e.clientY / innerHeight - 0.5) * 12;
      el.style.setProperty("--parallax-x", `${x}px`);
      el.style.setProperty("--parallax-y", `${y}px`);
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(180deg, #0d0d0d 0%, #141414 60%, #1a1a1a 100%)" }}
    >
      {/* Ambient light effect */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 30%, rgba(201,169,110,0.06) 0%, transparent 70%)",
        }}
      />

      {/* Cinematic lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-5">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute w-px bg-gradient-to-b from-transparent via-gold to-transparent"
            style={{
              left: `${15 + i * 18}%`,
              top: 0,
              bottom: 0,
              opacity: 0.3 + i * 0.1,
            }}
          />
        ))}
      </div>

      {/* Artist image - subtle, right/left aligned */}
      <div
        className={`absolute bottom-0 ${isRTL ? "left-0" : "right-0"} w-1/2 md:w-2/5 h-full pointer-events-none hidden md:block`}
        style={{
          maskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 30%, rgba(0,0,0,0.9) 70%, rgba(0,0,0,0.7) 100%)",
          WebkitMaskImage: "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.6) 30%, rgba(0,0,0,0.9) 70%, rgba(0,0,0,0.7) 100%)",
        }}
      >
        {/* Placeholder gradient for artist photo — replace with actual image */}
        <div
          className="w-full h-full"
          style={{
            background:
              "linear-gradient(170deg, rgba(201,169,110,0.08) 0%, rgba(26,26,26,0) 60%)",
          }}
          aria-label={locale === "ar" ? "عمران البقاعي — صورة الفنان" : "Omran AlBukaai — Artist Photo"}
        />
        {/* TODO: Replace with actual artist image
        <Image
          src="/assets/artist/omran-albukaai.jpg"
          alt={locale === "ar" ? "عمران البقاعي — فنان ومهندس معماري سوري" : "Omran AlBukaai — Syrian Artist & Architect"}
          fill
          style={{ objectFit: "cover", objectPosition: "top center" }}
          priority
        />
        */}
      </div>

      {/* Content */}
      <div
        ref={heroRef}
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${isRTL ? "text-right" : "text-left"}`}
        style={{
          transform:
            "translate(var(--parallax-x, 0px), var(--parallax-y, 0px))",
          transition: "transform 0.1s ease-out",
        }}
      >
        <div className={`max-w-2xl ${isRTL ? "mr-0 ml-auto" : "ml-0"}`}>
          {/* Tagline */}
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-gold" />
            <span className="text-gold text-sm font-medium tracking-widest uppercase">
              {t("tagline")}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-ivory mb-4 leading-tight font-cairo">
            {t("title")}
          </h1>

          {/* Subtitle */}
          <p className="text-ivory/60 text-lg md:text-xl leading-relaxed mb-10 max-w-lg">
            {t("subtitle")}
          </p>

          {/* CTA Buttons */}
          <div
            className={`flex flex-wrap gap-4 ${isRTL ? "justify-end md:justify-start" : ""}`}
          >
            <Link
              href={`/${locale}/ya-makan`}
              className="flex items-center gap-2 bg-gold hover:bg-gold-light text-charcoal-deep font-semibold px-6 py-3 rounded-full transition-all hover:scale-105 text-sm"
            >
              <span>▶</span>
              <span>{t("ctaListen")}</span>
            </Link>
            <Link
              href={`/${locale}/works`}
              className="flex items-center gap-2 border border-gold/30 hover:border-gold text-ivory hover:text-gold px-6 py-3 rounded-full transition-all text-sm"
            >
              {t("ctaWorks")}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="flex items-center gap-2 border border-ivory/10 hover:border-ivory/30 text-ivory/60 hover:text-ivory px-6 py-3 rounded-full transition-all text-sm"
            >
              {t("ctaContact")}
            </Link>
          </div>
        </div>
      </div>

      {/* Ya Makan badge */}
      <div
        className={`absolute bottom-12 ${isRTL ? "right-4 md:right-12" : "left-4 md:left-12"} z-10`}
      >
        <div className="glass rounded-2xl p-4 max-w-xs">
          <div className="text-gold/60 text-xs mb-1 font-medium tracking-wide">
            {locale === "ar" ? "المشروع الأبرز" : "Featured Project"}
          </div>
          <div className="text-ivory text-base font-bold font-cairo">
            {locale === "ar" ? "يا مكان... أصل الأمان" : "Ya Makan — The Origin of Safety"}
          </div>
          <div className="text-ivory/40 text-xs mt-1">
            {locale === "ar" ? "مشروع صورة وطنية — ٢٠٢٦" : "National Image Project — 2026"}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-ivory/20 animate-bounce">
        <div className="w-px h-12 bg-gradient-to-b from-gold/30 to-transparent" />
      </div>
    </section>
  );
}
