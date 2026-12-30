"use client";

import { useEffect, useId, useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, ShieldCheck } from "lucide-react";

import { FORM_COUNTRIES, FORM_VISA_TYPES } from "@/config/swec-data";
import { cn } from "@/lib/utils";

interface ConsultationFormProps {
  idPrefix?: string;
  heading?: string;
  subheading?: string;
  submitLabel?: string;
  listenForCountryEvent?: boolean;
  className?: string;
}

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  visaType: string;
  agreed: boolean;
}

const INITIAL_STATE: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  country: "",
  visaType: "Student Visa",
  agreed: false,
};

export const SELECT_COUNTRY_EVENT = "swec:select-country";

export function ConsultationForm({
  idPrefix = "consult",
  heading = "Get Free Consultation",
  subheading = "Speak with our Ahmedabad student visa experts.",
  submitLabel = "Book Free Session",
  listenForCountryEvent = false,
  className,
}: ConsultationFormProps) {
  const reactId = useId();
  const prefix = `${idPrefix}-${reactId}`;

  const [values, setValues] = useState<FormState>(INITIAL_STATE);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!listenForCountryEvent) return;
    const handleSelect = (event: Event) => {
      const customEvent = event as CustomEvent<{ country?: string }>;
      const chosen = customEvent.detail?.country;
      if (chosen) {
        setValues((prev) => ({ ...prev, country: chosen }));
        setSubmitted(false);
        setError(null);
      }
    };
    window.addEventListener(SELECT_COUNTRY_EVENT, handleSelect);
    return () => window.removeEventListener(SELECT_COUNTRY_EVENT, handleSelect);
  }, [listenForCountryEvent]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!values.firstName.trim()) {
      setError("Please enter your first name.");
      return;
    }
    if (!values.email.trim() || !values.email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    if (values.phone.replace(/\D/g, "").length < 8) {
      setError("Please enter a valid phone number.");
      return;
    }
    if (!values.country) {
      setError("Please select your preferred study destination.");
      return;
    }
    if (!values.visaType) {
      setError("Please select a visa type.");
      return;
    }
    if (!values.agreed) {
      setError("Please agree to the Terms and Conditions to continue.");
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className={cn(
          "rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-xl sm:p-8",
          className,
        )}
      >
        <div className="flex flex-col items-center py-6 text-center">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h3 className="text-xl font-bold text-brand-navy">
            Request Received!
          </h3>
          <p className="mt-2 max-w-sm text-sm text-slate-600">
            Thank you,{" "}
            <span className="font-semibold text-slate-900">
              {values.firstName}
            </span>
            . Our Ahmedabad counselling team will reach out shortly about your{" "}
            <span className="font-semibold text-slate-900">
              {values.visaType}
            </span>{" "}
            for{" "}
            <span className="font-semibold text-slate-900">
              {values.country}
            </span>
            .
          </p>
          <button
            type="button"
            onClick={() => {
              setValues(INITIAL_STATE);
              setSubmitted(false);
            }}
            className="mt-6 inline-flex cursor-pointer items-center justify-center rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-brand-navy transition-colors hover:bg-secondary"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "shadow-brand-dark/15 rounded-2xl border border-slate-200/80 bg-white p-6 text-slate-900 shadow-2xl sm:p-7",
        className,
      )}
    >
      <div className="mb-5">
        <h3 className="text-brand-navy text-xl font-bold tracking-tight sm:text-[1.35rem]">
          {heading}
        </h3>
        <p className="mt-1 text-sm text-slate-600">{subheading}</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${prefix}-first`}
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              First Name <span className="text-destructive">*</span>
            </label>
            <input
              id={`${prefix}-first`}
              type="text"
              placeholder="First Name"
              autoComplete="given-name"
              value={values.firstName}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, firstName: e.target.value }))
              }
              className="border-input focus:border-brand focus:ring-brand/20 h-10.5 w-full rounded-lg border bg-white px-3 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:ring-2 focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor={`${prefix}-last`}
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Last Name
            </label>
            <input
              id={`${prefix}-last`}
              type="text"
              placeholder="Last Name"
              autoComplete="family-name"
              value={values.lastName}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, lastName: e.target.value }))
              }
              className="border-input focus:border-brand focus:ring-brand/20 h-10.5 w-full rounded-lg border bg-white px-3 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:ring-2 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${prefix}-email`}
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Email <span className="text-destructive">*</span>
            </label>
            <input
              id={`${prefix}-email`}
              type="email"
              placeholder="you@example.com"
              autoComplete="email"
              value={values.email}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, email: e.target.value }))
              }
              className="border-input focus:border-brand focus:ring-brand/20 h-10.5 w-full rounded-lg border bg-white px-3 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:ring-2 focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor={`${prefix}-phone`}
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Phone <span className="text-destructive">*</span>
            </label>
            <input
              id={`${prefix}-phone`}
              type="tel"
              placeholder="+91 98XXX XXXXX"
              autoComplete="tel"
              value={values.phone}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, phone: e.target.value }))
              }
              className="border-input focus:border-brand focus:ring-brand/20 h-10.5 w-full rounded-lg border bg-white px-3 text-sm text-slate-900 transition-colors placeholder:text-slate-400 focus:ring-2 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
          <div>
            <label
              htmlFor={`${prefix}-country`}
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Country Interested <span className="text-destructive">*</span>
            </label>
            <select
              id={`${prefix}-country`}
              value={values.country}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, country: e.target.value }))
              }
              className="border-input focus:border-brand focus:ring-brand/20 h-10.5 w-full rounded-lg border bg-white px-3 text-sm text-slate-900 transition-colors focus:ring-2 focus:outline-none"
            >
              <option value="">Select Country</option>
              {FORM_COUNTRIES.map((country) => (
                <option key={country} value={country}>
                  {country}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label
              htmlFor={`${prefix}-visa`}
              className="mb-1 block text-xs font-semibold text-slate-700"
            >
              Visa Type <span className="text-destructive">*</span>
            </label>
            <select
              id={`${prefix}-visa`}
              value={values.visaType}
              onChange={(e) =>
                setValues((prev) => ({ ...prev, visaType: e.target.value }))
              }
              className="border-input focus:border-brand focus:ring-brand/20 h-10.5 w-full rounded-lg border bg-white px-3 text-sm text-slate-900 transition-colors focus:ring-2 focus:outline-none"
            >
              {FORM_VISA_TYPES.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </div>
        </div>

        <label
          htmlFor={`${prefix}-agree`}
          className="flex cursor-pointer items-start gap-2.5 pt-1 text-xs leading-snug text-slate-600"
        >
          <input
            id={`${prefix}-agree`}
            type="checkbox"
            checked={values.agreed}
            onChange={(e) =>
              setValues((prev) => ({ ...prev, agreed: e.target.checked }))
            }
            className="border-input accent-brand mt-0.5 h-4 w-4 shrink-0 rounded"
          />
          <span>
            I agree to the Terms and Conditions and authorize SWEC Visa to
            contact me regarding my enquiry.
          </span>
        </label>

        {error && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          className="group bg-brand shadow-brand/25 hover:bg-brand-royal focus-visible:outline-brand inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-5 text-sm font-bold text-white shadow-md transition-all focus-visible:outline-2 focus-visible:outline-offset-2"
        >
          <span>{submitLabel}</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </button>

        <p className="flex items-center justify-center gap-1.5 pt-0.5 text-[11px] font-medium text-slate-500">
          <ShieldCheck className="text-brand h-3.5 w-3.5" />
          100% Free Initial Session · Your information stays confidential
        </p>
      </form>
    </div>
  );
}

