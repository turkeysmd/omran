import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-charcoal-deep">
      <div className="text-center px-4">
        <div className="text-gold/20 text-9xl font-bold font-cairo mb-4">٤٠٤</div>
        <h1 className="text-2xl font-bold text-ivory mb-4 font-cairo">
          الصفحة غير موجودة
        </h1>
        <p className="text-ivory/40 mb-8 text-sm">
          Page not found — الصفحة التي تبحث عنها غير متاحة
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/ar"
            className="bg-gold hover:bg-gold-light text-charcoal-deep font-semibold px-6 py-2.5 rounded-full text-sm transition-all"
          >
            العودة للرئيسية
          </Link>
          <Link
            href="/en"
            className="border border-gold/30 hover:border-gold text-gold px-6 py-2.5 rounded-full text-sm transition-all"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
