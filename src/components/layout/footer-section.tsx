"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from "lucide-react";

import { siteConfig } from "@/config/site";

export function FooterSection() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setError(null);
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer className="bg-brand-dark text-slate-200">
      {/* Top CTA banner inside footer */}
      <div className="border-b border-white/10">
        <div className="site-container flex flex-col items-start justify-between gap-6 py-12 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Your Study Abroad Journey Starts Here!
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Speak directly with SWEC’s certified overseas education
              counsellors in Ahmedabad for free guidance on admissions and
              student visas.
            </p>
          </div>
          <a
            href="#book-consultation"
            className="bg-brand shadow-brand/25 hover:bg-brand-royal inline-flex h-12 shrink-0 items-center gap-2 rounded-xl px-6 text-sm font-bold text-white shadow-lg transition-colors"
          >
            <span>Book Free Consultation</span>
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="site-container py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <div className="inline-flex rounded-xl bg-white px-3.5 py-2">
              <Image
                src="/images/swec-logo.png"
                alt="SWEC - Student World Educational Consultant"
                width={154}
                height={57}
                className="h-9 w-auto object-contain"
              />
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {siteConfig.legalName} — Trusted overseas education, student visa,
              and immigration consultants helping Ahmedabad students reach top
              universities worldwide.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {[
                { label: "Facebook", href: siteConfig.social.facebook },
                { label: "Instagram", href: siteConfig.social.instagram },
                { label: "LinkedIn", href: siteConfig.social.linkedin },
                { label: "YouTube", href: siteConfig.social.youtube },
                { label: "X", href: siteConfig.social.twitter },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:border-brand hover:bg-brand rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Ahmedabad Contact Column */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">
              Ahmedabad Head Office
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#59c7f7]" />
                <span>
                  502, ABC-II, H.L. College Road, Off C.G. Road, Ahmedabad,
                  Gujarat
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#59c7f7]" />
                <a
                  href={siteConfig.phoneHref}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.phone}
                </a>
                <span className="text-white/30">·</span>
                <a
                  href={siteConfig.secondaryPhoneHref}
                  className="transition-colors hover:text-white"
                >
                  {siteConfig.secondaryPhone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#59c7f7]" />
                <a
                  href={siteConfig.emailHref}
                  className="break-all transition-colors hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              <a
                href={siteConfig.apps.playStore}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:border-brand rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
              >
                Google Play App
              </a>
              <a
                href={siteConfig.apps.appStore}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:border-brand rounded-lg border border-white/20 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-white/10"
              >
                Apple App Store
              </a>
            </div>
          </div>

          {/* Newsletter Column */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-bold tracking-wider text-white uppercase">
              Subscribe To Our Newsletter
            </h3>
            <p className="mt-3 text-sm text-slate-300">
              Receive updates on visa rule changes, university intakes, and
              scholarship opportunities.
            </p>

            {subscribed ? (
              <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-3 text-sm font-medium text-emerald-200">
                <CheckCircle2 className="h-4.5 w-4.5 shrink-0" />
                <span>You’re subscribed to SWEC updates!</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="mt-4 flex flex-col gap-2.5 sm:flex-row"
                noValidate
              >
                <label htmlFor="newsletter-email" className="sr-only">
                  Your Email Address
                </label>
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Your Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="focus:border-brand focus:ring-brand/30 h-10.5 flex-1 rounded-lg border border-white/20 bg-white/10 px-3.5 text-sm text-white placeholder:text-slate-400 focus:ring-2 focus:outline-none"
                />
                <button
                  type="submit"
                  className="bg-brand hover:bg-brand-royal h-10.5 shrink-0 cursor-pointer rounded-lg px-4 text-sm font-bold text-white transition-colors"
                >
                  Subscribe
                </button>
              </form>
            )}
            {error && (
              <p role="alert" className="mt-2 text-xs text-red-300">
                {error}
              </p>
            )}
          </div>
        </div>

        {/* Bottom Copyright Line */}
        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {siteConfig.legalName}. All rights
            reserved.
          </p>
          <p>ICEF Accredited Agency #5787 · British Council Certified</p>
        </div>
      </div>
    </footer>
  );
}

