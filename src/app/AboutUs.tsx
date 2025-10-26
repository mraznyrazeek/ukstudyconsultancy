// src/app/AboutUs.tsx
"use client";

import Image from "next/image";
import * as React from "react";

const NAVY = "#0B1220";

export default function AboutUs() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden"
      style={{ backgroundColor: NAVY }}
    >
      <BgTexture />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 lg:py-24">
        {/* Two grid ROWS:
            - Row 1: left copy (flex column) + right media card
            - Row 2: step strip (only under the image on lg+)
        */}
        <div className="grid gap-y-10 lg:gap-y-12 lg:gap-x-14 xl:gap-x-16 lg:grid-cols-12">
          {/* ROW 1 — LEFT (flex column so bottom aligns to image bottom) */}
          <div className="lg:col-span-6 xl:col-span-5 flex flex-col h-full">
            <div>
              <p className="text-[11px] font-semibold tracking-[0.24em] text-white/60">
                ABOUT US
              </p>
              <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold leading-tight text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-cyan-200">
                Student-first, end-to-end UK admissions support
              </h2>
              <p className="mt-5 max-w-[54ch] text-base sm:text-[17px] leading-7 text-white/85">
                Our team helps you get into and thrive at the right UK university.
                From course matching to SOP/Personal Statement & CV editing, scholarship
                guidance, CAS & credibility-interview prep, and UKVI visa support every
                step is handled with care. Unlike agencies that stop at shortlisting,
                we stay with you from day one to graduation.
              </p>
            </div>

            {/* spacer grows, pushing pills to the bottom of Row 1 */}
            <div className="flex-1" />

            {/* feature pills — baseline will align with image bottom */}
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-[48rem]">
              <Feature>Admissions & course matching</Feature>
              <Feature>Scholarships & financial planning</Feature>
              <Feature>CAS & credibility interview prep</Feature>
              <Feature>UKVI visa guidance & checks</Feature>
            </ul>
          </div>

          {/* ROW 1 — RIGHT (media card) */}
          <div className="lg:col-span-6 xl:col-span-7 lg:pl-2 xl:pl-6">
            <div className="relative">
              <Glow />
              <figure className="relative overflow-hidden rounded-[24px] ring-1 ring-white/15 shadow-2xl">
                <Image
                  src="/hero.jpg"
                  alt="Students celebrating after receiving UK university offers"
                  width={1440}
                  height={900}
                  className="w-full h-[380px] sm:h-[440px] lg:h-[520px] object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/35" />
                <figcaption className="absolute inset-x-0 bottom-0 p-4">
                  <Badge>
                    <CheckIcon className="h-4 w-4" />
                    Real guidance. Real outcomes. From admission to arrival.
                  </Badge>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


function BgTexture() {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "radial-gradient(720px 360px at 25% -10%, rgba(59,130,246,.35), transparent 60%), radial-gradient(560px 300px at 85% -20%, rgba(14,165,233,.28), transparent 60%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.12) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />
    </>
  );
}

function Glow() {
  return (
    <div className="absolute -inset-5 -z-10 rounded-[28px] bg-gradient-to-br from-cyan-300/18 to-blue-400/10 blur-2xl" />
  );
}

function Feature({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 rounded-2xl bg-white/5 ring-1 ring-white/10 px-4 py-3">
      <CheckIcon className="mt-0.5 h-5 w-5 text-cyan-200" />
      <span className="text-sm text-white/95 leading-snug">{children}</span>
    </li>
  );
}

function Step({ number, title }: { number: string; title: string }) {
  return (
    <li className="flex items-center gap-3 rounded-2xl bg-white/6 ring-1 ring-white/10 px-4 py-3 text-white/90">
      <span className="text-[11px] font-semibold tracking-[0.18em] text-cyan-200/95">
        {number}
      </span>
      <span className="text-sm">{title}</span>
    </li>
  );
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-xl bg-black/45 px-3 py-2 text-white/95 ring-1 ring-white/15 backdrop-blur">
      {children}
    </div>
  );
}

function CheckIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
      <path
        d="M20 7L10 17l-6-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
