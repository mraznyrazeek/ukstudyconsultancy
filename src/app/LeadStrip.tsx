"use client";

import Image from "next/image";

export default function LeadStrip() {
  const openConsult = () =>
    window.dispatchEvent(new CustomEvent("open-consult"));

  return (
    <section
      id="contact"
      aria-labelledby="lead-strip-title"
      className="relative isolate overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-slate-50 to-slate-100" />
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(17,24,39,.18) 1px, transparent 1px),linear-gradient(to bottom, rgba(17,24,39,.14) 1px, transparent 1px)",
          backgroundSize: "26px 26px",
        }}
      />
      <div
        className="pointer-events-none absolute -top-20 left-1/4 h-72 w-72 rounded-full blur-3xl opacity-30"
        style={{
          background:
            "radial-gradient(closest-side, rgba(99,102,241,.35), transparent 70%)",
        }}
      />
      <div
        className="pointer-events-none absolute -bottom-16 right-1/5 h-72 w-72 rounded-full blur-3xl opacity-30"
        style={{
          background:
            "radial-gradient(closest-side, rgba(56,189,248,.35), transparent 70%)",
        }}
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 py-16">
        <div className="relative mx-auto max-w-3xl">
          <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[32px] blur-2xl opacity-50 bg-[radial-gradient(60%_60%_at_30%_0%,rgba(99,102,241,.35),transparent_60%),radial-gradient(50%_50%_at_80%_20%,rgba(56,189,248,.35),transparent_60%)]" />
          <div className="rounded-[28px] bg-white/80 backdrop-blur-xl shadow-[0_30px_80px_-30px_rgba(2,6,23,0.35)] px-6 sm:px-10 py-10 text-center">
            <p className="mx-auto mb-2 inline-flex items-center gap-2 rounded-full bg-white/70 px-3 py-1 text-xs font-medium text-slate-700">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-indigo-500 animate-pulse" />
              Free consultation
            </p>

            <h2
              id="lead-strip-title"
              className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-900"
            >
              Ready to start your UK study journey?
            </h2>

            <p className="mt-3 text-slate-600">
              Pick a time that suits you or message us directly on WhatsApp.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              {/* primary */}
              <button
                type="button"
                onClick={openConsult}
                className="inline-flex items-center justify-center rounded-xl px-5 md:px-6 py-3
                           font-medium text-white shadow-sm transition-all
                           bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600
                           hover:scale-[1.01] active:scale-[0.99]"
              >
                <svg
                  className="mr-2 h-[18px] w-[18px]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                Book consultation
              </button>

              {/* WhatsApp */}
              <a
                href="https://wa.me/447586985000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-xl px-5 md:px-6 py-3
                           bg-white/80 text-slate-800 backdrop-blur-sm shadow-sm
                           hover:shadow-md hover:bg-white transition-all"
                aria-label="Chat on WhatsApp"
              >
                <Image
                  src="/whatsapp.png"
                  alt="WhatsApp"
                  width={28}
                  height={28}
                  className="mr-2 block object-contain"
                  priority={false}
                />
                Chat on WhatsApp
              </a>
            </div>

            <p className="mt-4 text-[13px] text-slate-500">
              No fees for students • Replies within 24 hours
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
