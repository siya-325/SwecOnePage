import {
  CheckCircle2,
  FileText,
  GraduationCap,
  MessageSquare,
  Mic,
  PlaneTakeoff,
  ShieldCheck,
} from "lucide-react";

import { Reveal } from "@/components/shared/motion-primitives";
import { PROCESS_STEPS, type ProcessStep } from "@/config/swec-data";

const STEP_ICONS: Record<ProcessStep["iconName"], typeof MessageSquare> = {
  MessageSquare,
  GraduationCap,
  FileText,
  ShieldCheck,
  Mic,
  PlaneTakeoff,
};

export function ApplicationProcessSection() {
  return (
    <section
      id="application-process"
      aria-labelledby="process-heading"
      className="bg-white py-[var(--spacing-section)]"
    >
      <div className="site-container">
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-brand text-xs font-bold tracking-[0.14em] uppercase">
            How It Works
          </p>
          <h2
            id="process-heading"
            className="text-brand-navy mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-[2.25rem]"
          >
            SWEC Visa’s Step-by-Step Student Visa Application Process
          </h2>
          <p className="mt-3.5 text-base text-slate-600">
            Securing a student visa is a crucial milestone toward your global
            education. Here is how our Ahmedabad consultants guide you smoothly
            from initial counselling to pre-departure readiness.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROCESS_STEPS.map((item, index) => {
            const Icon = STEP_ICONS[item.iconName];
            return (
              <Reveal key={item.step} delay={index * 0.05}>
                <article className="hover:border-brand/40 relative flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:shadow-md">
                  <div className="flex items-center justify-between gap-3">
                    <div className="bg-brand-navy flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-sm">
                      <Icon className="h-5.5 w-5.5 text-[#59c7f7]" />
                    </div>
                    <span className="font-heading text-3xl font-extrabold tracking-tight text-slate-200">
                      0{item.step}
                    </span>
                  </div>

                  <h3 className="text-brand-navy mt-5 text-lg font-bold">
                    {item.step}. {item.title}
                  </h3>
                  <p className="text-brand mt-1 text-xs font-semibold tracking-wide uppercase">
                    {item.subtitle}
                  </p>

                  <div className="mt-3 flex-1 space-y-2.5 text-sm leading-relaxed text-slate-600">
                    {item.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>

                  {item.checklist && (
                    <ul className="bg-brand-soft/70 mt-4 grid grid-cols-1 gap-2 rounded-xl border border-slate-100 p-3.5">
                      {item.checklist.map((entry) => (
                        <li
                          key={entry}
                          className="text-brand-navy flex items-center gap-2 text-xs font-semibold"
                        >
                          <CheckCircle2 className="text-brand h-3.5 w-3.5 shrink-0" />
                          <span>{entry}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

