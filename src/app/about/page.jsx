import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-blue-50/30 py-12 selection:bg-blue-200" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 space-y-12">
        
        {/* زر العودة للمركز الرئيسي أو الفهرس */}
        <Link href="/" className="group inline-flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-800 transition-colors">
          <span className="transform group-hover:translate-x-1 transition-transform">→</span> العودة إلى الصفحة الرئيسية
        </Link>

        {/* غلاف الصفحة الرئيسي الاحترافي */}
        <header className="relative rounded-3xl overflow-hidden shadow-2xl text-white bg-slate-900 min-h-70 flex items-end">
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80" 
            alt="التعليم التفاعلي والابتكار" 
            className="absolute inset-0 w-full h-full object-cover opacity-30 animate-fade-in"
          />
          <div className="relative z-10 p-8 md:p-12 w-full bg-linear-to-t from-slate-950 via-slate-900/60 to-transparent space-y-2">
            <span className="bg-blue-600 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">من نحن</span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">عن المنصة التعليمية</h1>
            <p className="text-blue-200 text-xs md:text-sm font-medium max-w-2xl leading-relaxed">
              رؤيتنا نحو تقديم تجربة تعليمية رقمية رائدة ومبسطة لدراسة الجغرافيا والديموغرافيا الأفريقية بأساليب تفاعلية حديثة.
            </p>
          </div>
        </header>

        <main className="space-y-10">
          
          {/* قسم الرؤية والرسالة - بطاقات تفاعلية متجاورة */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl space-y-4 hover:shadow-2xl transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-2xl text-blue-600">
                🎯
              </div>
              <h2 className="text-xl font-black text-slate-900">رسالتنا</h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">
                تمكين الطلاب وتزويدهم بالمعرفة الجغرافية الدقيقة حول قارة أفريقيا من خلال محتوى رقمي تفاعلي، منظم، ومصمم بأحدث التقنيات البصرية لضمان استيعاب أكاديمي متميز.
              </p>
            </div>

            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-xl space-y-4 hover:shadow-2xl transition-all duration-300">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-2xl text-indigo-600">
                👁️‍🗨️
              </div>
              <h2 className="text-xl font-black text-slate-900">رؤيتنا</h2>
              <p className="text-slate-600 text-sm md:text-base leading-relaxed font-medium">
                أن نكون المصدر التعليمي الرقمي الأول والبيئة التفاعلية الأفضل التي تجمع بين سهولة التصفح وقوة المادة العلمية، لمساعدة الجيل الجديد على فهم التحولات السكانية والتنموية.
              </p>
            </div>

          </section>

          {/* قسم مميزات المنصة مدعوم بصورة مدمجة مفعّلة */}
          <section className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="p-8 md:col-span-7 space-y-6 flex flex-col justify-center">
              <h2 className="text-2xl font-black text-slate-900 pr-2 border-r-4 border-blue-600">لماذا هذه المنصة؟</h2>
              
              <div className="space-y-4 text-sm font-bold text-slate-700">
                <div className="flex items-start gap-3">
                  <span className="text-blue-600 bg-blue-50 p-1.5 rounded-lg text-xs">✔</span>
                  <p className="text-slate-600 font-medium">محتوى علمي دقيق مستند إلى أحدث التقديرات الديموغرافية لعام 2023م.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-blue-600 bg-blue-50 p-1.5 rounded-lg text-xs">✔</span>
                  <p className="text-slate-600 font-medium">تنسيق بصري مريح ومميز يساعد على الدراسة والتركيز لفترات طويلة دون إجهاد.</p>
                </div>
                <div className="flex items-start gap-3">
                  <span className="text-blue-600 bg-blue-50 p-1.5 rounded-lg text-xs">✔</span>
                  <p className="text-slate-600 font-medium">سرعة فائقة في التنقل بين الوحدات والدروس بفضل بنية Next.js المتطورة.</p>
                </div>
              </div>
            </div>
            
            <div className="relative h-64 md:h-auto min-h-60 md:col-span-5">
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=600&q=80" 
                alt="التكنولوجيا والتعليم الرقمي" 
                className="absolute inset-0 w-full h-full object-cover" 
              />
            </div>
          </section>

          {/* قسم إحصائيات سريعة للمنصة */}
          <section className="bg-slate-900 text-white p-8 rounded-3xl shadow-xl grid grid-cols-2 sm:grid-cols-4 gap-6 text-center relative overflow-hidden">
            <div className="space-y-1">
              <span className="block text-3xl md:text-4xl font-black text-blue-400">5+</span>
              <span className="text-xs text-slate-400 font-bold">محاضرات شاملة</span>
            </div>
            <div className="space-y-1">
              <span className="block text-3xl md:text-4xl font-black text-indigo-400">3</span>
              <span className="text-xs text-slate-400 font-bold">وحدات دراسية</span>
            </div>
            <div className="space-y-1">
              <span className="block text-3xl md:text-4xl font-black text-emerald-400">100%</span>
              <span className="text-xs text-slate-400 font-bold">محتوى تفاعلي</span>
            </div>
            <div className="space-y-1">
              <span className="block text-3xl md:text-4xl font-black text-amber-400">2026</span>
              <span className="text-xs text-slate-400 font-bold">أحدث التقنيات</span>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
}