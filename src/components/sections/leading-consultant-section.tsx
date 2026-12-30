import { Award, Compass, MapPin, TrendingUp } from "lucide-react";

import { Reveal } from "@/components/shared/motion-primitives";
import { TRUST_PILLARS, type TrustPillar } from "@/config/swec-data";

const PILLAR_ICONS: Record<TrustPillar["iconName"], typeof Award> = {
  Award,
  TrendingUp,
  Compass,
  MapPin,
};

export function LeadingConsultantSection() {
  return (
    <section
      id="leading-consultant"
      aria-labelledby="leading-heading"
      className="bg-brand-dark relative overflow-hidden py-[var(--spacing-section)] text-white"
    >
      <div
        aria-hidden="true"
        className="bg-brand/15 pointer-events-none absolute -top-28 right-0 h-96 w-96 rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="bg-brand-royal/20 pointer-events-none absolute bottom-0 left-0 h-80 w-80 rounded-full blur-3xl"
      />

      <div className="site-container relative">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold tracking-[0.14em] text-[#59c7f7] uppercase">
            Proven Track Record
          </p>
          <h2
            id="leading-heading"
            className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-[2.25rem]"
          >
            Ahmedabad’s Leading Student Visa Consultant
          </h2>
          <p className="mt-3.5 text-base text-slate-300">
            Choosing the right visa consultant is crucial for a successful
            application. Here is why students across Ahmedabad and Gujarat trust
            SWEC Visa with their overseas education dreams.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TRUST_PILLARS.map((pillar, index) => {
            const Icon = PILLAR_ICONS[pillar.iconName];
            return (
              <Reveal key={pillar.number} delay={index * 0.06}>
                <div className="hover:border-brand/50 flex h-full gap-5 rounded-2xl border border-white/12 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:bg-white/[0.08] sm:p-7">
                  <div className="bg-brand/20 flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-[#59c7f7]">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <span className="font-mono text-xs font-semibold text-[#59c7f7]">
                      {pillar.number}
                    </span>
                    <h3 className="mt-1 text-lg font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

