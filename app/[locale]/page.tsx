import { generateSEO } from "@/lib/seo";
import { getPersonSchema, getWebsiteSchema, getFAQSchema } from "@/lib/schema";
import HeroSection from "@/components/sections/HeroSection";
import AboutPreview from "@/components/sections/AboutPreview";
import FeaturedWorks from "@/components/sections/FeaturedWorks";
import YaMakanTeaser from "@/components/sections/YaMakanTeaser";
import StatsSection from "@/components/sections/StatsSection";
import PlatformsSection from "@/components/sections/PlatformsSection";
import FAQSection from "@/components/sections/FAQSection";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return generateSEO({
    titleAr: "عمران البقاعي — صوتٌ يبني | الموقع الرسمي",
    titleEn: "Omran AlBukaai — A Voice That Builds | Official Website",
    descriptionAr:
      "الموقع الرسمي للفنان والمهندس المعماري السوري عمران البقاعي. أكثر من 15 مليون مشاهدة. مشروع «يا مكان أصل الأمان». حجوزات ورعاية.",
    descriptionEn:
      "Official website of Syrian artist and architect Omran AlBukaai. 15M+ views. Ya Makan national project. Bookings and sponsorship.",
    locale,
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  const personSchema = getPersonSchema();
  const websiteSchema = getWebsiteSchema();
  const faqSchema = getFAQSchema(locale as "ar" | "en");

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <HeroSection locale={locale} />
      <AboutPreview locale={locale} />
      <StatsSection locale={locale} />
      <FeaturedWorks locale={locale} />
      <YaMakanTeaser locale={locale} />
      <PlatformsSection locale={locale} />
      <FAQSection locale={locale} />
    </>
  );
}
