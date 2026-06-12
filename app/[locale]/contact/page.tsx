import { generateSEO } from "@/lib/seo";
import ContactForm from "@/components/sections/ContactForm";
import { contactEmail } from "@/content/social-links";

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
    titleAr: "تواصل مع عمران البقاعي — حجوزات، رعاية، إعلام",
    titleEn: "Contact Omran AlBukaai — Bookings, Sponsorship, Media",
    descriptionAr:
      "تواصل مع إدارة أعمال الفنان عمران البقاعي للحجوزات والحفلات والرعاية وطلبات الإعلام والتعاون الإنتاجي.",
    descriptionEn:
      "Contact Omran AlBukaai's management for bookings, concerts, sponsorship, media inquiries, and production collaboration.",
    path: "/contact",
    locale,
  });
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isRTL = locale === "ar";

  const info = {
    ar: {
      eyebrow: "إدارة الأعمال",
      title: "تواصل",
      subtitle: "للحجوزات، الرعاية، الإعلام، والإنتاج",
      email: "البريد الإلكتروني",
      emailNote: "يُرجى ذكر نوع الطلب في سطر الموضوع.",
      responseTime: "وقت الرد المعتاد: خلال ٢–٣ أيام عمل.",
      formTitle: "أرسل طلبك",
      types: [
        "حجز حفلة أو فعالية",
        "رعاية مشروع يا مكان",
        "طلب إعلامي / مقابلة",
        "تعاون إنتاجي",
        "استفسار عام",
      ],
    },
    en: {
      eyebrow: "Business Management",
      title: "Contact",
      subtitle: "For bookings, sponsorship, media, and production",
      email: "Email",
      emailNote: "Please indicate the request type in the subject line.",
      responseTime: "Usual response time: 2–3 business days.",
      formTitle: "Send Your Request",
      types: [
        "Concert / Event Booking",
        "Ya Makan Project Sponsorship",
        "Media Inquiry / Interview",
        "Production Collaboration",
        "General Inquiry",
      ],
    },
  };

  const c = locale === "ar" ? info.ar : info.en;

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-charcoal-deep overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse 70% 50% at 50% 0%, rgba(201,169,110,0.04) 0%, transparent 70%)",
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={isRTL ? "text-right" : "text-left"}>
            <div className="flex items-center gap-3 mb-4">
              {!isRTL && <div className="h-px w-8 bg-gold" />}
              <span className="text-gold text-sm uppercase tracking-widest">{c.eyebrow}</span>
              {isRTL && <div className="h-px w-8 bg-gold" />}
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-ivory mb-4 font-cairo">
              {c.title}
            </h1>
            <p className="text-ivory/50 text-lg max-w-2xl">{c.subtitle}</p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-charcoal">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-5 gap-12">
            {/* Info sidebar */}
            <div className={`md:col-span-2 space-y-6 ${isRTL ? "md:order-last" : ""}`}>
              {/* Email card */}
              <div className={`glass rounded-2xl p-6 ${isRTL ? "text-right" : "text-left"}`}>
                <div className="text-gold/60 text-xs uppercase tracking-widest mb-2">{c.email}</div>
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-gold hover:text-gold-light text-sm transition-colors break-all"
                >
                  {contactEmail}
                </a>
                <p className="text-ivory/30 text-xs mt-3">{c.emailNote}</p>
                <p className="text-ivory/25 text-xs mt-1">{c.responseTime}</p>
              </div>

              {/* Request types */}
              <div className={`glass rounded-2xl p-6 ${isRTL ? "text-right" : "text-left"}`}>
                <div className="text-gold/60 text-xs uppercase tracking-widest mb-4">
                  {locale === "ar" ? "أنواع الطلبات" : "Request Types"}
                </div>
                <ul className="space-y-2">
                  {c.types.map((type) => (
                    <li key={type} className="flex items-center gap-2 text-ivory/50 text-sm">
                      <span className="text-gold/30">◆</span>
                      <span>{type}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Ya Makan CTA */}
              <div
                className={`rounded-2xl p-6 ${isRTL ? "text-right" : "text-left"}`}
                style={{
                  background: "linear-gradient(145deg, #1a1510 0%, #0d0d0d 100%)",
                  border: "1px solid rgba(201,169,110,0.15)",
                }}
              >
                <div className="text-gold text-sm font-semibold font-cairo mb-2">
                  {locale === "ar" ? "مشروع يا مكان" : "Ya Makan Project"}
                </div>
                <p className="text-ivory/40 text-xs leading-relaxed mb-4">
                  {locale === "ar"
                    ? "إذا كنت تمثل جهة مؤسسية — وزارة، شركة طيران، قناة — وتريد معلومات عن رعاية المشروع."
                    : "If you represent an institutional body — ministry, airline, channel — and want information about project sponsorship."}
                </p>
                <a
                  href={`/${locale}/ya-makan`}
                  className="text-gold/60 hover:text-gold text-xs transition-colors"
                >
                  {locale === "ar" ? "← اطلع على المشروع" : "View project →"}
                </a>
              </div>
            </div>

            {/* Form */}
            <div className="md:col-span-3">
              <div className={`mb-6 ${isRTL ? "text-right" : "text-left"}`}>
                <h2 className="text-2xl font-bold text-ivory font-cairo">{c.formTitle}</h2>
              </div>
              <ContactForm locale={locale} types={c.types} contactEmail={contactEmail} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
