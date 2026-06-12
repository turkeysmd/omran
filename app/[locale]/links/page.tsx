import { generateSEO } from "@/lib/seo";
import { socialLinks, contactEmail } from "@/content/social-links";

export function generateStaticParams() {
  return [{ locale: "ar" }, { locale: "en" }];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return generateSEO({
    titleAr: "الروابط الرسمية — عمران البقاعي",
    titleEn: "Official Links — Omran AlBukaai",
    descriptionAr:
      "الروابط الرسمية الوحيدة لعمران البقاعي: يوتيوب، إنستغرام، تيك توك، إكس، فيسبوك. احذر من الحسابات المنتحلة.",
    descriptionEn:
      "The only official links for Omran AlBukaai: YouTube, Instagram, TikTok, X, Facebook. Beware of impersonator accounts.",
    path: "/links",
    locale,
  });
}

const platformColors: Record<string, { bg: string; accent: string }> = {
  youtube: { bg: "#1a0a0a", accent: "#FF0000" },
  instagram: { bg: "#1a0a12", accent: "#E1306C" },
  tiktok: { bg: "#0a1a1a", accent: "#69C9D0" },
  x: { bg: "#0a0a0a", accent: "#ffffff" },
  facebook: { bg: "#0a0f1a", accent: "#1877F2" },
  snapchat: { bg: "#1a1a0a", accent: "#FFFC00" },
  linktree: { bg: "#0a1a0a", accent: "#43e660" },
};

const platformDescriptions = {
  ar: {
    youtube: "قناة الأعمال الرسمية — أناشيد ومقاطع وفيديو كليب",
    instagram: "صور وقصص وتحديثات يومية",
    tiktok: "مقاطع قصيرة ومحتوى حصري",
    x: "تغريدات وتحديثات رسمية",
    facebook: "الصفحة الرسمية والأخبار",
    snapchat: "محتوى حصري على سناب شات",
    linktree: "جميع الروابط في مكان واحد",
  },
  en: {
    youtube: "Official works channel — anthems, clips, and music videos",
    instagram: "Photos, stories, and daily updates",
    tiktok: "Short clips and exclusive content",
    x: "Tweets and official updates",
    facebook: "Official page and news",
    snapchat: "Exclusive content on Snapchat",
    linktree: "All links in one place",
  },
};

export default async function LinksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isRTL = locale === "ar";
  const descs = locale === "ar" ? platformDescriptions.ar : platformDescriptions.en;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-12 bg-charcoal-deep overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(201,169,110,0.04) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Logo / Name */}
          <div className="mb-6">
            {/* TODO: Replace with actual logo image */}
            <div className="text-gold font-cairo text-3xl font-bold mb-1">
              {locale === "ar" ? "عمران البقاعي" : "Omran AlBukaai"}
            </div>
            <div className="text-ivory/40 text-sm">
              {locale === "ar" ? "صوتٌ يبني" : "A Voice That Builds"}
            </div>
          </div>

          {/* Warning badge */}
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8">
            <span className="text-gold/60 text-xs">⚠</span>
            <span className="text-ivory/50 text-xs">
              {locale === "ar"
                ? "هذه هي الروابط الرسمية الوحيدة لعمران البقاعي"
                : "These are the only official links for Omran AlBukaai"}
            </span>
          </div>
        </div>
      </section>

      {/* Links */}
      <section className="pb-20 bg-charcoal-deep">
        <div className="max-w-md mx-auto px-4 sm:px-6">
          <div className="space-y-3">
            {socialLinks.map((link) => {
              const colors = platformColors[link.platform] || { bg: "#1a1a1a", accent: "#c9a96e" };
              const desc = descs[link.platform as keyof typeof descs];

              if (!link.url) {
                return (
                  <div
                    key={link.platform}
                    className="rounded-2xl p-4 opacity-40 cursor-not-allowed"
                    style={{
                      background: colors.bg,
                      border: `1px solid ${colors.accent}22`,
                    }}
                  >
                    <div className={`flex items-center gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
                      <div
                        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                        style={{ background: `${colors.accent}15` }}
                      >
                        <span style={{ color: colors.accent }} className="text-sm">
                          <PlatformIcon platform={link.platform} />
                        </span>
                      </div>
                      <div className={`flex-1 ${isRTL ? "text-right" : "text-left"}`}>
                        <div className="text-ivory/40 text-sm font-medium">
                          {locale === "ar" ? link.labelAr : link.labelEn}
                        </div>
                        <div className="text-ivory/20 text-xs">
                          {locale === "ar" ? "TODO: أضف الرابط" : "TODO: Add link"}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              }

              return (
                <a
                  key={link.platform}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 rounded-2xl p-4 transition-all hover:scale-[1.02]"
                  style={{
                    background: colors.bg,
                    border: `1px solid ${colors.accent}22`,
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = `${colors.accent}55`;
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = `${colors.accent}22`;
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: `${colors.accent}15` }}
                  >
                    <span style={{ color: colors.accent }} className="text-sm">
                      <PlatformIcon platform={link.platform} />
                    </span>
                  </div>
                  <div className={`flex-1 min-w-0 ${isRTL ? "text-right" : "text-left"}`}>
                    <div className="text-ivory font-medium text-sm">
                      {locale === "ar" ? link.labelAr : link.labelEn}
                    </div>
                    {desc && (
                      <div className="text-ivory/40 text-xs mt-0.5 truncate">{desc}</div>
                    )}
                  </div>
                  <span className="text-ivory/20 group-hover:text-ivory/50 transition-colors text-sm flex-shrink-0">
                    {isRTL ? "←" : "→"}
                  </span>
                </a>
              );
            })}
          </div>

          {/* Contact */}
          <div className="mt-8 glass rounded-2xl p-5 text-center">
            <div className="text-ivory/40 text-xs mb-2">
              {locale === "ar" ? "للحجوزات والتعاون" : "For bookings & collaboration"}
            </div>
            <a
              href={`mailto:${contactEmail}`}
              className="text-gold hover:text-gold-light text-sm transition-colors"
            >
              {contactEmail}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}

function PlatformIcon({ platform }: { platform: string }) {
  const icons: Record<string, string> = {
    youtube: "▶",
    instagram: "◎",
    tiktok: "♪",
    x: "✕",
    facebook: "f",
    snapchat: "◕",
    linktree: "🔗",
  };
  return <>{icons[platform] || "•"}</>;
}
