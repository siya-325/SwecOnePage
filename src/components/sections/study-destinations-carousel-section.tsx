"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { SELECT_COUNTRY_EVENT } from "@/components/shared/consultation-form";
import { STUDY_DESTINATION_CARDS } from "@/config/swec-data";
import { cn } from "@/lib/utils";

const TOTAL = STUDY_DESTINATION_CARDS.length;
const AUTOPLAY_MS = 3000;
const TRANSITION_MS = 500;

/**
 * Exact replica of the "Countries We Consult for Study Abroad" carousel section
 * from https://swecvisaconsultant.com/student-visa-consultant/.
 * Displays 5 cards on desktop, 3 on tablet, 2 on mobile with infinite autoplay
 * (3s interval, pause on hover) and pagination bullets.
 */
export function StudyDestinationsCarouselSection() {
  const [slidesToShow, setSlidesToShow] = useState(5);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isAnimating, setIsAnimating] = useState(true);

  // Extended list lets us loop seamlessly past the last card without snapping backward
  const extendedCards = [
    ...STUDY_DESTINATION_CARDS,
    ...STUDY_DESTINATION_CARDS.slice(0, 5),
  ];

  useEffect(() => {
    const updateSlides = () => {
      if (window.innerWidth < 640) {
        setSlidesToShow(2);
      } else if (window.innerWidth < 1024) {
        setSlidesToShow(3);
      } else {
        setSlidesToShow(5);
      }
    };
    updateSlides();
    window.addEventListener("resize", updateSlides);
    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setIsAnimating(true);
      setCurrentIndex((prev) => prev + 1);
    }, AUTOPLAY_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  // Reset seamlessly back to index 0 once the cloned slide finishes animating
  const handleTransitionEnd = () => {
    if (currentIndex >= TOTAL) {
      setIsAnimating(false);
      setCurrentIndex((prev) => prev - TOTAL);
    }
  };

  // Re-enable transitions after an instant seamless jump
  useEffect(() => {
    if (!isAnimating) {
      const raf = window.requestAnimationFrame(() => {
        setIsAnimating(true);
      });
      return () => window.cancelAnimationFrame(raf);
    }
    return undefined;
  }, [isAnimating]);

  const handlePrev = () => {
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev <= 0 ? TOTAL - 1 : prev - 1));
  };

  const handleNext = () => {
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev >= TOTAL ? 0 : prev + 1));
  };

  const handleCardClick = (formOptionValue?: string) => {
    if (formOptionValue) {
      window.dispatchEvent(
        new CustomEvent(SELECT_COUNTRY_EVENT, {
          detail: { country: formOptionValue },
        }),
      );
    }
    const target = document.getElementById("book-consultation");
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const activeDot = ((currentIndex % TOTAL) + TOTAL) % TOTAL;
  const slideWidthPercent = 100 / slidesToShow;

  return (
    <section
      id="countries-we-consult"
      aria-labelledby="countries-consult-heading"
      className="bg-[#01214A] py-[60px] text-white"
    >
      <div className="mx-auto w-full max-w-[1200px] px-4 sm:px-6">
        {/* Heading & Intro Copy (exact match) */}
        <div className="mx-auto max-w-4xl text-center">
          <h2
            id="countries-consult-heading"
            className="text-3xl leading-[1.2] font-bold tracking-tight text-white sm:text-[36px]"
          >
            Countries We Consult for Study Abroad
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-[15.5px]">
            Choosing where to study is an important first step. Our counsellors
            can help you compare study destinations based on your course,
            academic profile, budget and plans after graduation. Explore the
            countries for study abroad below, then speak with our team about the
            options that fit your goals.
          </p>
        </div>

        {/* Tab Label (exact match) */}
        <p className="mt-10 text-center text-[21px] font-semibold text-[#009EE3]">
          Education Destination
        </p>

        {/* Carousel Track */}
        <div
          className="group relative mt-6"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
          role="region"
          aria-roledescription="carousel"
          aria-label="Study abroad countries"
        >
          <div className="overflow-hidden">
            <div
              className="flex"
              onTransitionEnd={handleTransitionEnd}
              style={{
                transform: `translate3d(-${currentIndex * slideWidthPercent}%, 0, 0)`,
                transition: isAnimating
                  ? `transform ${TRANSITION_MS}ms ease`
                  : "none",
              }}
            >
              {extendedCards.map((country, idx) => (
                <div
                  key={`${country.id}-${idx}`}
                  className="shrink-0 px-[5px]"
                  style={{ width: `${slideWidthPercent}%` }}
                >
                  <button
                    type="button"
                    onClick={() => handleCardClick(country.formOptionValue)}
                    className="group/card flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[22px] bg-white text-center shadow-md transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#009EE3]"
                  >
                    <div className="relative aspect-[370/339] w-full overflow-hidden bg-slate-100">
                      <Image
                        src={country.image}
                        alt={country.alt}
                        fill
                        sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 20vw"
                        className="object-cover transition-transform duration-500 group-hover/card:scale-105"
                      />
                    </div>
                    <div className="flex flex-1 items-center justify-center bg-white px-2 py-4">
                      <span className="font-heading text-[14px] font-bold text-[#01214A] sm:text-[15px]">
                        {country.label}
                      </span>
                    </div>
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Subtle Prev / Next Controls on Hover */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous country"
            className="absolute top-1/2 -left-3 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#01214A]/85 text-white opacity-0 shadow-lg backdrop-blur-sm transition-all group-hover:opacity-100 hover:border-[#009EE3] hover:bg-[#009EE3] focus-visible:opacity-100 sm:flex"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next country"
            className="absolute top-1/2 -right-3 hidden h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-[#01214A]/85 text-white opacity-0 shadow-lg backdrop-blur-sm transition-all group-hover:opacity-100 hover:border-[#009EE3] hover:bg-[#009EE3] focus-visible:opacity-100 sm:flex"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Pagination Bullets */}
          <div
            className="mt-6 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Carousel pagination"
          >
            {STUDY_DESTINATION_CARDS.map((card, dotIndex) => {
              const active = dotIndex === activeDot;
              return (
                <button
                  key={card.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show ${card.label}`}
                  onClick={() => {
                    setIsAnimating(true);
                    setCurrentIndex(dotIndex);
                  }}
                  className={cn(
                    "h-2 cursor-pointer rounded-full transition-all duration-200",
                    active
                      ? "w-5 bg-[#009EE3]"
                      : "w-2 bg-white/35 hover:bg-white/60",
                  )}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
