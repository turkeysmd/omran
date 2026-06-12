import Link from "next/link";
import { works } from "@/content/works";

export default function FeaturedWorks({ locale }: { locale: string }) {
  const isRTL = locale === "ar";
  const featured = works.filter((w) => w.featured);

  return (
    <section className="py-24 bg-charcoal-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className={`flex items-end justify-between mb-12 ${isRTL ? "flex-row-reverse" : ""}`}>
          <div className={isRTL ? "text-right" : "text-left"}>
            <div className="flex items-center gap-3 mb-3">
              {!isRTL && <div className="h-px w-8 bg-gold" />}
              <span className="text-gold text-sm font-medium tracking-wide">
                {locale === "ar" ? "أبرز الأعمال" : "Featured Works"}
              </span>
              {isRTL && <div className="h-px w-8 bg-gold" />}
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-ivory font-cairo">
              {locale === "ar" ? "الأعمال" : "Works"}
            </h2>
          </div>
          <Link
            href={`/${locale}/works`}
            className="text-gold/60 hover:text-gold text-sm flex items-center gap-2 group"
          >
            {locale === "ar" ? "جميع الأعمال" : "All Works"}
            <span className={`transition-transform ${isRTL ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"}`}>
              {isRTL ? "←" : "→"}
            </span>
          </Link>
        </div>

        {/* Works grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((work) => (
            <WorkCard key={work.id} work={work} locale={locale} />
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkCard({ work, locale }: { work: (typeof works)[0]; locale: string }) {
  const isRTL = locale === "ar";
  const title = locale === "ar" ? work.titleAr : work.titleEn;
  const description = locale === "ar" ? work.descriptionAr : work.descriptionEn;

  const categoryLabels = {
    ar: { anthem: "أنشودة", song: "أغنية", interview: "مقابلة", program: "برنامج" },
    en: { anthem: "Anthem", song: "Song", interview: "Interview", program: "Program" },
  };
  const catLabel =
    locale === "ar"
      ? categoryLabels.ar[work.category]
      : categoryLabels.en[work.category];

  return (
    <div
      className="group rounded-2xl overflow-hidden border border-ivory/5 hover:border-gold/20 transition-all duration-300"
      style={{
        background: `linear-gradient(145deg, ${work.coverColor || "#1a1a1a"} 0%, #0d0d0d 100%)`,
      }}
    >
      {/* Cover area */}
      <div className="aspect-video relative flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${work.coverColor || "#c9a96e"}33 0%, transparent 70%)`,
          }}
        />
        <div className="relative z-10 text-center">
          <div className="text-4xl font-bold font-cairo text-ivory/10 select-none">
            {locale === "ar" ? work.titleAr : work.titleEn.split(" ")[0]}
          </div>
          {work.youtubeUrl ? (
            <a
              href={work.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold/20 hover:bg-gold/40 border border-gold/30 text-gold text-lg transition-all group-hover:scale-110"
              aria-label={locale === "ar" ? `مشاهدة ${work.titleAr}` : `Watch ${work.titleEn}`}
            >
              ▶
            </a>
          ) : (
            <div className="mt-3 inline-flex items-center gap-1 text-ivory/30 text-xs">
              {locale === "ar" ? "قريبًا" : "Coming Soon"}
            </div>
          )}
        </div>
        {/* Year badge */}
        <div className={`absolute top-3 ${isRTL ? "right-3" : "left-3"} glass rounded-full px-2 py-0.5`}>
          <span className="text-gold/60 text-xs">{work.year}</span>
        </div>
        {/* Category badge */}
        <div className={`absolute top-3 ${isRTL ? "left-3" : "right-3"} glass rounded-full px-2 py-0.5`}>
          <span className="text-ivory/40 text-xs">{catLabel}</span>
        </div>
      </div>

      {/* Content */}
      <div className={`p-4 ${isRTL ? "text-right" : "text-left"}`}>
        <h3 className="text-ivory font-semibold font-cairo mb-2">{title}</h3>
        <p className="text-ivory/40 text-sm leading-relaxed line-clamp-2">{description}</p>
      </div>
    </div>
  );
}
