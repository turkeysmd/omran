export default function StatsSection({ locale }: { locale: string }) {
  const isRTL = locale === "ar";

  const stats = locale === "ar"
    ? [
        { number: "+15M", label: "مشاهدة عبر المنصات", icon: "▶" },
        { number: "13+", label: "عامًا من الحضور الفني", icon: "◆" },
        { number: "2+", label: "قناة تلفزيونية كبرى", icon: "📺", sub: "MBC · TRT" },
        { number: "3", label: "لغات (عربية، إنجليزية، تركية)", icon: "◎" },
      ]
    : [
        { number: "15M+", label: "Views Across Platforms", icon: "▶" },
        { number: "13+", label: "Years of Artistic Presence", icon: "◆" },
        { number: "2+", label: "Major TV Channels", icon: "📺", sub: "MBC · TRT" },
        { number: "3", label: "Languages (Arabic, English, Turkish)", icon: "◎" },
      ];

  return (
    <section className="py-16 bg-charcoal relative overflow-hidden">
      {/* Subtle background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 100% 100% at 50% 50%, rgba(201,169,110,0.03) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className={`${isRTL ? "text-right" : "text-left"} mb-12`}>
          <div className="flex items-center gap-3 mb-2 ${isRTL ? 'justify-end' : ''}">
            {!isRTL && <div className="h-px w-6 bg-gold/50" />}
            <span className="text-gold/60 text-xs uppercase tracking-widest">
              {locale === "ar" ? "مصداقية وحضور" : "Credibility & Presence"}
            </span>
            {isRTL && <div className="h-px w-6 bg-gold/50" />}
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="glass rounded-2xl p-6 text-center group hover:border-gold/20 transition-all"
            >
              <div className="text-gold/30 text-lg mb-3">{stat.icon}</div>
              <div className="text-3xl md:text-4xl font-bold text-gold mb-2 font-cairo">
                {stat.number}
              </div>
              <div className="text-ivory/50 text-xs leading-relaxed">{stat.label}</div>
              {stat.sub && (
                <div className="text-gold/30 text-xs mt-1 font-medium">{stat.sub}</div>
              )}
            </div>
          ))}
        </div>

        {/* Credibility note */}
        <p className={`text-ivory/25 text-xs mt-8 ${isRTL ? "text-right" : "text-left"}`}>
          {locale === "ar"
            ? "* الأرقام مستندة إلى بيانات من البورتفوليو الرسمي."
            : "* Figures based on data from the official portfolio."}
        </p>
      </div>
    </section>
  );
}
