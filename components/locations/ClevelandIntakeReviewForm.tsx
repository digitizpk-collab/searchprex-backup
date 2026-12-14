"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import TurnstileWidget from "@/components/security/TurnstileWidget";

export default function ClevelandIntakeReviewForm() {
  const [name, setName] = useState("");
  const [website, setWebsite] = useState("");
  const [email, setEmail] = useState("");
  const [firmSize, setFirmSize] = useState("Solo attorney");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setError("");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          url: website.trim(),
          email: email.trim(),
          firmSize,
          practiceArea: "Law firm intake efficiency",
          source: "cleveland:intake-efficiency:workflow-review",
          notes: `Cleveland and Cuyahoga County intake workflow review request. Firm size: ${firmSize}.`,
          turnstileToken,
        }),
      });
      if (!response.ok) {
        const result = await response.json().catch(() => null);
        throw new Error(result?.error || "We could not submit your request. Please try again.");
      }
      setStatus("success");
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We could not submit your request. Please try again.");
      setStatus("error");
      setResetKey((value) => value + 1);
    }
  }

  if (status === "success") {
    return <div role="status" className="mx-auto max-w-2xl rounded-2xl border border-emerald-200 bg-white p-7 text-center text-slate-900"><CheckCircle2 className="mx-auto h-8 w-8 text-emerald-700" /><h3 className="mt-3 text-xl font-bold">Your request has been received</h3><p className="mt-2 text-sm text-slate-600">Thank you. SearchPrex will follow up about your Cleveland intake workflow review.</p></div>;
  }

  return (
    <form onSubmit={submit} className="mx-auto grid w-full max-w-4xl min-w-0 gap-4 rounded-2xl border border-white/20 bg-white p-4 text-slate-900 shadow-xl sm:grid-cols-2 sm:p-7">
      {status === "error" && <p role="alert" className="sm:col-span-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      <label className="block text-sm font-semibold">Your name<input value={name} onChange={(event) => setName(event.target.value)} autoComplete="name" className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 px-3 font-normal outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100" placeholder="Your name" required /></label>
      <label className="block text-sm font-semibold">Firm website<input type="url" value={website} onChange={(event) => setWebsite(event.target.value)} autoComplete="url" className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 px-3 font-normal outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100" placeholder="https://yourfirm.com" required /></label>
      <label className="block text-sm font-semibold">Work email<input type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="email" className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 px-3 font-normal outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100" placeholder="you@yourfirm.com" required /></label>
      <label className="block text-sm font-semibold">Firm size<select value={firmSize} onChange={(event) => setFirmSize(event.target.value)} className="mt-1.5 h-11 w-full rounded-lg border border-slate-300 bg-white px-3 font-normal outline-none focus:border-blue-700 focus:ring-2 focus:ring-blue-100"><option>Solo attorney</option><option>2–10 attorneys</option><option>11+ attorneys</option></select></label>
      <div className="min-w-0 overflow-x-auto sm:col-span-2"><TurnstileWidget onToken={setTurnstileToken} resetKey={resetKey} className="max-w-full" /></div>
      <button type="submit" disabled={status === "submitting"} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-950 px-4 py-3 text-center text-sm font-extrabold text-white transition hover:bg-blue-900 disabled:cursor-wait disabled:opacity-60 sm:col-span-2">{status === "submitting" ? "Sending request…" : "Request a workflow review"}<ArrowRight className="h-4 w-4 shrink-0" /></button>
      <p className="text-xs leading-relaxed text-slate-500 sm:col-span-2">By submitting, you are asking SearchPrex to contact you about this request. Do not include confidential client or case details.</p>
    </form>
  );
}
