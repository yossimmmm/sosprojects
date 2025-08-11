import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import "./globals.css";

const heebo = Heebo({
  weight: ["400", "500", "700"],
  subsets: ["hebrew", "latin"]
});

export const metadata: Metadata = {
  title: "SOS פרויקטים – פתרונות אקדמיים וקוד לפי הזמנה",
  description:
    "SOS פרויקטים: עבודות אקדמיות, פרויקטי קוד, סיוע בקורסים – 99% אספקה בזמן, בקרת איכות כפולה, דיסקרטיות מלאה.",
  icons: [{ rel: "icon", url: "/favicon.svg" }],
  openGraph: {
    title: "SOS פרויקטים",
    description: "פתרונות אקדמיים בהתאמה אישית.",
    type: "website",
    locale: "he_IL",
    url: "https://example.com"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="he" dir="rtl">
      <body className={heebo.className}>{children}</body>
    </html>
  );
}