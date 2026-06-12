"use client";

import { useState } from "react";

const faqs = {
  ar: [
    {
      q: "من هو عمران البقاعي؟",
      a: "عمران البقاعي فنان ومهندس معماري سوري وُلد في دمشق عام 2001. بدأ مسيرته الفنية عام 2013، وتجاوزت مشاهداته 15 مليونًا. خريج هندسة معمارية من جامعة صباح الدين زعيم في إسطنبول، وصاحب مشروع «يا مكان أصل الأمان».",
    },
    {
      q: "ما هو مشروع يا مكان؟",
      a: "«يا مكان» مشروع فني وطني وسياحي وثقافي يحوّل أنشودة عن الأمان والذاكرة إلى صورة بصرية لسوريا العائدة. التسجيل الصوتي جاهز بجودة ماستر نهائي (3:31 دقيقة)، والمشروع مفتوح لرعاية المؤسسات الوطنية.",
    },
    {
      q: "كيف يمكن التواصل مع عمران للحفلات أو الرعاية؟",
      a: "يمكن التواصل عبر البريد الإلكتروني omranalbukaai.official@gmail.com أو عبر نموذج التواصل على هذا الموقع. يُرجى ذكر نوع الطلب والجهة.",
    },
    {
      q: "أين يمكن الاستماع إلى أعمال عمران البقاعي؟",
      a: "يمكن الاستماع إلى أعماله على قناة يوتيوب الرسمية @omranalbukaai وعلى كل المنصات الرقمية، وروابط الاستماع متاحة في صفحة الروابط الرسمية على هذا الموقع.",
    },
    {
      q: "ما الجمع بين الهندسة المعمارية والغناء عند عمران؟",
      a: "عمران يؤمن بأن الصوت يبني المكان كما تبنيه الحجارة. درس الهندسة المعمارية لأن العمارة فلسفته في الحياة: كيف يصنع الإنسان مكانًا يشعر فيه بالأمان. وأغنية «يا مكان» هي تجسيد لهذا الإيمان.",
    },
  ],
  en: [
    {
      q: "Who is Omran AlBukaai?",
      a: "Omran AlBukaai is a Syrian artist and architect born in Damascus in 2001. He began his artistic career in 2013, accumulating over 15 million views. He holds an architecture degree from Sabahiddin Zaim University in Istanbul, and is the creator of the Ya Makan national project.",
    },
    {
      q: "What is the Ya Makan project?",
      a: "Ya Makan is a national artistic, cultural, and tourism project transforming an anthem about safety and memory into a visual image of a returning Syria. The master recording is complete (3:31 min), open for national institutional sponsorship.",
    },
    {
      q: "How can I contact Omran for concerts or sponsorship?",
      a: "Contact via omranalbukaai.official@gmail.com or through the contact form on this website. Please specify the request type and your organization.",
    },
    {
      q: "Where can I listen to Omran AlBukaai's music?",
      a: "Listen on his official YouTube channel @omranalbukaai and on all digital platforms. Official links are available on the Links page of this website.",
    },
    {
      q: "How does architecture connect to Omran's music?",
      a: "Omran believes that voice builds a place as surely as stone. He studied architecture because it embodies his life philosophy: how humans create spaces where they feel safe. The Ya Makan anthem is the embodiment of this belief.",
    },
  ],
};

export default function FAQSection({ locale }: { locale: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const isRTL = locale === "ar";
  const items = locale === "ar" ? faqs.ar : faqs.en;

  return (
    <section className="py-24 bg-charcoal-deep">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`${isRTL ? "text-right" : "text-left"} mb-12`}>
          <div className="flex items-center gap-3 mb-3">
            {!isRTL && <div className="h-px w-8 bg-gold" />}
            <span className="text-gold text-sm font-medium tracking-wide">
              {locale === "ar" ? "أسئلة شائعة" : "Frequently Asked Questions"}
            </span>
            {isRTL && <div className="h-px w-8 bg-gold" />}
          </div>
          <h2 className="text-3xl font-bold text-ivory font-cairo">
            {locale === "ar" ? "تعرّف أكثر على عمران" : "Learn More About Omran"}
          </h2>
        </div>

        <div className="space-y-3">
          {items.map((item, i) => (
            <div
              key={i}
              className="glass rounded-2xl overflow-hidden border border-ivory/5 hover:border-gold/15 transition-all"
            >
              <button
                className={`w-full px-6 py-5 flex items-center justify-between gap-4 ${isRTL ? "flex-row-reverse text-right" : "text-left"}`}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="text-ivory font-medium text-sm leading-relaxed">
                  {item.q}
                </span>
                <span
                  className={`text-gold flex-shrink-0 transition-transform duration-200 ${open === i ? "rotate-45" : ""}`}
                >
                  +
                </span>
              </button>
              {open === i && (
                <div className={`px-6 pb-5 ${isRTL ? "text-right" : "text-left"}`}>
                  <div className="h-px bg-gold/10 mb-4" />
                  <p className="text-ivory/60 text-sm leading-relaxed">{item.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
