"use client";

import { useState } from "react";
import { Building2, Clock, Mail, MapPin, Phone } from "lucide-react";

import { Reveal } from "@/components/shared/motion-primitives";
import { OFFICE_LOCATIONS } from "@/config/swec-data";
import { cn } from "@/lib/utils";

export function OfficeLocationsSection() {
  const [activeId, setActiveId] = useState<string>(
    OFFICE_LOCATIONS[0]?.id ?? "ahmedabad",
  );
  const activeOffice =
    OFFICE_LOCATIONS.find((office) => office.id === activeId) ??
    OFFICE_LOCATIONS[0];

  if (!activeOffice) return null;

  return (
    <section
      id="offices"
      aria-labelledby="offices-heading"
      className="bg-white py-[var(--spacing-section)]"
    >
      <div className="site-container">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-brand text-xs font-bold tracking-[0.14em] uppercase">
            Our Offices
          </p>
          <h2
            id="offices-heading"
            className="text-brand-navy mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-[2.25rem]"
          >
            Visit SWEC Education & Immigration Services
          </h2>
          <p className="mt-3.5 text-base text-slate-600">
            Meet our expert counsellors in person at our Ahmedabad Head Office
            or connect with any of our branch offices in India, the UK, and
            Canada.
          </p>
        </Reveal>

        {/* Accessible branch tabs */}
        <div
          role="tablist"
          aria-label="SWEC office locations"
          className="bg-secondary mx-auto mt-10 flex w-fit flex-wrap justify-center gap-2 rounded-2xl border border-slate-200 p-1.5"
        >
          {OFFICE_LOCATIONS.map((office) => {
            const isSelected = office.id === activeId;
            return (
              <button
                key={office.id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                aria-controls={`panel-${office.id}`}
                id={`tab-${office.id}`}
                onClick={() => setActiveId(office.id)}
                className={cn(
                  "cursor-pointer rounded-xl px-4 py-2 text-sm font-semibold transition-all sm:px-5",
                  isSelected
                    ? "bg-brand-navy text-white shadow-sm"
                    : "hover:text-brand-navy text-slate-700 hover:bg-white",
                )}
              >
                {office.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Active Office Card */}
        <div
          role="tabpanel"
          id={`panel-${activeOffice.id}`}
          aria-labelledby={`tab-${activeOffice.id}`}
          className="bg-brand-soft/60 mx-auto mt-8 max-w-4xl rounded-2xl border border-slate-200 p-6 shadow-sm sm:p-9"
        >
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div className="max-w-xl">
              <span className="bg-accent text-brand-navy inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold">
                <Building2 className="text-brand h-3.5 w-3.5" />
                {activeOffice.badge}
              </span>
              <h3 className="text-brand-navy mt-3 text-2xl font-extrabold">
                {activeOffice.heading}
              </h3>
              <p className="mt-1 text-sm font-semibold text-slate-600">
                {activeOffice.organization}
              </p>

              <div className="mt-5 flex items-start gap-3 text-sm leading-relaxed text-slate-700">
                <MapPin className="text-brand mt-0.5 h-5 w-5 shrink-0" />
                <span>{activeOffice.address}</span>
              </div>

              {activeOffice.hours && (
                <div className="mt-3 flex items-center gap-3 text-sm text-slate-600">
                  <Clock className="text-brand h-4.5 w-4.5 shrink-0" />
                  <span>{activeOffice.hours}</span>
                </div>
              )}
            </div>

            <div className="flex shrink-0 flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 md:min-w-[270px]">
              <p className="text-xs font-bold tracking-wider text-slate-500 uppercase">
                Direct Contact
              </p>

              {activeOffice.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="text-brand-navy hover:text-brand inline-flex items-center gap-2.5 text-sm font-bold transition-colors"
                >
                  <span className="bg-accent text-brand flex h-8 w-8 shrink-0 items-center justify-center rounded-lg">
                    <Phone className="h-4 w-4" />
                  </span>
                  <span>{phone.label}</span>
                </a>
              ))}

              <a
                href={activeOffice.emailHref}
                className="hover:text-brand inline-flex items-center gap-2.5 text-sm font-semibold text-slate-700 transition-colors"
              >
                <span className="bg-accent text-brand flex h-8 w-8 shrink-0 items-center justify-center rounded-lg">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="break-all">{activeOffice.email}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

