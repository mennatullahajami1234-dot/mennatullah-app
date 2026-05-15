import Link from 'next/link';

export default function UnitsDashboard() {
  const units = [
    { 
      id: 1, 
      title: "الوحدة الأولى: نمو وتوزيع سكان قارة أفريقيا", 
      description: "اكتشف تطور أعداد السكان، معادلة الزيادة الطبيعية، وتيارات الهجرة غير الشرعية.",
      status: "نشط",
      image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&w=800&q=80", 
      color: "from-blue-600 to-indigo-700",
      badgeColor: "bg-blue-500/10 text-blue-600 border-blue-200"
    },
    { 
      id: 2, 
      title: "الوحدة الثانية: توزيع السكان في قارة أفريقيا", 
      description: "تحليل جغرافي مكاني دقيق لمستويات الكثافة السكانية ومناطق التمركز والندرة.",
      status: "نشط",
      image: "https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=800&q=80", 
      color: "from-amber-500 to-orange-600",
      badgeColor: "bg-amber-500/10 text-amber-700 border-amber-200"
    },
    { 
      id: 3, 
      title: "الوحدة الثالثة: المشكلة السكانية في قارة أفريقيا", 
      description: "رصد أسباب الفجوة الاقتصادية، تضخم فئة صغار السن، وجهود الدول لحلها.",
      status: "نشط",
      image: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?auto=format&fit=crop&w=800&q=80", 
      color: "from-rose-500 to-pink-600",
      badgeColor: "bg-rose-500/10 text-rose-700 border-rose-200"
    },
  ];

  return (
    <div className="relative min-h-screen bg-slate-50/50 py-12 selection:bg-indigo-100" dir="rtl">
      
      {/* تأثير الخلفية الشبكية الجمالي لعمق التصميم الفاخر */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-size-[4rem_4rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 space-y-12">
        
        {/* رأس الصفحة والهيدر الترحيبي باسم منة */}
        <header className="text-center max-w-2xl mx-auto space-y-3">
          <span className="inline-block px-3 py-1 bg-indigo-50 border border-indigo-100 text-indigo-700 rounded-full font-bold text-xs uppercase tracking-wider">
            بوابة التميز الأكاديمي
          </span>
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tight">
            المقررات والوحدات الدراسية
          </h1>
          <p className="text-slate-500 text-sm md:text-base font-medium leading-relaxed">
            مرحباً بك في لوحة التحكم لمادة الجغرافيا. اختر الوحدة المطلوبة لتبدأ رحلة التعلّم الذكي والتفاعلي عبر <span className="text-indigo-600 font-bold">منصة مَنّة</span>.
          </p>
        </header>

        {/* شبكة عرض الوحدات بتصميم البطاقات الفاخرة */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
          {units.map((unit) => (
            <Link 
              href={`/unit${unit.id}`} 
              key={unit.id} 
              className="group relative flex flex-col justify-between bg-white rounded-3xl border border-slate-200/80 shadow-xs hover:shadow-2xl hover:border-slate-300/60 transition-all duration-300 overflow-hidden min-h-105"
            >
              
              {/* النصف العلوي: الصورة الجغرافية مع تأثير الهوفر والزوم */}
              <div className="relative w-full h-48 overflow-hidden bg-slate-100">
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/20 to-transparent z-10" />
                <img 
                  src={unit.image} 
                  alt={unit.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
                {/* شارة رقم الوحدة المرتفع */}
                <div className={`absolute top-4 right-4 z-20 w-11 h-11 rounded-xl bg-linear-to-br ${unit.color} text-white font-black text-lg flex items-center justify-center shadow-lg`}>
                  {unit.id}
                </div>
              </div>

              {/* النصف السفلي: المحتوى النصي والمعلومات الديموغرافية */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="text-lg md:text-xl font-black text-slate-900 leading-snug group-hover:text-indigo-600 transition-colors">
                    {unit.title}
                  </h3>
                  <p className="text-slate-500 text-xs md:text-sm font-medium leading-relaxed">
                    {unit.description}
                  </p>
                </div>

                {/* تذييل البطاقة: الحالة وزر التوجيه الدائري */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                  <span className={`inline-flex items-center px-3 py-1 rounded-lg text-xs font-bold border ${unit.badgeColor}`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-current ml-1.5 animate-pulse" />
                    {unit.status}
                  </span>
                  
                  <span className={`w-9 h-9 rounded-xl bg-slate-100 text-slate-700 font-bold flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transform group-hover:-translate-x-1.5 transition-all duration-300 shadow-2xs`}>
                    ←
                  </span>
                </div>
              </div>

              {/* طبقة تفاعلية رقيقة تظهر فوق الكارد بالكامل عند الهوفر */}
              <div className="absolute inset-0 border-2 border-transparent group-hover:border-indigo-500/20 rounded-3xl pointer-events-none transition-all" />
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}