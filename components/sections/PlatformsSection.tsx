import { socialLinks } from "@/content/social-links";

export default function PlatformsSection({ locale }: { locale: string }) {
  const active = socialLinks.filter((s) => s.url && s.platform !== "linktree");

  return (
    <section className="py-20 bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-12`}>
          <h2 className="text-2xl font-bold text-ivory mb-2 font-cairo">
            {locale === "ar" ? "تابع عمران على المنصات الرسمية" : "Follow Omran on Official Platforms"}
          </h2>
          <p className="text-ivory/40 text-sm">
            {locale === "ar"
              ? "هذه هي الحسابات الرسمية الوحيدة"
              : "These are the only official accounts"}
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {active.map((link) => (
            <a
              key={link.platform}
              href={link.url!}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 glass rounded-xl px-5 py-3 hover:border-gold/30 transition-all group"
            >
              <PlatformIcon platform={link.platform} />
              <span className="text-ivory/60 group-hover:text-ivory text-sm transition-colors">
                {locale === "ar" ? link.labelAr : link.labelEn}
              </span>
            </a>
          ))}
        </div>

        <div className={`mt-10 text-center`}>
          <a
            href="https://linktr.ee/omranalbukaai"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-gold/60 hover:text-gold text-sm transition-colors"
          >
            <span>🔗</span>
            <span>linktr.ee/omranalbukaai</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function PlatformIcon({ platform }: { platform: string }) {
  const colors: Record<string, string> = {
    youtube: "#FF0000",
    instagram: "#E1306C",
    tiktok: "#69C9D0",
    x: "#ffffff",
    facebook: "#1877F2",
    snapchat: "#FFFC00",
  };
  const icons: Record<string, string> = {
    youtube: "▶",
    instagram: "◎",
    tiktok: "♪",
    x: "✕",
    facebook: "f",
    snapchat: "◕",
  };
  return (
    <span
      className="text-sm w-5 text-center"
      style={{ color: colors[platform] || "#c9a96e" }}
    >
      {icons[platform] || "•"}
    </span>
  );
}
