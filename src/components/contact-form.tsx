"use client";

import { useState } from "react";
import { ArrowRight, BadgeCheck } from "lucide-react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="overflow-hidden rounded-[2.5rem] border border-stone-200 bg-white shadow-[0_18px_50px_rgba(28,25,23,0.08)]">
      <div className="border-b border-stone-200 bg-[#faf7f1] px-6 py-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold text-stone-900">Contact form</p>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-stone-600">
              Send a message about listings, partnerships, support, feature requests, or general business inquiries.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-stone-600">
            <BadgeCheck className="size-4 text-orange-600" />
            Contact intake
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8">
          <form
            className="grid gap-5"
            onSubmit={(event) => {
              event.preventDefault();
              setSubmitted(true);
            }}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Full name">
                <input
                  name="fullName"
                  placeholder="Your full name"
                  className="h-12 rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 text-sm text-stone-800 outline-none transition focus:border-orange-300"
                />
              </Field>
              <Field label="Email address">
                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  className="h-12 rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 text-sm text-stone-800 outline-none transition focus:border-orange-300"
                />
              </Field>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Phone number">
                <input
                  type="tel"
                  name="phone"
                  placeholder="+1 234 567 890"
                  className="h-12 rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 text-sm text-stone-800 outline-none transition focus:border-orange-300"
                />
              </Field>
              <Field label="Company or brand">
                <input
                  name="company"
                  placeholder="Your company"
                  className="h-12 rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 text-sm text-stone-800 outline-none transition focus:border-orange-300"
                />
              </Field>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Website URL">
                <input
                  type="url"
                  name="website"
                  placeholder="https://yourwebsite.com"
                  className="h-12 rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 text-sm text-stone-800 outline-none transition focus:border-orange-300"
                />
              </Field>
              <Field label="Inquiry type">
                <select
                  name="inquiryType"
                  defaultValue=""
                  className="h-12 rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 text-sm text-stone-800 outline-none transition focus:border-orange-300"
                >
                  <option value="" disabled>
                    Select inquiry type
                  </option>
                  <option value="general">General question</option>
                  <option value="support">Support</option>
                  <option value="partnership">Partnership</option>
                  <option value="submission">Tool submission</option>
                  <option value="featured">Featured placement</option>
                  <option value="feedback">Feedback</option>
                </select>
              </Field>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Field label="Subject">
                <input
                  name="subject"
                  placeholder="What is this about?"
                  className="h-12 rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 text-sm text-stone-800 outline-none transition focus:border-orange-300"
                />
              </Field>
              <Field label="Preferred reply method">
                <select
                  name="replyMethod"
                  defaultValue="email"
                  className="h-12 rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 text-sm text-stone-800 outline-none transition focus:border-orange-300"
                >
                  <option value="email">Email</option>
                  <option value="phone">Phone</option>
                  <option value="either">Either is fine</option>
                </select>
              </Field>
            </div>

            <Field label="Message">
              <textarea
                name="message"
                rows={7}
                placeholder="Tell us how we can help, what you need, and any useful details."
                className="min-h-40 rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-orange-300"
              />
            </Field>

            <label className="flex items-start gap-3 rounded-[1.5rem] border border-stone-200 bg-[#faf7f1] px-4 py-4 text-sm text-stone-600">
              <input
                type="checkbox"
                name="consent"
                className="mt-1 size-4 rounded border-stone-300 text-stone-900 focus:ring-orange-300"
              />
              <span>
                I confirm that the details above are correct and I agree to be contacted back regarding this inquiry.
              </span>
            </label>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                className="inline-flex w-fit items-center gap-2 rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-stone-800"
              >
                Send Message
                <ArrowRight className="size-4" />
              </button>
              <p className="text-sm text-stone-500">The form still uses the same local submit state as before.</p>
            </div>
          </form>

          {submitted ? (
            <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              Message captured. Connect this form to your inbox or CRM when you are ready.
            </div>
          ) : null}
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

