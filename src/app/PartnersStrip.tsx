// src/app/PartnersStrip.tsx
"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const universities = [
  "Bath",
  "Bedfordshire",
  "Birmingham City",
  "Birmingham",
  "Bournemouth",
  "Cardiff",
  "Chester",
  "Coventry",
  "Cumbria",
  "Derby",
  "Dundee",
  "East London",
  "Essex",
  "Glasgow",
  "Greenwich",
  "Kingston",
  "London Metropolitan University",
  "Manchester Metropolitan",
  "Middlesex",
  "Newcastle",
  "Northumbria",
  "Nottingham",
  "Plymouth",
  "Portsmouth",
  "South Wales",
  "Southampton",
  "Staffordshire",
  "Suffolk",
  "Sunderland",
  "Sussex",
  "UWE",
  "Westminster",
  "Wolverhampton",
];

function Counter({
  to = 100,
  duration = 1200,
  prefix = "",
  suffix = "",
  className = "",
}: {
  to?: number;
  duration?: number; // ms
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const [val, setVal] = useState(0);
  const started = useRef(false);
  const elRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started.current) {
          started.current = true;

          const start = performance.now();
          const from = 0;
          const delta = to - from;

          const step = (t: number) => {
            const p = Math.min(1, (t - start) / duration);
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(from + delta * eased));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [to, duration]);

  return (
    <span ref={elRef} className={className}>
      {prefix}
      {val}
      {suffix}
    </span>
  );
}

export default function PartnersStrip() {
  const track = [...universities, ...universities];

  return (
    <section
      id="universities"
      aria-labelledby="partners"
      className="py-12 border-y border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 mb-8 text-center">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
          Study in the UK with us
        </h2>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-10 gap-y-2 text-slate-700">
          <div className="text-lg sm:text-xl">
            <Counter to={300} suffix="+" className="font-bold text-slate-900" />{" "}
            courses
          </div>
          <div className="hidden sm:block h-5 w-px bg-slate-300" />
          <div className="text-lg sm:text-xl">
            <Counter to={50} suffix="+" className="font-bold text-slate-900" />{" "}
            top ranked UK universities
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div className="marquee flex items-center gap-12">
          {track.map((name, i) => (
            <div key={`${name}-${i}`} className="shrink-0">
              <Image
                src={`/University/${name}.jpg`}
                alt={`${name} logo`}
                width={240}
                height={100}
                className="opacity-80 hover:opacity-100 transition object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        .marquee {
          width: max-content;
          animation: marquee 40s linear infinite;
        }
        .marquee:hover {
          animation-play-state: paused;
        }
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee {
            animation: none;
            transform: none;
          }
        }
      `}</style>
    </section>
  );
}
