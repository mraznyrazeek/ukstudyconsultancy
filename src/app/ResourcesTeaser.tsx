"use client";

import Link from "next/link";

type Post = {
  title: string;
  href: string;
  accent: "cyan" | "violet" | "pink";
};

const posts: Post[] = [
  {
    title: "UK Student Visa (UKVI): CAS & Credibility Interview Tips",
    href: "/resources/ukvi-cas-credibility-interview-tips",
    accent: "cyan",
  },
  {
    title: "How to Write a Strong SOP for UK Master’s",
    href: "/resources/sop-for-uk-masters-guide",
    accent: "violet",
  },
  {
    title: "Funding & Scholarships: Where to Start",
    href: "/resources/uk-scholarships-overview",
    accent: "pink",
  },
];

export default function ResourcesTeaser() {
  return (
    <section
      id="resources"
      aria-labelledby="resources"
      className="py-16"
      style={{
        background:
          "radial-gradient(1100px 380px at 85% -40%, rgba(120,119,198,0.12), rgba(17,24,39,0)) , radial-gradient(900px 360px at 20% -30%, rgba(34,211,238,0.10), rgba(17,24,39,0)) , linear-gradient(180deg, #0b1220 0%, #0b1220 100%)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-end justify-between">
          <div>
            <h2
              id="resources"
              className="text-2xl md:text-3xl font-semibold tracking-tight text-white"
            >
              Resources &amp; Guides
            </h2>
            <p className="mt-2 text-white/70">
              Practical advice on applications, visas, funding, and more.
            </p>
          </div>

          {/* <Link
            href="/resources"
            className="hidden sm:inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/80 hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-cyan-400/40"
          >
            View all
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path d="M5 12h14" />
              <path d="M13 5l7 7-7 7" />
            </svg>
          </Link> */}
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {posts.map((p) => (
            <Card key={p.href} post={p} />
          ))}
        </div>
      </div>
    </section>
  );
}


function Card({ post }: { post: Post }) {
  const palette = getPalette(post.accent);

  return (
    <Link
      href={post.href}
      className={[
        "group relative rounded-2xl",
        "bg-white/5 ring-1 ring-white/10",
        "p-6 text-white/90",
        "transition-all duration-200 hover:-translate-y-0.5 hover:ring-white/20",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/40",
      ].join(" ")}
    >
      <div className="mb-4 flex items-center gap-3">
        <div
          className={[
            "inline-flex h-9 w-9 items-center justify-center rounded-lg ring-1",
            palette.iconBg,
            palette.ring,
          ].join(" ")}
        >
          {getIcon(post.accent)}
        </div>
        {/* <div className={["h-1.5 w-1.5 rounded-full", palette.dot].join(" ")} /> */}
      </div>

      <h3 className="font-medium leading-snug text-white group-hover:text-cyan-200">
        {post.title}
      </h3>

      {/* <span className="mt-5 inline-flex items-center gap-2 text-sm text-cyan-300 group-hover:underline">
        Read guide
        <svg
          className="h-3.5 w-3.5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path d="M5 12h14" />
          <path d="M13 5l7 7-7 7" />
        </svg>
      </span> */}
    </Link>
  );
}


function getPalette(accent: Post["accent"]) {
  switch (accent) {
    case "cyan":
      return {
        iconBg: "bg-cyan-500/10",
        ring: "ring-cyan-400/30",
        // dot: "bg-cyan-400",
      };
    case "violet":
      return {
        iconBg: "bg-violet-500/10",
        ring: "ring-violet-400/30",
        // dot: "bg-violet-400",
      };
    case "pink":
    default:
      return {
        iconBg: "bg-pink-500/10",
        ring: "ring-pink-400/30",
        // dot: "bg-pink-400",
      };
  }
}

function getIcon(accent: Post["accent"]) {
  const cls = "h-5 w-5 text-white/80";
  switch (accent) {
    case "cyan": // document/checklist
      return (
        <svg
          className={cls}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path d="M9 7h6M9 12h6M9 17h4" />
          <rect x="4" y="3" width="16" height="18" rx="2" />
        </svg>
      );
    case "violet": // search/loupe
      return (
        <svg
          className={cls}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
      );
    case "pink": // coins/funding
    default:
      return (
        <svg
          className={cls}
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
        >
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v6c0 1.7 4 3 9 3s9-1.3 9-3V5" />
          <path d="M3 11v6c0 1.7 4 3 9 3s9-1.3 9-3v-6" />
        </svg>
      );
  }
}
