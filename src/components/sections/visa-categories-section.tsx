"use client";

import { ArrowRight, Check } from "lucide-react";

import { SELECT_COUNTRY_EVENT } from "@/components/shared/consultation-form";
import { Reveal } from "@/components/shared/motion-primitives";
import { VISA_CATEGORIES } from "@/config/swec-data";

const COUNTRY_ACCENTS: Record<string, string> = {
  CA: "bg-red-50 text-red-700 border-red-200",
  US: "bg-blue-50 text-blue-800 border-blue-200",
  UK: "bg-indigo-50 text-indigo-800 border-indigo-200",
  AU: "bg-sky-50 text-sky-800 border-sky-200",
  DE: "bg-amber-50 text-amber-800 border-amber-200",
};

export function VisaCategoriesSection() {
  const handleSelectCountry = (countryOption: string) => {
    window.dispatchEvent(
      new CustomEvent(SELECT_COUNTRY_EVENT, {
        detail: { country: countryOption },
      }),
    );
    const target = document.getElementById("book-consultation");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="visa-categories"
      aria-labelledby="visa-categories-heading"
      className="bg-secondary py-[var(--spacing-section)]"
    >
      <div className="site-container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-brand text-xs font-bold tracking-[0.14em] uppercase">
            Study Destinations
          </p>
          <h2
            id="visa-categories-heading"
            className="text-brand-navy mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-[2.25rem]"
          >
            Our Expertise in Various Student Visa Categories
          </h2>
          <p className="mt-3.5 text-base text-slate-600">
            Every country has its own student visa requirements. We provide
            specialized filing, documentation, and interview guidance across the
            world’s top study destinations.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {VISA_CATEGORIES.map((category, index) => (
            <Reveal
              key={category.id}
              delay={index * 0.05}
              className={
                index === 4 ? "md:col-span-2 lg:col-span-1" : undefined
              }
            >
              <article className="group hover:border-brand/40 hover:shadow-brand-dark/5 flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`font-heading inline-flex h-11 w-11 items-center justify-center rounded-xl border text-sm font-extrabold tracking-wide ${COUNTRY_ACCENTS[category.code] ?? "text-brand-navy border-slate-200 bg-slate-50"}`}
                  >
                    {category.code}
                  </span>
                  <div className="flex flex-wrap justify-end gap-1.5">
                    {category.visaTypes.map((visaType) => (
                      <span
                        key={visaType}
                        className="bg-accent text-brand-navy rounded-full px-2.5 py-1 text-[11px] font-semibold"
                      >
                        {visaType}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="text-brand-navy mt-5 text-xl font-bold">
                  {category.country}
                </h3>

                <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                  {category.description}
                </p>

                <ul className="mt-5 space-y-1.5 border-t border-slate-100 pt-4">
                  {category.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-slate-700"
                    >
                      <Check className="text-brand h-3.5 w-3.5 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={() => handleSelectCountry(category.formOptionValue)}
                  className="text-brand-navy hover:text-brand mt-5 inline-flex cursor-pointer items-center gap-1.5 text-sm font-bold transition-colors"
                >
                  <span>Enquire for {category.country}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

