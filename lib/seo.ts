import { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://omranalbukaai.com";

interface SEOProps {
  titleAr: string;
  titleEn?: string;
  descriptionAr: string;
  descriptionEn?: string;
  path?: string;
  image?: string;
  locale?: string;
}

export function generateSEO({
  titleAr,
  titleEn,
  descriptionAr,
  descriptionEn,
  path = "",
  image = "/assets/og-image.jpg",
  locale = "ar",
}: SEOProps): Metadata {
  const isAr = locale === "ar";
  const title = isAr ? titleAr : (titleEn || titleAr);
  const description = isAr ? descriptionAr : (descriptionEn || descriptionAr);
  const url = `${BASE_URL}/${locale}${path}`;

  return {
    title: {
      default: title,
      template: `%s | عمران البقاعي — Omran AlBukaai`,
    },
    description,
    keywords: [
      "عمران البقاعي",
      "Omran AlBukaai",
      "Omran Albukaai",
      "فنان سوري",
      "مغني سوري",
      "مهندس معماري وفنان",
      "يا مكان",
      "Ya Makan",
      "صوت يبني",
      "أصل الأمان",
      "Syrian singer",
      "Syrian artist",
      "Syrian architect singer",
      "Omran Albukaai official",
      "أبكي على شام الهوى",
      "لاجئ عمران البقاعي",
    ],
    authors: [{ name: "عمران البقاعي — Omran AlBukaai" }],
    creator: "عمران البقاعي",
    publisher: "Omran AlBukaai Official",
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: isAr ? "ar_SA" : "en_US",
      url,
      siteName: "عمران البقاعي — Omran AlBukaai",
      title,
      description,
      images: [
        {
          url: `${BASE_URL}${image}`,
          width: 1200,
          height: 630,
          alt: isAr
            ? "عمران البقاعي — فنان ومهندس معماري سوري"
            : "Omran AlBukaai — Syrian Artist & Architect",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`${BASE_URL}${image}`],
      creator: "@omranalbukaai",
      site: "@omranalbukaai",
    },
    alternates: {
      canonical: url,
      languages: {
        ar: `${BASE_URL}/ar${path}`,
        en: `${BASE_URL}/en${path}`,
      },
    },
  };
}

export const defaultSEO = {
  ar: {
    titleAr: "عمران البقاعي — صوتٌ يبني | الموقع الرسمي",
    descriptionAr:
      "الموقع الرسمي للفنان والمهندس المعماري السوري عمران البقاعي. أكثر من 15 مليون مشاهدة، مشروع «يا مكان أصل الأمان»، حجوزات ورعاية.",
  },
  en: {
    titleEn: "Omran AlBukaai — A Voice That Builds | Official Website",
    descriptionEn:
      "Official website of Syrian artist and architect Omran AlBukaai. 15M+ views, Ya Makan national project, bookings and sponsorship.",
    titleAr: "عمران البقاعي",
    descriptionAr: "الموقع الرسمي",
  },
};
