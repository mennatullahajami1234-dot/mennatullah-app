'use client';

import { useState } from 'react';
import Link from 'next/link';

// بيانات الأسئلة الـ 30 كاملة ومقسمة بدقة على 3 وحدات (10 أسئلة لكل وحدة) بناءً على منهج الجغرافيا
const examData = {
  unit1: {
    id: "unit1",
    badge: "📍 المجلد الأول",
    title: "الوحدة الأولى: نمو سكان قارة أفريقيا وتطورهم",
    questions: [
      {
        id: 1,
        question: "کم تبلغ النسبة التقريبية التي يمثلها سكان قارة أفريقيا من إجمالي سكان العالم وفقاً لتقديرات عام 2023م؟",
        options: ["خُمس سكان العالم", "ثلث سكان العالم", "ربع سكان العالم", "نصف سكان العالم"],
        correctIndex: 0,
        hint: "فكر في النسبة الناتجة عن قسمة 1.5 مليار نسمة على إجمالي سكان الأرض (حوالي 8 مليارات).",
        rationale: "بلغ عدد سكان أفريقيا نحو 1.5 مليار نسمة عام 2023م، وهو ما يعادل تقريباً 20% أو خُمس التعداد السكاني العالمي."
      },
      {
        id: 2,
        question: "إذا استمرت وتيرة النمو الديموغرافي الحالي، فما هو الرقم المتوقع لعدد سكان القارة بحلول عام 2050م؟",
        options: ["1.8 مليار نسمة", "2.4 مليار نسمة", "3.5 مليار نسمة", "1.5 مليار نسمة"],
        correctIndex: 1,
        hint: "الزيادة المتوقعة خلال الـ 25 سنة القادمة ستضيف ما يقارب 900 مليون نسمة للتعداد الحالي.",
        rationale: "تشير الإحصاءات الديموغرافية المتوقعة لعام 2050م أن القارة ستشهد قفزة كبرى لتصل إلى نحو 2.4 مليار نسمة."
      },
      {
        id: 3,
        question: "ما هو الترتيب الصحيح لقارة أفريقيا من حيث التعداد السكاني على المستوى العالمي بين القارات؟",
        options: ["المرتبة الأولى", "المرتبة الثانية", "المرتبة الثالثة", "المرتبة الرابعة"],
        correctIndex: 1,
        hint: "تأتي القارة السمراء مباشرة بعد القارة الكبرى التي تضم دولاً مليارية مثل الصين والهند.",
        rationale: "تأتي أفريقيا مباشرة في المرتبة الثانية عالمياً بعد قارة آسيا من حيث التكتل البشري."
      },
      {
        id: 4,
        question: "أي من الدول الأفريقية التالية تتربع في المركز الأول كأكبر دولة من حيث عدد السكان وفق تقديرات 2023م؟",
        options: ["مصر", "إثيوبيا", "نيجيريا", "جنوب أفريقيا"],
        correctIndex: 2,
        hint: "تقع هذه الدولة في غرب قارة أفريقيا وتطل على خليج غينيا.",
        rationale: "تعتبر نيجيريا الدولة الأكبر سكاناً في قارة أفريقيا بأكملها وتأتي في المرتبة الأولى ديموغرافياً."
      },
      {
        id: 5,
        question: "وفقاً للترتيب الديموغرافي التنازلي لأكبر ثلاث دول أفريقية سكاناً، أي مما يلي يمثل الترتيب الصحيح؟",
        options: ["مصر، نيجيريا، إثيوبيا", "نيجيريا، إثيوبيا، مصر", "إثيوبيا، مصر، نيجيريا", "نيجيريا، مصر، إثيوبيا"],
        correctIndex: 1,
        hint: "تذكر أن الدولة الغربية هي الأولى، ودولة المرتفعات الشرقية هي الثانية، ودولة المصب الشمالية هي الثالثة.",
        rationale: "الترتيب المعتمد لعام 2023م هو نيجيريا أولاً، تليها إثيوبيا ثانياً، ثم جمهورية مصر العربية في المركز الثالث."
      },
      {
        id: 6,
        question: "ما هي المعادلة الديموغرافية الصحيحة والأساسية التي تعتمد عليها الدول لحساب 'الزيادة الطبيعية' لسكّانها؟",
        options: ["معدل المواليد + معدل الوفيات", "معدل المواليد - معدل الوفيات", "عدد المهاجرين الوافدين - المغادرين", "معدل المواليد × معدل الوفيات"],
        correctIndex: 1,
        hint: "الزيادة تعني كم فرداً جديداً بقي حياً في المجتمع بعد استبعاد المتوفين.",
        rationale: "الزيادة الطبيعية تُحسب جغرافياً بطرح معدل الوفيات من معدل المواليد لمعرفة الفارق الصافي بدون حساب الهجرة."
      },
      {
        id: 7,
        question: "تعتبر قارة أفريقيا أعلى قارات العالم في معدلات المواليد، فما هي الدولة التي سجلت أعلى معدل مواليد في القارة وعالمياً؟",
        options: ["النيجر", "نيجيريا", "مصر", "تشاد"],
        correctIndex: 0,
        hint: "دولة حبيسة في غرب أفريقيا، اسمها قريب جداً من اسم جارتها المليارية نيجيريا.",
        rationale: "تعتبر دولة النيجر هي الأعلى عالمياً وأفريقياً في معدلات الخصوبة والمواليد نتيجة لظروف اجتماعية وثقافية سائدة."
      },
      {
        id: 8,
        question: "تعاني دول مثل نيجيريا، تشاد، وليسوتو من ارتفاع وفيات الأطفال بسبب انتشار أي من الأمراض المتوطنة التالية؟",
        options: ["الملاريا", "الأنفلونزا الموسمية", "السكري", "كورونا"],
        correctIndex: 0,
        hint: "مرض ينتقل بشكل أساسي عبر لدغات البعوض وينتشر في البيئات الحارة والرطبة.",
        rationale: "مرض الملاريا لا يزال يشكل تهديداً بيئياً وصحياً خطيراً في النطاقات المدارية بأفريقيا ويتسبب في رفع نسب الوفيات."
      },
      {
        id: 9,
        question: "أي من الدول الأفريقية التالية تمثل تياراً رئيسياً جاذباً ومستقطباً للهجرات الوافدة (الزيادة غير الطبيعية) للعمالة داخل القارة؟",
        options: ["الصومال", "جمهورية جنوب أفريقيا", "النيجر", "ليسوتو"],
        correctIndex: 1,
        hint: "دولة تقع في أقصى جنوب القارة وتتميز بقوة اقتصادها وصناعاتها التعدينية.",
        rationale: "تعتبر جنوب أفريقيا واجهة اقتصادية وتنموية متطورة بالقارة، مما يجعلها الميزان الأكبر في استقطاب العمالة الأفريقية."
      },
      {
        id: 10,
        question: "ما هو المفهوم الأكاديمي لحركة السكان التي تتم عبر الحدود الدولية دون الحصول على تأشيرات أو وثائق إقامة رسمية؟",
        options: ["الهجرة الداخلية", "الهجرة غير الشرعية (غير النظامية)", "السياحة الدولية", "النزوح القسري الكارثي"],
        correctIndex: 1,
        hint: "نوع من الهجرة الخارجية يعرض أصحابه للمساءلة القانونية ومخاطر عبور البحار بطرق غير آمنة.",
        rationale: "تعرف الهجرة غير الشرعية بأنها انتقال الأفراد عبر الحدود بطرق تخالف القوانين الدستورية للدول ودون وثائق رسمية."
      }
    ]
  },
  unit2: {
    id: "unit2",
    badge: "🌍 الخريطة الديموغرافية",
    title: "الوحدة الثانية: توزيع السكان في قارة أفريقيا وأقاليم الكثافة",
    questions: [
      {
        id: 11,
        question: "لماذا يتركز السكان بكثافة مرتفعة جداً في منطقة وادي النيل ودلتاه بجمهورية مصر العربية؟",
        options: ["بسبب اعتدال المناخ الجبلي المرتفع", "لوفرة المياه العذبة والتربة الخصبة الصالحة للزراعة", "لانعدام الأنشطة الاقتصادية بها", "بسبب اتساع النطاق الصحراوي الرملي بها"],
        correctIndex: 1,
        hint: "فكر في الركيزة الأساسية للحياة والاستقرار المرتبطة بالزراعة وجريان النهر.",
        rationale: "التربة الفيضية الخصبة المكونة من طمي النيل والتدفق المستمر للمياه العذبة هما العاملان الأساسيان لقيام الاستقرار البشري الكثيف بمصر."
      },
      {
        id: 12,
        question: "أي من المناطق السودانية التالية تقع ضمن نطاق الكثافة السكانية المرتفعة نتيجة جريان الروافد المائية الأساسية بها؟",
        options: ["إقليم دارفور الصحراوي", "منطقة النيل الأزرق", "صحراء النوبة", "جبال البحر الأحمر"],
        correctIndex: 1,
        hint: "يرتبط هذا النطاق بالرافد الرئيسي الذي يأتي من هضبة الحبشة ويلتقي بالنيل الأبيض في الخرطوم.",
        rationale: "تعد منطقة النيل الأزرق في السودان من أقاليم الكثافة المرتفعة لتوفر المياه العذبة والأراضي الزراعية الخصبة المعتمدة على النهر."
      },
      {
        id: 13,
        question: "ما هو السبب الجغرافي وراء تصنيف هضبة الحبشة (إثيوبيا) وهضبة البحيرات الاستوائية ضمن مناطق الكثافة السكانية 'المتوسطة' رغم وعورة تضاريسهما？",
        options: ["بسبب شدة البرودة وتساقط الثلوج", "بسبب اعتدال المناخ والحرارة نتيجة عامل الارتفاع", "لانتشار الغابات الكثيفة المغلقة بها", "بسبب الجفاف التام وانعدام الأمطار"],
        correctIndex: 1,
        hint: "قاعدة جغرافية مشهورة: كلما ارتفعنا عن مستوى سطح البحر، تنخفض درجة الحرارة.",
        rationale: "في المناطق المدارية والاستوائية الحارة، يساهم ارتفاع السطح (الهضاب والجبال) في تلطيف واعتدال درجات الحرارة، مما يجذب السكان."
      },
      {
        id: 14,
        question: "أي من الأنشطة الاقتصادية التالية يفسر وجود كثافة سكانية 'متوسطة' في بعض السواحل والمناطق المتفرقة والداخلية من قارة أفريقيا؟",
        options: ["الرعي البدائي التقليدي", "مناطق استخراج المعادن والطاقة الأحفورية", "جمع الثمار من الغابات الاستوائية", "الصيد البحري العشوائي"],
        correctIndex: 1,
        hint: "يرتبط هذا الخيار بالثروات الباطنية المستخرجة من باطن الأرض والتي توفر فرص عمل ممتازة.",
        rationale: "تعدين الذهب والماس واستخراج النفط يخلق بؤر جذب عمرانية وفرص عمل ممتازة، مما يرفع الكثافة في تلك المناطق إلى مستويات متوسطة."
      },
      {
        id: 15,
        question: "ينتشر السكان بكثافة 'منخفضة' في أقاليم حشائش السافانا والإستبس بأفريقيا. ما هي الحرفة الاقتصادية السائدة هناك؟",
        options: ["الصناعات الثقيلة والتحويلية", "حرف الرعي والزراعة المطرية المحدودة", "التجارة الدولية العابرة للقارات", "السياحة الفاخرة لمنتجعات الشواطئ"],
        correctIndex: 1,
        hint: "بيئة طبيعية غنية بالأعشاب والمراعي الطبيعية المفتوحة، وهي الأنسب لتربية الماشية.",
        rationale: "طبيعة بيئة الحشائش تدعم نشاط تربية الماشية والرعي والزراعة البدائية، وهي حرف تتطلب مساحات واسعة وتتميز بكثافة منخفضة."
      },
      {
        id: 16,
        question: "تعتبر 'الصحراء الكبرى' في شمال أفريقيا مثالاً تقليدياً بارزاً لأي من مستويات الكثافة السكانية التالية؟",
        options: ["كثافة سكانية مرتفعة", "كثافة سكانية متوسطة", "كثافة سكانية نادرة (أو شبه منعدمة)", "كثافة سكانية متوازنة"],
        correctIndex: 2,
        hint: "فكر في بيئة شاسعة جداً يغطيها الرمل وتخلو من الأنهار العذبة الجارية.",
        rationale: "بسبب القسوة المناخية والجفاف الشديد وانعدام الأمطار والمياه السطحية، تصنف الصحراء الكبرى بيئياً كمنطقة نادرة السكان."
      },
      {
        id: 17,
        question: "لماذا تندرج مناطق الغابات الاستوائية الكثيفة ومناطق المستنقعات الوعرة في أفريقيا ضمن نطاق الكثافة السكانية 'النادرة'؟",
        options: ["بسبب شدة جفاف التربة وتحولها لكثبان رملية", "بسبب وعورة البيئة الطبيعية، صعوبة الحركة، وانتشار الأمراض", "بسبب خلوها تماماً من أي غطاء نباتي أو شجري", "لانخفاض مستويات الرطوبة والحرارة بها"],
        correctIndex: 1,
        hint: "فكر في الغابات المغلقة كحوض الكونغو حيث تتشابك الأشجار وتكثر الحشرات الناقلة للأمراض.",
        rationale: "تشابك أشجار الغابات الاستوائية، ووجود المستنقعات، والحرارة والرطوبة العالية تخلق بيئة خصبة للأمراض وتصعّب الاستقرار البشري."
      },
      {
        id: 18,
        question: "أي من العوامل الجغرافية التالية يعتبر هو 'المتحكم والموجه الأساسي والدائم' لخريطة توزيع السكان في القارة الأفريقية؟",
        options: ["الحدود السياسية المصطنعة بين الدول", "توفر مصادر المياه العذبة وجودة التربة الخصبة", "المساحة الإجمالية للدولة", "وجود المطارات والموانئ الجوية الحديثة"],
        correctIndex: 1,
        hint: "ابحث عن التفسير الطبيعي والبيئي الأهم الذي يجعل استمرار حياة الإنسان ممكناً.",
        rationale: "الماء هو عصب الحياة، وترتبط خريطة توزيع السكان طردياً بأماكن توفر المياه العذبة (أنهار، أمطار، واحات) والتربة الصالحة للزراعة."
      },
      {
        id: 19,
        question: "ماذا يحدث للكثافة السكانية كلما تحركنا باتجاه النطاقات الساحلية الشمالية الغربية والسواحل الجنوبية الشرقية لقارة أفريقيا؟",
        options: ["تنعدم تماماً وتصبح نادرة", "ترتفع الكثافة السكانية وتصبح مناطق تركز بشري", "تنخفض وتتحول إلى مناطق رعوية بدائية فقط", "تتذبذب بشكل عشوائي دون أي تفسير جغرافي"],
        correctIndex: 1,
        hint: "البحر يلعب دوراً هاماً في تلطيف المناخ وتوفير فرص الصيد والتجارة الدولية.",
        rationale: "تتميز هذه السواحل باعتدال مناخها (مثل مناخ البحر المتوسط في الشمال الغربي) وتوفر الأمطار، مما يجعلها مناطق ذات كثافة مرتفعة."
      },
      {
        id: 20,
        question: "أي مما يلي يصف بدقة التوزيع العام والانتشار السكاني على خريطة قارة أفريقيا؟",
        options: ["ينتشر السكان بشكل متساوٍ وعادل تماماً بين جميع الأقاليم", "يتسم التوزيع الجغرافي بالتباين الشديد وعدم التجانس بين مناطق القارة", "يتركز جميع سكان القارة في الجزء الجنوبي فقط دون بقية الأجزاء", "يخلو شمال القارة تماماً من السكان لسيادة البيئة الجافة"],
        correctIndex: 1,
        hint: "فكر في الفارق الشاسع بين خريطة وادي النيل المزدحمة وخريطة الصحراء الكبرى الفارغة.",
        rationale: "يتأثر التوزيع بعوامل طبيعية متباينة للغاية، مما يفرز خريطة سكانية متباينة وغير متجانسة بين واحات مزدحمة وصحاري مقفرة."
      }
    ]
  },
  unit3: {
    id: "unit3",
    badge: "💡 الحلول والاستراتيجيات",
    title: "الوحدة الثالثة: المشكلة السكانية في قارة أفريقيا وجهود حلها",
    questions: [
      {
        id: 21,
        question: "تعاني قارة أفريقيا بشكل عام من 'مشكلة سكانية' حادة. ما هو السبب والجذر الاقتصادي المفصلي الكامن وراء هذه الأزمة؟",
        options: ["زيادة عدد السكان بشكل لا يتناسب مع معدلات النمو الاقتصادي والإنتاج", "انخفاض التعداد البشري الإجمالي للقارة وخلوها من الأيدي العاملة", "نجاح القارة في تحقيق الاكتفاء الذاتي والتوازن التام", "تركيز الدول كلياً على الأنشطة الصناعية المتطورة وإهمال البشر"],
        correctIndex: 0,
        hint: "فكر في الفجوة والسباق المستمر بين زيادة الأفواه التي تحتاج لغذاء وبين قدرة الدولة على التنمية والإنتاج.",
        rationale: "المشكلة السكانية تنشأ من حدوث فجوة وتفوق لسرعة النمو البشري الهائل على وتيرة وخطط التنمية والإنتاج الاقتصادي."
      },
      {
        id: 22,
        question: "يؤدي ارتفاع معدل المواليد في أفريقيا إلى تضخم شريحة ديموغرافية معينة تمثل عبئاً ثقيلاً يسمى 'عبء الإعالة'. ما هي هذه الشريحة؟",
        options: ["فئة الشباب والبالغين من منتجي الصناعة", "فئة صغار السن والأطفال", "فئة الخبراء والعلماء والمخططين الاستراتيجيين", "فئة المهاجرين الأجانب الوافدين من قارة أوروبا"],
        correctIndex: 1,
        hint: "مجموعة من السكان تقل أعمارهم عن 15 عاماً، يعتمدون كلياً على أولياء أمورهم والدولة.",
        rationale: "الأطفال وصغار السن فئة غير منتجة وتحتاج لتوفير احتياجات أساسية هائلة (غذاء، تعليم، صحة) دون تقديم عائد إنتاجي حالي."
      },
      {
        id: 23,
        question: "من مظاهر المشكلة السكانية في بعض الدول الأفريقية وجود أزمة في 'التوزيع الجغرافي للسكان'. ما الذي يعنيه ذلك ديموغرافياً؟",
        options: ["هجرة جميع سكان الريف إلى الدول الأوروبية مباشرة", "سوء توزيع السكان بالتكدس الشديد في مدن وعواصم ضيقة مع خلو مساحات شاسعة", "توزيع السكان بالتساوي الرياضي الدقيق بين الصحراء والمدن", "انتقال سكان العواصم للعيش الدائم في الغابات الاستوائية الوعرة"],
        correctIndex: 1,
        hint: "تذكر ظاهرة الازدحام المروري والضغط على شبكات الخدمات في العواصم المكتظة.",
        rationale: "سوء التوزيع يعني تباين الضغط البشري حيث تتكدس الملايين عشوائياً في حيز مدني ضيق ومحدود، بينما تترك مساحات واعدة فارغة."
      },
      {
        id: 24,
        question: "تتطلب فئة صغار السن المتضخمة في أفريقيا من الحكومات تخصيص ميزانيات هائلة لتوفير احتياجات أساسية ملحة، أي مما يلي يمثل هذه الاحتياجات؟",
        options: ["صناعات الطيران والأسلحة الثقيلة", "الغذاء، المياه، الخدمات الصحية والتعليمية", "توسيع الموانئ البترولية لتصدر الخام", "تأشيرات سياحية مجانية لزيارة قارات العالم"],
        correctIndex: 1,
        hint: "فكر في المتمتطلبات اليومية الأساسية لتربية الأطفال والطلاب وتأمين نموهم الصحي.",
        rationale: "الأطفال يحتاجون بشكل فوري وأساسي للغذاء، والمياه النظيفة، والتطعيمات الطبية، بالإضافة لفتح مدارس وفصول تعليمية جديدة."
      },
      {
        id: 25,
        question: "تضع بعض الدول الأفريقية استراتيجيات وخططاً وطنية لحل المشكلة السكانية من خلال خفض معدلات المواليد. ما هي الوسيلة المتبعة لتحقيق ذلك؟",
        options: ["تشجيع كثرة الإنجاب وتقديم حوافز مالية للمقربين", "تطبيق حملات إرشادية وتوعوية مجتمعية واسعة لتنظيم الأسرة", "فرض غرامات مالية على العائلات التي تنجب طفلاً واحداً", "إلغاء جميع المدارس والمراكز الطبية الخاصة بالأطفال"],
        correctIndex: 1,
        hint: "عملية تركز على نشر الوعي الصحي والثقافي لتبني فكرة مباعدة الفترات بين الإنجاب.",
        rationale: "نشر الوعي بين الأزواج حول أهمية تنظيم الأسرة ومزايا ورعاية الأسرة الصغيرة يسهم بشكل فعال في خفض معدلات المواليد."
      },
      {
        id: 26,
        question: "لجأت الحكومات الأفريقية إلى سن وتشريع قوانين صارمة لرفع السن القانوني للزواج. ما هي الظاهرة التي تهدف هذه القوانين للقضاء عليها؟",
        options: ["ظاهرة الهجرة الخارجية للشباب والعلماء", "ظاهرة الزواج المبكر للفتيات (دون السن القانوني)", "ظاهرة عمل المرأة في المصانع الثقيلة", "ظاهرة التعليم الجامعي والأكاديمي الإلزامي"],
        correctIndex: 1,
        hint: "عادات قديمة في بعض المجتمعات الريفية تزوج الفتيات الصغيرات في سن الطفولة، مما يطيل فترة الإنجاب.",
        rationale: "الزواج المبكر يطيل فترة الخصوبة والإنجاب للمرأة، وحظره قانونياً يحمي الفتيات صحياً ويساهم في كبح جماح الزيادة السكانية."
      },
      {
        id: 27,
        question: "يعتبر 'دعم وتمكين المرأة مجتمعياً' محوراً استراتيجياً هاماً لحل الأزمة السكانية بأفريقيا. كيف يؤثر ذلك إيجابياً؟",
        options: ["بزيادة تفرغ المرأة التام للإنجاب المتتابع والمستمر", "من خلال فتح مجالات التعليم والتوظيف للعمل، مما يرفع الوعي ويغير الأولويات", "بمنع المرأة تماماً من مغادرة منزلها أو المشاركة في المجتمع", "عن طريق إلغاء حقوقها الدستورية والقانونية في الملكية والعمل"],
        correctIndex: 1,
        hint: "فكر كيف يتغير تفكير وأولويات المرأة المتعلمة والموظفة التي تمتلك طموحاً مهنياً.",
        rationale: "انخراط المرأة في التعليم العالي وميادين العمل يرفع من وعيها الثقافي، ويجعل خيار تنظيم الأسرة سلوكاً طبيعياً وعقلانياً لها."
      },
      {
        id: 28,
        question: "كيف تساهم المشروعات الاقتصادية والاستثمارية الكبرى التي تشيدها الدول الأفريقية بجذب رؤوس الأموال الخارجية في علاج المشكلة السكانية؟",
        options: ["بزيادة مستويات الفقر والعطالة بين أفراد المجتمع", "عن طريق استيعاب الأيدي العاملة، خلق فرص عمل، وزيادة الإنتاج لسد الحاجات", "بطرد جميع المستثمرين المحليين ونقل الأموال للخارج", "بإلغاء الأنشطة الزراعية تماماً وتحويل الأراضي لصحاري قاحلة"],
        correctIndex: 1,
        hint: "المشروع الكبير كالمصنع أو المزرعة النموذجية يحتاج إلى مئات الموظفين والعمال ويحرك عجلة الاقتصاد.",
        rationale: "بناء المصانع والمشاريع الزراعية الحديثة يرفع من معدلات النمو الاقتصادي، مما يساهم في ملاحقة وتغطية احتياجات الزيادة السكانية."
      },
      {
        id: 29,
        question: "ما هو الهدف التنموي والديموغرافي الأساسي وراء توجه الحكومات الأفريقية لبناء جيل حديث من 'المدن الجديدة والتوسع العمراني'؟",
        options: ["إجبار جميع سكان الريف على ترك حرفة الزراعة والنزوح الإجباري", "إعادة هندسة التوزيع الجغرافي السكاني بعدالة، وفك التكدس عن العواصم القديمة المزدحمة", "زيادة التركيز البشري المليوني داخل العواصم الحالية المزدحمة أصلاً", "تحويل المدن والمجتمعات الحضرية إلى مناطق مخصصة للرعي البدائي فقط"],
        correctIndex: 1,
        hint: "فكر في فكرة توزيع الثقل المزدحم وتفريغ العشوائيات وبناء أحياء منظمة في مناطق جديدة.",
        rationale: "تساهم المدن الجديدة في سحب تيار السكّان نحو مناطق جديدة واسعة ومجهزة، مما يخفف العبء والضغط عن البنية التحتية للمدن القديمة."
      },
      {
        id: 30,
        question: "تتكامل المبادرات ومحاور العمل المتخذة من قبل الحكومات الأفريقية لتصب في النهاية نحو تحقيق أي من الأهداف الاستراتيجية الشاملة التالية؟",
        options: ["تحقيق التنمية المستدامة وتحسين جودة حياة المواطن الأفريقي ومستوى معيشته", "عزل قارة أفريقيا بالكامل عن حركة التجارة والاقتصاد العالمي", "الوصول بالتعداد السكاني للقارة إلى الصفر وانعدام البشر تماماً", "إلغاء القوانين والدساتير وإطلاق العنان للعشوائية العمرانية"],
        correctIndex: 0,
        hint: "رؤية عالمية كبرى تهدف لحفظ حقوق الأجيال الحالية والقادمة في الموارد والعيش بسلام ورفاهية.",
        rationale: "الهدف النهائي لكل خطط ضبط النمو السكاني وتوسيع الاقتصاد هو إيجاد توازن حقيقي يضمن حياة كريمة وتعليم راقٍ وصحة مستدامة."
      }
    ]
  }
};

export default function ExamPage() {
  const [activeUnit, setActiveUnit] = useState('unit1');
  const [answers, setAnswers] = useState({});
  const [showHints, setShowHints] = useState({});
  const [submittedUnits, setSubmittedUnits] = useState({});
  const [unitScores, setUnitScores] = useState({});

  const currentUnitData = examData[activeUnit];
  const currentQuestions = currentUnitData.questions;

  // معرفة كم سؤال تم حله في الوحدة النشطة حالياً
  const solvedInCurrentUnit = currentQuestions.filter(q => answers[q.id] !== undefined).length;
  const progressPercentage = (solvedInCurrentUnit / currentQuestions.length) * 100;

  const handleOptionSelect = (questionId, optionIndex) => {
    if (submittedUnits[activeUnit]) return; // تم القفل والتسليم لهذه الوحدة
    setAnswers({
      ...answers,
      [questionId]: optionIndex
    });
  };

  const toggleHint = (questionId) => {
    setShowHints({
      ...showHints,
      [questionId]: !showHints[questionId]
    });
  };

  // تسليم واحتساب نتيجة الوحدة الحالية بشكل منفصل وتفاعلي
  const handleSubmitUnit = () => {
    let currentUnitScore = 0;
    currentQuestions.forEach((q) => {
      if (answers[q.id] === q.correctIndex) {
        currentUnitScore += 1;
      }
    });

    setUnitScores({
      ...unitScores,
      [activeUnit]: currentUnitScore
    });

    setSubmittedUnits({
      ...submittedUnits,
      [activeUnit]: true
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetUnit = () => {
    const updatedAnswers = { ...answers };
    currentQuestions.forEach(q => {
      delete updatedAnswers[q.id];
    });

    setAnswers(updatedAnswers);
    
    setSubmittedUnits({
      ...submittedUnits,
      [activeUnit]: false
    });
    
    const updatedScores = { ...unitScores };
    delete updatedScores[activeUnit];
    setUnitScores(updatedScores);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-blue-50/20 to-slate-100/70 text-slate-800 py-10 selection:bg-blue-100 selection:text-blue-900" dir="rtl">
      <div className="max-w-4xl mx-auto px-4 space-y-6">
        
        {/* الترويسة العليا للمنصة التعليمية (ملك) */}
        <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
          <div>
            <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors mb-1">
              <span>→</span> لوحة التحكم الرئيسية
            </Link>
            <h1 className="text-xl font-black text-slate-900">🏆 بنك الاختبارات المتنقل والتفاعلي</h1>
            <p className="text-xs text-slate-400 font-semibold mt-0.5">منصة ملك التعليمية • تصفح ذكي مستقل لكل وحدة دراسية</p>
          </div>
          <div className="bg-emerald-50 border border-emerald-200 px-3.5 py-2 rounded-xl text-center shadow-3xs shrink-0">
            <span className="block text-[10px] font-bold text-emerald-600">إجمالي الوحدات المجتازة</span>
            <span className="text-sm font-black text-emerald-800">
              {Object.keys(unitScores).length} من 3
            </span>
          </div>
        </header>

        {/* أزرار التبويبات التفاعلية الفاخرة */}
        <nav className="grid grid-cols-3 gap-2.5 bg-slate-200/50 p-2 rounded-2xl border border-slate-300/30 shadow-sm">
          {Object.keys(examData).map((unitKey) => {
            const isSelected = activeUnit === unitKey;
            const isUnitDone = submittedUnits[unitKey];
            
            // حساب عدد الأسئلة المحلولة في هذه الوحدة لإظهارها كـ badge صغير فوق التبويب
            const countSolved = examData[unitKey].questions.filter(q => answers[q.id] !== undefined).length;

            return (
              <button
                key={unitKey}
                onClick={() => setActiveUnit(unitKey)}
                className={`relative py-4 px-2 rounded-xl text-center transition-all duration-300 cursor-pointer flex flex-col items-center justify-center gap-1 ${
                  isSelected 
                    ? 'bg-white text-blue-600 shadow-md scale-102 border border-slate-100' 
                    : 'text-slate-600 hover:bg-white/40 hover:text-slate-900'
                }`}
              >
                <span className="text-[10px] font-bold tracking-tight opacity-70">
                  {unitKey === 'unit1' ? 'الأولى' : unitKey === 'unit2' ? 'الثانية' : 'الثالثة'}
                </span>
                <span className="text-xs font-black truncate max-w-full">
                  {unitKey === 'unit1' ? 'النمو والتطور' : unitKey === 'unit2' ? 'أقاليم الكثافة' : 'المشكلة والحلول'}
                </span>

                {/* العلامات التفاعلية الصغيرة على التبويبات */}
                {isUnitDone ? (
                  <span className="absolute top-1 left-1.5 text-xs">✅</span>
                ) : countSolved > 0 ? (
                  <span className="absolute top-1 left-2 bg-blue-100 text-blue-700 text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                    {countSolved}
                  </span>
                ) : null}
              </button>
            );
          })}
        </nav>

        {/* لوحة التقدم التفاعلي للوحدة الحالية المستعرضة */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-2">
          <div className="flex justify-between items-center text-xs font-bold">
            <span className="text-slate-700">{currentUnitData.badge} {currentUnitData.title}</span>
            <span className="text-blue-600 font-black">{solvedInCurrentUnit} / 10 أسئلة تم حلها</span>
          </div>
          {/* شريط التقدم الفعلي */}
          <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden border border-slate-200/50">
            <div 
              className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* لوحة إعلان نتيجة الوحدة المحددة فور الضغط على تسليم */}
        {submittedUnits[activeUnit] && (
          <div className="bg-gradient-to-r from-emerald-500/5 to-teal-500/5 border-2 border-emerald-400 p-6 rounded-2xl text-center shadow-xs relative overflow-hidden animate-scale-up">
            <h2 className="text-lg md:text-xl font-black text-slate-900">🎉 رائع! تم رصد وتصحيح هذه الوحدة بنجاح</h2>
            <div className="my-3 flex items-center justify-center gap-1.5">
              <span className="text-4xl font-black text-emerald-600">{unitScores[activeUnit]}</span>
              <span className="text-lg font-bold text-slate-400"> / 10 إجابات صحيحة</span>
            </div>
            <button 
              onClick={handleResetUnit}
              className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-extrabold text-xs px-5 py-2 rounded-lg transition-all shadow-2xs cursor-pointer"
            >
              🔄 إعادة محاولة أسئلة هذه الوحدة فقط
            </button>
          </div>
        )}

        {/* قائمة الأسئلة الخاصة بالوحدة المختارة فقط */}
        <main className="space-y-5">
          {currentQuestions.map((q) => {
            const isAnswered = answers[q.id] !== undefined;
            const selectedOption = answers[q.id];
            const isUnitSubmitted = submittedUnits[activeUnit];

            let cardStyle = "bg-white border-slate-200 shadow-xs";
            if (isUnitSubmitted) {
              cardStyle = selectedOption === q.correctIndex 
                ? 'border-emerald-300 bg-emerald-50/10' 
                : 'border-rose-300 bg-rose-50/10';
            } else if (isAnswered) {
              cardStyle = 'border-blue-200 bg-blue-50/5';
            }

            return (
              <div 
                key={q.id} 
                className={`p-6 md:p-7 rounded-2xl border transition-all duration-200 ${cardStyle} space-y-4 hover:shadow-xs`}
              >
                {/* منطوق السؤال وزر التلميح الذكي */}
                <div className="flex justify-between items-start gap-3">
                  <h3 className="font-black text-xs md:text-sm text-slate-900 leading-relaxed flex items-start">
                    <span className="inline-flex items-center justify-center w-5.5 h-5.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-black ml-2 shrink-0 border border-slate-200/60">
                      {q.id}
                    </span>
                    {q.question}
                  </h3>
                  
                  {!isUnitSubmitted && (
                    <button 
                      onClick={() => toggleHint(q.id)}
                      className="text-[11px] font-black text-amber-700 hover:text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200 transition-colors shrink-0 cursor-pointer shadow-3xs"
                    >
                      {showHints[q.id] ? 'إخفاء' : '💡 تلميح'}
                    </button>
                  )}
                </div>

                {/* صندوق التلميح */}
                {showHints[q.id] && !isUnitSubmitted && (
                  <div className="p-3 bg-amber-50/60 border border-amber-200/50 rounded-xl text-[11px] text-amber-900 leading-relaxed font-medium animate-fade-in">
                    {q.hint}
                  </div>
                )}

                {/* كروت خيارات الإجابة التفاعلية */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((option, optIndex) => {
                    const isSelected = selectedOption === optIndex;
                    const isCorrectOpt = q.correctIndex === optIndex;

                    let btnStyle = "bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100/60 hover:border-slate-200/80";
                    
                    if (!isUnitSubmitted && isSelected) {
                      btnStyle = "bg-blue-600 border-blue-600 text-white shadow-md font-bold scale-101";
                    } else if (isUnitSubmitted) {
                      if (isCorrectOpt) {
                        btnStyle = "bg-emerald-600 border-emerald-600 text-white font-bold";
                      } else if (isSelected && !isCorrectOpt) {
                        btnStyle = "bg-rose-600 border-rose-600 text-white font-bold";
                      } else {
                        btnStyle = "bg-slate-50/40 border-slate-200 text-slate-400 opacity-50";
                      }
                    }

                    return (
                      <button
                        key={optIndex}
                        disabled={isUnitSubmitted}
                        onClick={() => handleOptionSelect(q.id, optIndex)}
                        className={`w-full p-3.5 rounded-xl border text-right text-xs font-semibold transition-all duration-150 cursor-pointer flex items-center justify-between shadow-3xs ${btnStyle}`}
                      >
                        <span>{option}</span>
                        {!isUnitSubmitted && (
                          <span className={`w-3.5 h-3.5 rounded-full border flex items-center justify-center shrink-0 mr-2 ${
                            isSelected ? 'border-white bg-white' : 'border-slate-300 bg-white'
                          }`}>
                            {isSelected && <span className="w-1.5 h-1.5 bg-blue-600 rounded-full" />}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* التحليل والتفسير الأكاديمي بعد التسليم */}
                {isUnitSubmitted && (
                  <div className="p-3.5 bg-slate-100/70 rounded-xl border border-slate-200/80 text-[11px] text-slate-600 leading-relaxed">
                    <strong className="text-slate-900 font-black block mb-0.5">💡 التحليل الجغرافي للحل:</strong>
                    {q.rationale}
                  </div>
                )}
              </div>
            );
          })}
        </main>

        {/* الفوتر التفاعلي للتحكم وحفظ الوحدة الدراسية الحالية */}
        <footer className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="text-[11px] text-slate-400 font-bold text-center sm:text-right">
            يمكنك تسليم هذه الوحدة الحالية بشكل منفصل ومستقل، ومن ثم الانتقال للوحدة التالية عبر الألسنة أعلاه.
          </div>
          
          {!submittedUnits[activeUnit] ? (
            <button
              onClick={handleSubmitUnit}
              disabled={solvedInCurrentUnit === 0}
              className={`font-black text-xs px-6 py-3 rounded-lg transition-all shadow-2xs w-full sm:w-auto text-center ${
                solvedInCurrentUnit > 0
                  ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer active:scale-98'
                  : 'bg-slate-100 text-slate-400 border border-slate-200 cursor-not-allowed'
              }`}
            >
              🚀 تسليم وتصحيح أسئلة هذه الوحدة
            </button>
          ) : (
            <button
              onClick={handleResetUnit}
              className="bg-slate-100 hover:bg-slate-200 border border-slate-300 text-slate-700 font-black text-xs px-6 py-3 rounded-lg transition-all w-full sm:w-auto cursor-pointer text-center"
            >
              🔄 مسح إجابات الوحدة للبدء من جديد
            </button>
          )}
        </footer>

      </div>
    </div>
  );
}