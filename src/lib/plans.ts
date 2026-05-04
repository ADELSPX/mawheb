// Plan generation data - runs entirely client-side
// In future: connect to Supabase/API for AI-powered PDF analysis

export interface PlanResult {
  examType: string;
  durationWeeks: number;
  dailyPlan: DayPlan[];
  tips: string[];
  sources: string[];
}

export interface DayPlan {
  day: number;
  subject: string;
  duration: string;
  task: string;
  type: "study" | "practice" | "review" | "test";
}

export const examPlans: Record<string, PlanResult> = {
  قدرات: {
    examType: "القدرات العامة",
    durationWeeks: 8,
    dailyPlan: generateQuduratPlan(),
    tips: [
      "ابدأ بمراجعة الأساسيات في أول أسبوعين",
      "خصص آخر أسبوعين للتدريب المكثف على الوقت",
      "حل نماذج كاملة كل جمعة",
      "الكمي تأسيسه أهم من الكمي المتقدم — لا تستهين",
      "ركز على نقاط ضعفك أكثر من نقاط قوتك",
    ],
    sources: [
      "كتاب المعاصر للقدرات",
      "تجميعات ب oxford",
      "منصة إيهاب للقدرات",
      "قناة فهيم للقدرات (تيليجرام)",
    ],
  },
  تحصيلي: {
    examType: "التحصيلي العلمي",
    durationWeeks: 10,
    dailyPlan: generateTahseeliPlan(),
    tips: [
      "ركز على المواد اللي درجتك فيها أقل",
      "الفيزياء والكيمياء تحتاج فهم مو حفظ",
      "الأحياء تعتمد على الرسومات والخرائط الذهنية",
      "خصص يوم في الأسبوع لمراجعة شاملة",
      "لا تهمل الرياضيات — عليها ٢٠٪ من الاختبار",
    ],
    sources: [
      "كتاب ناصر عبدالكريم للتحصيلي",
      "تجميعات غشام",
      "منصة تمكين",
      "قناة أ. منال (أحياء)",
    ],
  },
  معرفي: {
    examType: "القدرة المعرفية",
    durationWeeks: 6,
    dailyPlan: generateMaarefiPlan(),
    tips: [
      "القدرة المعرفية تعتمد على السرعة والدقة",
      "اللفظي مهم جدًا — ركز على معاني الكلمات",
      "الكمي يحتاج تدريب يومي على الحساب الذهني",
      "حل ٢٠ سؤال متنوع يوميًا كحد أدنى",
    ],
    sources: [
      "كتاب القدرة المعرفية — سلسلة المعين",
      "تجميعات الأعوام السابقة",
      "تطبيق قياس للتدريب",
      "قناة أ. محمد المطرفي",
    ],
  },
  جامعيين: {
    examType: "قدرات جامعيين",
    durationWeeks: 8,
    dailyPlan: generateJameeieenPlan(),
    tips: [
      "الجامعيين يحتاج تركيز على الكمي أكثر",
      "التجميعات هي أفضل مصدر للتدريب",
      "خصص وقت للاستراتيجيات والحيل الحسابية",
      "القطع الطويلة تحتاج تدريب على القراءة السريعة",
    ],
    sources: [
      "كتاب المعاصر لقدرات جامعيين",
      "تجميعات ١٤٤٠-١٤٤٥",
      "قناة أ. عماد الجزيري",
      "منصة إيهاب — قدرات جامعيين",
    ],
  },
};

function generateQuduratPlan(): DayPlan[] {
  const plan: DayPlan[] = [];
  for (let d = 1; d <= 14; d++) {
    const isEven = d % 2 === 0;
    plan.push({
      day: d,
      subject: isEven ? "كمي — أساسيات الحساب" : "لفظي — إكمال الجمل",
      duration: "ساعتين",
      task: isEven
        ? "مراجعة العمليات الحسابية الأساسية + حل 20 سؤال"
        : "تدريب على إكمال الجمل + 15 سؤال",
      type: "study",
    });
  }
  for (let d = 15; d <= 42; d++) {
    const mod = d % 4;
    const tasks: DayPlan[] = [
      {
        day: d, subject: "كمي — النسبة والتناسب", duration: "ساعتين",
        task: "شرح النسبة والتناسب + حل ٢٥ سؤال", type: "study",
      },
      {
        day: d, subject: "لفظي — استيعاب المقروء", duration: "ساعتين",
        task: "قراءة قطعتين + إجابة ٢٠ سؤال", type: "study",
      },
      {
        day: d, subject: "كمي — الجبر والمعادلات", duration: "ساعتين ونصف",
        task: "حل ٣٠ سؤال جبر ومعادلات", type: "practice",
      },
      {
        day: d, subject: "لفظي — المفردة الشاذة + التناظر", duration: "ساعتين",
        task: "تدريب على التناظر اللفظي + ٢٥ سؤال", type: "practice",
      },
    ];
    plan.push({ ...tasks[mod], day: d });
  }
  for (let d = 43; d <= 56; d++) {
    plan.push({
      day: d,
      subject: d % 7 === 0 ? "اختبار تجريبي كامل" : "مراجعة شاملة",
      duration: d % 7 === 0 ? "٣ ساعات" : "ساعتين",
      task: d % 7 === 0
        ? "حل نموذج كامل ١٢٠ سؤال في ٣ ساعات"
        : "مراجعة الأخطاء السابقة + حل ٣٠ سؤال متنوع",
      type: d % 7 === 0 ? "test" : "review",
    });
  }
  return plan;
}

function generateTahseeliPlan(): DayPlan[] {
  const plan: DayPlan[] = [];
  const subjects = ["رياضيات", "فيزياء", "كيمياء", "أحياء"];
  for (let d = 1; d <= 70; d++) {
    const subject = subjects[d % 4];
    plan.push({
      day: d,
      subject: d % 7 === 0 ? `مراجعة ${subject}` : subject,
      duration: d % 7 === 0 ? "ساعة ونصف" : "ساعتين",
      task: d % 7 === 0
        ? `مراجعة سريعة لأهم نقاط ${subject} + ١٠ أسئلة`
        : `مذاكرة ${subject} من المصادر + 20 سؤال`,
      type: d % 7 === 0 ? "review" : "study",
    });
  }
  return plan;
}

function generateMaarefiPlan(): DayPlan[] {
  const plan: DayPlan[] = [];
  for (let d = 1; d <= 42; d++) {
    const tasks = [
      { subject: "لفظي", duration: "ساعتين", task: "تدريب على معاني الكلمات والتناظر + ٢٠ سؤال", type: "study" as const },
      { subject: "كمي", duration: "ساعتين", task: "تمارين حساب ذهني + ٢٥ سؤال كمي", type: "practice" as const },
      { subject: "استدلال مكاني", duration: "ساعة ونصف", task: "تدريب على الأشكال والأنماط + ١٥ سؤال", type: "study" as const },
    ];
    plan.push({ day: d, ...tasks[d % 3] });
  }
  return plan;
}

function generateJameeieenPlan(): DayPlan[] {
  const plan: DayPlan[] = [];
  for (let d = 1; d <= 56; d++) {
    const isKammi = d % 3 !== 0;
    const topics = ["الهندسة", "الجبر", "الإحصاء", "الحساب"];
    plan.push({
      day: d,
      subject: isKammi ? "كمي" : "لفظي",
      duration: "ساعتين",
      task: isKammi
        ? `حل ٢٥ سؤال كمي من التجميعات — ${topics[d % 4]}`
        : "قراءة قطع طويلة + تدريب على السرعة",
      type: d % 7 === 0 ? "test" : "practice",
    });
  }
  return plan;
}
