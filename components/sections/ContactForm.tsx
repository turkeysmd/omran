"use client";

import { useState } from "react";

interface ContactFormProps {
  locale: string;
  types: string[];
  contactEmail: string;
}

export default function ContactForm({ locale, types, contactEmail }: ContactFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    type: "",
    org: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const isRTL = locale === "ar";

  const labels = {
    ar: {
      name: "الاسم الكامل *",
      email: "البريد الإلكتروني *",
      type: "نوع الطلب *",
      org: "الجهة أو المؤسسة",
      message: "تفاصيل الطلب *",
      submit: "إرسال الطلب",
      sending: "جارٍ الإرسال...",
      sent: "تم إرسال الطلب بنجاح ✓",
      error: "حدث خطأ — أعد المحاولة أو راسلنا مباشرة",
      required: "* حقل مطلوب",
      placeholder: {
        name: "الاسم الكامل",
        email: "بريدك الإلكتروني",
        type: "اختر نوع الطلب",
        org: "اسم الجهة أو المؤسسة (اختياري)",
        message: "اكتب تفاصيل طلبك هنا...",
      },
    },
    en: {
      name: "Full Name *",
      email: "Email Address *",
      type: "Request Type *",
      org: "Organization / Institution",
      message: "Request Details *",
      submit: "Send Request",
      sending: "Sending...",
      sent: "Request sent successfully ✓",
      error: "An error occurred — retry or email us directly",
      required: "* Required field",
      placeholder: {
        name: "Your full name",
        email: "Your email address",
        type: "Select request type",
        org: "Organization or institution name (optional)",
        message: "Write the details of your request here...",
      },
    },
  };

  const l = locale === "ar" ? labels.ar : labels.en;

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    // mailto fallback — works without a backend
    // TODO: Replace with Resend / Formspree / EmailJS for production
    // Option 1 - Resend: POST to /api/contact with { ...formData }
    // Option 2 - Formspree: action="https://formspree.io/f/YOUR_ID"
    // Option 3 - EmailJS: emailjs.send(...)
    try {
      const subject = encodeURIComponent(
        `[${formData.type || "Inquiry"}] ${formData.name}`
      );
      const body = encodeURIComponent(
        `الاسم: ${formData.name}\nالبريد: ${formData.email}\nنوع الطلب: ${formData.type}\nالجهة: ${formData.org || "—"}\n\nالرسالة:\n${formData.message}`
      );
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  const inputClass = `w-full bg-charcoal-deep border border-ivory/10 rounded-xl px-4 py-3 text-ivory placeholder-ivory/30 text-sm focus:outline-none focus:border-gold/40 transition-colors ${isRTL ? "text-right" : "text-left"}`;

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name + Email row */}
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className={`block text-ivory/50 text-xs mb-2 ${isRTL ? "text-right" : "text-left"}`}>
            {l.name}
          </label>
          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            placeholder={l.placeholder.name}
            className={inputClass}
            dir={isRTL ? "rtl" : "ltr"}
          />
        </div>
        <div>
          <label className={`block text-ivory/50 text-xs mb-2 ${isRTL ? "text-right" : "text-left"}`}>
            {l.email}
          </label>
          <input
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder={l.placeholder.email}
            className={inputClass}
            dir="ltr"
          />
        </div>
      </div>

      {/* Type + Org row */}
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className={`block text-ivory/50 text-xs mb-2 ${isRTL ? "text-right" : "text-left"}`}>
            {l.type}
          </label>
          <select
            name="type"
            required
            value={formData.type}
            onChange={handleChange}
            className={inputClass}
          >
            <option value="">{l.placeholder.type}</option>
            {types.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={`block text-ivory/50 text-xs mb-2 ${isRTL ? "text-right" : "text-left"}`}>
            {l.org}
          </label>
          <input
            type="text"
            name="org"
            value={formData.org}
            onChange={handleChange}
            placeholder={l.placeholder.org}
            className={inputClass}
            dir={isRTL ? "rtl" : "ltr"}
          />
        </div>
      </div>

      {/* Message */}
      <div>
        <label className={`block text-ivory/50 text-xs mb-2 ${isRTL ? "text-right" : "text-left"}`}>
          {l.message}
        </label>
        <textarea
          name="message"
          required
          value={formData.message}
          onChange={handleChange}
          rows={6}
          placeholder={l.placeholder.message}
          className={inputClass + " resize-none"}
          dir={isRTL ? "rtl" : "ltr"}
        />
      </div>

      {/* Submit */}
      <div className={`flex items-center gap-4 ${isRTL ? "flex-row-reverse" : ""}`}>
        <button
          type="submit"
          disabled={status === "sending" || status === "sent"}
          className="bg-gold hover:bg-gold-light disabled:opacity-60 text-charcoal-deep font-semibold px-8 py-3 rounded-full text-sm transition-all hover:scale-105 disabled:hover:scale-100"
        >
          {status === "sending" ? l.sending : status === "sent" ? l.sent : l.submit}
        </button>
        {status === "error" && (
          <span className="text-red-400/70 text-xs">{l.error}</span>
        )}
      </div>

      <p className={`text-ivory/20 text-xs ${isRTL ? "text-right" : "text-left"}`}>
        {l.required}
        {" — "}
        {locale === "ar"
          ? "النموذج يفتح عميل البريد الإلكتروني. لربط قاعدة بيانات أو Resend، راجع الملف README.md"
          : "Form opens email client. To connect a database or Resend, see README.md"}
      </p>
    </form>
  );
}
