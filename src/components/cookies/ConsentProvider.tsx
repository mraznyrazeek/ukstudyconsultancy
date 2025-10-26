"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import {
  Consent,
  defaultConsent,
  getConsentClient,
  setConsentClient,
} from "@/lib/consent";
import { loadScriptOnce } from "@/lib/loadScriptOnce";

type ConsentContextType = {
  consent: Consent | null;
  setConsent: (next: Consent) => void;
  openPrefs: () => void;
};

const ConsentContext = createContext<ConsentContextType | null>(null);

export function useConsent() {
  const ctx = useContext(ConsentContext);
  if (!ctx) throw new Error("useConsent must be used within <ConsentProvider>");
  return ctx;
}

export default function ConsentProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [consent, _setConsent] = useState<Consent | null | undefined>(
    undefined
  );
  const [prefsOpen, setPrefsOpen] = useState(false);

  useEffect(() => {
    const c = getConsentClient();
    console.log("[consent] bootstrap =", c);
    _setConsent(c);
  }, []);

  const setConsent = (next: Consent) => {
    setConsentClient(next);
    _setConsent(next);
  };

  const openPrefs = () => setPrefsOpen(true);

  useEffect(() => {
    if (consent === undefined) return;

    if (consent && consent.categories.analytics) {
      const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
      if (GA_ID) {
        loadScriptOnce(
          "ga4",
          `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`
        );
        if (!window.dataLayer) {
          window.dataLayer = [];
          window.gtag = (...args: any[]) => window.dataLayer.push(args);
          window.gtag("js", new Date());
          window.gtag("config", GA_ID);
        }
      }
    }

    if (consent && consent.categories.marketing) {
    }
  }, [consent]);

  const value = useMemo(
    () => ({
      consent: consent ?? null,
      setConsent,
      openPrefs,
    }),
    [consent]
  );

  return (
    <ConsentContext.Provider value={value}>
      {children}
      {consent === null && <CookieBanner />}
      {prefsOpen && <CookiePreferences onClose={() => setPrefsOpen(false)} />}
    </ConsentContext.Provider>
  );
}

function CookieBanner() {
  const { setConsent, openPrefs } = useConsent();

  function acceptAll() {
    setConsent({
      v: 1,
      ts: Date.now(),
      categories: { necessary: true, analytics: true, marketing: true },
    });
  }

  function rejectNonEssential() {
    setConsent({
      v: 1,
      ts: Date.now(),
      categories: { necessary: true, analytics: false, marketing: false },
    });
  }

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className={[
        "fixed inset-x-0 bottom-3 z-[9999] mx-auto w-[min(96%,56rem)]",
        "rounded-2xl bg-[#0b1220]/90 backdrop-blur-xl",
        "ring-1 ring-white/15 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)]",
        "animate-[slideUp_280ms_cubic-bezier(.2,.8,.2,1)]",
      ].join(" ")}
      style={{
        // @ts-ignore
        "--tw-animate":
          "@keyframes slideUp{from{transform:translateY(12px);opacity:.0}to{transform:translateY(0);opacity:1}}",
      }}
    >
      <div className="p-4 sm:p-5">
        <div className="flex items-start gap-3">
          {/* icon */}
          <span
            className="mt-0.5 inline-grid h-9 w-9 place-items-center rounded-xl
                         bg-white/5 ring-1 ring-white/10 text-white/90 shrink-0"
            aria-hidden
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M20 12a8 8 0 11-8-8 3 3 0 003 3 3 3 0 003 3 3 3 0 003 3z" />
            </svg>
          </span>

          {/* copy + actions */}
          <div className="min-w-0 flex-1">
            <p className="text-[13.5px] leading-6 text-white/80">
              We use essential cookies to make this site work. With your
              consent, we’ll also use analytics and marketing cookies. Read our{" "}
              <a
                href="/cookies"
                className="underline decoration-white/50 hover:text-white"
              >
                Cookies Policy
              </a>
              .
            </p>

            <div className="mt-3 flex flex-wrap gap-2 sm:justify-end">
              <button
                onClick={rejectNonEssential}
                className="h-9 rounded-lg border border-white/15 bg-white/5 px-3 text-sm text-white/85 hover:bg-white/10"
              >
                Reject
              </button>
              <button
                onClick={openPrefs}
                className="h-9 rounded-lg border border-white/15 bg-white/5 px-3 text-sm text-white/85 hover:bg-white/10"
              >
                Manage
              </button>
              <button
                onClick={acceptAll}
                className="h-9 rounded-lg bg-gradient-to-b from-blue-500 to-blue-600 px-4 text-sm font-medium text-white shadow hover:from-blue-500/95 hover:to-blue-600/95"
              >
                Accept
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function CookiePreferences({ onClose }: { onClose: () => void }) {
  const { consent, setConsent } = useConsent();
  const current = consent ?? defaultConsent;

  const [analytics, setAnalytics] = useState(current.categories.analytics);
  const [marketing, setMarketing] = useState(current.categories.marketing);

  function save() {
    setConsent({
      v: 1,
      ts: Date.now(),
      categories: { necessary: true, analytics, marketing },
    });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-[9999] grid place-items-center bg-black/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-prefs-title"
    >
      <div
        className={[
          "w-full max-w-lg rounded-2xl bg-[#0c1526]/95 text-white",
          "ring-1 ring-white/10 backdrop-blur-xl shadow-2xl",
          "animate-[pop_180ms_cubic-bezier(.2,.8,.2,1)]",
        ].join(" ")}
        style={{
          // @ts-ignore
          "--tw-animate":
            "@keyframes pop{from{transform:scale(.97);opacity:.0}to{transform:scale(1);opacity:1}}",
        }}
      >
        {/* header */}
        <div className="flex items-start justify-between px-5 pt-5">
          <div>
            <h3 id="cookie-prefs-title" className="text-[15px] font-semibold">
              Cookie preferences
            </h3>
            <p className="mt-1 text-[13px] text-white/70">
              Choose which cookies you’d like us to use. Necessary cookies are
              always on.
            </p>
          </div>
          <button
            aria-label="Close"
            onClick={onClose}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/5 ring-1 ring-white/10 hover:bg-white/10"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        {/* body */}
        <div className="px-5 pb-5 pt-3 space-y-3">
          {/* necessary */}
          <div className="rounded-xl bg-white/[0.04] ring-1 ring-white/10 p-3">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-[14px] font-medium">
                  Strictly necessary
                </div>
                <p className="text-[12.5px] text-white/70">
                  Required for basic site functionality.
                </p>
              </div>
              <span className="rounded-full bg-white/10 px-2 py-1 text-[11px] text-white/70 ring-1 ring-white/15">
                Always on
              </span>
            </div>
          </div>

          {/* analytics */}
          <label className="rounded-xl bg-white/[0.04] ring-1 ring-white/10 p-3 flex items-center justify-between">
            <div>
              <div className="text-[14px] font-medium">Analytics</div>
              <p className="text-[12.5px] text-white/70">
                Helps us improve the site (e.g., Google Analytics).
              </p>
            </div>
            <input
              type="checkbox"
              checked={analytics}
              onChange={(e) => setAnalytics(e.target.checked)}
              className="h-5 w-9 cursor-pointer accent-blue-500"
            />
          </label>

          {/* marketing */}
          <label className="rounded-xl bg-white/[0.04] ring-1 ring-white/10 p-3 flex items-center justify-between">
            <div>
              <div className="text-[14px] font-medium">Marketing</div>
              <p className="text-[12.5px] text-white/70">
                Personalised ads and remarketing pixels.
              </p>
            </div>
            <input
              type="checkbox"
              checked={marketing}
              onChange={(e) => setMarketing(e.target.checked)}
              className="h-5 w-9 cursor-pointer accent-blue-500"
            />
          </label>
        </div>

        {/* footer */}
        <div className="flex justify-end gap-2 px-5 pb-5">
          <button
            onClick={onClose}
            className="h-9 rounded-lg border border-white/15 bg-white/5 px-3 text-sm text-white/85 hover:bg-white/10"
          >
            Cancel
          </button>
          <button
            onClick={save}
            className="h-9 rounded-lg bg-gradient-to-b from-blue-500 to-blue-600 px-4 text-sm font-medium text-white hover:from-blue-500/95 hover:to-blue-600/95"
          >
            Save choices
          </button>
        </div>
      </div>
    </div>
  );
}
