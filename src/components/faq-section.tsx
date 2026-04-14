import type { FaqItem } from "@/lib/types";

export function FaqSection({
  title = "Frequently asked questions",
  items
}: Readonly<{
  title?: string;
  items: FaqItem[];
}>) {
  return (
    <section className="rounded-[2rem] border border-stone-200 bg-white p-8 shadow-sm">
      <h2 className="text-3xl font-semibold tracking-tight text-stone-950">{title}</h2>
      <div className="mt-6 space-y-4">
        {items.map((item) => (
          <article key={item.question} className="rounded-[1.5rem] border border-stone-200 bg-[#faf7f1] p-5">
            <h3 className="text-lg font-semibold tracking-tight text-stone-950">{item.question}</h3>
            <p className="mt-3 text-sm leading-7 text-stone-600">{item.answer}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
