# عمران البقاعي — الموقع الرسمي | Omran AlBukaai — Official Website

موقع رسمي فاخر، متعدد اللغات، محسّن لمحركات البحث والذكاء الاصطناعي.

**Stack:** Next.js 16 · TypeScript · Tailwind CSS v4 · next-intl

---

## التشغيل المحلي / Local Development

```bash
npm install
npm run dev
# http://localhost:3000 → يتوجّه تلقائيًا إلى /ar
```

---

## النشر على Vercel

```bash
vercel
# أضف في لوحة Vercel: NEXT_PUBLIC_SITE_URL=https://omranalbukaai.com
vercel --prod
```

---

## هيكل الملفات

```
app/[locale]/           # 7 صفحات ثنائية اللغة (ar/en)
content/
  social-links.ts       # روابط المنصات
  works.ts              # أعمال الفنان وروابط يوتيوب
messages/ar.json        # نصوص عربية
messages/en.json        # نصوص إنجليزية
public/assets/
  audio/ya-makan-master.mp3
  documents/
  artist/               # TODO: أضف صورة الفنان
  logo/                 # TODO: أضف اللوغو
public/llms.txt         # للأنظمة الذكية
public/robots.txt
```

---

## تعديل المحتوى

| ما تريد تغييره | الملف |
|---|---|
| روابط المنصات | content/social-links.ts |
| أعمال الفنان + روابط يوتيوب | content/works.ts |
| نصوص الصفحات (عربي) | messages/ar.json |
| نصوص الصفحات (إنجليزي) | messages/en.json |
| llms.txt للأنظمة الذكية | public/llms.txt |

---

## إضافة صورة الفنان واللوغو

1. ضع الصورة: public/assets/artist/omran-albukaai.jpg
2. في components/sections/HeroSection.tsx أزل تعليق كود Image
3. للوغو: public/assets/logo/logo.svg ثم عدّل Header.tsx

---

## ربط نموذج التواصل (Resend)

```bash
npm install resend
```
أنشئ app/api/contact/route.ts وفي ContactForm.tsx استبدل mailto بـ fetch.
راجع التعليقات في components/sections/ContactForm.tsx للتفاصيل.

---

## إضافة اللغة التركية

في i18n/routing.ts أضف "tr" في locales، أنشئ messages/tr.json، أضف { locale: "tr" } في generateStaticParams().

---

## TODO قبل النشر

- صورة الفنان في public/assets/artist/
- ملف اللوغو في public/assets/logo/
- روابط يوتيوب في content/works.ts
- روابط المنصات في content/social-links.ts
- NEXT_PUBLIC_SITE_URL في Vercel
- ربط نموذج التواصل (Resend / Formspree)
- صورة OG: public/assets/og-image.jpg (1200x630)
