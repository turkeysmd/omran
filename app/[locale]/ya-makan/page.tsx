import Link from "next/link";
import { generateSEO } from "@/lib/seo";
import { getMusicRecordingSchema } from "@/lib/schema";

export function generateStaticParams() {
  return [{ locale: "ar" }, { locale: "en" }];
}
import AudioPlayer from "@/components/ui/AudioPlayer";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return generateSEO({
    titleAr: "يا مكان — مشروع الصورة الوطنية | عمران البقاعي",
    titleEn: "Ya Makan — National Image Project | Omran AlBukaai",
    descriptionAr:
      "يا مكان أصل الأمان — مشروع فني وطني وسياحي وثقافي بصوت الفنان والمهندس المعماري عمران البقاعي. مفتوح للرعاية المؤسسية.",
    descriptionEn:
      "Ya Makan — The Origin of Safety. A national artistic, cultural, and tourism project by Syrian artist and architect Omran AlBukaai. Open for institutional sponsorship.",
    path: "/ya-makan",
    locale,
  });
}

const plan90Days = {
  ar: [
    { phase: "الأسبوع ١–٢", title: "الإعلان", tasks: ["إطلاق الموقع الرسمي", "حملة teasers على المنصات", "تواصل مع الإعلام الرسمي"] },
    { phase: "الأسبوع ٣–٤", title: "الإطلاق", tasks: ["إطلاق الأنشودة رسميًا", "تغطيات إعلامية", "بدء تحدي #يا_مكان"] },
    { phase: "الأسبوع ٥–٨", title: "الانتشار", tasks: ["إطلاق نسخ 15/30/60 ثانية", "التواصل مع المؤثرين", "العروض في الفعاليات"] },
    { phase: "الأسبوع ٩–١٢", title: "التمكين المؤسسي", tasks: ["عرض العمل على الجهات الراعية", "تسليم حزمة التوزيع", "تقرير المؤشرات النهائي"] },
  ],
  en: [
    { phase: "Week 1–2", title: "Announcement", tasks: ["Launch official website", "Teaser campaign on platforms", "Outreach to official media"] },
    { phase: "Week 3–4", title: "Launch", tasks: ["Official anthem release", "Media coverage", "Launch #YaMakan challenge"] },
    { phase: "Week 5–8", title: "Expansion", tasks: ["Release 15/30/60-second cuts", "Influencer outreach", "Performances at events"] },
    { phase: "Week 9–12", title: "Institutional Activation", tasks: ["Present to sponsoring bodies", "Deliver distribution package", "Final metrics report"] },
  ],
};

const institutions = {
  ar: [
    { name: "وزارة السياحة", value: "نشيد غير رسمي لموسم العودة؛ مادة بصرية للمعارض الدولية" },
    { name: "وزارة الثقافة", value: "نموذج لجيل فني سوري جديد — يصلح للمنصات الرسمية والمهرجانات" },
    { name: "الطيران المدني والمطارات", value: "محتوى استقبال عاطفي في صالات الوصول — أول ما يسمعه العائد" },
    { name: "الخطوط الجوية السورية", value: "أغنية رحلة العودة على الناقل الوطني — على شاشات الطائرات" },
    { name: "القنوات التلفزيونية", value: "محتوى عرض أول حصري + قصة إنسانية جاهزة لبرامج المقابلات" },
    { name: "الرعاة التجاريون", value: "ارتباط العلامة بلحظة «العودة والإعمار» — اللحظة الشرائية الكبرى القادمة" },
  ],
  en: [
    { name: "Ministry of Tourism", value: "Unofficial anthem for the return season; visual material for international exhibitions" },
    { name: "Ministry of Culture", value: "Model for a new generation of Syrian art — suitable for official platforms and festivals" },
    { name: "Civil Aviation & Airports", value: "Emotional welcome content in arrival halls — the first thing returnees hear" },
    { name: "Syrian Airlines", value: "Journey home anthem on the national carrier — on in-flight screens" },
    { name: "TV Channels", value: "Exclusive premiere content + human story ready for interview programs" },
    { name: "Corporate Sponsors", value: "Brand association with the 'return and reconstruction' moment — the coming major market opportunity" },
  ],
};

export default async function YaMakanPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isRTL = locale === "ar";
  const recordingSchema = getMusicRecordingSchema();
  const plan = locale === "ar" ? plan90Days.ar : plan90Days.en;
  const insts = locale === "ar" ? institutions.ar : institutions.en;

  const c = {
    ar: {
      eyebrow: "المشروع الأبرز ٢٠٢٦",
      title: "يا مكان",
      tagline: "من أنشودة... إلى مشروع صورة وطنية",
      mainTagline: "يا مكان... أصل الأمان",
      idea: "تقوم الأنشودة على معادلة بسيطة وعميقة: المكان = الأمان. لا شعارات، لا اصطفاف؛ بل بيت، وجبل يكمل واديًا، وسطر ختامي: «دوم الأرض لأهل الأرض ويدوم السلام».",
      ideaTitle: "الفكرة",
      whyNow: "لأن سوريا تعيش زخمًا غير مسبوق: الأجواء مفتوحة، السياحة عائدة، الجاليات تتطلع للعودة — وكل مؤسسة رسمية تبحث عن «صوت» يترجم هذه اللحظة. الأنشودة تقدم هذا الصوت جاهزًا.",
      whyNowTitle: "لماذا الآن؟",
      storyTitle: "القصة",
      story: "طفل دمشقي غنّى في 2013 للاجئين وللوطن الجريح، فبلغ الملايين. كبر في الغربة، درس الهندسة المعمارية في إسطنبول، وعاد اليوم بعمل يغلق الدائرة: من «أبكي على شام» إلى «يا مكان أصل الأمان». اسمه نفسه — عمران — يعني البناء.",
      audioTitle: "استمع للأنشودة",
      planTitle: "خطة الإطلاق — ٩٠ يومًا",
      instTitle: "القيمة لكل جهة راعية",
      ctaPartner: "طلب ملف الرعاية",
      ctaPDF: "تحميل البروبوزال",
      ctaContact: "تواصل مع إدارة الأعمال",
      downloadNote: "البروبوزال الكامل (٢٠٢٦) — تشمل الدراسة التفصيلية وسيناريوهات الإنتاج وخطة ٩٠ يومًا.",
    },
    en: {
      eyebrow: "Featured Project 2026",
      title: "Ya Makan",
      tagline: "From an Anthem... to a National Image Project",
      mainTagline: "Ya Makan... The Origin of Safety",
      idea: "The anthem rests on a simple yet profound equation: Place = Safety. No slogans, no partisanship; just a home, a mountain completing a valley, and a closing verse: 'May the land endure for its people, and may peace prevail'.",
      ideaTitle: "The Idea",
      whyNow: "Because Syria is experiencing unprecedented momentum: open skies, returning tourism, diaspora communities planning return — and every official institution is seeking a 'voice' to translate this moment. The anthem offers that voice, ready.",
      whyNowTitle: "Why Now?",
      storyTitle: "The Story",
      story: "A Damascus child sang in 2013 for refugees and a wounded homeland, reaching millions. He grew up in exile, studied architecture in Istanbul, and returns today with work that closes the circle: from 'I Weep for Damascus' to 'Ya Makan — The Origin of Safety'. His name — Omran — means construction.",
      audioTitle: "Listen to the Anthem",
      planTitle: "Launch Plan — 90 Days",
      instTitle: "Value for Each Sponsoring Institution",
      ctaPartner: "Request Sponsorship File",
      ctaPDF: "Download Proposal",
      ctaContact: "Contact Business Management",
      downloadNote: "Full proposal (2026) — includes detailed study, production scenarios, and 90-day plan.",
    },
  }[locale === "ar" ? "ar" : "en"];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(recordingSchema) }}
      />

      {/* Hero */}
      <section
        className="relative min-h-[70vh] flex items-center justify-center overflow-hidden"
        style={{ background: "linear-gradient(180deg, #0d0d0d 0%, #141008 50%, #0d0d0d 100%)" }}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(201,169,110,0.08) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20">
          <div className={`${isRTL ? "text-right" : "text-center"} md:text-center`}>
            <div className="flex items-center gap-3 mb-6 justify-center">
              <div className="h-px w-8 bg-gold" />
              <span className="text-gold text-sm uppercase tracking-widest">{c.eyebrow}</span>
              <div className="h-px w-8 bg-gold" />
            </div>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-ivory mb-4 font-cairo">
              {c.title}
            </h1>
            <p className="text-xl md:text-2xl text-gold/70 italic font-cairo mb-4">{c.mainTagline}</p>
            <p className="text-ivory/50 text-lg max-w-2xl mx-auto">{c.tagline}</p>
            <div className="flex flex-wrap gap-4 justify-center mt-10">
              <Link
                href={`/${locale}/contact`}
                className="bg-gold hover:bg-gold-light text-charcoal-deep font-semibold px-8 py-3 rounded-full text-sm transition-all hover:scale-105"
              >
                {c.ctaPartner}
              </Link>
              <a
                href="/assets/documents/ya-makan-proposal.docx"
                download
                className="border border-gold/30 hover:border-gold text-gold px-8 py-3 rounded-full text-sm transition-all"
              >
                {c.ctaPDF}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Three pillars */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: c.ideaTitle, body: c.idea },
              { title: c.storyTitle, body: c.story },
              { title: c.whyNowTitle, body: c.whyNow },
            ].map((p, i) => (
              <div
                key={i}
                className="glass rounded-2xl p-8"
                style={{ borderColor: `rgba(201,169,110,${0.08 + i * 0.04})` }}
              >
                <div className="text-gold/40 text-3xl font-bold font-cairo mb-4">
                  {"0" + (i + 1)}
                </div>
                <h2
                  className={`text-xl font-bold text-ivory mb-4 font-cairo ${isRTL ? "text-right" : "text-left"}`}
                >
                  {p.title}
                </h2>
                <p className={`text-ivory/60 text-sm leading-relaxed ${isRTL ? "text-right" : "text-left"}`}>
                  {p.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Audio Player */}
      <section className="py-16 bg-charcoal-deep">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-2xl font-bold text-ivory mb-8 font-cairo ${isRTL ? "text-right" : "text-left"}`}>
            {c.audioTitle}
          </h2>
          <AudioPlayer
            src="/assets/audio/ya-makan-master.mp3"
            title={locale === "ar" ? "يا مكان — ماستر نهائي" : "Ya Makan — Final Master"}
            artist={locale === "ar" ? "عمران البقاعي" : "Omran AlBukaai"}
            locale={locale}
          />
        </div>
      </section>

      {/* Institutions */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-3xl font-bold text-ivory mb-10 font-cairo ${isRTL ? "text-right" : "text-left"}`}>
            {c.instTitle}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {insts.map((inst, i) => (
              <div key={i} className="glass rounded-2xl p-6">
                <div className={`${isRTL ? "text-right" : "text-left"}`}>
                  <h3 className="text-gold font-semibold font-cairo mb-3">{inst.name}</h3>
                  <p className="text-ivory/50 text-sm leading-relaxed">{inst.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 90-day plan */}
      <section className="py-20 bg-charcoal-deep">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-3xl font-bold text-ivory mb-10 font-cairo ${isRTL ? "text-right" : "text-left"}`}>
            {c.planTitle}
          </h2>
          <div className="grid md:grid-cols-2 gap-5">
            {plan.map((phase, i) => (
              <div
                key={i}
                className="glass rounded-2xl p-6"
                style={{ borderColor: "rgba(201,169,110,0.12)" }}
              >
                <div className={isRTL ? "text-right" : "text-left"}>
                  <div className="text-gold/50 text-xs mb-1">{phase.phase}</div>
                  <h3 className="text-ivory font-bold font-cairo mb-4">{phase.title}</h3>
                  <ul className="space-y-2">
                    {phase.tasks.map((task, j) => (
                      <li key={j} className="flex items-start gap-2 text-ivory/50 text-sm">
                        <span className="text-gold/40 mt-0.5">•</span>
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-charcoal relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 60% 60% at 50% 50%, rgba(201,169,110,0.05) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="text-gold text-3xl mb-4">◆</div>
          <h2 className="text-3xl font-bold text-ivory mb-4 font-cairo">
            {locale === "ar"
              ? "لديك رؤية مشتركة؟"
              : "Do You Share This Vision?"}
          </h2>
          <p className="text-ivory/50 mb-8 leading-relaxed">
            {locale === "ar"
              ? "إذا كانت جهتك تبحث عن صوت يترجم لحظة العودة والأمان — «يا مكان» جاهز."
              : "If your institution is seeking a voice to translate the moment of return and safety — Ya Makan is ready."}
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href={`/${locale}/contact`}
              className="bg-gold hover:bg-gold-light text-charcoal-deep font-semibold px-8 py-3 rounded-full transition-all hover:scale-105"
            >
              {c.ctaContact}
            </Link>
            <a
              href="/assets/documents/ya-makan-proposal.docx"
              download
              className="border border-gold/30 hover:border-gold text-gold px-8 py-3 rounded-full transition-all"
            >
              {c.ctaPDF}
            </a>
          </div>
          <p className="text-ivory/20 text-xs mt-6">{c.downloadNote}</p>
        </div>
      </section>
    </>
  );
}
