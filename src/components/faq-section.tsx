"use client";

import { Minus, Plus } from "lucide-react";
import { useState } from "react";

import { RichText } from "@/components/rich-text";
import type { FaqItem } from "@/lib/types";

export function FaqSection({
  title = "Frequently asked questions",
  items
}: Readonly<{
  title?: string;
  items: FaqItem[];
}>) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (index: number) => {
    setOpenIndex((current) => (current === index ? null : index));
  };

  return (
    <section className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
      <h2 className="text-3xl font-semibold tracking-tight text-stone-950">{title}</h2>
      <div className="mt-6 space-y-4">
        {items.map((item, index) => (
          <article key={item.question} className="rounded-[1.5rem] border border-stone-200 bg-[#faf7f1] p-5">
            <button
              type="button"
              className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
              aria-expanded={openIndex === index}
              aria-controls={`faq-answer-${index}`}
              onClick={() => toggleItem(index)}
            >
              <h3 className="text-lg font-semibold tracking-tight text-stone-950">{item.question}</h3>
              <span
                className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-stone-300 bg-white text-stone-700 transition-transform duration-300"
                aria-hidden="true"
              >
                {openIndex === index ? <Minus className="size-4" /> : <Plus className="size-4" />}
              </span>
            </button>
            <div
              id={`faq-answer-${index}`}
              className={`overflow-hidden text-sm leading-7 text-stone-600 transition-all duration-300 ease-in-out ${
                openIndex === index ? "mt-3 max-h-40 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <RichText text={item.answer} />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
