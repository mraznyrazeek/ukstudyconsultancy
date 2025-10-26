"use client";

import { useMemo, useState, useId } from "react";

type Review = {
  name: string;
  quote: string;
  daysAgo: number;
  rating: 4 | 4.5 | 5; // we’ll mix 4, 4.5 and 5
};

const REVIEWS: Review[] = [
  {
    name: "Abhoy Latif",
    quote:
      "Got shortlists that matched my profile and budget. Their edits on my SOP made a big difference—received two conditional offers quickly.",
    daysAgo: 5,
    rating: 5,
  },
  {
    name: "Georges Embolo",
    quote:
      "They helped convert my conditional offer to unconditional by guiding me through CAS and financial docs. Smooth visa preparation too.",
    daysAgo: 1,
    rating: 4.5,
  },
  {
    name: "Huo Shu",
    quote:
      "Very responsive. They suggested realistic universities for my GPA and I got an offer with partial scholarship.",
    daysAgo: 2,
    rating: 4,
  },
  {
    name: "Nnenna Joke",
    quote:
      "Precise advice for choosing between intakes and course modules. I felt confident at every step of the application.",
    daysAgo: 4,
    rating: 5,
  },
  {
    name: "Su Xinyi",
    quote:
      "Mock interviews for credibility and funds were super helpful. CAS came on time and visa was approved on the first attempt.",
    daysAgo: 5,
    rating: 4.5,
  },
  {
    name: "Suhaib Al Minhass",
    quote:
      "Strong SOP structure and reference letter templates. Their checklist saved me from common mistakes international students make.",
    daysAgo: 3,
    rating: 4,
  },
  {
    name: "Aisha K.",
    quote:
      "Matched me to the right Master’s program and corrected my SOP. Offer letter came within two weeks.",
    daysAgo: 8,
    rating: 5,
  },
  {
    name: "Daniel R.",
    quote:
      "Clear guidance for CAS, credibility interview and maintenance funds. I liked their realistic expectations.",
    daysAgo: 11,
    rating: 4.5,
  },
  {
    name: "Nirupa S.",
    quote:
      "They reviewed my PhD proposal, refined methodology and helped reach out to supervisors—secured funding too.",
    daysAgo: 12,
    rating: 5,
  },
  {
    name: "Fatima A.",
    quote:
      "Detailed document review and mock interview gave me confidence. Highly recommend for first-time applicants.",
    daysAgo: 14,
    rating: 4,
  },
  {
    name: "Sanjay T.",
    quote:
      "Quick responses, clear steps and realistic university options. Ended up with two offers within a month.",
    daysAgo: 9,
    rating: 4.5,
  },
  {
    name: "Meera P.",
    quote:
      "They helped shortlist courses and tailor my SOP to match the faculty’s research areas—got my top choice.",
    daysAgo: 10,
    rating: 5,
  },
];

/* ------------ Component ------------ */
export default function TestimonialsGrid() {
  const STEP = 6;
  const [shown, setShown] = useState(STEP);
  const [loading, setLoading] = useState(false);

  const visible = useMemo(() => REVIEWS.slice(0, shown), [shown]);
  const canLoadMore = shown < REVIEWS.length;

  const onLoadMore = async () => {
    if (loading) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 500));
    setShown((s) => Math.min(REVIEWS.length, s + STEP));
    setLoading(false);
  };

  return (
    <section className="py-12 md:py-14 bg-slate-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="mb-6 flex items-center justify-center">
          <h2 className="text-[17px] font-semibold tracking-tight">
            Google Reviews
          </h2>
        </div>

        {/* Grid */}
        <div className="grid gap-5 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((r, idx) => (
            <Card key={`${r.name}-${idx}`} review={r} />
          ))}
        </div>

        {/* Load more */}
        {canLoadMore && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={onLoadMore}
              disabled={loading}
              aria-busy={loading}
              className="inline-flex h-10 items-center justify-center rounded-md border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                <>
                  <Spinner className="mr-2 h-4 w-4" />
                  Loading…
                </>
              ) : (
                "Load more"
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

function Card({ review }: { review: Review }) {
  const initials = getInitials(review.name);
  const idBase = useId(); 

  return (
    <article className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start gap-3">
        <div className="relative">
          <AvatarInitials initials={initials} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <div className="truncate text-[13px] font-medium text-slate-900">
              {review.name}
            </div>
            <Stars rating={review.rating} idBase={idBase} />
          </div>

          <div className="mt-0.5 text-[12px] text-slate-500">
            {review.daysAgo} {review.daysAgo === 1 ? "day" : "days"} ago
          </div>

          <p className="mt-3 text-[14px] leading-relaxed text-slate-700">
            “{review.quote}”
          </p>
        </div>
      </div>
    </article>
  );
}

function Stars({ rating, idBase }: { rating: number; idBase: string }) {
  const full = Math.floor(rating);
  const half = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;

  return (
    <div
      className="flex shrink-0 gap-[2px]"
      title={`${rating.toFixed(1)} out of 5 stars`}
      aria-hidden
    >
      {Array.from({ length: full }).map((_, i) => (
        <StarFull key={`f-${i}`} className="h-3.5 w-3.5 text-amber-400" />
      ))}
      {half === 1 && (
        <StarHalf
          key="half"
          className="h-3.5 w-3.5 text-amber-400"
          gradId={`${idBase}-grad`}
        />
      )}
      {Array.from({ length: empty }).map((_, i) => (
        <StarEmpty key={`e-${i}`} className="h-3.5 w-3.5 text-slate-300" />
      ))}
    </div>
  );
}

function StarFull({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="currentColor">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.036a1 1 0 00-.364 1.118l1.071 3.292c.3.921-.755 1.688-1.54 1.118l-2.802-2.036a1 1 0 00-1.175 0l-2.802 2.036c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81H7.03a1 1 0 00.95-.69l1.07-3.292z" />
    </svg>
  );
}

function StarEmpty({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} fill="currentColor">
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.036a1 1 0 00-.364 1.118l1.071 3.292c.3.921-.755 1.688-1.54 1.118l-2.802-2.036a1 1 0 00-1.175 0l-2.802 2.036c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81H7.03a1 1 0 00.95-.69l1.07-3.292z" />
    </svg>
  );
}

function StarHalf({
  className = "",
  gradId,
}: {
  className?: string;
  gradId: string;
}) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId}>
          <stop offset="50%" stopColor="currentColor" />
          <stop offset="50%" stopColor="transparent" />
        </linearGradient>
      </defs>

      <path
        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.036a1 1 0 00-.364 1.118l1.071 3.292c.3.921-.755 1.688-1.54 1.118l-2.802-2.036a1 1 0 00-1.175 0l-2.802 2.036c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81H7.03a1 1 0 00.95-.69l1.07-3.292z"
        fill="rgba(148,163,184,0.35)" 
      />
      <path
        d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.802 2.036a1 1 0 00-.364 1.118l1.071 3.292c.3.921-.755 1.688-1.54 1.118l-2.802-2.036a1 1 0 00-1.175 0l-2.802 2.036c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81H7.03a1 1 0 00.95-.69l1.07-3.292z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}

function getInitials(name: string) {
  const parts = name.trim().split(/\s+/);
  return (parts[0]?.[0] || "") + (parts[1]?.[0] || "");
}

function AvatarInitials({ initials }: { initials: string }) {
  return (
    <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 text-[12px] font-semibold text-white shadow-sm">
      {initials.toUpperCase()}
    </div>
  );
}

function Spinner({ className = "" }: { className?: string }) {
  return (
    <svg
      className={`animate-spin text-slate-600 ${className}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
        fill="none"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  );
}
