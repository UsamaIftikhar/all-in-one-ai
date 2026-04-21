"use client";

import { useState } from "react";
import { ArrowRight, BadgeCheck } from "lucide-react";

export function SubmitForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="overflow-hidden rounded-[2.5rem] border border-stone-200 bg-white shadow-[0_18px_50px_rgba(28,25,23,0.08)]">
      <div className="border-b border-stone-200 bg-[#faf7f1] px-6 py-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-base font-semibold text-stone-900">Submission form</p>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">
              Add the core details for your tool and keep the description short, clear, and useful.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-stone-600">
            <BadgeCheck className="size-4 text-orange-600" />
            Listing intake
          </div>
        </div>
      </div>

      <div className="grid gap-0 lg:grid-cols-[minmax(0,1fr)_280px]">
        <div className="p-6 sm:p-8">
          <form
            className="grid gap-5"
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Tool name">
                <input
                  name="name"
                  placeholder="Acme AI"
                  className="h-12 rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 text-sm text-stone-800 outline-none transition focus:border-orange-300"
                />
              </Field>
              <Field label="Website URL">
                <input
                  type="url"
                  name="link"
                  placeholder="https://example.com"
                  className="h-12 rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 text-sm text-stone-800 outline-none transition focus:border-orange-300"
                />
              </Field>
            </div>

            <Field label="Category">
              <select
                name="category"
                defaultValue=""
                className="h-12 rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 text-sm text-stone-800 outline-none transition focus:border-orange-300"
              >
                <option value="" disabled>
                  Select a category
                </option>
                <option value="text">AI Text Tools</option>
                <option value="image">AI Image Tools</option>
                <option value="code">AI Code Tools</option>
                <option value="marketing">AI Marketing Tools</option>
                <option value="video">AI Video Tools</option>
                <option value="audio">AI Audio Tools</option>
                <option value="other">Other</option>
              </select>
            </Field>

            <Field label="Short description">
              <textarea
                name="description"
                rows={6}
                placeholder="Explain what makes this AI tool useful and who it is for."
                className="min-h-40 rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-orange-300"
              />
            </Field>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-stone-800"
              >
                Submit for Review
                <ArrowRight className="size-4" />
              </button>
            </div>
          </form>

          {submitted ? (
            <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              Submission captured. Connect this form to your CRM or inbox later to turn it into a paid listing
              workflow.
            </div>
          ) : null}
        </div>

        <aside className="border-t border-stone-200 bg-[#f5efe4] p-6 lg:border-l lg:border-t-0">
          <p className="text-sm font-semibold text-stone-900">Before you submit</p>
          <div className="mt-4 space-y-3">
            <MiniPanel
              title="Clarity wins"
              description="A short description usually performs better than a long, vague pitch."
            />
            <MiniPanel
              title="Pick one category"
              description="Choose the closest match so visitors can discover the listing more easily."
            />
            <MiniPanel
              title="Use the main URL"
              description="Send users to the primary product page instead of a social profile or redirect."
            />
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({
  label,
  hint,
  children
}: Readonly<{
  label: string;
  hint?: string;
  children: React.ReactNode;
}>) {
  return (
    <label className="grid gap-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-sm font-semibold text-stone-900">{label}</span>
        {hint ? <span className="text-xs text-stone-500">{hint}</span> : null}
      </div>
      {children}
    </label>
  );
}

function MiniPanel({ title, description }: Readonly<{ title: string; description: string }>) {
  return (
    <div className="rounded-[1.5rem] border border-stone-200 bg-white p-4">
      <p className="text-sm font-semibold text-stone-900">{title}</p>
      <p className="mt-2 text-sm leading-6 text-stone-600">{description}</p>
    </div>
  );
}
