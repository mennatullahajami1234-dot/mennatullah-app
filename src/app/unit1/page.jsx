import Link from 'next/link';

export default function Unit1Dashboard() {
  const lessons = [
    {
      id: 1,
      title: "الدرس الأول: تطور عدد السكان",
      description: "استكشاف أرقام النمو السكاني الاستثنائية لعام 2023م ومقارنة القارة عالمياً مع ترتيب الدول الكبرى.",
      time: "10 دقائق",
      path: "/unit1/lesson1",
      image: "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=400&q=80", // صورة تعبر عن التجمع البشري والنمو
      icon: (
        <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    },
    {
      id: 2,
      title: "الدرس الثاني: أسباب النمو السكاني",
      description: "تحليل معادلة الزيادة الطبيعية، وفك لغز ارتفاع المواليد بالنيجر وانخفاض الوفيات العام للقارة.",
      time: "15 دقيقة",
      path: "/unit1/lesson2",
      image: "https://images.unsplash.com/photo-1502086223501-7ea6ecd79368?auto=format&fit=crop&w=400&q=80", // صورة تعبر عن العائلة والأطفال والنمو
      icon: (
        <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      id: 3,
      title: "الدرس الثالث: الهجرة غير الشرعية",
      description: "تتبع مسارات الهجرة الخارجية الوافدة لجنوب أفريقيا وتحليل ظاهرة الانتقال السري غير القانوني.",
      time: "12 دقيقة",
      path: "/unit1/lesson3",
      image: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=400&q=80", // صورة تعبر عن السفر والهجرة والمسارات
      icon: (
        <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h2a2.5 2.5 0 002.5-2.5V6.236M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <div className="relative min-h-screen bg-slate-50/60 py-12 selection:bg-blue-100" dir="rtl">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 space-y-8">
        
        <Link href="/units" className="group inline-flex items-center gap-2 text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors">
          <span className="transform group-hover:translate-x-1 transition-transform">→</span> لوحة التحكم الرئيسية
        </Link>

        <header className="relative overflow-hidden bg-linear-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-8 md:p-10 text-white shadow-xl">
          <div className="absolute top-0 left-0 translate-x-[-20%] translate-y-[-20%] w-72 h-72 bg-blue-500/20 rounded-full blur-2xl pointer-events-none" />
          <div className="relative z-10 space-y-3">
            <span className="inline-flex items-center px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-bold border border-white/10">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-300 ml-1.5 animate-pulse" />
              المقرر الديموغرافي الحالي
            </span>
            <h1 className="text-3xl md:text-5xl font-black tracking-tight">الوحدة الأولى: نمو وتوزيع سكان أفريقيا</h1>
            <p className="text-blue-100 text-xs md:text-sm max-w-2xl font-medium leading-relaxed">
              مرحباً بكِ في وحدة المؤشرات الديموغرافية والنمو السكاني. يرجى اختيار أحد الدروس التفاعلية للبدء.
            </p>
          </div>
        </header>

        <div className="space-y-4">
          <h2 className="text-lg font-black text-slate-900 pr-1">المحاضرات المتاحة بالوحدة</h2>
          {lessons.map((lesson) => (
            <Link 
              href={lesson.path} 
              key={lesson.id}
              className="group relative block bg-white rounded-2xl border border-slate-200/70 shadow-xs hover:shadow-xl hover:border-blue-500/30 transition-all duration-300 overflow-hidden"
            >
              <div className="flex flex-col md:flex-row items-stretch">
                {/* الجزء الخاص بالصورة */}
                <div className="relative w-full md:w-48 h-32 md:h-auto overflow-hidden bg-slate-100 shrink-0">
                  <img src={lesson.image} alt={lesson.title} className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md p-1.5 rounded-xl shadow-xs">
                    {lesson.icon}
                  </div>
                </div>

                {/* جزء النصوص والمعلومات */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1">
                    <h3 className="font-black text-slate-900 group-hover:text-blue-600 transition-colors text-base md:text-lg">
                      {lesson.title}
                    </h3>
                    <p className="text-slate-500 text-xs md:text-sm font-medium leading-relaxed">
                      {lesson.description}
                    </p>
                  </div>
                  <div className="flex justify-between items-center pt-2 border-t border-slate-50">
                    <span className="text-xs bg-slate-50 border border-slate-100 text-slate-400 font-bold px-2 py-1 rounded-md">{lesson.time}</span>
                    <span className="text-sm font-bold text-blue-600 flex items-center gap-1 group-hover:-translate-x-1 transition-transform">
                      ابدأ الدراسة ←
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="pt-2">
          <Link href="/exam?unit=1" className="block w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white font-black p-5 rounded-2xl transition-all duration-300 shadow-md hover:shadow-indigo-500/20 transform hover:-translate-y-0.5">
            📝 خوض الاختبار التقييمي الشامل للوحدة الأولى
          </Link>
        </div>

      </div>
    </div>
  );
}