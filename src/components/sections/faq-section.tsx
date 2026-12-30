"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

import { Reveal } from "@/components/shared/motion-primitives";
import { FAQ_CATEGORIES, FAQS } from "@/config/swec-data";
import { cn } from "@/lib/utils";

type FaqCategory = (typeof FAQ_CATEGORIES)[number];

const DEFAULT_VISIBLE_ALL = 8;

export function FaqSection() {
  const [category, setCategory] = useState<FaqCategory>("All");
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);
  const [showAll, setShowAll] = useState(false);

  const filtered =
    category === "All"
      ? FAQS
      : FAQS.filter((item) => item.category === category);

  const displayed =
    category === "All" && !showAll
      ? filtered.slice(0, DEFAULT_VISIBLE_ALL)
      : filtered;

  const hasMore = category === "All" && filtered.length > DEFAULT_VISIBLE_ALL;

  return (
    <section
      id="faqs"
      aria-labelledby="faq-heading"
      className="bg-secondary py-[var(--spacing-section)]"
    >
      <div className="site-container-narrow">
        <Reveal className="text-center">
          <p className="text-brand text-xs font-bold tracking-[0.14em] uppercase">
            Got Questions?
          </p>
          <h2
            id="faq-heading"
            className="text-brand-navy mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-[2.25rem]"
          >
            Frequently Asked Questions (FAQs)
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Clear answers on student visa processes, costs, IELTS requirements,
            interviews, and dependants for Ahmedabad students.
          </p>
        </Reveal>

        {/* Category Filter Pills */}
        <div
          role="group"
          aria-label="Filter FAQs by topic"
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          {FAQ_CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setCategory(cat);
                  setOpenId(null);
                }}
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm",
                  active
                    ? "border-brand-navy bg-brand-navy text-white"
                    : "hover:border-brand/50 hover:text-brand-navy border-slate-200 bg-white text-slate-700",
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Accordion List */}
        <div className="mt-8 space-y-3">
          {displayed.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={cn(
                  "overflow-hidden rounded-xl border bg-white transition-colors",
                  isOpen
                    ? "border-brand/50 shadow-sm"
                    : "border-slate-200 hover:border-slate-300",
                )}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  id={`faq-trigger-${faq.id}`}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left sm:px-6"
                >
                  <span className="text-brand-navy text-sm font-bold sm:text-[0.95rem]">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={cn(
                      "text-brand h-5 w-5 shrink-0 transition-transform duration-200",
                      isOpen && "rotate-180",
                    )}
                  />
                </button>

                {isOpen && (
                  <div
                    id={`faq-panel-${faq.id}`}
                    role="region"
                    aria-labelledby={`faq-trigger-${faq.id}`}
                    className="border-t border-slate-100 px-5 pt-3.5 pb-5 text-sm leading-relaxed text-slate-600 sm:px-6"
                  >
                    <p>{faq.answer}</p>
                    {faq.bullets && (
                      <ul className="mt-2.5 list-disc space-y-1 pl-5 text-slate-700">
                        {faq.bullets.map((bullet) => (
                          <li key={bullet}>{bullet}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {hasMore && (
          <div className="mt-7 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="border-brand-navy/25 text-brand-navy hover:border-brand hover:text-brand inline-flex cursor-pointer items-center gap-2 rounded-xl border bg-white px-5 py-2.5 text-sm font-bold shadow-sm transition-colors"
            >
              {showAll
                ? "Show fewer FAQs"
                : `Show all ${filtered.length} FAQs`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

