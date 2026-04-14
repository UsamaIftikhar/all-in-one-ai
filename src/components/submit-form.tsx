"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export function SubmitForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-[0_12px_36px_rgba(28,25,23,0.06)] sm:p-8">
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Tool name">
            <input
              required
              name="name"
              placeholder="Acme AI"
              className="h-12 rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 text-sm text-stone-800 outline-none transition focus:border-orange-300"
            />
          </Field>
          <Field label="Website URL">
            <input
              required
              type="url"
              name="link"
              placeholder="https://example.com"
              className="h-12 rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 text-sm text-stone-800 outline-none transition focus:border-orange-300"
            />
          </Field>
        </div>

        <Field label="Short description">
          <textarea
            required
            name="description"
            rows={6}
            placeholder="Explain what makes this AI tool useful and who it is for."
            className="rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-orange-300"
          />
        </Field>

        <button
          type="submit"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-stone-800"
        >
          Submit for Review
          <ArrowRight className="size-4" />
        </button>
      </form>

      {submitted ? (
        <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Submission captured. Connect this form to your CRM or inbox later to turn it into a paid listing workflow.
        </div>
      ) : null}
    </div>
  );
}

function Field({
  label,
  children
}: Readonly<{
  label: string;
  children: React.ReactNode;
}>) {
  return (
    <label className="grid gap-2">
      <span className="text-sm font-semibold text-stone-900">{label}</span>
      {children}
    </label>
  );
}
