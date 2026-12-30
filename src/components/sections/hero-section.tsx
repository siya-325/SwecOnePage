import Image from "next/image";
import { ArrowDownRight, CheckCircle2, PhoneCall } from "lucide-react";

import { ConsultationForm } from "@/components/shared/consultation-form";
import { siteConfig } from "@/config/site";
import { HERO_TRUST_STATS } from "@/config/swec-data";

/**
 * Single-page Hero Section (intentionally NO navbar).
 * Displays only the SWEC brand mark and a direct phone link inside the hero canvas.
 */
export function HeroSection() {
  return (
    <section
      aria-label="Hero"
      className="bg-brand-dark relative isolate overflow-hidden text-white"
    >
      {/* Background campus photography with rich navy editorial scrim */}
      <Image
        src="/images/study-abroad-hero.jpg"
        alt="Indian university students walking across an international campus"
        fill
        preload
        fetchPriority="high"
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-br from-[#01214a]/95 via-[#053169]/88 to-[#01214a]/80"
      />
      <div
        aria-hidden="true"
        className="bg-brand/20 pointer-events-none absolute -top-24 -right-24 -z-10 h-96 w-96 rounded-full blur-3xl"
      />
      <div
        aria-hidden="true"
        className="bg-brand-royal/25 pointer-events-none absolute -bottom-24 left-1/4 -z-10 h-80 w-80 rounded-full blur-3xl"
      />

      <div className="site-container pt-6 pb-16 sm:pt-8 sm:pb-20 lg:pb-24">
        {/* Compact brand identity line — NO navigation bar */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-white/15 pb-5 sm:mb-12">
          <div className="inline-flex items-center rounded-xl bg-white px-3.5 py-2 shadow-sm">
            <Image
              src="/images/swec-logo.png"
              alt="SWEC - Student World Educational Consultant"
              width={162}
              height={60}
              preload
              className="h-9 w-auto object-contain sm:h-10"
            />
          </div>

          <a
            href={siteConfig.phoneHref}
            className="group hover:border-brand hover:bg-brand inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm transition-colors"
          >
            <PhoneCall className="text-brand h-4 w-4 transition-colors group-hover:text-white" />
            <span>{siteConfig.phone}</span>
          </a>
        </div>

        {/* Two-column editorial hero + consultation card */}
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7 lg:pt-4">
            <div className="border-brand/40 bg-brand/15 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold tracking-wide text-sky-200 uppercase">
              <span className="bg-brand h-2 w-2 rounded-full" />
              Ahmedabad Head Office · C.G. Road
            </div>

            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-[3.15rem] lg:leading-[1.12]">
              Best Student Visa Consultants in Ahmedabad{" "}
              <span className="text-[#59c7f7]">
                | Expert Study Abroad Guidance
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Studying abroad is a life-changing opportunity that opens doors to
              global networks and enhanced career prospects. Whether you’re
              aiming to study in the{" "}
              <strong className="font-semibold text-white">
                UK, USA, Canada, Australia, or Germany
              </strong>
              , SWEC Visa guides you with personalized counselling, accurate
              documentation, and dedicated interview preparation.
            </p>

            {/* Quick trust checkmarks */}
            <ul className="mt-6 grid grid-cols-1 gap-2.5 text-sm text-slate-100 sm:grid-cols-2">
              {[
                "ICEF Accredited Agency (#5787)",
                "British Council Certified Counsellors",
                "SOP, LOR & Financial Documentation",
                "Mock Visa Interview Preparation",
              ].map((item) => (
                <li key={item} className="flex items-center gap-2.5">
                  <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-[#59c7f7]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#book-consultation"
                className="bg-brand shadow-brand/30 hover:bg-brand-royal inline-flex h-12 items-center gap-2 rounded-xl px-6 text-sm font-bold text-white shadow-lg transition-all"
              >
                <span>Book Free Consultation</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>
              <a
                href="#visa-categories"
                className="inline-flex h-12 items-center rounded-xl border border-white/30 bg-white/10 px-6 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                Explore Study Destinations
              </a>
            </div>

            {/* Trust Stats Strip */}
            <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-white/15 pt-7 sm:grid-cols-4">
              {HERO_TRUST_STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-xs font-medium text-sky-200/90">
                    {stat.label}
                  </dt>
                  <dd className="font-heading mt-0.5 text-2xl font-extrabold tracking-tight text-white">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right column inline consultation form */}
          <div className="lg:col-span-5" id="hero-consultation-form">
            <ConsultationForm
              idPrefix="hero"
              heading="Get Free Consultation"
              subheading="Start your student visa journey with Ahmedabad’s trusted overseas experts."
              submitLabel="Book Free Consultation"
              listenForCountryEvent
            />
          </div>
        </div>
      </div>
    </section>
  );
}

