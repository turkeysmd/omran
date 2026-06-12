const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://omranalbukaai.com";

export function getPersonSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Person", "MusicArtist"],
    "@id": `${BASE_URL}/#person`,
    name: "عمران البقاعي",
    alternateName: ["Omran AlBukaai", "Omran Albukaai", "عمران"],
    description:
      "فنان ومهندس معماري سوري. بدأ الغناء عام 2013، تجاوزت مشاهداته 15 مليونًا. صاحب مشروع «يا مكان أصل الأمان».",
    birthDate: "2001",
    birthPlace: {
      "@type": "Place",
      name: "دمشق، سوريا",
      alternateName: "Damascus, Syria",
    },
    nationality: "Syrian",
    jobTitle: ["فنان ومغني", "مهندس معماري", "Artist & Singer", "Architect"],
    knowsLanguage: ["ar", "en", "tr"],
    url: BASE_URL,
    image: `${BASE_URL}/assets/artist/omran-albukaai.jpg`,
    sameAs: [
      "https://linktr.ee/omranalbukaai",
      "https://www.youtube.com/@omranalbukaai",
      "https://www.instagram.com/omranalbukaai",
    ],
    mainEntityOfPage: `${BASE_URL}`,
  };
}

export function getWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${BASE_URL}/#website`,
    url: BASE_URL,
    name: "عمران البقاعي — Omran AlBukaai",
    description:
      "الموقع الرسمي للفنان والمهندس المعماري السوري عمران البقاعي",
    inLanguage: ["ar", "en"],
    publisher: {
      "@id": `${BASE_URL}/#person`,
    },
  };
}

export function getMusicRecordingSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "MusicRecording",
    "@id": `${BASE_URL}/ar/ya-makan#recording`,
    name: "يا مكان",
    alternateName: "Ya Makan",
    description:
      "أنشودة وطنية إنسانية — «يا مكان أصل الأمان». مشروع فني وسياحي وثقافي لسوريا العائدة. مدة التسجيل: 3:31، جودة ماستر 320kbps.",
    duration: "PT3M31S",
    byArtist: {
      "@id": `${BASE_URL}/#person`,
    },
    recordingOf: {
      "@type": "MusicComposition",
      name: "يا مكان",
      composer: {
        "@id": `${BASE_URL}/#person`,
      },
    },
    inAlbum: {
      "@type": "MusicAlbum",
      name: "يا مكان — مشروع الصورة الوطنية",
    },
  };
}

export function getFAQSchema(locale: "ar" | "en") {
  const faqs =
    locale === "ar"
      ? [
          {
            q: "من هو عمران البقاعي؟",
            a: "عمران البقاعي فنان ومهندس معماري سوري وُلد في دمشق عام 2001. بدأ مسيرته الفنية عام 2013، وتجاوزت مشاهداته 15 مليونًا عبر قنوات كـ MBC وTRT. يعمل حاليًا مهندسًا معماريًا في إسطنبول، وهو صاحب مشروع «يا مكان أصل الأمان».",
          },
          {
            q: "ما هو مشروع يا مكان؟",
            a: "«يا مكان» مشروع فني وطني وسياحي وثقافي يحوّل أنشودة عن الأمان والذاكرة إلى صورة بصرية لسوريا العائدة. التسجيل الصوتي جاهز بجودة ماستر (3:31 دقيقة، 320kbps)، والمشروع مفتوح لرعاية المؤسسات الوطنية كوزارة السياحة والطيران والثقافة.",
          },
          {
            q: "كيف يمكن التواصل مع عمران البقاعي للحفلات أو الرعاية؟",
            a: "يمكن التواصل عبر البريد الإلكتروني الرسمي: omranalbukaai.official@gmail.com أو من خلال نموذج التواصل على هذا الموقع. يُرجى ذكر نوع الطلب (حفل، رعاية، إعلام، إنتاج) والجهة الراعية.",
          },
          {
            q: "أين يمكن الاستماع إلى أعمال عمران البقاعي؟",
            a: "يمكن الاستماع إلى أعمال عمران على يوتيوب عبر قناته الرسمية @omranalbukaai، وعلى كل المنصات الرقمية. الروابط الرسمية متاحة على صفحة الروابط في هذا الموقع أو عبر linktr.ee/omranalbukaai",
          },
          {
            q: "ما هو تخصص عمران البقاعي؟",
            a: "عمران خريج هندسة معمارية من جامعة صباح الدين زعيم في إسطنبول (2024)، وفنان غنائي محترف بدأ منذ 2013. هذا الجمع النادر بين الفن والعمارة هو ما يميز هويته وأعماله.",
          },
        ]
      : [
          {
            q: "Who is Omran AlBukaai?",
            a: "Omran AlBukaai is a Syrian artist and architect born in Damascus in 2001. He began his artistic career in 2013, accumulating over 15 million views on channels including MBC and TRT. He currently works as an architect in Istanbul and is the creator of the Ya Makan national project.",
          },
          {
            q: "What is the Ya Makan project?",
            a: "Ya Makan is a national artistic, cultural, and tourism project that transforms an anthem about safety and memory into a visual image of a returning Syria. The master recording is complete (3:31 min, 320kbps), and the project is open for institutional sponsorship by national bodies such as Ministries of Tourism, Aviation, and Culture.",
          },
          {
            q: "How can I contact Omran AlBukaai for concerts or sponsorship?",
            a: "Contact via the official email: omranalbukaai.official@gmail.com or through the contact form on this website. Please specify the request type (concert, sponsorship, media, production) and your organization.",
          },
          {
            q: "Where can I listen to Omran AlBukaai's music?",
            a: "Listen to Omran's works on YouTube via his official channel @omranalbukaai and on all digital platforms. Official links are available on the links page of this website or at linktr.ee/omranalbukaai",
          },
          {
            q: "What is Omran AlBukaai's professional background?",
            a: "Omran holds a Bachelor of Architecture from Sabahiddin Zaim University in Istanbul (2024) and is a professional singer since 2013. This rare combination of art and architecture defines his unique identity and work.",
          },
        ];

  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: {
        "@type": "Answer",
        text: a,
      },
    })),
  };
}
