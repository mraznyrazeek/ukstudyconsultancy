
"use client";

import Image from "next/image";
import Link from "next/link";
import * as React from "react";

const NAVY = "#0B1220";

export default function Hero() {
  return (
    <section className="relative isolate">
      <div className="relative w-full aspect-[4/5] md:aspect-[16/9] bg-black">
        <Image
          src="/hero.png"
          alt="Students in front of Big Ben and the UK skyline"
          fill
          priority
          sizes="100vw"
          className="
            object-cover
            object-[50%_40%]     /* default focal point */
            md:object-[50%_42%]  /* slight nudge on md+ */
            lg:object-[50%_44%]  /* small compensation on large screens */
          "
        />

        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, rgba(0,0,0,0.60), rgba(0,0,0,0.35) 45%, rgba(0,0,0,0.22))",
          }}
        />

        <div className="absolute inset-0">
          <div className="mx-auto h-full w-full max-w-7xl px-4 sm:px-6">
            <div
              className="
                flex h-full
                items-start md:items-center   /* top on mobile, center from md+ */
                justify-start                 /* left aligned */
                pt-16 sm:pt-20 md:pt-0
              "
            >
              <div className="max-w-3xl text-left text-white">
                <p className="text-xs sm:text-[13px] uppercase tracking-[0.24em] text-white/85">
                  UK • Admissions • Guidance
                </p>

                <h1 className="mt-4 font-[var(--font-playfair)] font-semibold leading-[1.06] text-[36px] sm:text-[54px] lg:text-[64px]">
                  Connecting you to the{" "}
                  <span className="text-cyan-300">right university</span> in the UK
                </h1>

                <p className="mt-4 max-w-xl text-[15px] leading-7 text-white/85">
                  Shortlisting, offers, CAS, and visa handled with precision and care.
                  Get personal guidance from advisors who know UK admissions inside out.
                </p>

                <div className="mt-8 flex flex-wrap gap-3">
                  <PrimaryCta />
                  <SecondaryCta />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="h-2 w-full" style={{ backgroundColor: NAVY }} />
    </section>
  );
}

function PrimaryCta() {
  const onClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.dispatchEvent(new Event("open-consult"));
  };

  return (
    <Link
      href="/#contact"
      onClick={onClick}
      className="
        inline-flex h-12 items-center justify-center
        rounded-2xl px-5 sm:px-6
        bg-gradient-to-b from-blue-500 to-blue-600 text-white font-medium
        shadow-[0_12px_30px_-12px_rgba(37,99,235,0.6)]
        hover:from-blue-500/95 hover:to-blue-600/95
        focus:outline-none focus:ring-2 focus:ring-blue-400/50
        transition
      "
    >
      Book free consultation
    </Link>
  );
}

function SecondaryCta() {
  return (
    <Link
      href="#services"
      className="
        inline-flex h-12 items-center justify-center
        rounded-2xl px-5 sm:px-6
        bg-white/10 text-white/95 backdrop-blur
        ring-1 ring-white/20 hover:bg-white/14
        focus:outline-none focus:ring-2 focus:ring-cyan-400/40
        transition
      "
    >
      Explore services
      <svg
        className="ml-2 h-4 w-4"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden
      >
        <path d="M5 12h14" />
        <path d="M13 5l7 7-7 7" />
      </svg>
    </Link>
  );
}
