"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { usePathname } from "next/navigation";

export default function Header({ locale }: { locale: string }) {
  const t = useTranslations("nav");
  const currentLocale = useLocale();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isRTL = currentLocale === "ar";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: `/${locale}`, label: t("home") },
    { href: `/${locale}/about`, label: t("about") },
    { href: `/${locale}/works`, label: t("works") },
    { href: `/${locale}/ya-makan`, label: t("yaMakan") },
    { href: `/${locale}/press-kit`, label: t("pressKit") },
    { href: `/${locale}/links`, label: t("links") },
  ];

  const otherLocale = locale === "ar" ? "en" : "ar";
  const otherLocalePath = pathname.replace(`/${locale}`, `/${otherLocale}`);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-charcoal-deep/95 backdrop-blur-md border-b border-gold/10 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link
            href={`/${locale}`}
            className="flex items-center gap-2 group"
          >
            <span className="text-gold font-cairo text-xl font-bold tracking-wide group-hover:text-gold-light transition-colors">
              {locale === "ar" ? "عمران البقاعي" : "Omran AlBukaai"}
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav
            className={`hidden lg:flex items-center gap-6 ${isRTL ? "flex-row-reverse" : ""}`}
          >
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-sm font-medium transition-colors relative group ${
                    isActive
                      ? "text-gold"
                      : "text-ivory/70 hover:text-ivory"
                  }`}
                >
                  {link.label}
                  <span
                    className={`absolute -bottom-1 left-0 right-0 h-px bg-gold transition-transform origin-${isRTL ? "right" : "left"} ${
                      isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right side actions */}
          <div className={`hidden lg:flex items-center gap-3 ${isRTL ? "flex-row-reverse" : ""}`}>
            {/* Language Toggle */}
            <Link
              href={otherLocalePath}
              className="text-xs font-medium text-ivory/50 hover:text-gold border border-ivory/10 hover:border-gold/30 px-3 py-1.5 rounded-full transition-all"
            >
              {locale === "ar" ? "EN" : "عربي"}
            </Link>
            {/* CTA */}
            <Link
              href={`/${locale}/contact`}
              className="text-xs font-semibold bg-gold hover:bg-gold-light text-charcoal-deep px-4 py-2 rounded-full transition-all"
            >
              {t("bookings")}
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="lg:hidden text-ivory p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span
                className={`block h-px bg-ivory transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2.5" : ""}`}
              />
              <span
                className={`block h-px bg-ivory transition-all duration-300 ${menuOpen ? "opacity-0 w-0" : "w-4 ms-2"}`}
              />
              <span
                className={`block h-px bg-ivory transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2.5" : "w-full"}`}
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          menuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="bg-charcoal-deep/98 border-t border-gold/10 px-4 py-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-ivory/80 hover:text-gold transition-colors font-medium text-lg"
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-gold/10 flex items-center gap-3">
            <Link
              href={otherLocalePath}
              className="text-sm text-ivory/50 hover:text-gold"
            >
              {locale === "ar" ? "English" : "عربي"}
            </Link>
            <Link
              href={`/${locale}/contact`}
              className="text-sm font-semibold bg-gold text-charcoal-deep px-4 py-2 rounded-full"
              onClick={() => setMenuOpen(false)}
            >
              {t("contact")}
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
