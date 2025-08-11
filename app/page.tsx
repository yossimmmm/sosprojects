"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import GlassButton from "@/components/GlassButton";
import GlassCard from "@/components/GlassCard";
import Section from "@/components/Section";
import ContactForm from "@/components/ContactForm";
import { WhatsAppIcon } from "@/components/Icons";

const WA_NUMBER = "972509888175";
const WA_TEXT = encodeURIComponent(
  "היי, אני צריך/ה עזרה בפרויקט אקדמי. אפשר פרטים?"
);

export default function Page() {
  return (
    <>
      {/* Header */}
      <header className="container py-6 md:py-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-white/90 text-xl md:text-2xl font-semibold tracking-tight">
            SOS פרויקטים
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-4 text-white/80">
          <a href="#offerings" className="hover:text-white">שירותים</a>
          <a href="#process" className="hover:text-white">תהליך</a>
          <a href="#portfolio" className="hover:text-white">תיק עבודות</a>
          <a href="#faq" className="hover:text-white">שאלות</a>
          <a href="#contact" className="hover:text-white">צור קשר</a>
        </nav>
      </header>

      {/* Hero */}
      <Section className="pt-4 md:pt-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="card-glass relative overflow-hidden"
        >
          <div className="absolute -top-24 -start-24 size-72 rounded-full bg-white/10 blur-3xl levitate" />
          <div className="absolute -bottom-28 -end-10 size-72 rounded-full bg-black/10 blur-3xl levitate" />

          <div className="relative z-10">
            <h1 className="h1 mb-4">
              פתרונות אקדמיים וקוד, <span className="text-white">לפי הזמנה.</span>
            </h1>
            <p className="p mb-8 max-w-3xl">
              ממשימות קוד ועד עבודות סמינר. התאמת מומחה, ביצוע מדויק, בקרת איכות כפולה
              ואספקה בזמן – דיסקרטי, מהיר ומקצועי.
            </p>
            <div className="flex flex-wrap gap-3">
              <GlassButton asChild size="lg">
                <Link
                  href={`https://wa.me/${WA_NUMBER}?text=${WA_TEXT}`}
                  aria-label="שלחו הודעה בוואטסאפ"
                >
                  <WhatsAppIcon className="ms-2 size-5" />
                  דברו איתי בוואטסאפ
                </Link>
              </GlassButton>

              <GlassButton asChild size="lg" variant="secondary">
                <a href="#contact">השאירו פרטים</a>
              </GlassButton>
            </div>
          </div>
        </motion.div>
      </Section>

      {/* Offerings */}
      <Section id="offerings" title="קטגוריות שירות">
        <div className="grid md:grid-cols-3 gap-6">
          <GlassCard title="כתיבה אקדמית">
            <ul className="text-white/90 leading-8">
              <li>עבודות סיום, סמינריונים ותזות</li>
              <li>דוחות מחקר</li>
              <li>תרגילים ופתרונות קורס</li>
            </ul>
          </GlassCard>
          <GlassCard title="פרויקטי קוד ופיתוח">
            <ul className="text-white/90 leading-8">
              <li>Python, Java, JS/TS, C++, React/Node</li>
              <li>פיתוח אתרים ואפליקציות (Full-Stack)</li>
              <li>IoT/דאטה/הנדסה</li>
            </ul>
          </GlassCard>
          <GlassCard title="סיוע בקורסים">
            <ul className="text-white/90 leading-8">
              <li>ליווי אישי והדרכה</li>
              <li>הכנת והגשת מטלות</li>
              <li>שיפור פרויקט קיים</li>
            </ul>
          </GlassCard>
        </div>
      </Section>

      {/* Process */}
      <Section id="process" title="איך זה עובד">
        <div className="grid md:grid-cols-5 gap-4">
          {[
            { t: "קליטת פרויקט", d: "ממלאים פרטים או ווטסאפ." },
            { t: "התאמת מומחה", d: "מצמידים איש מקצוע מתאים." },
            { t: "ביצוע", d: "עבודה לפי הדרישות והלו\"ז." },
            { t: "בקרת איכות", d: "בדיקה כפולה ואימות מקוריות." },
            { t: "מסירה", d: "קבצים בפורמט שסוכם, בזמן." }
          ].map((s, i) => (
            <div key={i} className="card-glass">
              <div className="text-white/70 text-sm mb-2">שלב {i + 1}</div>
              <div className="text-white font-semibold mb-1">{s.t}</div>
              <div className="text-white/90">{s.d}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Portfolio */}
      <Section id="portfolio" title="תיק עבודות – דוגמאות">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { t: "אפליקציית React – ציון 95", d: "פולסטאק, 5 ימים." },
            { t: "סמינריון שיווק – 92", d: "10,000 מילים, 4 ימים." },
            { t: "Python Data Science – 97", d: "ניקוי נתונים + מודלים, 3 ימים." }
          ].map((x, i) => (
            <GlassCard key={i} title={x.t}>
              <p className="text-white/90">{x.d}</p>
            </GlassCard>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section title="לקוחות מספרים">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            "אספקה לפני הדדליין ושירות סבלני – ממליץ!",
            "קיבלתי 95 בפרויקט קוד. דיוק מטורף.",
            "דיסקרטיות מלאה ותקשורת 24/7 – תודה!"
          ].map((q, i) => (
            <div key={i} className="card-glass">
              <p className="text-white/90 leading-8">“{q}”</p>
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section id="faq" title="שאלות נפוצות">
        <div className="grid md:grid-cols-2 gap-6">
          <GlassCard title="מה זמן האספקה?">
            לרוב 24–96 שעות, לפי היקף ותחום. דחוף? ציינו בפנייה.
          </GlassCard>
          <GlassCard title="איך מתבצע התשלום?">
            בתשלומים לפי אבני דרך. חשבונית מס/קבלה מסודרת.
          </GlassCard>
          <GlassCard title="איך שומרים על דיסקרטיות?">
            לא נשמרים פרטים מזהים. הפרויקט מטופל בצורה אנונימית.
          </GlassCard>
          <GlassCard title="האם יש הבטחת איכות?">
            כן – בקרת איכות כפולה ובדיקת פלגיאט לפני מסירה.
          </GlassCard>
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" title="צור קשר">
        <div className="grid md:grid-cols-2 gap-6">
          <GlassCard title="השאירו פרטים">
            <ContactForm />
          </GlassCard>
          <GlassCard title="דרכי התקשרות">
            <div className="space-y-4 text-white/90">
              <div>
                אימייל: <a className="underline" href="mailto:projectssos@gmail.com">projectssos@gmail.com</a>
              </div>
              <div>
                וואטסאפ: <a
                  className="underline"
                  href={`https://wa.me/${WA_NUMBER}?text=${WA_TEXT}`}
                >
                  +972 50-988-8175
                </a>
              </div>
              <div className="hr-hairline"></div>
              <p>זמינות: 24/7 | מענה מהיר.</p>
            </div>
          </GlassCard>
        </div>
      </Section>

      {/* Footer */}
      <footer className="container py-10 text-white/70">
        © {new Date().getFullYear()} SOS פרויקטים. כל הזכויות שמורות.
      </footer>

      {/* Floating WhatsApp */}
      <Link
        href={`https://wa.me/${WA_NUMBER}?text=${WA_TEXT}`}
        className="fixed end-5 bottom-5 btn-glass btn-lg"
        aria-label="וואטסאפ מהיר"
      >
        <WhatsAppIcon className="ms-2 size-5" />
        הודעת וואטסאפ
      </Link>
    </>
  );
}