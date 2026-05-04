import type { Metadata, Viewport } from "next";
import { Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";

const notoArabic = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-arabic",
});

export const metadata: Metadata = {
  title: "موهب | خطط دراسية ذكية لاختبارات قياس",
  description:
    "منصة موهب تقدم خطط دراسية مخصصة لاختبار القدرات والتحصيلي والقدرة المعرفية. ارفع ملفك واحصل على خطة دراسية ذكية تناسب مستواك ووقتك.",
  manifest: "/manifest.json",
  keywords: [
    "قدرات",
    "تحصيلي",
    "قياس",
    "قدرة معرفية",
    "خطة دراسية",
    "موهب",
    "اختبارات",
    "قدرات جامعيين",
    "تهيئة",
  ],
  openGraph: {
    title: "موهب | خطط دراسية ذكية لاختبارات قياس",
    description:
      "ارفع ملف نتائجك واحصل على خطة دراسية مخصصة في دقائق",
    type: "website",
    locale: "ar_SA",
  },
};

export const viewport: Viewport = {
  themeColor: "#ee4422",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${notoArabic.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-[family-name:var(--font-arabic)]">
        {children}
      </body>
    </html>
  );
}
