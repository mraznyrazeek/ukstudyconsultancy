"use client";

import Link from "next/link";
import { useConsent } from "@/components/cookies/ConsentProvider";

export function CookieSettingsLink({ className = "" }: { className?: string }) {
  const { openPrefs } = useConsent();
  return (
    <button onClick={openPrefs} className={className}>
      Cookie settings
    </button>
  );
}

export function ResetConsent() {
  const { openPrefs } = useConsent();
  return (
    <div className="text-xs text-slate-500">
      <button
        onClick={() => {
          document.cookie = "consent_prefs=; Path=/; Max-Age=0";
          location.reload();
        }}
        className="underline mr-3"
      >
        Reset cookie consent
      </button>
      <button onClick={openPrefs} className="underline">
        Open cookie settings
      </button>
    </div>
  );
}

export default function Footer() {
  const openConsult = () =>
    window.dispatchEvent(new CustomEvent("open-consult"));

  return (
    <footer className="relative bg-[#0B1220] text-white/85">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,.14) 1px, transparent 1px)",
          backgroundSize: "38px 38px",
        }}
      />
      <div className="pointer-events-none absolute -top-24 left-1/3 h-64 w-64 rounded-full blur-3xl opacity-25 bg-cyan-400/30" />
      <div className="pointer-events-none absolute -top-10 right-1/4 h-56 w-56 rounded-full blur-3xl opacity-20 bg-indigo-500/30" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-14">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <h3 className="text-[12px] uppercase tracking-[0.18em] text-white/70 font-semibold">
              Suite 2.01, Uxbridge House
            </h3>
            <address className="not-italic mt-3 text-[13px] leading-6 text-white/70">
              460 Uxbridge Road, Hayes,
              <br />
              London, UB4 0SD
            </address>

            {/* Phone */}
            <div className="mt-3 flex items-center gap-2 text-[13px] text-white/85">
              <IconPhone />
              <a
                href="tel:+447586985000"
                className="hover:text-white transition-colors"
              >
                +44 75 8698 5000
              </a>
            </div>

            {/* Email (NEW) */}
            <div className="mt-2 flex items-center gap-2 text-[13px] text-white/85">
              <IconMail />
              <a
                href="mailto:genesiseduconsultltd@gmail.com"
                className="hover:text-white transition-colors break-all"
              >
                genesiseduconsultltd@gmail.com
              </a>

            </div>

            <div className="mt-5">
              <a
                href="https://www.google.com/maps/search/?api=1&query=Suite%202.01%2C%20Uxbridge%20House%2C%20460%20Uxbridge%20Road%2C%20Hayes%2C%20London%2C%20UB4%200SD"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-[12px] uppercase tracking-wide hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-cyan-400/40 transition"
              >
                Get directions
                <IconArrow />
              </a>
            </div>

          </div>

          {/* Column 2: Social */}
          <div>
            <h3 className="text-[12px] uppercase tracking-[0.18em] text-white/70 font-semibold">
              Join our social community
            </h3>

            <div className="mt-4 flex flex-wrap items-center gap-3">
              <IconButtonMono href="https://linkedin.com" label="LinkedIn">
                <IconLinkedIn />
              </IconButtonMono>
              <IconButtonMono href="https://facebook.com" label="Facebook">
                <IconFacebook />
              </IconButtonMono>
              <IconButtonMono href="https://instagram.com" label="Instagram">
                <IconInstagram />
              </IconButtonMono>
              {/* <IconButtonMono href="https://x.com" label="X">
                <IconX />
              </IconButtonMono> */}
              <IconButtonMono
                href="https://wa.me/447727019730"
                label="WhatsApp"
              >
                <IconWhatsApp />
              </IconButtonMono>
            </div>
          </div>

          <div>
            <h3 className="text-[12px] uppercase tracking-[0.18em] text-white/70 font-semibold">
              Let’s discuss what’s next
            </h3>
            <p className="mt-3 text-[13px] text-white/70">
              Have a question? We’d love to help you plan the next step.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={openConsult}
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-[12px] uppercase tracking-wide hover:bg-white/15 focus:outline-none focus:ring-2 focus:ring-cyan-400/40 transition"
              >
                Contact us
                <IconArrow />
              </button>
              {/* <Link
                href="/privacy"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-[12px] uppercase tracking-wide hover:bg-white/15 transition"
              >
                Privacy &amp; data
                <IconArrow />
              </Link> */}
            </div>
          </div>
        </div>

        <div className="my-10 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[12px] text-white/70">
  <p>
    © {new Date().getFullYear()} Genesis Education Consultancy. All rights reserved.
  </p>
  <div className="flex items-center gap-4">
    <Link
      href="/privacy"
      className="hover:text-white underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 rounded"
    >
      Privacy Policy
    </Link>
    <Link
      href="/terms"
      className="hover:text-white underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 rounded"
    >
      Terms
    </Link>
    {/* <Link
      href="/cookies"
      className="hover:text-white underline-offset-2 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/50 rounded"
    >
      Cookies
    </Link> */}
  </div>
</div>

      </div>
    </footer>
  );
}

function IconButtonMono({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="
        inline-grid h-10 w-10 place-items-center rounded-full
        text-white/75 bg-white/[0.04] ring-1 ring-white/15
        hover:text-white hover:bg-white/[0.08] hover:ring-white/25
        active:scale-[0.98] transition-colors
      "
      style={{ lineHeight: 0 }}
    >
      <span className="h-[16px] w-[16px]">{children as any}</span>
    </Link>
  );
}

function IconArrow() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[12px] w-[12px]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M5 12h14" />
      <path d="M13 5l7 7-7 7" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[16px] w-[16px] text-cyan-400"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.86 19.86 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.86 19.86 0 0 1 2.09 4.18 2 2 0 0 1 4.06 2h3a2 2 0 0 1 2 1.72c.12.89.3 1.76.54 2.6a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.48-1.06a2 2 0 0 1 2.11-.45c.84.24 1.71.42 2.6.54A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function IconMail() {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-[16px] w-[16px] text-cyan-400"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
      <path d="M22 8l-10 6L2 8" />
    </svg>
  );
}

function IconLinkedIn() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4.98 3.5A2.48 2.48 0 1 1 0 3.5 2.49 2.49 0 0 1 4.98 3.5zM.5 8h4v13h-4zM8.5 8h3.8v2.05h.05C13 9 14.3 8 16.25 8c4.05 0 4.75 2.7 4.75 6.2V21h-4v-6.7c0-1.6-.03-3.6-2.22-3.6-2.23 0-2.58 1.7-2.58 3.5V21h-4V8z" />
    </svg>
  );
}
function IconFacebook() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M22 12a10 10 0 1 0-11.6 9.87v-7H7.9V12h2.5V9.8c0-2.46 1.47-3.82 3.72-3.82 1.08 0 2.2.19 2.2.19v2.42h-1.24c-1.22 0-1.6.76-1.6 1.54V12h2.72L16.8 15h-2.28v6.87A10 10 0 0 0 22 12z" />
    </svg>
  );
}
function IconInstagram() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M7 2C4.2 2 2 4.2 2 7v10c0 2.8 2.2 5 5 5h10c2.8 0 5-2.2 5-5V7c0-2.8-2.2-5-5-5H7zm13 5a2 2 0 1 1-4 0 2 2 0 0 1 4 0zM12 7a5 5 0 1 0 .001 10.001A5 5 0 0 0 12 7z" />
    </svg>
  );
}
// function IconX() {
//   return (
//     <svg
//       viewBox="0 0 24 24"
//       width="16"
//       height="16"
//       fill="currentColor"
//       aria-hidden="true"
//     >
//       <path d="M18.9 2H22l-7.1 8.1L23 22h-6.8l-5.3-6.9L4.9 22H2l7.6-8.7L1.3 2h6.9l4.8 6.2L18.9 2zM17 20h1.9L7.1 4H5.1L17 20z" />
//     </svg>
//   );
// }
function IconWhatsApp() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M21 16.5v3a1 1 0 0 1-1.1 1 19 19 0 0 1-8.3-3.1 18.6 18.6 0 0 1-5.8-5.8A19 19 0 0 1 2.7 3.9 1 1 0 0 1 3.7 3h3a1 1 0 0 1 1 .8l.7 3a1 1 0 0 1-.3 1L7.1 9.9a16 16 0 0 0 7 7l2-1.9a1 1 0 0 1 1-.3l3 .7a1 1 0 0 1 .9 1.1Z" />
    </svg>
  );
}
