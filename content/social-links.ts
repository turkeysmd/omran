export interface SocialLink {
  platform: string;
  labelAr: string;
  labelEn: string;
  url: string | null; // null = TODO: fill from official source
  icon: string;
  official: boolean;
}

// TODO: Verify all URLs from https://linktr.ee/omranalbukaai
// These are placeholder URLs — replace with confirmed official accounts before launch
export const socialLinks: SocialLink[] = [
  {
    platform: "youtube",
    labelAr: "يوتيوب",
    labelEn: "YouTube",
    url: "https://www.youtube.com/@omranalbukaai",
    icon: "youtube",
    official: true,
  },
  {
    platform: "instagram",
    labelAr: "إنستغرام",
    labelEn: "Instagram",
    url: "https://www.instagram.com/omranalbukaai",
    icon: "instagram",
    official: true,
  },
  {
    platform: "tiktok",
    labelAr: "تيك توك",
    labelEn: "TikTok",
    url: "https://www.tiktok.com/@omranalbukaai",
    icon: "tiktok",
    official: true,
  },
  {
    platform: "x",
    labelAr: "إكس (تويتر)",
    labelEn: "X (Twitter)",
    url: "https://x.com/omranalbukaai",
    icon: "x",
    official: true,
  },
  {
    platform: "facebook",
    labelAr: "فيسبوك",
    labelEn: "Facebook",
    url: "https://www.facebook.com/omranalbukaai",
    icon: "facebook",
    official: true,
  },
  {
    platform: "snapchat",
    labelAr: "سناب شات",
    labelEn: "Snapchat",
    // TODO: Confirm Snapchat username from official source
    url: null,
    icon: "snapchat",
    official: true,
  },
  {
    platform: "linktree",
    labelAr: "لينك تري",
    labelEn: "Linktree",
    url: "https://linktr.ee/omranalbukaai",
    icon: "link",
    official: true,
  },
];

export const contactEmail = "omranalbukaai.official@gmail.com";
