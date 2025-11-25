import { Tajawal } from "next/font/google";
import "./globals.css";

const tajawal = Tajawal({
  variable: "--font-primary",
  weight: ["400", "500", "700"],
  subsets: ["arabic", "latin"],
});

export const metadata = {
  title: "إيلاف الإعمار | بورسلين وسيراميك بتصاميم راقية",
  description:
    "إيلاف الأمّار في طرابلس تقدم حلول السيراميك والبورسلين عالية الجودة للمنازل والمشاريع التجارية مع خدمة متخصصة وتجربة راقية.",
  keywords: [
    "إيلاف الإعمار",
    "بورسلين طرابلس",
    "بورسلين ليبيا",
    "تركيب سيراميك",
    "تصميم داخلي طرابلس",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body className={tajawal.variable}>{children}</body>
    </html>
  );
}
