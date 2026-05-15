import Link from 'next/link';

export default function Unit3Lesson2() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-rose-50/40 py-12 selection:bg-rose-200" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 space-y-10">
        
        <Link href="/unit3" className="group inline-flex items-center gap-2 text-sm font-bold text-rose-600 hover:text-rose-800 transition-colors">
          <span className="transform group-hover:translate-x-1 transition-transform">←</span> العودة لـ فهرس الوحدة الثالثة
        </Link>

        {/* هيدر الكفر التنموي للمدن الذكية والحديثة والنهضة المعمارية */}
        <header className="relative rounded-3xl overflow-hidden shadow-2xl text-white bg-slate-900 min-h-75 flex items-end">
          <img 
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80" 
            alt="المدن الحديثة والمشاريع الكبرى" 
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="relative z-10 p-8 md:p-12 w-full bg-linear-to-t from-slate-950 via-slate-900/50 to-transparent space-y-3">
            <span className="bg-rose-600 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">المحاضرة الاستراتيجية 02</span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">الاستراتيجيات الوطنية والجهود لحل الأزمة</h1>
            <p className="text-rose-100 text-xs md:text-sm font-medium max-w-2xl leading-relaxed">
              استعراض المبادرات ومحاور العمل الخمسة المتخذة من قبل الحكومات الأفريقية لإعادة ضبط النمو السكاني وتحقيق التنمية.
            </p>
          </div>
        </header>

        <main className="space-y-8">
          <h2 className="text-xl font-black text-slate-900 pr-2 border-r-4 border-rose-600">المحاور الاستراتيجية الخمسة المطبقة للحل:</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xl space-y-2 hover:-translate-y-0.5 transition-transform">
              <h3 className="font-black text-rose-600 text-base">📉 1. خفض معدل المواليد</h3>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-bold">
                تطبيق حملات إرشادية وتوعوية مجتمعية وطنية واسعة النطاق لتنظيم الأسرة وتوضيح منافع ومزايا نمو الأسرة الصغيرة.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xl space-y-2 hover:-translate-y-0.5 transition-transform">
              <h3 className="font-black text-rose-600 text-base">⚖️ 2. رفع السن الدستوري للزواج</h3>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-bold">
                تشريع حزمة قوانين دستورية وقضائية حاسمة وصارمة تمنع وتجرّم الزواج المبكر للفتيات دون السن القانوني المعتمد.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xl space-y-2 hover:-translate-y-0.5 transition-transform">
              <h3 className="font-black text-rose-600 text-base">👩‍💼 3. دعم وتمكين المرأة مجتمعياً</h3>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-bold">
                فتح وتوسيع مجالات التعليم الجامعي وفرص التوظيف القيادي، وتوفير الرعاية للمرأة لتفعيل دورها الإنتاجي في الاقتصاد.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-xl space-y-2 hover:-translate-y-0.5 transition-transform">
              <h3 className="font-black text-rose-600 text-base">🏗️ 4. تشييد مشاريع اقتصادية واستثمارية كبرى</h3>
              <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-bold">
                جذب رؤوس الأموال الخارجية لبناء مصانع عملاقة ومشاريع زراعية متطورة تهدف لسد حاجات السكان وخلق فرص عمل واعدة.
              </p>
            </div>

            {/* بطاقة التوسع العمراني والمدن الجديدة ممتدة بالكامل مع صورة مفعلة للمجتمعات الحضرية */}
            <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden sm:col-span-2 grid grid-cols-1 md:grid-cols-12">
              <div className="p-6 md:p-8 md:col-span-8 space-y-2 flex flex-col justify-center">
                <h3 className="font-black text-rose-600 text-lg">🏙️ 5. التوسع العمراني وإنشاء المدن الجديدة</h3>
                <p className="text-xs md:text-sm text-slate-500 leading-relaxed font-bold">
                  بناء جيل ذكي وحديث من المدن والمجتمعات الحضرية لإعادة هندسة توزيع الخريطة السكانية الجغرافية بعدالة، وفك التكدس السكاني العشوائي عن العواصم والمحافظات القديمة المزدحمة.
                </p>
              </div>
              <div className="relative h-40 md:h-auto md:col-span-4">
                <img src="https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=400&q=80" className="absolute inset-0 w-full h-full object-cover" alt="تخطيط المدن والمجتمعات الحديثة" />
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}