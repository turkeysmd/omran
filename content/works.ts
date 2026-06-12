export interface Work {
  id: string;
  titleAr: string;
  titleEn: string;
  year: number;
  descriptionAr: string;
  descriptionEn: string;
  youtubeUrl: string | null; // null = TODO: add YouTube link
  category: "anthem" | "song" | "interview" | "program";
  featured: boolean;
  coverColor?: string;
}

// TODO: Verify all YouTube URLs from the official channel
// Source reference: https://linktr.ee/omranalbukaai
export const works: Work[] = [
  {
    id: "ya-makan",
    titleAr: "يا مكان",
    titleEn: "Ya Makan (The Origin of Safety)",
    year: 2026,
    descriptionAr:
      'أنشودة وطنية إنسانية جاهزة الإنتاج تقول ببساطة: «المكان أصلُ الأمان». تسجيل صوتي عالي الجودة (ماستر نهائي)، مدة 3:31 دقيقة.',
    descriptionEn:
      "A nationally produced anthem that simply says: 'Place is the origin of safety.' High-quality master recording, 3:31 minutes.",
    youtubeUrl: null, // TODO: Add upon official release
    category: "anthem",
    featured: true,
    coverColor: "#1a1a2e",
  },
  {
    id: "baynatna-mawed",
    titleAr: "بيناتنا موعد",
    titleEn: "Baynatna Mawed",
    year: 2025,
    descriptionAr: "أحدث أعمال عمران البقاعي — أغنية تحمل روح العودة والتواصل.",
    descriptionEn: "Omran's latest release — a song carrying the spirit of return and connection.",
    youtubeUrl: null, // TODO: Add from official channel
    category: "song",
    featured: true,
    coverColor: "#1e3a5f",
  },
  {
    id: "rouh-mish-adiya",
    titleAr: "روح مش عادية",
    titleEn: "Rouh Mish Adiya",
    year: 2021,
    descriptionAr: "عمل فني يحتفي بالروح غير العادية التي تتحدى الظروف.",
    descriptionEn: "An artistic work celebrating the extraordinary spirit that defies circumstances.",
    youtubeUrl: null, // TODO: Add from official channel
    category: "song",
    featured: false,
    coverColor: "#2d1b4e",
  },
  {
    id: "lo-kan-baynna",
    titleAr: "لو كان بيننا الحبيب",
    titleEn: "Lo Kan Baynna Al-Habib",
    year: 2020,
    descriptionAr: "أغنية تحمل عمق الحنين والشوق للأحبة والوطن.",
    descriptionEn: "A song carrying the depth of longing for loved ones and homeland.",
    youtubeUrl: null, // TODO: Add from official channel
    category: "song",
    featured: false,
    coverColor: "#1a3a4e",
  },
  {
    id: "ahd-al-asdiqa",
    titleAr: "عهد الأصدقاء",
    titleEn: "Ahd Al-Asdiqa",
    year: 2019,
    descriptionAr: "وفاء الصداقة ومعنى الرفقة في زمن المحنة.",
    descriptionEn: "The loyalty of friendship and the meaning of companionship in times of hardship.",
    youtubeUrl: null, // TODO: Add from official channel
    category: "song",
    featured: false,
    coverColor: "#2e1a1a",
  },
  {
    id: "ya-ramadan",
    titleAr: "يا رمضان",
    titleEn: "Ya Ramadan",
    year: 2018,
    descriptionAr: "أنشودة رمضانية تجمع الروح والمكان والزمن المقدس.",
    descriptionEn: "A Ramadan anthem uniting spirit, place, and sacred time.",
    youtubeUrl: null, // TODO: Add from official channel
    category: "anthem",
    featured: true,
    coverColor: "#1a2e1a",
  },
  {
    id: "amr-basmak",
    titleAr: "أمر باسمك",
    titleEn: "Amr Basmak",
    year: 2017,
    descriptionAr: "عمل يجمع بين الإيمان وحب الوطن، من أولى الأعمال المميزة لعمران.",
    descriptionEn: "A work uniting faith and love of homeland — one of Omran's early distinctive works.",
    youtubeUrl: null, // TODO: Add from official channel
    category: "anthem",
    featured: false,
    coverColor: "#1e2e1a",
  },
  {
    id: "laji",
    titleAr: "لاجئ",
    titleEn: "Laji (Refugee)",
    year: 2016,
    descriptionAr:
      "العمل الذي رسّخ اسم عمران في وجدان الملايين — قصيدة الألم والكرامة الإنسانية.",
    descriptionEn:
      "The work that cemented Omran's name in the hearts of millions — a poem of pain and human dignity.",
    youtubeUrl: null, // TODO: Add from official channel
    category: "anthem",
    featured: true,
    coverColor: "#2e1a1a",
  },
  {
    id: "abki-ala-sham",
    titleAr: "أبكي على شام الهوى",
    titleEn: "Abki Ala Sham (I Weep for Damascus)",
    year: 2014,
    descriptionAr:
      "الأنشودة التي بدأت الرحلة — بكاء طفل على وطن جريح، وُزّعت على قنوات كبرى وبلغت الملايين.",
    descriptionEn:
      "The anthem that started the journey — a child's weeping for a wounded homeland, broadcast on major channels, reaching millions.",
    youtubeUrl: null, // TODO: Add from official channel
    category: "anthem",
    featured: true,
    coverColor: "#1a1a2e",
  },
  {
    id: "trt-arabic-interview",
    titleAr: "مقابلة TRT عربي",
    titleEn: "TRT Arabic Interview",
    year: 2023,
    descriptionAr: "مقابلة إعلامية مع قناة TRT عربي تكشف عن رحلة الفنان وأحلامه.",
    descriptionEn: "A media interview with TRT Arabic revealing the artist's journey and dreams.",
    youtubeUrl: null, // TODO: Add from TRT channel
    category: "interview",
    featured: false,
    coverColor: "#2e2e1a",
  },
  {
    id: "sawaed-al-ikhaa",
    titleAr: "برنامج سواعد الإخاء",
    titleEn: "Sawaed Al-Ikhaa Program",
    year: 2022,
    descriptionAr: "مشاركة إنسانية في برنامج يجمع بين الفن والعمل الخيري.",
    descriptionEn: "A humanitarian participation in a program combining art and charitable work.",
    youtubeUrl: null, // TODO: Add from official channel
    category: "program",
    featured: false,
    coverColor: "#1a2e2e",
  },
];
