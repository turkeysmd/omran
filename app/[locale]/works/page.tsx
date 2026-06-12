import { generateSEO } from "@/lib/seo";
import { works } from "@/content/works";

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
    titleAr: "أعمال عمران البقاعي — رحلة فنية منذ ٢٠١٣",
    titleEn: "Works by Omran AlBukaai — An Artistic Journey Since 2013",
    descriptionAr:
      "جميع أعمال الفنان عمران البقاعي: أبكي على شام الهوى، لاجئ، بيناتنا موعد، يا مكان، وغيرها. أكثر من 15 مليون مشاهدة.",
    descriptionEn:
      "All works by artist Omran AlBukaai: I Weep for Damascus, Refugee, Baynatna Mawed, Ya Makan, and more. 15M+ views.",
    path: "/works",
    locale,
  });
}

export default async function WorksPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isRTL = locale === "ar";

  const categories = {
    ar: {
      all: "جميع الأعمال",
      anthem: "أناشيد",
      song: "أغانٍ",
      interview: "مقابلات",
      program: "برامج",
    },
    en: {
      all: "All Works",
      anthem: "Anthems",
      song: "Songs",
      interview: "Interviews",
      program: "Programs",
    },
  };

  const cats = locale === "ar" ? categories.ar : categories.en;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-charcoal-deep overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(201,169,110,0.04) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={isRTL ? "text-right" : "text-left"}>
            <div className="flex items-center gap-3 mb-4">
              {!isRTL && <div className="h-px w-8 bg-gold" />}
              <span className="text-gold text-sm uppercase tracking-widest">
                {locale === "ar" ? "الإنتاج الفني" : "Artistic Production"}
              </span>
              {isRTL && <div className="h-px w-8 bg-gold" />}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-ivory mb-4 font-cairo">
              {locale === "ar" ? "الأعمال" : "Works"}
            </h1>
            <p className="text-ivory/50 text-lg max-w-2xl">
              {locale === "ar"
                ? "رحلة فنية ممتدة منذ ٢٠١٣ — من صوت الطفولة إلى صوت البناء"
                : "An artistic journey since 2013 — from the voice of childhood to the voice of building"}
            </p>
          </div>
        </div>
      </section>

      {/* Works Grid */}
      <section className="py-16 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category notice */}
          <div className={`mb-10 flex gap-2 flex-wrap ${isRTL ? "justify-end" : "justify-start"}`}>
            {Object.entries(cats).map(([key, label]) => (
              <span
                key={key}
                className={`text-xs glass rounded-full px-4 py-1.5 text-ivory/50 ${key === "all" ? "border-gold/30 text-gold" : ""}`}
              >
                {label}
              </span>
            ))}
            <span className="text-ivory/20 text-xs self-center">
              {locale === "ar" ? "— تصفية قريبًا" : "— filter coming soon"}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {works.map((work) => {
              const title = locale === "ar" ? work.titleAr : work.titleEn;
              const description = locale === "ar" ? work.descriptionAr : work.descriptionEn;
              const catLabel = locale === "ar"
                ? { anthem: "أنشودة", song: "أغنية", interview: "مقابلة", program: "برنامج" }[work.category]
                : { anthem: "Anthem", song: "Song", interview: "Interview", program: "Program" }[work.category];

              return (
                <div
                  key={work.id}
                  className="group rounded-2xl overflow-hidden border border-ivory/5 hover:border-gold/20 transition-all duration-300"
                  style={{
                    background: `linear-gradient(145deg, ${work.coverColor || "#1a1a1a"} 0%, #0d0d0d 100%)`,
                  }}
                >
                  {/* Cover */}
                  <div className="aspect-video relative flex items-center justify-center overflow-hidden">
                    <div
                      className="absolute inset-0 opacity-20"
                      style={{
                        background: `radial-gradient(circle at 50% 50%, ${work.coverColor || "#c9a96e"}66 0%, transparent 70%)`,
                      }}
                    />
                    <div className="relative z-10 text-center px-6">
                      <div className="text-3xl font-bold font-cairo text-ivory/10 leading-tight select-none mb-4">
                        {title.split(" ").slice(0, 2).join(" ")}
                      </div>
                      {work.youtubeUrl ? (
                        <a
                          href={work.youtubeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-gold/20 hover:bg-gold/40 border border-gold/30 text-gold text-lg transition-all group-hover:scale-110"
                          aria-label={locale === "ar" ? `مشاهدة ${work.titleAr}` : `Watch ${work.titleEn}`}
                        >
                          ▶
                        </a>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-ivory/20 text-xs glass rounded-full px-3 py-1">
                          {locale === "ar" ? "الرابط قريبًا" : "Link Coming Soon"}
                        </span>
                      )}
                    </div>
                    <div className={`absolute top-3 ${isRTL ? "right-3" : "left-3"} glass rounded-full px-2 py-0.5`}>
                      <span className="text-gold/60 text-xs">{work.year}</span>
                    </div>
                    <div className={`absolute top-3 ${isRTL ? "left-3" : "right-3"} glass rounded-full px-2 py-0.5`}>
                      <span className="text-ivory/40 text-xs">{catLabel}</span>
                    </div>
                    {work.featured && (
                      <div className={`absolute bottom-3 ${isRTL ? "right-3" : "left-3"} glass rounded-full px-2 py-0.5`}>
                        <span className="text-gold/60 text-xs">★ {locale === "ar" ? "مميز" : "Featured"}</span>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className={`p-5 ${isRTL ? "text-right" : "text-left"}`}>
                    <h2 className="text-ivory font-semibold font-cairo mb-2 text-base">{title}</h2>
                    <p className="text-ivory/40 text-sm leading-relaxed">{description}</p>
                    {work.youtubeUrl && (
                      <a
                        href={work.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-flex items-center gap-2 text-gold/60 hover:text-gold text-xs transition-colors"
                      >
                        ▶ {locale === "ar" ? "مشاهدة على يوتيوب" : "Watch on YouTube"}
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* TODO note */}
          <div className="mt-12 glass rounded-2xl p-6 text-center">
            <p className="text-ivory/30 text-sm">
              {locale === "ar"
                ? "⚠ TODO: أضف روابط يوتيوب الرسمية في ملف content/works.ts"
                : "⚠ TODO: Add official YouTube links in content/works.ts"}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
