import "./globals.css";

export const metadata = {
  title: "منصة مَنّة التعليمية | جغرافيا أفريقيا",
  description: "منصة تفاعلية متميزة لدراسة جغرافيا وسكان قارة أفريقيا"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;700;900&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-slate-50 text-slate-800 antialiased min-h-screen flex flex-col">
        {/* الهيدر الرئيسي للمنصة */}
        <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white font-bold text-xl shadow-md shadow-indigo-200">
                م
              </div>
              <div>
                <span className="text-xl font-black text-slate-900 tracking-tight block">مَنّة</span>
                <span className="text-xs text-indigo-600 font-bold block -mt-1">للتفوق الدراسي</span>
              </div>
            </div>
            <nav className="flex items-center gap-6 font-medium text-slate-600 text-sm">
              <a href="/" className="hover:text-indigo-600 transition-colors">الرئيسية</a>
              <a href="/units" className="hover:text-indigo-600 transition-colors">الوحدات الدراسية</a>
              <a href="/exam" className="hover:text-indigo-600 transition-colors">الاختبار الشامل</a>
              <a href="/about" className="hover:text-indigo-600 transition-colors">عن المنصة</a>
            </nav>
          </div>
        </header>

        {/* محتوى الصفحة الافتراضي */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>

        {/* الفوتر */}
        <footer className="bg-white border-t border-slate-200 py-6 mt-12">
          <div className="max-w-7xl mx-auto px-4 text-center text-sm text-slate-500 font-medium">
            © {new Date().getFullYear()} منصة مَنّة التعليمية - جميع الحقوق محفوظة لـ عائلة البلطوحي.
          </div>
        </footer>
      </body>
    </html>
  );
}