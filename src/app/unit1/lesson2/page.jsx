import Link from 'next/link';

export default function Unit1Lesson2() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-indigo-50/40 py-12 selection:bg-indigo-200" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 space-y-10">
        
        <Link href="/unit1" className="group inline-flex items-center gap-2 text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors">
          <span className="transform group-hover:translate-x-1 transition-transform">←</span> العودة لـ فهرس الوحدة الأولى
        </Link>

        {/* هيدر الغلاف التفاعلي */}
        <header className="relative rounded-3xl overflow-hidden shadow-2xl text-white bg-slate-900 min-h-75 flex items-end">
          <img 
            src="https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=1200&q=80" 
            alt="النمو السكاني والأسرة" 
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="relative z-10 p-8 md:p-12 w-full bg-linear-to-t from-slate-950 via-slate-900/50 to-transparent space-y-3">
            <span className="bg-indigo-600 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">المحاضرة 02</span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">أسباب ومحركات النمو السكاني</h1>
            <p className="text-indigo-200 text-xs md:text-sm font-medium max-w-2xl leading-relaxed">
              تفكيك الأسباب الديموغرافية الكامنة وراء الانفجار السكاني الأفريقي المرتكز على معادلة المواليد والوفيات الشاملة.
            </p>
          </div>
        </header>

        <main className="space-y-8">
          {/* صندوق معادلة الزيادة الطبيعية بتأثير زجاجي نيومورفي */}
          <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl text-center space-y-4">
            <h2 className="text-xl font-black text-slate-900 text-right border-r-4 border-indigo-600 pr-3">المحرك الأساسي: الزيادة الطبيعية</h2>
            <p className="text-slate-600 text-right text-sm md:text-base font-medium">
              تتحكم الزيادة الطبيعية كلياً في صياغة الأرقام المليونية الحالية للقارة، وهي ترتكز على المعادلة الجغرافية التالية:
            </p>
            <div className="p-6 md:p-8 bg-linear-to-r from-indigo-600 to-purple-700 text-white font-black text-xl md:text-3xl rounded-2xl shadow-lg inline-block tracking-wide px-12">
              الزيادة الطبيعية = معدل المواليد - معدل الوفيات
            </div>
          </section>

          {/* معدل المواليد المرتفع مع دمج صورة رعاية وعائلة */}
          <section className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="relative h-64 md:h-auto min-h-62.5 md:col-span-5">
              <img src="https://images.unsplash.com/photo-1544955518-001844bfa17b?auto=format&fit=crop&w=600&q=80" alt="الأطفال والنمو بالنيجر" className="absolute inset-0 w-full h-full object-cover" />
            </div>
            <div className="p-8 md:col-span-7 space-y-4 flex flex-col justify-center">
              <h2 className="text-2xl font-black text-rose-600 flex items-center gap-2">
                <span>🔺</span> أولاً: معدل المواليد المرتفع
              </h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">
                تتصدر قارة أفريقيا قائمة المعدلات العالمية للمواليد لتسجل ما يقارب **ضعف المعدل العالمي** لعام 2023م. ويعود ذلك لثلاث ركائز ثقافية واجتماعية:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs md:text-sm font-black text-slate-800">
                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">👶 كثرة الإنجاب</div>
                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">💍 الزواج المبكر للفتيات</div>
                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">🛑 غياب برامج تنظيم الأسرة</div>
              </div>
              <div className="bg-amber-50 border border-amber-200 p-4 rounded-xl text-amber-950 text-xs md:text-sm font-bold flex items-center gap-2">
                <span>💡</span> وتعتبر دولة **النيجر** هي الأعلى تسجيلاً للمواليد على المستوى العالمي والأفريقي.
              </div>
            </div>
          </section>

          {/* انخفاض معدل الوفيات والصحة */}
          <section className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="p-8 md:col-span-7 space-y-4 flex flex-col justify-center">
              <h2 className="text-2xl font-black text-emerald-600 flex items-center gap-2">
                <span>📉</span> ثانياً: معدل الوفيات (في انخفاض ملحوظ)
              </h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">
                بفضل التحديثات الشاملة للنظم الطبية في أفريقيا والاعتناء المتكامل بصحة الأمومة والطفولة، انخفضت مستويات الوفيات العامة لتلامس النسب العالمية المستقرة.
              </p>
              <div className="p-4 bg-rose-50 border border-rose-100 rounded-xl space-y-2">
                <h4 className="font-black text-rose-950 text-sm">⚠️ استثناءات جغرافية حرجة:</h4>
                <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-medium">
                  تسجل دول مثل (**نيجيريا، تشاد، وليسوتو**) نسب وفيات مرتفعة ناتجة بشكل مباشر عن تفشي الأمراض الوبائية والمتوطنة وفي مقدمتها **مرض الملاريا**.
                </p>
              </div>
            </div>
            <div className="relative h-64 md:h-auto min-h-55 md:col-span-5">
              <img src="https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&w=600&q=80" alt="الرعاية الطبية بأفريقيا" className="absolute inset-0 w-full h-full object-cover" />
            </div>
          </section>
        </main>
      </div>
    </div>
  );
}