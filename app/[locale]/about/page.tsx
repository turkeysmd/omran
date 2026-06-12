import { generateSEO } from "@/lib/seo";
import { getPersonSchema } from "@/lib/schema";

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
    titleAr: "عن عمران البقاعي — السيرة الفنية",
    titleEn: "About Omran AlBukaai — Artistic Biography",
    descriptionAr:
      "السيرة الفنية الكاملة للفنان والمهندس المعماري السوري عمران البقاعي. من طفولة دمشق إلى 15 مليون مشاهدة، ومشروع يا مكان.",
    descriptionEn:
      "Full artistic biography of Syrian artist and architect Omran AlBukaai. From Damascus childhood to 15M+ views and the Ya Makan project.",
    path: "/about",
    locale,
  });
}

const timeline = {
  ar: [
    {
      year: "٢٠٠١",
      title: "الميلاد",
      desc: "وُلد عمران البقاعي في دمشق، سوريا.",
    },
    {
      year: "٢٠١٣",
      title: "انطلاق المسيرة الفنية",
      desc: "بدأ الغناء في سن الثانية عشرة، حاملًا صوت الطفولة ووجع الوطن.",
    },
    {
      year: "٢٠١٤–٢٠١٦",
      title: "الأناشيد الفارقة",
      desc: "«أبكي على شام الهوى» و«لاجئ» — عمل أمام الملايين ووصل إلى قنوات كبرى كـ MBC وTRT.",
    },
    {
      year: "٢٠١٧–٢٠٢١",
      title: "الإنتاج المستمر",
      desc: "أعمال متتالية: أمر باسمك، يا رمضان، عهد الأصدقاء، لو كان بيننا الحبيب، روح مش عادية.",
    },
    {
      year: "٢٠٢٠–٢٠٢٤",
      title: "دراسة الهندسة المعمارية",
      desc: "تخرّج من جامعة صباح الدين زعيم في إسطنبول بدرجة بكالوريوس هندسة معمارية.",
    },
    {
      year: "٢٠٢٥",
      title: "العودة بيناتنا موعد",
      desc: "«بيناتنا موعد» — عودة فنية بصوت ناضج.",
    },
    {
      year: "٢٠٢٦",
      title: "مشروع يا مكان",
      desc: "إغلاق الدائرة: من «أبكي على شام» إلى «يا مكان أصل الأمان» — مشروع وطني بصري وسياحي.",
    },
  ],
  en: [
    {
      year: "2001",
      title: "Birth",
      desc: "Omran AlBukaai was born in Damascus, Syria.",
    },
    {
      year: "2013",
      title: "Artistic Career Begins",
      desc: "Began singing at age twelve, carrying the voice of childhood and the pain of homeland.",
    },
    {
      year: "2014–2016",
      title: "Defining Anthems",
      desc: "'I Weep for Damascus' and 'Refugee' — reached millions across major channels including MBC and TRT.",
    },
    {
      year: "2017–2021",
      title: "Continued Production",
      desc: "Consecutive works: Amr Basmak, Ya Ramadan, Ahd Al-Asdiqa, Lo Kan Baynna, Rouh Mish Adiya.",
    },
    {
      year: "2020–2024",
      title: "Architecture Studies",
      desc: "Graduated from Sabahiddin Zaim University in Istanbul with a Bachelor of Architecture.",
    },
    {
      year: "2025",
      title: "Return: Baynatna Mawed",
      desc: "'Baynatna Mawed' — artistic return with a mature voice.",
    },
    {
      year: "2026",
      title: "Ya Makan Project",
      desc: "Closing the circle: from 'I Weep for Damascus' to 'Ya Makan — The Origin of Safety' — a national visual and tourism project.",
    },
  ],
};

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isRTL = locale === "ar";
  const personSchema = getPersonSchema();
  const tl = locale === "ar" ? timeline.ar : timeline.en;

  const content = {
    ar: {
      heroEyebrow: "السيرة الفنية",
      heroTitle: "عمران البقاعي",
      heroSub: "فنان ومهندس معماري — يجمع بين الصوت والعمارة والذاكرة والمكان",
      bio1: "عمران البقاعي فنان ومهندس معماري سوري، يجمع في شخصيته بين لغتين: لغة الأغنية التي تبني الجسور، ولغة العمارة التي تبني الجدران. وُلد في دمشق عام 2001، وحين أطلّ الألم على بلده وعلى الملايين من أبنائه، كان عمران في الثانية عشرة يغني.",
      bio2: "غنّى للاجئين وللوطن الذي ينزف، فعبرت أنشودته الحدود وبلغت قلوب الملايين عبر قنوات كبرى كـ MBC وTRT. تجاوزت مشاهداته خمسة عشر مليونًا، وصارت أغنيتا «أبكي على شام الهوى» و«لاجئ» علامتين في وجدان جيل كامل.",
      bio3: "ثم كبر الطفل في الغربة ودرس الهندسة المعمارية في إسطنبول، وتخرّج يحمل عدّتين: عدّة البنّاء وعدّة المغني. يعمل اليوم مهندسًا معماريًا في إسطنبول، ويشارك في إدارة شركة فنية (ONE Stage) لدعم المواهب السورية، وله حضور إعلامي من خلال Deryano Group. ويتقن العربية والإنجليزية والتركية.",
      bio4: "وها هو يعود اليوم، لا ليبكي على الشام بل ليغني للعودة إليها. عمران — والاسم نفسه يعني البناء والعمران — يؤمن بأن الصوت يبني كما تبني الحجارة.",
      quote: "«لحنٌ للغد... وعمرانٌ للوطن»",
      timelineTitle: "المسيرة الفنية",
      skillsTitle: "المهارات والتخصصات",
      skills: ["الهندسة المعمارية", "الغناء الفصيح", "التأليف الموسيقي", "الإنتاج الفني", "إدارة الأعمال", "إدارة المواهب (ONE Stage)", "الإعلام وإدارة الصورة", "العربية · الإنجليزية · التركية"],
    },
    en: {
      heroEyebrow: "Artistic Biography",
      heroTitle: "Omran AlBukaai",
      heroSub: "Artist & Architect — Where Sound Meets Architecture, Memory, and Place",
      bio1: "Omran AlBukaai is a Syrian artist and architect who unites two languages: the language of song that builds bridges, and the language of architecture that builds walls. Born in Damascus in 2001, when pain descended upon his homeland, twelve-year-old Omran began to sing.",
      bio2: "He sang for refugees and for a bleeding nation, and his anthems crossed borders, reaching millions through major channels including MBC and TRT. His views exceeded fifteen million, and 'I Weep for Damascus' and 'Refugee' became defining moments for an entire generation.",
      bio3: "Then the boy grew up in exile, studied architecture in Istanbul, and graduated carrying two tools: the builder's and the singer's. He currently works as an architect in Istanbul, co-manages artistic company ONE Stage supporting Syrian talents, and has media presence through Deryano Group. He speaks Arabic, English, and Turkish.",
      bio4: "He returns today, not to weep for Damascus, but to sing for the return to it. Omran — whose name means civilization and construction in Arabic — believes that a voice builds as surely as stone.",
      quote: '"A melody for tomorrow... and architecture for the homeland"',
      timelineTitle: "Artistic Journey",
      skillsTitle: "Skills & Specializations",
      skills: ["Architecture", "Classical Arabic Singing", "Musical Composition", "Artistic Production", "Business Management", "Talent Management (ONE Stage)", "Media & Image Management", "Arabic · English · Turkish"],
    },
  };

  const c = locale === "ar" ? content.ar : content.en;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />

      {/* Hero */}
      <section className="relative pt-32 pb-20 bg-charcoal-deep overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(201,169,110,0.05) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={isRTL ? "text-right" : "text-left"}>
            <div className="flex items-center gap-3 mb-4">
              {!isRTL && <div className="h-px w-8 bg-gold" />}
              <span className="text-gold text-sm uppercase tracking-widest">
                {c.heroEyebrow}
              </span>
              {isRTL && <div className="h-px w-8 bg-gold" />}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-ivory mb-4 font-cairo">
              {c.heroTitle}
            </h1>
            <p className="text-ivory/50 text-lg max-w-2xl">{c.heroSub}</p>
          </div>
        </div>
      </section>

      {/* Bio */}
      <section className="py-20 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`grid md:grid-cols-3 gap-12`}>
            {/* Image placeholder */}
            <div className="md:col-span-1">
              <div
                className="rounded-2xl aspect-[3/4] flex items-center justify-center"
                style={{
                  background: "linear-gradient(145deg, #1e1e1e 0%, #0d0d0d 100%)",
                  border: "1px solid rgba(201,169,110,0.1)",
                }}
              >
                <div className="text-center">
                  <div className="text-gold/20 text-5xl font-bold font-cairo">عمران</div>
                  {/* TODO: Replace with actual artist portrait */}
                  <div className="text-gold/10 text-xs mt-2">
                    {locale === "ar" ? "صورة الفنان — قريبًا" : "Artist Photo — Coming Soon"}
                  </div>
                </div>
              </div>

              {/* Skills card */}
              <div className="mt-6 glass rounded-2xl p-5">
                <h3 className={`text-gold text-sm font-semibold mb-4 ${isRTL ? "text-right" : "text-left"}`}>
                  {c.skillsTitle}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {c.skills.map((skill) => (
                    <span
                      key={skill}
                      className="text-xs text-ivory/50 border border-ivory/10 rounded-full px-3 py-1"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bio text */}
            <div className={`md:col-span-2 ${isRTL ? "text-right" : "text-left"} space-y-5`}>
              <p className="text-ivory/70 text-base leading-relaxed">{c.bio1}</p>
              <p className="text-ivory/70 text-base leading-relaxed">{c.bio2}</p>
              <blockquote
                className={`border-${isRTL ? "r" : "l"}-2 border-gold px-4 py-2 my-6`}
              >
                <p className="text-gold/70 text-lg italic font-cairo">{c.quote}</p>
              </blockquote>
              <p className="text-ivory/70 text-base leading-relaxed">{c.bio3}</p>
              <p className="text-ivory/70 text-base leading-relaxed">{c.bio4}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-charcoal-deep">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className={`text-3xl font-bold text-ivory mb-12 font-cairo ${isRTL ? "text-right" : "text-left"}`}>
            {c.timelineTitle}
          </h2>
          <div className="relative">
            {/* Timeline line */}
            <div
              className={`absolute top-0 bottom-0 w-px bg-gradient-to-b from-gold/30 via-gold/10 to-transparent ${isRTL ? "right-4 md:right-auto md:left-1/2" : "left-4 md:left-1/2"}`}
            />

            <div className="space-y-8">
              {tl.map((item, i) => (
                <div
                  key={i}
                  className={`relative flex gap-6 md:gap-0 ${isRTL ? "flex-row-reverse" : ""} md:items-start`}
                >
                  {/* Dot */}
                  <div
                    className={`flex-shrink-0 w-8 h-8 md:absolute md:left-1/2 md:-translate-x-1/2 rounded-full border-2 border-gold bg-charcoal-deep flex items-center justify-center z-10`}
                  >
                    <div className="w-2 h-2 rounded-full bg-gold" />
                  </div>

                  {/* Content */}
                  <div
                    className={`flex-1 glass rounded-2xl p-5 md:w-5/12 ${
                      i % 2 === 0
                        ? isRTL ? "md:mr-auto md:ml-8" : "md:ml-auto md:mr-8"
                        : isRTL ? "md:ml-auto md:mr-8" : "md:mr-auto md:ml-8"
                    } ${isRTL ? "text-right" : "text-left"}`}
                  >
                    <div className="text-gold text-sm font-bold mb-1">{item.year}</div>
                    <div className="text-ivory font-semibold mb-2">{item.title}</div>
                    <p className="text-ivory/50 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
