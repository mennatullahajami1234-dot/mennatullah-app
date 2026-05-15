import Link from 'next/link';

export default function Unit3Dashboard() {
  const lessons = [
    {
      id: 1,
      title: "الدرس الأول: أسباب المشكلة السكانية",
      description: "تحليل جذور الفجوة الاقتصادية الحادة، وتضخم شريحة صغار السن غير المنتجة وعبء الإعالة المتزايد الناتج عن سوء التوزيع.",
      time: "10 دقائق",
      path: "/unit3/lesson1",
      image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=400&q=80", // صورة تعبر عن الأزمة والتحديات والتكدس
      icon: (
        <svg className="w-6 h-6 text-rose-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      )
    },
    {
      id: 2,
      title: "الدرس الثاني: جهود الدول الأفريقية لحل المشكلة السكانية",
      description: "استعراض خطط تنظيم الأسرة، القوانين الصارمة لرفع سن الزواج، دعم وتمكين المرأة وإنشاء المدن الحضرية الجديدة التنموية.",
      time: "15 دقيقة",
      path: "/unit3/lesson2",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=400&q=80", // صورة ناطحات سحاب ومدن جديدة تعبر عن الحلول البنائية والتنمية
      icon: (
        <svg className="w-6 h-6 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      )
    }
  ];

  return (
    <div className="relative min-h-screen bg-slate-50/60 py-12 selection:bg-rose-100" dir="rtl">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-8">
        
        <Link href="/units" className="group inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-rose-600 transition-colors">
          <span className="transform group-hover:translate-x-1 transition-transform">→</span> لوحة التحكم الرئيسية
        </Link>

        <header className="relative overflow-hidden bg-linear-to-br from-rose-500 via-pink-600 to-rose-700 rounded-3xl p-8 md:p-10 text-white shadow-xl">
          <div className="absolute top-0 left-0 translate-x-[-20%] translate-y-[-20%] w-72 h-72 bg-rose-400/20 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 space-y-3">
            <span className="inline-flex items-center px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-300 ml-1.5 animate-pulse" />
              المقرر التنموي والإحصائي الحالي
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight">الوحدة الثالثة: المشكلة السكانية بأفريقيا</h1>
            <p className="text-rose-50 text-xs md:text-sm max-w-2xl font-medium leading-relaxed">
              رصد التحديات الاقتصادية والاجتماعية الناجمة عن التضخم الديموغرافي، واستعراض استراتيجيات الدول التنموية لحلها.
            </p>
          </div>
        </header>

        <div className="space-y-4">
          <h2 className="text-lg font-black text-slate-900 pr-1">المحاضرات المتاحة بالوحدة</h2>
          {lessons.map((lesson) => (
            <Link 
              href={lesson.path} 
              key={lesson.id}
              className="group relative block bg-white rounded-2xl border border-slate-200/70 shadow-xs hover:shadow-xl hover:border-rose-500/30 transition-all duration-300 overflow-hidden"
            >
              <div className="flex flex-col md:flex-row items-stretch">
                {/* الصورة الكرتونية أو الدلالية المدمجة بالأيقونة الزجاجية */}
                <div className="relative w-full md:w-48 h-32 md:h-auto overflow-hidden bg-slate-100 shrink-0">
                  <img src={lesson.image} alt={lesson.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md p-1.5 rounded-xl shadow-xs">
                    {lesson.icon}
                  </div>
                </div>

                {/* جزء معلومات الدرس الفاخر */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1">
                    <h3 className="font-black text-slate-900 group-hover:text-rose-600 transition-colors text-base md:text-lg">
                      {lesson.title}
                    </h3>
                    <p className="text-slate-500 text-xs md:text-sm font-medium leading-relaxed">
                      {lesson.description}
                    </p>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-slate-50">
                    <span className="text-xs bg-slate-50 border border-slate-100 text-slate-400 font-bold px-2 py-1 rounded-md">{lesson.time}</span>
                    <span className="text-sm font-bold text-rose-600 flex items-center gap-1 group-hover:-translate-x-1 transition-transform">
                      ابدأ الدراسة ←
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="pt-2">
          <Link href="/exam?unit=3" className="block w-full text-center bg-rose-600 hover:bg-rose-700 text-white font-black p-5 rounded-2xl transition-all duration-300 shadow-md hover:shadow-rose-500/20 transform hover:-translate-y-0.5">
            📝 خوض الاختبار التقييمي الشامل للوحدة الثالثة
          </Link>
        </div>

      </div>
    </div>
  );
}