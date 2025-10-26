// src/app/LevelsPreview.tsx
import Link from "next/link";

const levels = [
  {
    title: "Bachelor’s",
    desc: "Entry requirements, timelines, fees, and common pitfalls.",
    href: "/levels/bachelors",
  },
  {
    title: "Master’s",
    desc: "One-year taught degrees, intakes, funding, and eligibility.",
    href: "/levels/masters",
  },
  {
    title: "Research / PhD",
    desc: "Proposal support, supervisors, funding, and visa steps.",
    href: "/levels/phd",
  },
];

export default function LevelsPreview() {
  return (
    <section
      id="levels"
      aria-labelledby="levels"
      className="py-16 bg-[#0b1220]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <h2
              id="levels"
              className="text-2xl md:text-3xl font-semibold tracking-tight text-white"
            >
              Study Levels
            </h2>
            <p className="mt-2 text-white/70">
              Tailored guidance for
            </p>
          </div>

          {/* <Link
            href="/levels"
            className={[
              "hidden sm:inline-flex items-center gap-2 rounded-xl",
              "border border-white/15 px-4 py-2 text-sm",
              "text-white/90 hover:text-white",
              "hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400/30",
              "transition-colors",
            ].join(" ")}
          >
            View all
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M5 12h14" />
              <path d="M13 5l7 7-7 7" />
            </svg>
          </Link> */}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {levels.map((l) => (
            <Link
              key={l.title}
              href={l.href}
              className={[
                "group rounded-2xl p-6",
                "bg-white/[0.04] border border-white/10",
                "backdrop-blur-sm",
                "hover:bg-white/[0.06] hover:border-white/20",
                "transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400/30",
              ].join(" ")}
            >
              <h3 className="text-lg font-medium text-white group-hover:text-white">
                {l.title}
              </h3>

              <p className="mt-2 text-sm text-white/70">{l.desc}</p>

              <span className="mt-4 inline-flex items-center gap-2 text-sm text-cyan-300 group-hover:text-cyan-200">
                Learn more
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14" />
                  <path d="M13 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
