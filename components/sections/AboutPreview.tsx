import Link from "next/link";

export default function AboutPreview({ locale }: { locale: string }) {
  const isRTL = locale === "ar";

  const content = {
    ar: {
      eyebrow: "من هو عمران البقاعي؟",
      title: "فنان ومهندس معماري يبني بالصوت",
      body: "وُلد في دمشق عام 2001، وبدأ الغناء طفلًا عام 2013 حاملًا صوت اللاجئ وحنين الوطن. تجاوزت أعماله 15 مليون مشاهدة عبر قنوات كبرى. اليوم، خريج هندسة معمارية من إسطنبول، يعود بمشروع «يا مكان» ليغني للعودة لا للفراق.",
      quote: "«لحنٌ للغد... وعمرانٌ للوطن»",
      cta: "اقرأ السيرة الفنية الكاملة",
      since: "منذ ٢٠١٣",
    },
    en: {
      eyebrow: "Who is Omran AlBukaai?",
      title: "An Artist & Architect Who Builds With Sound",
      body: "Born in Damascus in 2001, he began singing as a child in 2013, carrying the voice of refugees and the longing for home. His works exceeded 15 million views on major channels. Today, an architecture graduate from Istanbul, he returns with Ya Makan to sing of return, not farewell.",
      quote: '"A melody for tomorrow... and architecture for the homeland"',
      cta: "Read the Full Artistic Biography",
      since: "Since 2013",
    },
  };

  const c = locale === "ar" ? content.ar : content.en;

  return (
    <section className="py-24 bg-charcoal-deep">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`grid md:grid-cols-2 gap-16 items-center ${isRTL ? "md:grid-flow-dense" : ""}`}>
          {/* Image placeholder */}
          <div className={`${isRTL ? "md:col-start-2" : ""} relative`}>
            <div
              className="aspect-[3/4] rounded-2xl overflow-hidden bg-charcoal"
              style={{
                background:
                  "linear-gradient(145deg, #1e1e1e 0%, #141414 50%, #0d0d0d 100%)",
                border: "1px solid rgba(201,169,110,0.1)",
              }}
            >
              {/* TODO: Replace with actual artist image */}
              <div className="w-full h-full flex items-end justify-center pb-8">
                <div className="text-center">
                  <div className="text-gold/20 text-6xl font-bold font-cairo mb-2">عمران</div>
                  <div className="text-gold/10 text-sm">
                    {locale === "ar" ? "صورة الفنان" : "Artist Photo"}
                  </div>
                  <div className="text-gold/10 text-xs mt-1">
                    {locale === "ar" ? "(TODO: أضف صورة الفنان هنا)" : "(TODO: Add artist photo here)"}
                  </div>
                </div>
              </div>
            </div>
            {/* Since badge */}
            <div
              className={`absolute ${isRTL ? "-left-4" : "-right-4"} top-8 glass rounded-xl p-3`}
            >
              <div className="text-gold text-xs font-medium">{c.since}</div>
            </div>
          </div>

          {/* Content */}
          <div className={isRTL ? "text-right md:col-start-1 md:row-start-1" : "text-left"}>
            <div className="flex items-center gap-3 mb-4">
              {!isRTL && <div className="h-px w-8 bg-gold flex-shrink-0" />}
              <span className="text-gold text-sm font-medium tracking-wide">
                {c.eyebrow}
              </span>
              {isRTL && <div className="h-px w-8 bg-gold flex-shrink-0" />}
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-ivory mb-6 font-cairo leading-snug">
              {c.title}
            </h2>

            <p className="text-ivory/60 text-base leading-relaxed mb-8">
              {c.body}
            </p>

            <blockquote
              className={`border-${isRTL ? "r" : "l"}-2 border-gold px-4 mb-8`}
            >
              <p className="text-gold/70 italic text-lg font-cairo">{c.quote}</p>
            </blockquote>

            <Link
              href={`/${locale}/about`}
              className="inline-flex items-center gap-2 text-gold hover:text-gold-light text-sm font-medium group"
            >
              {c.cta}
              <span className={`transition-transform ${isRTL ? "group-hover:-translate-x-1" : "group-hover:translate-x-1"}`}>
                {isRTL ? "←" : "→"}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
