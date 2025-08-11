"use client";

import { useState } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent" | "error" | "sending">(
    "idle"
  );
  const [err, setErr] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setErr(null);

    const form = e.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload)
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json?.error || "שגיאה בשליחה");
      }
      setStatus("sent");
      form.reset();
    } catch (e: any) {
      setErr(e?.message ?? "שגיאה בלתי צפויה");
      setStatus("error");
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <Input name="name" label="שם מלא *" required />
        <Input name="phone" label="טלפון" />
        <Input name="email" type="email" label="אימייל" />
      </div>
      <TextArea
        name="message"
        label="מה צריך להכין? *"
        required
        rows={5}
      />

      <div className="flex items-center gap-3">
        <button
          type="submit"
          className="btn-glass btn-lg disabled:opacity-60"
          disabled={status === "sending"}
        >
          {status === "sending" ? "שולח..." : "שליחה"}
        </button>
        {status === "sent" && (
          <span className="text-emerald-200">
            הטופס נקלט! נחזור אליך בהקדם.
          </span>
        )}
        {status === "error" && (
          <span className="text-red-200">{err}</span>
        )}
      </div>
      <p className="text-white/60 text-sm">
        * שליחת מייל אמיתית תופעל לאחר הגדרת <code className="px-1 bg-white/10 rounded">RESEND_API_KEY</code> בקובץ הסביבה.
      </p>
    </form>
  );
}

function Input({ label, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block text-white/90">
      <span className="block mb-1">{label}</span>
      <input
        {...props}
        className="w-full rounded-xl bg-white/8 border border-white/20 px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 backdrop-blur"
      />
    </label>
  );
}

function TextArea({ label, ...props }: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return (
    <label className="block text-white/90">
      <span className="block mb-1">{label}</span>
      <textarea
        {...props}
        className="w-full rounded-xl bg-white/8 border border-white/20 px-3 py-2 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/30 backdrop-blur"
      />
    </label>
  );
}