import Link from 'next/link';

export default function Unit2Dashboard() {
  return (
    <div className="relative min-h-screen bg-slate-50/60 py-12 selection:bg-amber-100" dir="rtl">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-8">
        
        <Link href="/units" className="group inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-amber-600 transition-colors">
          <span className="transform group-hover:translate-x-1 transition-transform">→</span> لوحة التحكم الرئيسية
        </Link>

        <header className="relative overflow-hidden bg-linear-to-br from-amber-500 via-orange-600 to-red-700 rounded-3xl p-8 md:p-10 text-white shadow-xl">
          <div className="absolute top-0 left-0 translate-x-[-20%] translate-y-[-20%] w-72 h-72 bg-amber-400/20 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 space-y-3">
            <span className="inline-flex items-center px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-300 ml-1.5 animate-pulse" />
              المقرر الجغرافي والمكاني الحالي
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight">الوحدة الثانية: توزيع السكان بأفريقيا</h1>
            <p className="text-amber-50 text-xs md:text-sm max-w-2xl font-medium leading-relaxed">
              تحليل مكاني دقيق يربط بين الطبيعة الجغرافية وكثافة التواجد البشري في القارة.
            </p>
          </div>
        </header>

        <div className="space-y-4">
          <h2 className="text-lg font-black text-slate-900 pr-1">المحاضرات المتاحة بالوحدة</h2>
          
          <Link 
            href="/unit2/lesson1" 
            className="group block bg-white rounded-2xl border border-slate-200/70 shadow-xs hover:shadow-xl hover:border-amber-500/30 transition-all duration-300 overflow-hidden"
          >
            <div className="flex flex-col md:flex-row items-stretch">
              {/* صورة الدرس */}
              <div className="relative w-full md:w-48 h-32 md:h-auto overflow-hidden bg-slate-100 shrink-0">
                <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=400&q=80" alt="الكثافة السكانية" className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md p-1.5 rounded-xl shadow-xs">
                  <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
              </div>

              {/* بيانات المحتوى */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                <div className="space-y-1">
                  <h3 className="font-black text-slate-900 group-hover:text-amber-600 transition-colors text-base md:text-lg">
                    الدرس الأول: أنواع الكثافة السكانية ومناطق التوزيع
                  </h3>
                  <p className="text-slate-500 text-xs md:text-sm font-medium leading-relaxed">
                    رصد دقيق لمستويات الكثافة المرتفعة كدلتا مصر والنيل الأزرق بالسودان، المتوسطة بالحبشة والبحيرات، والمنخفضة والنادرة بالصحاري والغابات الكثيفة والمستنقعات.
                  </p>
                </div>
                <div className="flex justify-between items-center pt-2 border-t border-slate-50">
                  <span className="text-xs bg-slate-50 border border-slate-100 text-slate-400 font-bold px-2 py-1 rounded-md">20 دقيقة</span>
                  <span className="text-sm font-bold text-orange-600 flex items-center gap-1 group-hover:-translate-x-1 transition-transform">
                    ابدأ الدراسة ←
                  </span>
                </div>
              </div>
            </div>
          </Link>
        </div>

        <div className="pt-2">
          <Link href="/exam?unit=2" className="block w-full text-center bg-orange-600 hover:bg-orange-700 text-white font-black p-5 rounded-2xl transition-all duration-300 shadow-md hover:shadow-orange-500/20 transform hover:-translate-y-0.5">
            📝 خوض الاختبار التقييمي الشامل للوحدة الثانية
          </Link>
        </div>

      </div>
    </div>
  );
}