import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 antialiased selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* خلفية جمالية شبكية مدمجة عبر Tailwind v4 */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

      {/* Hero Section */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 flex flex-col lg:flex-row items-center gap-12 lg:gap-16 z-10">
        
        {/* النصوص والتحكم الإستراتيجي */}
        <div className="flex-1 space-y-8 text-center lg:text-right">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-2xl font-bold text-xs md:text-sm animate-pulse">
            <span>🚀</span>
            <span>مستقبلك الأكاديمي يبدأ هنا مع منصة مَنّة</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 leading-[1.15] tracking-tight">
            تعلم الجغرافيا <br />
            <span className="bg-linear-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
              بأسلوب تفاعلي ذكي
            </span>
          </h1>
          
          <p className="text-base sm:text-lg text-slate-500 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
            اكتشف أسرار قارة أفريقيا، وتعمق في فهم نمو وتوزيع سكانها والمشكلات الديموغرافية والحلول الإستراتيجية وفقاً لأحدث البيانات التعليمية المحدثة.
          </p>
          
          {/* أزرار الإجراءات الرئيسية */}
          <div className="flex flex-wrap justify-center lg:justify-start gap-4 pt-2">
            <Link href="/units">
              <button className="px-8 py-4.5 bg-linear-to-r from-indigo-600 to-violet-600 text-white rounded-2xl font-bold text-base hover:from-indigo-700 hover:to-violet-700 transition-all shadow-xl shadow-indigo-200 hover:shadow-indigo-300 transform hover:-translate-y-0.5 cursor-pointer">
                ابدأ رحلة التعلم الآن
              </button>
            </Link>
            <Link href="/exam">
              <button className="px-8 py-4.5 bg-white text-slate-800 border border-slate-200 rounded-2xl font-bold text-base hover:bg-slate-50 transition-all shadow-xs transform hover:-translate-y-0.5 cursor-pointer">
                📝 خض الاختبار التقييمي
              </button>
            </Link>
          </div>
        </div>

        {/* العنصر الزخرفي التفاعلي والديناميكي */}
        <div className="flex-1 relative w-full max-w-md lg:max-w-none">
          <div className="relative w-full aspect-square bg-linear-to-br from-indigo-600 via-indigo-700 to-violet-800 rounded-[3rem] md:rounded-[4rem] shadow-2xl flex items-center justify-center p-8 md:p-12 overflow-hidden group">
            
            {/* تأثيرات إضاءة خلفية داخل الكارد */}
            <div className="absolute -top-12 -left-12 w-40 h-40 bg-white/10 rounded-full blur-2xl group-hover:bg-white/20 transition-all" />
            
            <div className="text-center transition-transform duration-500 group-hover:scale-105">
              <div className="text-7xl md:text-8xl mb-6 drop-shadow-lg animate-bounce duration-1000">🌍</div>
              <h2 className="text-2xl md:text-3xl font-black text-white tracking-wide">جغرافيا قارة أفريقيا</h2>
              <p className="mt-3 text-indigo-100/90 text-xs md:text-sm font-medium max-w-xs mx-auto leading-relaxed">
                دراسة شاملة لنمو وتوزيع السكان، المقومات الجغرافية، والتحديات المعاصرة.
              </p>
            </div>
          </div>

          {/* بطاقة إحصائية عائمة واحترافية */}
          <div className="absolute -bottom-4 -right-4 bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4 transform transition-transform duration-300 hover:scale-105">
            <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-xl flex items-center justify-center text-2xl font-bold">
              📊
            </div>
            <div>
              <div className="text-indigo-900 font-black text-xl md:text-2xl leading-none">1.5 مليار</div>
              <div className="text-slate-400 text-[11px] font-bold mt-1">نسمة إجمالي سكان القارة (2023م)</div>
            </div>
          </div>

          {/* بطاقة إضافية عائمة على اليسار للتوازن البصري */}
          <div className="absolute -top-4 -left-4 bg-white/90 backdrop-blur-md py-3 px-4 rounded-xl shadow-lg border border-slate-100 text-xs font-bold text-slate-700 hidden sm:block">
            ✨ احصائيات لـ نيجيريا، إثيوبيا ومصر
          </div>
        </div>
      </main>

      {/* قسم الميزات السريعة والمميزة */}
      <section className="relative bg-white border-t border-slate-100 py-20 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-xl mx-auto mb-16 space-y-2">
            <h2 className="text-2xl md:text-3xl font-black text-slate-900">لماذا تختار منصة مَنّة للتفوق الدراسي؟</h2>
            <p className="text-slate-400 text-xs md:text-sm font-medium">نقدم المحتوى العلمي المعتمد بأسلوب تقني يضمن وصول المعلومة بأسهل الطرق.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* الميزة الأولى */}
            <div className="bg-slate-50/50 border border-slate-100 p-8 rounded-3xl transition-all duration-300 hover:bg-white hover:border-indigo-100 hover:shadow-xl hover:-translate-y-1 group">
              <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center text-3xl shadow-xs group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                📊
              </div>
              <h3 className="font-bold text-lg md:text-xl mt-6 mb-2 text-slate-800 transition-colors group-hover:text-indigo-600">
                بيانات دقيقة ومحدثة
              </h3>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed font-medium">
                تحليل ديموغرافي كامل يعرض أرقام النمو السكاني، مع تسليط الضوء على الدول الكبرى تريتباً كـ نيجيريا وإثيوبيا ومصر.
              </p>
            </div>

            {/* الميزة الثانية */}
            <div className="bg-slate-50/50 border border-slate-100 p-8 rounded-3xl transition-all duration-300 hover:bg-white hover:border-indigo-100 hover:shadow-xl hover:-translate-y-1 group">
              <div className="w-14 h-14 bg-violet-50 text-violet-600 rounded-2xl flex items-center justify-center text-3xl shadow-xs group-hover:bg-violet-600 group-hover:text-white transition-all duration-300">
                📝
              </div>
              <h3 className="font-bold text-lg md:text-xl mt-6 mb-2 text-slate-800 transition-colors group-hover:text-violet-600">
                اختبارات فورية تفاعلية
              </h3>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed font-medium">
                قيّم استيعابك للمفاهيم الجغرافية والزيادة الطبيعية عبر نظام اختبارات مدمج يعطيك النتيجة والتقييم فور انتهائك.
              </p>
            </div>

            {/* الميزة الثالثة */}
            <div className="bg-slate-50/50 border border-slate-100 p-8 rounded-3xl transition-all duration-300 hover:bg-white hover:border-indigo-100 hover:shadow-xl hover:-translate-y-1 group">
              <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center text-3xl shadow-xs group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300">
                💡
              </div>
              <h3 className="font-bold text-lg md:text-xl mt-6 mb-2 text-slate-800 transition-colors group-hover:text-emerald-600">
                رؤية وحلول إستراتيجية
              </h3>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed font-medium">
                لا نكتفي بذكر المشكلة السكانية فحسب، بل نستعرض بذكاء جهود الدول والخطط المتبعة لتنظيم الأسرة ودعم تمكين المرأة.
              </p>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}