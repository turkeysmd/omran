import Link from "next/link";

export default function YaMakanTeaser({ locale }: { locale: string }) {
  const isRTL = locale === "ar";

  const content = {
    ar: {
      eyebrow: "المشروع الأبرز",
      title: "يا مكان",
      tagline: "يا مكان... أصل الأمان",
      verse1: "يا مكان أصل الأمان",
      verse2: "بلادي أرض ولادي",
      verse3: "دوم الأرض لأهل الأرض ويدوم السلام",
      desc: "مشروع فني وطني وسياحي وثقافي يحوّل أنشودة عن الذاكرة والمكان إلى صورة بصرية لسوريا العائدة. التسجيل الصوتي جاهز بجودة ماستر — مفتوح لرعاية المؤسسات الوطنية.",
      cta1: "اكتشف المشروع",
      cta2: "طلب الرعاية",
    },
    en: {
      eyebrow: "Featured Project",
      title: "Ya Makan",
      tagline: "Ya Makan... The Origin of Safety",
      verse1: "Ya Makan, the origin of safety",
      verse2: "My homeland, land of my forebears",
      verse3: "May the land endure for its people, and may peace prevail",
      desc: "A national artistic, cultural, and tourism project that transforms an anthem about memory and place into a visual image of a returning Syria. Master recording is complete — open for national institutional sponsorship.",
      cta1: "Discover the Project",
      cta2: "Request Sponsorship",
    },
  };

  const c = locale === "ar" ? content.ar : content.en;

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, #0d0d0d 0%, #141414 40%, #1a1510 100%)",
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,169,110,0.05) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`grid md:grid-cols-2 gap-16 items-center`}>
          {/* Lyrics / Visual */}
          <div
            className={`${isRTL ? "md:order-last" : ""} relative`}
          >
            <div
              className="rounded-3xl p-10 relative overflow-hidden"
              style={{
                background: "linear-gradient(145deg, #1a1510 0%, #0d0d0d 100%)",
                border: "1px solid rgba(201,169,110,0.15)",
              }}
            >
              {/* Decorative */}
              <div
                className="absolute top-0 right-0 w-32 h-32 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle at top right, rgba(201,169,110,0.08) 0%, transparent 70%)",
                }}
              />

              <div className="relative z-10 text-center">
                <div className="text-gold/20 text-sm uppercase tracking-widest mb-6 font-medium">
                  {locale === "ar" ? "من كلمات الأنشودة" : "From the Anthem"}
                </div>
                <div className="space-y-4">
                  <p className="text-2xl md:text-3xl font-bold text-gold font-cairo leading-relaxed">
                    {c.verse1}
                  </p>
                  <div className="h-px w-12 bg-gold/20 mx-auto" />
                  <p className="text-xl text-ivory/70 font-cairo">
                    {c.verse2}
                  </p>
                  <div className="h-px w-12 bg-gold/20 mx-auto" />
                  <p className="text-base text-ivory/50 font-cairo leading-relaxed">
                    {c.verse3}
                  </p>
                </div>

                {/* Duration badge */}
                <div className="mt-8 inline-flex items-center gap-3 glass rounded-full px-4 py-2">
                  <span className="text-gold text-xs">♪</span>
                  <span className="text-ivory/60 text-xs">
                    {locale === "ar" ? "ماستر نهائي · ٣:٣١ دقيقة · 320kbps" : "Final Master · 3:31 min · 320kbps"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className={isRTL ? "text-right" : "text-left"}>
            <div className="flex items-center gap-3 mb-4">
              {!isRTL && <div className="h-px w-8 bg-gold" />}
              <span className="text-gold text-sm font-medium tracking-wide">
                {c.eyebrow}
              </span>
              {isRTL && <div className="h-px w-8 bg-gold" />}
            </div>

            <h2 className="text-5xl md:text-6xl font-bold text-ivory mb-3 font-cairo">
              {c.title}
            </h2>
            <p className="text-gold/70 text-lg italic mb-6 font-cairo">{c.tagline}</p>

            <p className="text-ivory/60 text-base leading-relaxed mb-8">{c.desc}</p>

            {/* Target institutions */}
            <div className="mb-8">
              <div className="text-ivory/30 text-xs uppercase tracking-widest mb-3">
                {locale === "ar" ? "مفتوح للرعاية من" : "Open for Sponsorship By"}
              </div>
              <div className="flex flex-wrap gap-2">
                {(locale === "ar"
                  ? ["وزارة السياحة", "وزارة الثقافة", "شركات الطيران", "القنوات التلفزيونية", "الرعاة التجاريون"]
                  : ["Ministry of Tourism", "Ministry of Culture", "Airlines", "TV Channels", "Corporate Sponsors"]
                ).map((inst) => (
                  <span
                    key={inst}
                    className="text-xs glass rounded-full px-3 py-1 text-ivory/50"
                  >
                    {inst}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href={`/${locale}/ya-makan`}
                className="bg-gold hover:bg-gold-light text-charcoal-deep font-semibold px-6 py-3 rounded-full text-sm transition-all hover:scale-105"
              >
                {c.cta1}
              </Link>
              <Link
                href={`/${locale}/contact`}
                className="border border-gold/30 hover:border-gold text-gold px-6 py-3 rounded-full text-sm transition-all"
              >
                {c.cta2}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
