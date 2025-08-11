import { NextResponse } from "next/server";

/**
 * שליחת טופס.
 * ברירת מחדל: מחזיר הצלחה "דמו" אם אין מפתח RESEND_API_KEY.
 * לשילוב אמיתי – הוסף ספריית מייל מועדפת והשתמש במפתח.
 */
export async function POST(req: Request) {
  const data = await req.json().catch(() => ({}));
  const { name, email, phone, message } = data ?? {};

  // ולידציה קצרה
  if (!name || !message) {
    return NextResponse.json(
      { ok: false, error: "חסר שם/הודעה" },
      { status: 400 }
    );
  }

  const hasKey = !!process.env.RESEND_API_KEY;

  // --- דמו ללא שליחה אמיתית ---
  if (!hasKey) {
    return NextResponse.json({
      ok: true,
      demo: true,
      note: "שליחת מייל מושבתת עד שתגדיר RESEND_API_KEY",
      received: { name, email, phone, message }
    });
  }

  // --- כאן משלבים שליחה אמיתית עם Resend/Nodemailer לפי בחירתך ---
  // דוגמה (פסאודו): await resend.emails.send({ ... })

  return NextResponse.json({ ok: true });
}