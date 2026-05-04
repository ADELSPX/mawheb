"use client";

import { useState, useRef } from "react";
import { examPlans, type PlanResult, type DayPlan } from "@/lib/plans";

export default function PlanPage() {
  const [examType, setExamType] = useState("");
  const [plan, setPlan] = useState<PlanResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [currentWeek, setCurrentWeek] = useState(1);
  const [activeTab, setActiveTab] = useState<"plan" | "tips" | "sources">("plan");
  const planRef = useRef<HTMLDivElement>(null);

  const exams = [
    { id: "قدرات", label: "القدرات العامة", icon: "🧠" },
    { id: "تحصيلي", label: "التحصيلي العلمي", icon: "🔬" },
    { id: "معرفي", label: "القدرة المعرفية", icon: "📊" },
    { id: "جامعيين", label: "قدرات جامعيين", icon: "🎓" },
  ];

  const handleGenerate = async () => {
    if (!examType) return;
    setLoading(true);
    // Simulate AI analysis (future: real PDF processing)
    await new Promise((r) => setTimeout(r, 1500));
    const result = examPlans[examType];
    if (result) {
      setPlan(result);
    }
    setLoading(false);
    setTimeout(() => {
      planRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 200);
  };

  const totalWeeks = plan ? Math.ceil(plan.dailyPlan.length / 7) : 0;
  const weekDays = plan
    ? plan.dailyPlan.slice((currentWeek - 1) * 7, currentWeek * 7)
    : [];

  const typeColors: Record<string, string> = {
    study: "bg-blue-50 text-blue-700 border-blue-200",
    practice: "bg-amber-50 text-amber-700 border-amber-200",
    review: "bg-green-50 text-green-700 border-green-200",
    test: "bg-purple-50 text-purple-700 border-purple-200",
  };

  const typeLabels: Record<string, string> = {
    study: "مذاكرة",
    practice: "تدريب",
    review: "مراجعة",
    test: "اختبار",
  };

  return (
    <main className="flex-1">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-lg border-b border-stone-100">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2">
            <span className="text-2xl">🎯</span>
            <h1 className="text-xl font-bold text-primary-600">موهب</h1>
          </a>
          <span className="text-sm text-text-muted">إعداد خطة دراسية</span>
        </div>
      </header>

      {/* Setup Form */}
      {!plan && !loading && (
        <section className="max-w-2xl mx-auto px-4 py-16 md:py-24">
          <h2 className="text-3xl font-bold text-center mb-2">اصنع خطتك الدراسية</h2>
          <p className="text-text-muted text-center mb-10">اختر الاختبار وارفع ملف نتائجك</p>

          <div className="grid grid-cols-2 gap-3 mb-8">
            {exams.map((exam) => (
              <button
                key={exam.id}
                onClick={() => setExamType(exam.id)}
                className={`card text-center cursor-pointer transition-all ${
                  examType === exam.id
                    ? "ring-2 ring-primary-500 bg-primary-50"
                    : "hover:bg-surface-hover"
                }`}
              >
                <span className="text-2xl block mb-1">{exam.icon}</span>
                <span className="font-bold text-sm">{exam.label}</span>
              </button>
            ))}
          </div>

          <div className="card border-2 border-dashed border-stone-300 hover:border-primary-400 transition-colors mb-8">
            <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center gap-3 py-6">
              <span className="text-4xl">📂</span>
              <span className="font-bold">اضغط لرفع ملف نتائجك</span>
              <span className="text-text-muted text-sm">PDF أو صورة — لتحليل مستواك</span>
              <input
                id="file-upload"
                type="file"
                accept=".pdf,.png,.jpg,.jpeg"
                className="hidden"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
              />
            </label>
          </div>

          {file && (
            <div className="text-sm text-green-600 font-medium text-center mb-4">
              ✅ {file.name}
            </div>
          )}

          <button
            onClick={handleGenerate}
            disabled={!examType}
            className="btn-primary w-full text-lg disabled:opacity-50"
          >
            {file ? "حلل ملفي واصنع خطتي 🚀" : examType ? "اصنع خطتي 📋" : "اختر الاختبار أولاً"}
          </button>
        </section>
      )}

      {/* Loading */}
      {loading && (
        <section className="max-w-2xl mx-auto px-4 py-24 text-center">
          <div className="animate-float text-6xl mb-6">🔬</div>
          <h2 className="text-2xl font-bold mb-3">جاري تحليل ملفك وبناء خطتك...</h2>
          <p className="text-text-muted">يستغرق أقل من دقيقة</p>
          <div className="mt-8 w-64 h-2 bg-stone-100 rounded-full mx-auto overflow-hidden">
            <div className="h-full bg-primary-500 rounded-full animate-pulse w-3/4" />
          </div>
        </section>
      )}

      {/* Plan Result */}
      {plan && (
        <section ref={planRef} className="max-w-4xl mx-auto px-4 py-12">
          <div className="text-center mb-12 animate-fadeUp">
            <span className="inline-block text-5xl mb-4">🎯</span>
            <h2 className="text-3xl font-bold mb-3">خطتك الدراسية — {plan.examType}</h2>
            <div className="flex items-center justify-center gap-4 text-text-muted">
              <span>📅 {plan.durationWeeks} أسابيع</span>
              <span>📋 {plan.dailyPlan.length} يوم</span>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex gap-1 bg-surface-card rounded-xl p-1 border border-stone-100 mb-8 max-w-xs mx-auto">
            {(["plan", "tips", "sources"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab
                    ? "bg-primary-600 text-white shadow-sm"
                    : "text-text-muted hover:text-text"
                }`}
              >
                {tab === "plan" ? "الخطة" : tab === "tips" ? "نصائح" : "مصادر"}
              </button>
            ))}
          </div>

          {/* Week Navigator */}
          {activeTab === "plan" && (
            <div className="flex items-center justify-center gap-3 mb-8">
              <button
                onClick={() => setCurrentWeek((w) => Math.max(1, w - 1))}
                disabled={currentWeek === 1}
                className="btn-secondary !py-2 !px-3 disabled:opacity-30"
              >
                ◀
              </button>
              <span className="font-bold text-lg">الأسبوع {currentWeek} من {totalWeeks}</span>
              <button
                onClick={() => setCurrentWeek((w) => Math.min(totalWeeks, w + 1))}
                disabled={currentWeek === totalWeeks}
                className="btn-secondary !py-2 !px-3 disabled:opacity-30"
              >
                ▶
              </button>
            </div>
          )}

          {/* Plan Days */}
          {activeTab === "plan" &&
            weekDays.map((day) => (
              <div
                key={day.day}
                className={`card flex items-start gap-4 animate-fadeUp ${typeColors[day.type] || ""}`}
                style={{ borderWidth: "1px" }}
              >
                <div className="w-10 h-10 rounded-full bg-white/60 flex items-center justify-center font-bold text-sm shrink-0">
                  {day.day}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-bold">{day.subject}</h3>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-white/60 font-medium">
                      {typeLabels[day.type] || day.type}
                    </span>
                    <span className="text-xs opacity-70">{day.duration}</span>
                  </div>
                  <p className="text-sm opacity-80">{day.task}</p>
                </div>
              </div>
            ))}

          {/* Tips */}
          {activeTab === "tips" &&
            plan.tips.map((tip, i) => (
              <div key={i} className="card flex gap-3 animate-fadeUp">
                <span className="text-xl shrink-0">💡</span>
                <p className="text-sm leading-relaxed">{tip}</p>
              </div>
            ))}

          {/* Sources */}
          {activeTab === "sources" && (
            <div className="grid sm:grid-cols-2 gap-3 animate-fadeUp">
              {plan.sources.map((source, i) => (
                <div key={i} className="card flex gap-3">
                  <span className="text-xl shrink-0">📚</span>
                  <p className="text-sm font-medium">{source}</p>
                </div>
              ))}
            </div>
          )}

          {/* Print + Share */}
          <div className="mt-12 text-center flex items-center justify-center gap-3">
            <button onClick={() => window.print()} className="btn-secondary !py-2 !px-4">
              🖨️ طباعة الخطة
            </button>
            <button
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert("تم نسخ الرابط!");
              }}
              className="btn-secondary !py-2 !px-4"
            >
              🔗 مشاركة
            </button>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="border-t border-stone-100 py-8 mt-auto">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-text-muted text-sm">
            © {new Date().getFullYear()} موهب — خطط دراسية ذكية لاختبارات قياس
          </p>
        </div>
      </footer>
    </main>
  );
}
