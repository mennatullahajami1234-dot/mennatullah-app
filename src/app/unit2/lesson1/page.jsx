import Link from 'next/link';

export default function Unit2Lesson1() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-amber-50/40 py-12 selection:bg-amber-200" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 space-y-10">
        
        <Link href="/unit2" className="group inline-flex items-center gap-2 text-sm font-bold text-amber-600 hover:text-amber-800 transition-colors">
          <span className="transform group-hover:translate-x-1 transition-transform">←</span> العودة لـ فهرس الوحدة الثانية
        </Link>

        {/* غلاف الدرس الجغرافي الخلاب للكرة الأرضية والتضاريس */}
        <header className="relative rounded-3xl overflow-hidden shadow-2xl text-white bg-slate-900 min-h-75 flex items-end">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80" 
            alt="خرائط الكثافة السكانية العالمية والأفريقية" 
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="relative z-10 p-8 md:p-12 w-full bg-linear-to-t from-slate-950 via-slate-900/50 to-transparent space-y-3">
            <span className="bg-amber-500 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">التحليل المكاني الشامل</span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">أنواع الكثافة ومستويات التوزيع الجغرافي</h1>
            <p className="text-amber-100 text-xs md:text-sm font-medium max-w-2xl leading-relaxed">
              تحليل دقيق يربط بين تضاريس القارة ومناخها ومواردها المائية وبين خريطة الكثافات السكانية المتباينة.
            </p>
          </div>
        </header>

        <main className="space-y-8">
          {/* مقدمة التوزيع */}
          <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl space-y-3">
            <h2 className="text-xl font-black text-slate-900 pr-2 border-r-4 border-amber-500">محددات الكثافة السكانية</h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">
              لا ينتشر السكّان بشكل متساوٍ على خريطة أفريقيا، بل يرتكز التوزيع المكاني طردياً وعكسياً مع توفر مصادر المياه العذبة، جودة التربة الخصبة، والأنشطة الاقتصادية البارزة. وتنقسم الكثافات ديموغرافياً إلى أربعة مستويات:
            </p>
          </section>

          {/* شبكة نطاقات الكثافة الأربعة مدعومة بصور حية وحقيقية لكل بيئة */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            
            {/* مرتفعة */}
            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xl flex flex-col justify-between hover:shadow-2xl transition-all">
              <div className="p-6 space-y-3">
                <h3 className="font-black text-red-600 text-lg flex items-center gap-1.5">🔴 1. كثافة سكانية مرتفعة</h3>
                <ul className="text-xs md:text-sm text-slate-600 space-y-2 list-disc list-inside font-bold leading-relaxed">
                  <li><span className="text-slate-900 font-black">وادي النيل ودلتاه</span> في مصر (وفرة المياه والتربة).</li>
                  <li><span className="text-slate-900 font-black">منطقة النيل الأزرق</span> بدولة السودان الشقيقة.</li>
                  <li>السواحل الشمالية الغربية والسواحل الجنوبية الشرقية.</li>
                </ul>
              </div>
              <div className="h-40 relative">
                <img src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover" alt="نهر النيل والزراعة المرتفعة" />
              </div>
            </div>

            {/* متوسطة */}
            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xl flex flex-col justify-between hover:shadow-2xl transition-all">
              <div className="p-6 space-y-3">
                <h3 className="font-black text-amber-600 text-lg flex items-center gap-1.5">🟡 2. كثافة سكانية متوسطة</h3>
                <ul className="text-xs md:text-sm text-slate-600 space-y-2 list-disc list-inside font-bold leading-relaxed">
                  <li>مناطق <span className="text-slate-900 font-black">استخراج التعدين والطاقة الأحفورية</span>.</li>
                  <li>المرتفعات معتدلة المناخ والحرارة: مثل <span className="font-black text-slate-900">هضبة الحبشة</span> و<span className="font-black text-slate-900">هضبة البحيرات الاستوائية</span>.</li>
                </ul>
              </div>
              <div className="h-40 relative">
                <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover" alt="المرتفعات والهضاب الأفريقية" />
              </div>
            </div>

            {/* منخفضة */}
            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xl flex flex-col justify-between hover:shadow-2xl transition-all">
              <div className="p-6 space-y-3">
                <h3 className="font-black text-yellow-600 text-lg flex items-center gap-1.5">🟢 3. كثافة سكانية منخفضة</h3>
                <ul className="text-xs md:text-sm text-slate-600 space-y-2 list-disc list-inside font-bold leading-relaxed">
                  <li>نطاقات الحرف الرعوية التقليدية والزراعة المطرية المحدودة والبدائية في <span className="text-slate-900 font-black">إقليم حشائش السافانا والإستبس</span>.</li>
                </ul>
              </div>
              <div className="h-40 relative">
                <img src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover" alt="حشائش السافانا المفتوحة" />
              </div>
            </div>

            {/* نادرة */}
            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xl flex flex-col justify-between hover:shadow-2xl transition-all">
              <div className="p-6 space-y-3">
                <h3 className="font-black text-slate-600 text-lg flex items-center gap-1.5"> white 4. كثافة سكانية نادرة</h3>
                <ul className="text-xs md:text-sm text-slate-600 space-y-2 list-disc list-inside font-bold leading-relaxed">
                  <li><span className="text-slate-900 font-black">المناطق الصحراوية القاحلة</span> الشاسعة (الصحراء الكبرى).</li>
                  <li>نطاقات الغابات الاستوائية المغلقة والمعزولة و**مناطق المستنقعات الوعرة**.</li>
                </ul>
              </div>
              <div className="h-40 relative">
                <img src="https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=400&q=80" className="w-full h-full object-cover" alt="الصحراء الكبرى الجافة" />
              </div>
            </div>

          </div>
        </main>
      </div>
    </div>
  );
}