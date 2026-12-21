"use client";

import { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";

export function BasicContactForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [visitType, setVisitType] = useState("Routine Exam & 3D Scan");
  const [insurance, setInsurance] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="rounded-3xl border border-line bg-pearl p-8 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-lime text-charcoal">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-xl font-semibold tracking-tight text-ink">
          Request received (Demo Mode)
        </h3>
        <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-ink">
          Thanks, {name}. In a live clinic build, our desk would verify your
          coverage and text back chair options within minutes. No real message
          was sent.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setPhone("");
            setInsurance("");
          }}
          className="mt-6 rounded-full border border-line-strong bg-pure px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-charcoal hover:text-pure"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-3xl border border-line bg-pearl p-6 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="basic-name"
            className="mb-1.5 block text-xs font-medium text-ink"
          >
            Full name
          </label>
          <input
            id="basic-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Alex Rivera"
            className="w-full rounded-2xl border border-line bg-pure px-4 py-3 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-ink"
          />
        </div>
        <div>
          <label
            htmlFor="basic-phone"
            className="mb-1.5 block text-xs font-medium text-ink"
          >
            Phone number
          </label>
          <input
            id="basic-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="(512) 555-0190"
            className="w-full rounded-2xl border border-line bg-pure px-4 py-3 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-ink"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="basic-visit"
            className="mb-1.5 block text-xs font-medium text-ink"
          >
            Reason for visit
          </label>
          <select
            id="basic-visit"
            value={visitType}
            onChange={(e) => setVisitType(e.target.value)}
            className="w-full rounded-2xl border border-line bg-pure px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-ink"
          >
            <option>Routine Exam &amp; 3D Scan</option>
            <option>In-Office Whitening</option>
            <option>Clear Aligners Consult</option>
            <option>Dental Implant Evaluation</option>
            <option>Emergency Same-Day Relief</option>
          </select>
        </div>
        <div>
          <label
            htmlFor="basic-insurance"
            className="mb-1.5 block text-xs font-medium text-ink"
          >
            Insurance (optional)
          </label>
          <input
            id="basic-insurance"
            type="text"
            value={insurance}
            onChange={(e) => setInsurance(e.target.value)}
            placeholder="e.g. Delta Dental PPO"
            className="w-full rounded-2xl border border-line bg-pure px-4 py-3 text-sm text-ink placeholder:text-muted-ink/60 outline-none transition-colors focus:border-ink"
          />
        </div>
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-charcoal px-6 py-3.5 text-sm font-semibold text-pure transition-colors hover:bg-ink/85 sm:w-auto"
      >
        Request appointment
        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-lime text-charcoal">
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </button>

      <p className="font-mono text-[11px] text-muted-ink">
        Static brochure demo form · No real appointment is booked.
      </p>
    </form>
  );
}
