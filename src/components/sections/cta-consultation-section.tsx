import { CheckCircle2, Mail, MapPin, PhoneCall } from "lucide-react";

import { ConsultationForm } from "@/components/shared/consultation-form";
import { Reveal } from "@/components/shared/motion-primitives";
import { siteConfig } from "@/config/site";

export function CtaConsultationSection() {
  return (
    <section
      id="book-consultation"
      aria-labelledby="cta-heading"
      className="from-brand-navy to-brand-dark relative scroll-mt-6 overflow-hidden bg-gradient-to-br via-[#063a7c] py-[var(--spacing-section)] text-white"
    >
      <div
        aria-hidden="true"
        className="bg-brand/20 pointer-events-none absolute top-1/2 -right-24 h-96 w-96 -translate-y-1/2 rounded-full blur-3xl"
      />

      <div className="site-container relative">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-bold tracking-[0.14em] text-[#59c7f7] uppercase">
              Get Started Today
            </p>
            <h2
              id="cta-heading"
              className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl lg:text-[2.35rem]"
            >
              Get Started with SWEC Visa Today — Your Trusted Ahmedabad Visa
              Consultant
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-200">
              Are you ready to begin your study abroad journey? Let SWEC Visa be
              your trusted partner in securing your student visa with expert,
              end-to-end support tailored to your goals.
            </p>

            <ul className="mt-6 space-y-2.5 text-sm text-slate-100">
              {[
                "Free profile & eligibility assessment",
                "Transparent advice on universities, tuition & scholarships",
                "Dedicated checklist & SOP/LOR review",
              ].map((point) => (
                <li key={point} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#59c7f7]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <a
                href={siteConfig.phoneHref}
                className="hover:border-brand flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm transition-colors hover:bg-white/15"
              >
                <span className="bg-brand flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white">
                  <PhoneCall className="h-4.5 w-4.5" />
                </span>
                <div>
                  <span className="block text-[11px] font-medium text-sky-200">
                    Call Ahmedabad Desk
                  </span>
                  <span className="block text-sm font-bold text-white">
                    {siteConfig.phone}
                  </span>
                </div>
              </a>

              <a
                href={siteConfig.emailHref}
                className="hover:border-brand flex items-center gap-3 rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm transition-colors hover:bg-white/15"
              >
                <span className="bg-brand flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-white">
                  <Mail className="h-4.5 w-4.5" />
                </span>
                <div className="min-w-0">
                  <span className="block text-[11px] font-medium text-sky-200">
                    Email Us
                  </span>
                  <span className="block truncate text-sm font-bold text-white">
                    {siteConfig.email}
                  </span>
                </div>
              </a>
            </div>

            <p className="mt-5 flex items-center gap-2 text-xs text-sky-200/90">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-[#59c7f7]" />
              502, ABC-II, H.L. College Road, Off C.G. Road, Ahmedabad, Gujarat
            </p>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-6">
            <ConsultationForm
              idPrefix="cta"
              heading="Book a Free Session with Experts"
              subheading="Fill in your details and our counsellor will call you back with personalized options."
              submitLabel="Request Free Callback"
              listenForCountryEvent
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

