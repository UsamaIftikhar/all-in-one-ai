"use client";

import { useState } from "react";

export function FeedbackForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="mx-auto w-full max-w-2xl rounded-[2rem] border border-stone-200 bg-white p-6 shadow-[0_12px_36px_rgba(28,25,23,0.06)] sm:p-8">
      <div className="mb-6">
        <p className="text-sm font-semibold text-stone-900">Feedback form</p>
        <p className="mt-2 text-sm leading-6 text-stone-600">
          Tell us what feels useful, what feels confusing, or which tools and categories should be easier to find.
        </p>
      </div>
      <form
        className="grid gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          setSubmitted(true);
        }}
      >
        <label className="grid gap-2">
          <span className="text-sm font-semibold text-stone-900">Name</span>
          <input
            required
            name="name"
            placeholder="Your name"
            className="h-12 rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 text-sm text-stone-800 outline-none transition focus:border-orange-300"
          />
        </label>
        <label className="grid gap-2">
          <span className="text-sm font-semibold text-stone-900">Message</span>
          <textarea
            required
            name="message"
            rows={5}
            placeholder="Share your feedback about the directory."
            className="min-h-32 rounded-2xl border border-stone-200 bg-[#faf7f1] px-4 py-3 text-sm text-stone-800 outline-none transition focus:border-orange-300"
          />
        </label>
        <button
          type="submit"
          className="inline-flex w-fit items-center rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-stone-800"
        >
          Send Feedback
        </button>
      </form>

      {submitted ? (
        <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
          Thanks for the feedback. We will use this to improve the platform experience.
        </div>
      ) : null}
    </div>
  );
}
