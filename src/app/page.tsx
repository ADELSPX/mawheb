"use client";

import { useState } from "react";

export default function HomePage() {
  const [file, setFile] = useState<File | null>(null);
  const [examType, setExamType] = useState("");

  const exams = [
    { id: "قدرات", label: "القدرات العامة", icon: "🧠" },
    { id: "تحصيلي", label: "التحصيلي العلمي", icon: "🔬" },
    { id: "معرفي", label: "القدرة المعرفية", icon: "📊" },
    { id: "جامعيين", label: "قدرات جامعيين", icon: "🎓" },
  ];

  const features = [
    {
      title: "خطة مخصصة لك",
      desc: "نحلل نتائجك السابقة ونصمم خطة تناسب مستواك بالضبط",
      icon: "🎯",
    },
    {
      title: "تقسم الأيام والمواضيع",
      desc: "كل يوم تدري وش تذاكر بالضبط — من وين تبدأ ومتى تراجع",
      icon: "📅",
    },
    {
      title: "ترفع ملفك ويومين",
      desc: "ارفع ملف PDF لنتائجك ويومين وتحصل خطتك كاملة",
      icon: "⚡",
    },
    {
      title: "متابعة وتذكير",
      desc: "نرسل لك تذكيرات يومية عشان ما تطفش وتكمل للآخر",
      icon: "🔔",
    },
  ];

  const stats = [
    { value: "٩٠٠+", label: "زيارة يومية" },
    { value: "٢٧,٠٠٠+", label: "زيارة شهرية" },
    { value: "٨٥٪", label: "نسبة رضا" },
  ];

  return (
    <main className="flex-1">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-lg border-b border-stone-100">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎯</span>
            <h1 className="text-xl font-bold text-primary-600">موهب</h1>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-text-muted">
            <a href="#how" className="hover:text-text transition-colors">
              كيف يعمل؟
            </a>
            <a href="#exams" className="hover:text-text transition-colors">
              الاختبارات
            </a>
            <a href="/plan" className="btn-primary text-sm !py-2 !px-4">
              ابدأ الآن
            </a>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden py-16 md:py-24 lg:py-32">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200/30 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-secondary-200/20 rounded-full blur-3xl" />
        </div>

        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="animate-fadeUp">
            <span className="inline-flex items-center gap-1.5 bg-primary-50 text-primary-700 text-sm font-medium px-4 py-1.5 rounded-full mb-6">
              ✨ الأول من نوعه في العالم العربي
            </span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 animate-fadeUp">
            خطتك الدراسية الذكية
            <br />
            <span className="text-primary-600">في دقائق</span>، مش أسابيع
          </h2>

          <p className="text-lg md:text-xl text-text-muted max-w-2xl mx-auto mb-10 animate-fadeUp">
            موهب يحلل مستواك ويبني لك خطة يومية مفصلة لاختبارات قياس —
            بدل ما تضيع بين عشرات المصادر بدون خريطة واضحة.
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 md:gap-12 mb-12 animate-fadeUp">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl md:text-3xl font-bold text-primary-600">
                  {stat.value}
                </div>
                <div className="text-sm text-text-muted mt-1">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="animate-fadeUp">
            <a href="/plan" className="btn-primary text-lg inline-flex items-center gap-2">
              اصنع خطتك الآن
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M13 5l7 7-7 7M5 12h14" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="how" className="py-20 md:py-28 bg-surface-card">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            كيف تصنع خطتك في{" "}
            <span className="text-primary-600">٣ خطوات</span>؟
          </h2>
          <p className="text-text-muted text-center mb-16 max-w-xl mx-auto">
            بسيطة وسريعة — ما تحتاج تكون خبير
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              {
                step: "١",
                title: "ارفع ملف نتائجك",
                desc: "ارفع صورة أو PDF لنتائج اختبارك السابق أو أي ملف يوضح مستواك الحالي",
                icon: "📤",
              },
              {
                step: "٢",
                title: "اختر نوع الاختبار",
                desc: "قدرات، تحصيلي، قدرة معرفية، أو أي اختبار قياس تبغى تتهيأ له",
                icon: "🎯",
              },
              {
                step: "٣",
                title: "استلم خطتك",
                desc: "خلال دقائق تحصل على خطة يومية مفصلة فيها وش تذاكر ومتى تراجع",
                icon: "📋",
              },
            ].map((item) => (
              <div key={item.step} className="card text-center group">
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {item.icon}
                </div>
                <div className="w-10 h-10 rounded-full bg-primary-100 text-primary-600 font-bold flex items-center justify-center mx-auto mb-4 text-sm">
                  {item.step}
                </div>
                <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-text-muted text-sm leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 md:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
            ليش <span className="text-primary-600">موهب</span> مختلف؟
          </h2>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {features.map((feat) => (
              <div key={feat.title} className="card flex gap-4 items-start hover:-translate-y-1 transition-transform duration-300">
                <span className="text-3xl shrink-0">{feat.icon}</span>
                <div>
                  <h3 className="font-bold text-lg mb-1">{feat.title}</h3>
                  <p className="text-text-muted text-sm leading-relaxed">
                    {feat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Exam Types */}
      <section id="exams" className="py-20 md:py-28 bg-surface-card">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            نغطي جميع{" "}
            <span className="text-primary-600">اختبارات قياس</span>
          </h2>
          <p className="text-text-muted text-center mb-16 max-w-xl mx-auto">
            اختر الاختبار اللي تبغى تتهيأ له
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-3xl mx-auto">
            {exams.map((exam) => (
              <button
                key={exam.id}
                onClick={() => setExamType(exam.id)}
                className={`card text-center cursor-pointer transition-all duration-200 ${
                  examType === exam.id
                    ? "ring-2 ring-primary-500 bg-primary-50 scale-[1.02]"
                    : "hover:bg-surface-hover"
                }`}
              >
                <div className="text-3xl mb-2">{exam.icon}</div>
                <div className="font-bold text-sm">{exam.label}</div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Upload CTA */}
      <section id="start" className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-100/40 rounded-full blur-3xl" />
        </div>

          <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            مستعد تبدأ{" "}
            <span className="text-primary-600">رحلتك</span>؟
          </h2>
          <p className="text-text-muted mb-10 text-lg">
            ارفع ملف نتائجك الحالي — صورة أو PDF — وبنحلله ونبني لك خطتك
          </p>

          <a href="/plan" className="btn-primary text-lg inline-flex items-center gap-2">
            ابدأ رحلتك الآن 🚀
          </a>

          <p className="text-xs text-text-muted mt-6">
            ملفاتك آمنة ومشفرة. لا نشارك بياناتك مع أي طرف ثالث.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-100 py-10">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-xl">🎯</span>
            <span className="font-bold text-lg text-primary-600">موهب</span>
          </div>
          <p className="text-text-muted text-sm">
            © {new Date().getFullYear()} موهب — أول منصة عربية للخطط الدراسية
            الذكية لاختبارات قياس
          </p>
        </div>
      </footer>
    </main>
  );
}
