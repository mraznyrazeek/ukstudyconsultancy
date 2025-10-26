// src/app/ServicesPreview.tsx
import Link from "next/link";

type Svc = { title: string; desc: string; href: string };

const services: Svc[] = [
  {
    title: "Course & University Selection",
    desc: "We match your goals, grades, intake and budget to the right UK programs.",
    href: "/services/course-and-university-selection",
  },
  {
    title: "Application & SOP Review",
    desc: "Win more offers with a sharp SOP, CV and references — edited for impact.",
    href: "/services/application-review",
  },
  {
    title: "Visa & Compliance (UKVI)",
    desc: "CAS, credibility interview and checklist support to avoid last-minute issues.",
    href: "/services/visa-and-compliance",
  },
  {
    title: "Scholarships & Funding",
    desc: "Find realistic options and strengthen your funding applications.",
    href: "/services/scholarships",
  },
];

export default function ServicesPreview() {
  return (
    <section id="services" className="relative bg-[#0B1220] scroll-mt-[72px]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 pt-10 md:pt-12 pb-12 md:pb-16">
        <div className="text-center">
          <h2 className="font-[var(--font-playfair)] text-white text-3xl md:text-4xl font-semibold tracking-tight">
            What we provide
          </h2>
          <p className="mt-3 text-white/70">
            Clear, practical support from shortlisting to offers, visas and
            arrival.
          </p>
        </div>
        <div className="mt-10 md:mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <ServiceCard key={s.title} svc={s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ svc }: { svc: Svc }) {
  return (
    <Link
      href={svc.href}
      className={[
        "relative rounded-2xl p-[1px] bg-white/10",
        "shadow-[0_20px_60px_-20px_rgba(0,0,0,0.45)]",
        "transition-transform duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400",
      ].join(" ")}
    >
      <div className="rounded-[inherit] bg-white/10 backdrop-blur-md ring-1 ring-white/15 p-6 min-h-[220px] text-white">
        <h3 className="text-[17px] font-semibold text-white">{svc.title}</h3>
        <p className="mt-3 text-[14px] leading-6 text-white/70">{svc.desc}</p>
        {/* <span className="mt-5 inline-flex items-center gap-2 text-sm text-cyan-300 hover:text-cyan-200">
          Learn more
          <svg
            viewBox="0 0 24 24"
            className="h-[14px] w-[14px]"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M5 12h14" />
            <path d="M13 5l7 7-7 7" />
          </svg>
        </span> */}
      </div>
    </Link>
  );
}
