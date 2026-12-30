import Image from "next/image";
import { BadgeCheck, BookOpenCheck, ClipboardCheck } from "lucide-react";

import { Reveal } from "@/components/shared/motion-primitives";
import { DIFFERENTIATORS, type Differentiator } from "@/config/swec-data";

const DIFF_ICONS: Record<Differentiator["iconName"], typeof BookOpenCheck> = {
  BookOpenCheck,
  ClipboardCheck,
  BadgeCheck,
};

export function DifferentiatorsSection() {
  return (
    <section
      id="what-sets-us-apart"
      aria-labelledby="apart-heading"
      className="bg-secondary py-[var(--spacing-section)]"
    >
      <div className="site-container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-brand text-xs font-bold tracking-[0.14em] uppercase">
            The SWEC Difference
          </p>
          <h2
            id="apart-heading"
            className="text-brand-navy mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-[2.25rem]"
          >
            What Sets SWEC Visa Apart as Ahmedabad’s Top Study Visa Consultant?
          </h2>
          <p className="mt-3.5 text-base text-slate-600">
            We take pride in offering a transparent, personalized experience
            backed by recognized international accreditations.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {DIFFERENTIATORS.map((item, index) => {
            const Icon = DIFF_ICONS[item.iconName];
            return (
              <Reveal key={item.title} delay={index * 0.06}>
                <div className="flex h-full flex-col rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-7">
                  <div className="bg-accent text-brand-navy flex h-12 w-12 items-center justify-center rounded-xl">
                    <Icon className="text-brand h-6 w-6" />
                  </div>
                  <h3 className="text-brand-navy mt-5 text-lg font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Authentic Accreditations Trust Strip */}
        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-col items-center justify-between gap-6 rounded-2xl border border-slate-200 bg-white px-6 py-7 shadow-sm md:flex-row md:px-10">
            <div className="text-center md:text-left">
              <p className="text-brand text-xs font-bold tracking-[0.14em] uppercase">
                Globally Accredited
              </p>
              <h3 className="text-brand-navy mt-1.5 text-xl font-bold">
                Recognized & Certified Study Abroad Experts
              </h3>
              <p className="mt-1 max-w-lg text-sm text-slate-600">
                Trusted by students and international partner institutions with
                official ICEF Agency Status (#5787) and British Council UK
                Certified Counsellor credentials.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6">
              <div className="flex h-24 w-28 items-center justify-center rounded-xl border border-slate-100 bg-slate-50/70 p-2">
                <Image
                  src="/images/accreditation.png"
                  alt="ICEF Accredited Trusted Agency #5787"
                  width={90}
                  height={105}
                  className="h-20 w-auto object-contain"
                />
              </div>
              <div className="flex h-24 w-36 items-center justify-center rounded-xl border border-slate-100 bg-slate-50/70 p-2">
                <Image
                  src="/images/british-council.png"
                  alt="British Council UK Certified Counsellor"
                  width={130}
                  height={104}
                  className="h-20 w-auto object-contain"
                />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

