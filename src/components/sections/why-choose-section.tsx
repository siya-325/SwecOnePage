import Image from "next/image";
import { CheckCircle2 } from "lucide-react";

import { Reveal } from "@/components/shared/motion-primitives";
import { WHY_CHOOSE_HIGHLIGHTS } from "@/config/swec-data";

export function WhyChooseSection() {
  return (
    <section
      id="why-choose-swec"
      aria-labelledby="why-choose-heading"
      className="bg-white py-[var(--spacing-section)]"
    >
      <div className="site-container">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Photo */}
          <Reveal className="lg:col-span-6">
            <div className="relative">
              <div
                aria-hidden="true"
                className="bg-secondary absolute -right-4 -bottom-4 hidden h-full w-full rounded-2xl sm:block"
              />
              <div className="shadow-brand-dark/5 relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-lg">
                <Image
                  src="/images/counseling-session.jpg"
                  alt="SWEC education counsellor guiding students in Ahmedabad office"
                  width={1200}
                  height={900}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>

              {/* Floating badge */}
              <div className="absolute right-5 -bottom-5 left-5 flex items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-3.5 shadow-lg sm:right-auto sm:left-6 sm:max-w-xs">
                <div>
                  <p className="font-heading text-brand-navy text-xl font-extrabold">
                    Free 1-on-1
                  </p>
                  <p className="text-xs font-medium text-slate-600">
                    Personalized profile evaluation at C.G. Road, Ahmedabad
                  </p>
                </div>
                <span className="bg-accent text-brand flex h-10 w-10 shrink-0 items-center justify-center rounded-full">
                  <CheckCircle2 className="h-5 w-5" />
                </span>
              </div>
            </div>
          </Reveal>

          {/* Editorial Copy */}
          <Reveal delay={0.08} className="pt-4 lg:col-span-6 lg:pt-0">
            <p className="text-brand text-xs font-bold tracking-[0.14em] uppercase">
              Why Choose SWEC Visa
            </p>
            <h2
              id="why-choose-heading"
              className="text-brand-navy mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-[2.15rem]"
            >
              Your Trusted Overseas Education Consultant in Ahmedabad
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              The path to studying abroad involves making many important
              decisions, from selecting the right course to submitting accurate
              visa documents. As an experienced overseas education consultant in
              Ahmedabad, SWEC Visa offers end-to-end services to help students
              make informed choices and navigate the complexities of visa
              applications.
            </p>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Our study abroad consultants have a deep understanding of embassy
              requirements, simplifying every stage of your application and
              giving your dream of international education the strongest
              possible start.
            </p>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {WHY_CHOOSE_HIGHLIGHTS.map((item) => (
                <div
                  key={item.title}
                  className="bg-brand-soft/60 hover:border-brand/40 hover:bg-accent/40 rounded-xl border border-slate-200/80 p-4 transition-colors"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="text-brand mt-0.5 h-4.5 w-4.5 shrink-0" />
                    <div>
                      <h3 className="text-brand-navy text-sm font-bold">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-slate-600">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

