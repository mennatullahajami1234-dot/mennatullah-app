import Link from 'next/link';

export default function Unit3Lesson1() {
  return (
    <div className="min-h-screen bg-linear-to-b from-slate-50 to-rose-50/40 py-12 selection:bg-rose-200" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 space-y-10">
        
        <Link href="/unit3" className="group inline-flex items-center gap-2 text-sm font-bold text-rose-600 hover:text-rose-800 transition-colors">
          <span className="transform group-hover:translate-x-1 transition-transform">←</span> العودة لـ فهرس الوحدة الثالثة
        </Link>

        {/* هيدر الكفر الاحترافي المفعّل والمباشر للتكدس السكاني */}
        <header className="relative rounded-3xl overflow-hidden shadow-2xl text-white bg-slate-900 min-h-75 flex items-end">
          <img 
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80" 
            alt="الأزمة السكانية والتكدس والنمو الاقتصادي" 
            className="absolute inset-0 w-full h-full object-cover opacity-35"
          />
          <div className="relative z-10 p-8 md:p-12 w-full bg-linear-to-t from-slate-950 via-slate-900/50 to-transparent space-y-3">
            <span className="bg-rose-600 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider">المحاضرة 01</span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">أسباب وجذور المشكلة السكانية</h1>
            <p className="text-rose-200 text-xs md:text-sm font-medium max-w-2xl leading-relaxed">
              تحليل المسببات الثلاثة المفصلية التي خلقت فجوة ديموغرافية واقتصادية حادة ومؤثرة في مجتمعات القارة السمراء.
            </p>
          </div>
        </header>

        <main className="space-y-6">
          <h2 className="text-xl font-black text-slate-900 pr-2 border-r-4 border-rose-600 mb-4">العوامل الثلاثة المفصلية المسببة للمشكلة:</h2>

          {/* السبب 1 مع الصورة الاقتصادية */}
          <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="p-6 md:p-8 md:col-span-8 space-y-2 flex flex-col justify-center">
              <h3 className="font-black text-rose-600 text-lg md:text-xl">1. عدم التوازن الاقتصادي والنمو السريع</h3>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed font-bold">
                تتسارع وتيرة الزيادات البشرية بخطى عريضة وهائلة <span className="font-black text-rose-700 bg-rose-50 px-2 py-0.5 rounded-md">لا تتناسب على الإطلاق</span> مع خطط التنمية الاقتصادية ومعدلات الإنتاج المحلي والأمن الغذائي الأساسي للدول.
              </p>
            </div>
            <div className="relative h-40 md:h-auto min-h-30 md:col-span-4">
              <img src="https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=400&q=80" className="absolute inset-0 w-full h-full object-cover" alt="الاقتصاد والتنمية والنمو" />
            </div>
          </div>

          {/* السبب 2 مع صورة الأطفال */}
          <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="p-6 md:p-8 md:col-span-8 space-y-2 flex flex-col justify-center">
              <h3 className="font-black text-rose-600 text-lg md:text-xl">2. تضخم شريحة صغار السن (عبء الإعالة)</h3>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed font-bold">
                تضخم فئة **صغار السن** بشكل حاد نتيجة ارتفاع المواليد، وهي فئة ديموغرافية مستهلكة وغير منتجة، مما يثقل كاهل الميزانيات الحكومية لتوفير احتياجاتهم اليومية الملحة كـ (<span className="text-slate-900 font-black">الغذاء، المياه، المدارس، والمراكز الطبية</span>).
              </p>
            </div>
            <div className="relative h-40 md:h-auto min-h-30 md:col-span-4">
              <img src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=400&q=80" className="absolute inset-0 w-full h-full object-cover" alt="فئة الأطفال وصغار السن" />
            </div>
          </div>

          {/* السبب 3 مع صورة التكدس العمراني */}
          <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xl grid grid-cols-1 md:grid-cols-12 items-stretch">
            <div className="p-6 md:p-8 md:col-span-8 space-y-2 flex flex-col justify-center">
              <h3 className="font-black text-rose-600 text-lg md:text-xl">3. سوء التوزيع الجغرافي السكاني</h3>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed font-bold">
                التكدس البشري العشوائي والضغط المتعاظم على عواصم ومدن ضيقة ونوعية داخل بعض الدول، يقابله وجود مساحات جغرافية إقليمية شاسعة تفتقر تماماً لأي تخطيط أو استثمار ديموغرافي.
              </p>
            </div>
            <div className="relative h-40 md:h-auto min-h-30 md:col-span-4">
              <img src="https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=400&q=80" className="absolute inset-0 w-full h-full object-cover" alt="التكدس السكاني والضغط العمراني" />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}