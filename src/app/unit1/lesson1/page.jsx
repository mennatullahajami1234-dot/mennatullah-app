import Link from 'next/link';

export default function Unit1Lesson1() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-blue-50/30 py-12 selection:bg-blue-200" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 space-y-10">
        
        <Link href="/unit1" className="group inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors">
          <span className="transform group-hover:translate-x-1 transition-transform">←</span> العودة لـ فهرس الوحدة الأولى
        </Link>

        {/* غلاف الدرس الرئيسي الاحترافي */}
        <header className="relative rounded-3xl overflow-hidden shadow-2xl text-white bg-slate-900 min-h-75 flex items-end">
          <img 
            src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80" 
            alt="تطور السكان العالمي والأفريقي" 
            className="absolute inset-0 w-full h-full object-cover opacity-40 animate-fade-in"
          />
          <div className="relative z-10 p-8 md:p-12 w-full bg-linear-to-t from-slate-950 via-slate-900/60 to-transparent space-y-3">
            <span className="bg-blue-600 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">المحاضرة 01</span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">تطور عدد سكان قارة أفريقيا</h1>
            <p className="text-blue-200 text-xs md:text-sm font-medium max-w-2xl leading-relaxed">
              تحليل المؤشرات الديموغرافية والتعرف على القفزات السكانية لعام 2023م والتوقعات المستقبلية الصادمة لعام 2050م.
            </p>
          </div>
        </header>

        <main className="space-y-8">
          {/* قسم حجم السكان التفاعلي */}
          <section className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch hover:shadow-2xl transition-all duration-300">
            <div className="p-8 md:col-span-7 space-y-4 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 text-blue-600 bg-blue-50 px-3 py-1 rounded-xl w-fit text-sm font-bold">
                <span>📊</span> الإحصائيات الرسمية للقارة
              </div>
              <h2 className="text-2xl font-black text-slate-900">حجم السكان الحالي والمستقبلي</h2>
              <p className="text-slate-600 leading-relaxed text-sm md:text-base font-medium">
                بلغ عدد سكان قارتنا الأفريقية نحو <span className="font-black text-blue-600 bg-blue-100/60 px-2 py-0.5 rounded-md">1.5 مليار نسمة عام 2023م</span>، وهو ما يمثل حوالي <span className="underline decoration-blue-500 font-black text-slate-800">خُمس سكان العالم</span> بالكامل. وبسبب وتيرة النمو المتسارعة، فمن المتوقع ديموغرافياً أن يصل عدد سكان أفريقيا بحلول عام 2050م إلى نحو <span className="font-black text-blue-700 bg-blue-100/60 px-2 py-0.5 rounded-md">2.4 مليار نسمة</span>.
              </p>
            </div>
            <div className="relative h-64 md:h-auto min-h-60 md:col-span-5">
              <img 
                src="https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=600&q=80" 
                alt="التجمع البشري الأفريقي" 
                className="absolute inset-0 w-full h-full object-cover" 
              />
            </div>
          </section>

          {/* الترتيب العالمي للقارات مع بطاقات صور حية */}
          <section className="space-y-4">
            <h2 className="text-xl font-black text-slate-900 pr-2 border-r-4 border-blue-600">الترتيب العالمي من حيث عدد السكان</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              
              <div className="relative rounded-2xl overflow-hidden text-white group h-48 shadow-lg">
                <img src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=500&q=80" className="absolute inset-0 w-full h-full object-cover brightness-[0.35] group-hover:scale-105 transition-transform duration-700" alt="آسيا" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end bg-linear-to-t from-black/80 to-transparent">
                  <span className="text-2xl">🥇</span>
                  <h3 className="font-black text-xl">قارة آسيا</h3>
                  <p className="text-xs text-slate-300 font-medium">تتربع في المرتبة الأولى عالمياً كأعلى تكتل بشري.</p>
                </div>
              </div>

              <div className="relative rounded-2xl overflow-hidden text-white group h-48 shadow-lg border-2 border-blue-500/30">
                <img src="https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=500&q=80" className="absolute inset-0 w-full h-full object-cover brightness-[0.35] group-hover:scale-105 transition-transform duration-700" alt="أفريقيا" />
                <div className="absolute inset-0 p-6 flex flex-col justify-end bg-linear-to-t from-blue-950/90 to-transparent">
                  <span className="text-2xl">🥈</span>
                  <h3 className="font-black text-xl text-blue-400">قارة أفريقيا</h3>
                  <p className="text-xs text-slate-200 font-medium">تأتي في المرتبة الثانية عالمياً من حيث التعداد البشري.</p>
                </div>
              </div>

            </div>
          </section>

          {/* ترتيب الدول الثلاثة الكبرى في منصات عرض دائرية */}
          <section className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl space-y-6">
            <h2 className="text-xl font-black text-slate-900 pr-2 border-r-4 border-blue-600">أكبر الدول الأفريقية سكاناً (تقديرات 2023م)</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-2">
              
              <div className="bg-linear-to-b from-slate-50 to-white border border-slate-100 p-6 rounded-2xl text-center space-y-4 hover:-translate-y-1 transition-transform duration-300 shadow-xs">
                <div className="w-24 h-24 rounded-full mx-auto overflow-hidden shadow-md ring-4 ring-blue-500/20">
                  <img src="https://images.unsplash.com/photo-1628155930542-3c7a64e2c833?auto=format&fit=crop&w=200&q=80" className="w-full h-full object-cover" alt="نيجيريا" />
                </div>
                <div>
                  <span className="bg-rose-50 text-rose-600 text-xs font-black px-2.5 py-1 rounded-full">المرتبة الأولى</span>
                  <h4 className="font-black text-slate-900 text-lg mt-2">نيجيريا</h4>
                </div>
              </div>

              <div className="bg-linear-to-b from-slate-50 to-white border border-slate-100 p-6 rounded-2xl text-center space-y-4 hover:-translate-y-1 transition-transform duration-300 shadow-xs">
                <div className="w-24 h-24 rounded-full mx-auto overflow-hidden shadow-md ring-4 ring-slate-400/20">
                  <img src="https://images.unsplash.com/photo-1566847438217-76e82d383f84?auto=format&fit=crop&w=200&q=80" className="w-full h-full object-cover" alt="إثيوبيا" />
                </div>
                <div>
                  <span className="bg-slate-100 text-slate-600 text-xs font-black px-2.5 py-1 rounded-full">المرتبة الثانية</span>
                  <h4 className="font-black text-slate-900 text-lg mt-2">إثيوبيا</h4>
                </div>
              </div>

              <div className="bg-linear-to-b from-slate-50 to-white border border-slate-100 p-6 rounded-2xl text-center space-y-4 hover:-translate-y-1 transition-transform duration-300 shadow-xl ring-2 ring-emerald-500/20">
                <div className="w-24 h-24 rounded-full mx-auto overflow-hidden shadow-md ring-4 ring-emerald-500/30">
                  <img src="https://images.unsplash.com/photo-1539650116574-8efeb43e2750?auto=format&fit=crop&w=200&q=80" className="w-full h-full object-cover" alt="مصر" />
                </div>
                <div>
                  <span className="bg-emerald-50 text-emerald-600 text-xs font-black px-2.5 py-1 rounded-full">المرتبة الثالثة</span>
                  <h4 className="font-black text-slate-900 text-lg mt-2">جمهورية مصر العربية</h4>
                </div>
              </div>

            </div>
          </section>
        </main>
      </div>
    </div>
  );
}