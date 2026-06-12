import { generateSEO } from "@/lib/seo";
import { contactEmail } from "@/content/social-links";
import { socialLinks } from "@/content/social-links";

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
    titleAr: "الملف الصحفي والإعلامي — عمران البقاعي",
    titleEn: "Press Kit & EPK — Omran AlBukaai",
    descriptionAr:
      "الملف الصحفي الاحترافي للفنان عمران البقاعي: نبذات بيوغرافية، صور، لوغو، روابط، بيان صحفي، ومعلومات تواصل للصحفيين والرعاة.",
    descriptionEn:
      "Professional press kit and EPK for artist Omran AlBukaai: bios, photos, logo, links, press statement, and contact info for journalists and sponsors.",
    path: "/press-kit",
    locale,
  });
}

export default async function PressKitPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isRTL = locale === "ar";

  const bios = {
    ar: {
      short: "عمران البقاعي فنان ومهندس معماري سوري (مواليد دمشق 2001)، بدأ مسيرته الفنية 2013، تجاوزت مشاهداته 15 مليونًا، وعُرضت أعماله على MBC وTRT. صاحب مشروع «يا مكان أصل الأمان».",
      medium: "عمران البقاعي فنان ومهندس معماري سوري، جمع في مسيرته الممتدة منذ 2013 بين أناشيد الوجدان الوطني كـ«أبكي على شام الهوى» و«لاجئ» التي تجاوزت مشاهداتها 15 مليونًا وبُثّت على قنوات كبرى كـ MBC وTRT، وبين دراسة الهندسة المعمارية في إسطنبول والتخرج منها عام 2024. واسمه نفسه — عمران — يعني البناء والعمران. يعود اليوم بمشروع «يا مكان أصل الأمان»: أنشودة وطنية جاهزة الإنتاج تحوّل لحظة عودة سوريا إلى صورة بصرية جامعة وناعمة.",
      long: "عمران البقاعي فنان ومهندس معماري سوري، يجمع في شخصيته بين لغتين: لغة الأغنية التي تبني الجسور، ولغة العمارة التي تبني الجدران. وُلد في دمشق عام 2001، وحين أطلّ الألم على بلده، كان في الثانية عشرة يغني. غنّى للاجئين وللوطن الذي ينزف، فعبرت أنشودته الحدود وبلغت قلوب الملايين عبر قنوات كبرى كـ MBC وTRT. تجاوزت مشاهداته خمسة عشر مليونًا، وصارت أغنيتا «أبكي على شام الهوى» و«لاجئ» علامتين في وجدان جيل كامل. أكمل دراسته المعمارية في جامعة صباح الدين زعيم بإسطنبول وتخرج عام 2024 مهندسًا معماريًا، ويعمل حاليًا في هذا المجال. يتقن العربية والإنجليزية والتركية، وهو شريك مؤسس في شركة ONE Stage لدعم المواهب السورية، وله حضور إعلامي من خلال Deryano Group. يعود اليوم بمشروع «يا مكان أصل الأمان» — قوس سردي مكتمل يغلق الدائرة: من «أبكي على شام» إلى «يا مكان»، من صوت الطفولة واللجوء إلى صوت المكان والأمان، من الحزن إلى البناء.",
      pressBio: "**للنشر الفوري**\n\nيُطلق الفنان والمهندس المعماري السوري عمران البقاعي مشروعه الفني «يا مكان أصل الأمان» — أنشودة وطنية جاهزة الإنتاج بصوت يُعبّر عن لحظة عودة سوريا وتعافيها. المشروع مفتوح لرعاية المؤسسات الوطنية: وزارات السياحة والثقافة والطيران وشركات الإنتاج.",
    },
    en: {
      short: "Omran AlBukaai is a Syrian artist and architect (born Damascus 2001), who began his career in 2013. His works exceeded 15M views, broadcast on MBC and TRT. Creator of the Ya Makan national project.",
      medium: "Omran AlBukaai is a Syrian artist and architect whose career since 2013 has spanned patriotic anthems such as 'I Weep for Damascus' and 'Refugee' — which exceeded 15 million views and were broadcast on major channels including MBC and TRT — alongside architectural studies in Istanbul (graduated 2024). His name itself — Omran — means construction and civilization. He returns with Ya Makan: a production-ready national anthem transforming Syria's moment of return into a unifying, apolitical visual image.",
      long: "Omran AlBukaai is a Syrian artist and architect who unites two languages: the language of song that builds bridges, and the language of architecture that builds walls. Born in Damascus in 2001, when pain descended upon his homeland, twelve-year-old Omran began to sing. He sang for refugees and for a bleeding nation, and his anthems crossed borders, reaching millions through major channels including MBC and TRT. His views exceeded fifteen million, and 'I Weep for Damascus' and 'Refugee' became defining moments for an entire generation. He completed his architecture studies at Sabahiddin Zaim University in Istanbul, graduating in 2024, and currently works as a practicing architect. He speaks Arabic, English, and Turkish, is a co-founding partner of ONE Stage supporting Syrian talents, and maintains media presence through Deryano Group. He returns with Ya Makan — a completed narrative arc: from 'I Weep for Damascus' to 'Ya Makan', from the voice of childhood and exile to the voice of place and safety, from grief to building.",
      pressBio: "**FOR IMMEDIATE RELEASE**\n\nSyrian artist and architect Omran AlBukaai launches his artistic project 'Ya Makan — The Origin of Safety' — a production-ready national anthem representing Syria's moment of return and recovery. The project is open for sponsorship by national institutions: Ministries of Tourism, Culture, Aviation, and production companies.",
    },
  };

  const b = locale === "ar" ? bios.ar : bios.en;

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
                {locale === "ar" ? "مركز الإعلام" : "Press Center"}
              </span>
              {isRTL && <div className="h-px w-8 bg-gold" />}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-ivory mb-4 font-cairo">
              {locale === "ar" ? "الملف الصحفي والإعلامي" : "Press Kit & EPK"}
            </h1>
            <p className="text-ivory/50 text-lg max-w-2xl">
              {locale === "ar"
                ? "جميع المعلومات التي يحتاجها الصحفيون، المنتجون، والجهات الراعية."
                : "All information needed by journalists, producers, and sponsoring bodies."}
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Bios */}
          {[
            { label: locale === "ar" ? "نبذة قصيرة (٥٠ كلمة)" : "Short Bio (50 words)", text: b.short },
            { label: locale === "ar" ? "نبذة متوسطة (١٢٠ كلمة)" : "Medium Bio (120 words)", text: b.medium },
            { label: locale === "ar" ? "نبذة طويلة (٢٥٠ كلمة)" : "Long Bio (250 words)", text: b.long },
          ].map((bio, i) => (
            <div key={i} className="glass rounded-2xl p-8">
              <div className={`flex items-center justify-between mb-5 ${isRTL ? "flex-row-reverse" : ""}`}>
                <h2 className="text-gold font-semibold text-sm">{bio.label}</h2>
                <button
                  className="text-ivory/30 hover:text-gold text-xs transition-colors"
                  onClick={() => navigator.clipboard?.writeText(bio.text)}
                  title={locale === "ar" ? "نسخ النص" : "Copy text"}
                >
                  {locale === "ar" ? "نسخ ⎘" : "Copy ⎘"}
                </button>
              </div>
              <p className={`text-ivory/70 text-sm leading-relaxed ${isRTL ? "text-right" : "text-left"}`}>
                {bio.text}
              </p>
            </div>
          ))}

          {/* Press Statement */}
          <div className="glass rounded-2xl p-8">
            <h2 className={`text-gold font-semibold mb-5 ${isRTL ? "text-right" : "text-left"}`}>
              {locale === "ar" ? "البيان الصحفي" : "Press Statement"}
            </h2>
            <pre className={`text-ivory/60 text-sm leading-relaxed whitespace-pre-wrap font-cairo ${isRTL ? "text-right" : "text-left"}`}>
              {b.pressBio}
            </pre>
          </div>

          {/* Downloads */}
          <div className="glass rounded-2xl p-8">
            <h2 className={`text-gold font-semibold mb-6 ${isRTL ? "text-right" : "text-left"}`}>
              {locale === "ar" ? "الملفات القابلة للتحميل" : "Downloadable Files"}
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  name: locale === "ar" ? "البورتفوليو الفني" : "Artistic Portfolio",
                  file: "/assets/documents/omran-portfolio.pdf",
                  type: "PDF",
                },
                {
                  name: locale === "ar" ? "بروبوزال يا مكان" : "Ya Makan Proposal",
                  file: "/assets/documents/ya-makan-proposal.docx",
                  type: "DOCX",
                },
                {
                  name: locale === "ar" ? "الدراسة التفصيلية" : "Detailed Study",
                  file: "/assets/documents/ya-makan-study.docx",
                  type: "DOCX",
                },
              ].map((f, i) => (
                <a
                  key={i}
                  href={f.file}
                  download
                  className="flex items-center gap-3 glass rounded-xl p-4 hover:border-gold/30 transition-all group"
                >
                  <div className="w-10 h-10 rounded-lg bg-gold/10 flex items-center justify-center flex-shrink-0">
                    <span className="text-gold text-xs font-bold">{f.type}</span>
                  </div>
                  <div className={`min-w-0 ${isRTL ? "text-right" : "text-left"}`}>
                    <div className="text-ivory/70 group-hover:text-ivory text-sm truncate transition-colors">
                      {f.name}
                    </div>
                    <div className="text-ivory/30 text-xs">↓ {locale === "ar" ? "تحميل" : "Download"}</div>
                  </div>
                </a>
              ))}
            </div>
            <p className="text-ivory/20 text-xs mt-4 ${isRTL ? 'text-right' : 'text-left'}">
              {locale === "ar"
                ? "⚠ TODO: أضف صور عالية الجودة وملف اللوغو في public/assets/artist و public/assets/logo"
                : "⚠ TODO: Add high-res photos and logo file to public/assets/artist and public/assets/logo"}
            </p>
          </div>

          {/* Links */}
          <div className="glass rounded-2xl p-8">
            <h2 className={`text-gold font-semibold mb-6 ${isRTL ? "text-right" : "text-left"}`}>
              {locale === "ar" ? "روابط الحسابات الرسمية" : "Official Platform Links"}
            </h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {socialLinks.filter((s) => s.url).map((link) => (
                <a
                  key={link.platform}
                  href={link.url!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 text-ivory/50 hover:text-gold text-sm transition-colors ${isRTL ? "flex-row-reverse" : ""}`}
                >
                  <span className="text-gold/40">↗</span>
                  <span>{locale === "ar" ? link.labelAr : link.labelEn}</span>
                  <span className="text-ivory/20 text-xs truncate">{link.url}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div className="glass rounded-2xl p-8">
            <h2 className={`text-gold font-semibold mb-4 ${isRTL ? "text-right" : "text-left"}`}>
              {locale === "ar" ? "معلومات التواصل" : "Contact Information"}
            </h2>
            <div className={`space-y-2 ${isRTL ? "text-right" : "text-left"}`}>
              <p className="text-ivory/60 text-sm">
                {locale === "ar" ? "البريد الإعلامي:" : "Press Email:"}
                <a href={`mailto:${contactEmail}`} className="text-gold hover:text-gold-light mr-2 ml-2">
                  {contactEmail}
                </a>
              </p>
              <p className="text-ivory/40 text-xs">
                {locale === "ar"
                  ? "يُرجى الإشارة إلى «استفسار إعلامي» في سطر الموضوع."
                  : "Please indicate 'Press Inquiry' in the subject line."}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
