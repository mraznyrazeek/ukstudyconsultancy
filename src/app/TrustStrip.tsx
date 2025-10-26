// src/app/TrustStrip.tsx
"use client";

import { useEffect, useRef, useState } from "react";

const NAVY = "#0B1220";

function parseValue(token: string) {
  const m = token.trim().match(/^([\d,\.]+)(.*)$/);
  const raw = m?.[1] ?? token;
  const suffix = (m?.[2] ?? "").trim(); 
  const numeric = Number(raw.replace(/,/g, ""));
  return { numeric: isNaN(numeric) ? 0 : numeric, suffix };
}

const nf = new Intl.NumberFormat();

export default function TrustStrip({ heading = "Our Team Achieved" }: { heading?: string }) {
  const headingId = "truststrip-heading";

  return (
    <section
      className="relative isolate -mt-[3px] md:-mt-[4px] overflow-hidden"
      style={{ backgroundColor: NAVY }}
      aria-labelledby={headingId}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-px h-[2px]"
        style={{ backgroundColor: NAVY }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-10 md:py-12">
        <h2
          id={headingId}
          className="mb-6 md:mb-8 text-center text-white text-xl md:text-2xl font-semibold tracking-tight"
        >
          {heading}
        </h2>

        <div className="grid gap-6 md:grid-cols-4">
          <GlassCard number="2,500+" label="Students Advised" />
          <GlassCard number="150+" label="UK Courses Covered" />
          <GlassCard number="98%" label="Visa Success (12m)" />
          <GlassCard number="40+" label="Partner Universities" />
        </div>
      </div>
    </section>
  );
}

function GlassCard({ number, label }: { number: string; label: string }) {
  return (
    <div className="relative rounded-2xl p-[1px] bg-white/10 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.45)]">
      <div className="rounded-[inherit] bg-white/10 backdrop-blur-md ring-1 ring-white/15 p-6 text-center transition-transform duration-300 hover:-translate-y-0.5">
        <div className="text-[28px] font-semibold tracking-tight text-white">
          <AnimatedNumber token={number} />
        </div>
        <div className="mt-1 text-[13px] text-white/70">{label}</div>
      </div>
    </div>
  );
}

function AnimatedNumber({ token }: { token: string }) {
  const { numeric, suffix } = parseValue(token);
  const [value, setValue] = useState(0);
  const [hasRun, setHasRun] = useState(false);
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;

    const el = ref.current;
    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[0];
        if (e.isIntersecting && !hasRun) {
          setHasRun(true);
          animateCount(0, numeric, 1200, (v) => setValue(v));
        }
      },
      { threshold: 0.35 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [numeric, hasRun]);

  return (
    <span ref={ref}>
      {nf.format(Math.round(value))}
      {suffix ? <span className="ml-1">{suffix}</span> : null}
    </span>
  );
}

function animateCount(
  from: number,
  to: number,
  duration: number,
  onUpdate: (v: number) => void
) {
  const start = performance.now();
  const delta = to - from;

  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

  function frame(now: number) {
    const t = Math.min(1, (now - start) / duration);
    const eased = easeOutCubic(t);
    onUpdate(from + delta * eased);
    if (t < 1) requestAnimationFrame(frame);
  }

  requestAnimationFrame(frame);
}
