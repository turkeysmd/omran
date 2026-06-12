import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { socialLinks, contactEmail } from "@/content/social-links";

export default async function Footer({ locale }: { locale: string }) {
  const t = await getTranslations("footer");
  const nav = await getTranslations("nav");
  const isRTL = locale === "ar";

  const navLinks = [
    { href: `/${locale}`, label: nav("home") },
    { href: `/${locale}/about`, label: nav("about") },
    { href: `/${locale}/works`, label: nav("works") },
    { href: `/${locale}/ya-makan`, label: nav("yaMakan") },
    { href: `/${locale}/press-kit`, label: nav("pressKit") },
    { href: `/${locale}/links`, label: nav("links") },
    { href: `/${locale}/contact`, label: nav("contact") },
  ];

  return (
    <footer className="bg-charcoal-deep border-t border-gold/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top row */}
        <div
          className={`grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 ${isRTL ? "text-right" : "text-left"}`}
        >
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="text-gold font-cairo text-2xl font-bold mb-2">
              {locale === "ar" ? "عمران البقاعي" : "Omran AlBukaai"}
            </div>
            <div className="text-ivory/40 text-sm mb-4">
              {locale === "ar" ? "صوتٌ يبني" : "A Voice That Builds"}
            </div>
            <p className="text-ivory/30 text-xs leading-relaxed max-w-xs">
              {t("officialLinks")}
            </p>
            <div className="mt-4">
              <a
                href={`mailto:${contactEmail}`}
                className="text-gold/70 hover:text-gold text-sm transition-colors"
              >
                {contactEmail}
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-ivory/60 text-xs font-semibold uppercase tracking-widest mb-4">
              {locale === "ar" ? "الصفحات" : "Pages"}
            </h3>
            <ul className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory/50 hover:text-gold text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-ivory/60 text-xs font-semibold uppercase tracking-widest mb-4">
              {locale === "ar" ? "الروابط الرسمية" : "Official Links"}
            </h3>
            <ul className="flex flex-col gap-2">
              {socialLinks
                .filter((s) => s.url)
                .map((link) => (
                  <li key={link.platform}>
                    <a
                      href={link.url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ivory/50 hover:text-gold text-sm transition-colors flex items-center gap-2"
                    >
                      <SocialIcon platform={link.platform} />
                      {locale === "ar" ? link.labelAr : link.labelEn}
                    </a>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        {/* Bottom row */}
        <div
          className={`pt-8 border-t border-gold/5 flex flex-col md:flex-row items-center justify-between gap-4 ${isRTL ? "md:flex-row-reverse" : ""}`}
        >
          <p className="text-ivory/25 text-xs">
            © {new Date().getFullYear()} {t("rights")}
          </p>
          <div className="flex items-center gap-4">
            <Link
              href={locale === "ar" ? "/en" : "/ar"}
              className="text-ivory/25 hover:text-gold/60 text-xs transition-colors"
            >
              {locale === "ar" ? "English" : "عربي"}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

function SocialIcon({ platform }: { platform: string }) {
  const icons: Record<string, string> = {
    youtube: "▶",
    instagram: "◎",
    tiktok: "♪",
    x: "✕",
    facebook: "f",
    snapchat: "👻",
    linktree: "🔗",
  };
  return (
    <span className="w-4 text-center text-xs opacity-60">
      {icons[platform] || "•"}
    </span>
  );
}
