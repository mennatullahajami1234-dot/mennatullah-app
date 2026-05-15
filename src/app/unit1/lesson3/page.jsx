import Link from 'next/link';

export default function Unit1Lesson3() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-purple-50/40 py-12 selection:bg-purple-200" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 space-y-10">
        
        <Link href="/unit1" className="group inline-flex items-center gap-2 text-sm font-bold text-purple-600 hover:text-purple-800 transition-colors">
          <span className="transform group-hover:translate-x-1 transition-transform">←</span> العودة لـ فهرس الوحدة الأولى
        </Link>

        {/* هيدر الغلاف التعبيري */}
        <header className="relative rounded-3xl overflow-hidden shadow-2xl text-white bg-slate-900 min-h-75 flex items-end">
          <img 
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80" 
            alt="طرق ومسارات الهجرة" 
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="relative z-10 p-8 md:p-12 w-full bg-linear-to-t from-slate-950 via-slate-900/50 to-transparent space-y-3">
            <span className="bg-purple-600 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">المحاضرة 03</span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">الهجرة غير الشرعية والتيارات البشرية</h1>
            <p className="text-purple-200 text-xs md:text-sm font-medium max-w-2xl leading-relaxed">
              دراسة تحليلية لدوافع حركات السكان وتحليل المفهوم القانوني للهجرة غير النظامية والمخاطر المترتبة عليها.
            </p>
          </div>
        </header>

        <main className="space-y-8">
          {/* تيارات الهجرة الزيادة غير الطبيعية */}
          <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl space-y-6">
            <h2 className="text-xl font-black text-slate-900 pr-2 border-r-4 border-purple-600">حركات الهجرة (الزيادة غير الطبيعية)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div className="bg-linear-to-br from-purple-50 to-white border border-purple-100/40 p-6 rounded-2xl space-y-3">
                <span className="text-3xl">🛬</span>
                <h4 className="font-black text-purple-950 text-base">تيارات الهجرة الوافدة (الجذب):</h4>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  تعتبر جمهورية **جنوب أفريقيا** في مقدمة دول القارة الجاذبة والمستقطبة للعمالة والمهاجرين الباحثين عن التنمية.
                </p>
              </div>

              <div className="bg-linear-to-br from-indigo-50 to-white border border-indigo-100/40 p-6 rounded-2xl space-y-3">
                <span className="text-3xl">🛫</span>
                <h4 className="font-black text-indigo-950 text-base">تيارات الهجرة المغادرة (النزوح):</h4>
                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                  تنطلق الهجرات والمجموعات السكانية خارج أفريقيا متجهة صوب ثلاث جبهات عالمية: **أوروبا، أمريكا الشمالية، ودول الخليج العربي**.
                </p>
              </div>

            </div>
          </section>

          {/* دوافع الهجرة */}
          <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl space-y-4">
            <h2 className="text-xl font-black text-slate-900 pr-2 border-r-4 border-purple-600">أبرز دوافع وأسباب الهجرة الخارجية</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-black text-slate-700">
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-2">💰 البحث عن فرص عمل ودخل مادي أفضل.</div>
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-2">📈 السعي لرفع وتحسين مستوى المعيشة الذاتي.</div>
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-2">🎓 الرغبة في الحصول على فرص تعليم أكاديمي متطور.</div>
              <div className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center gap-2">⚠️ الهروب من النزاعات المسلحة وغياب الاستقرار السياسي.</div>
            </div>
          </section>

          {/* المفهوم القانوني للهجرة غير الشرعية مع صورة حية للحدود */}
          <section className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="p-8 md:col-span-8 space-y-3 flex flex-col justify-center">
              <h2 className="text-2xl font-black text-rose-600 flex items-center gap-2">🚨 المفهوم الأكاديمي للهجرة غير الشرعية</h2>
              <div className="bg-rose-50/50 p-5 rounded-2xl border border-rose-100 text-slate-800 font-bold text-sm md:text-base leading-relaxed">
                "هو انتقال الأفراد وتحركهم الجماعي أو الفردي عبر الحدود السياسية للدول بطرق ووسائل تخالف القوانين الدستورية المعمول بها، ويشمل ذلك دخول أراضي الدولة دون الحصول على تأشيرة دخول مسبقة، أو تجاوز مدد الإقامة الممنوحة."
              </div>
            </div>
            <div className="relative h-64 md:h-auto min-h-50 md:col-span-4">
              <img src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=500&q=80" alt="التفتيش والحدود الدولية" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}