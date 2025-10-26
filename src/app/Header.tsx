
"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import * as React from "react";
import { createPortal } from "react-dom";

const isBrowser = typeof window !== "undefined";
if (isBrowser && !(window as any).__GENESIS_HEADER_MOUNTED) {
  (window as any).__GENESIS_HEADER_MOUNTED = false;
}

function ScrollLink({
  to,
  children,
  className = "",
  onNavigate,
}: {
  to: string;
  children: React.ReactNode;
  className?: string;
  onNavigate?: () => void;
}) {
  const router = useRouter();
  const pathname = usePathname();

  function onClick(e: React.MouseEvent<HTMLAnchorElement>) {
    const id = to.replace(/^#/, "");
    const hash = `#${id}`;
    if (pathname === "/") {
      const el = document.getElementById(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        onNavigate?.();
      }
    } else {
      e.preventDefault();
      router.push(`/${hash}`);
      onNavigate?.();
    }
  }

  return (
    <Link href={`/#${to}`} onClick={onClick} className={className}>
      {children}
    </Link>
  );
}

export default function Header() {
  const [allowRender] = React.useState(() => {
    if (!isBrowser) return true;
    if ((window as any).__GENESIS_HEADER_MOUNTED) return false;
    (window as any).__GENESIS_HEADER_MOUNTED = true;
    return true;
  });
  if (!allowRender) return null;

  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => setOpen(false), [pathname]);
  React.useEffect(() => {
    const onHash = () => setOpen(false);
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const { body } = document;
    const prevOverflow = body.style.overflow;
    const prevOverscroll = body.style.overscrollBehavior;
    body.style.overflow = "hidden";
    body.style.overscrollBehavior = "contain";
    return () => {
      body.style.overflow = prevOverflow;
      body.style.overscrollBehavior = prevOverscroll;
    };
  }, [open]);

  const nav = [
    { label: "Services", id: "services" },
    { label: "Study Levels", id: "levels" },
    { label: "Universities", id: "universities" },
    { label: "Resources", id: "resources" },
    { label: "About", id: "about" },
    { label: "Contact Us", id: "contact" },
  ];

  const linkBase =
    "relative inline-flex items-center h-10 px-1 text-[14.5px] tracking-tight text-slate-700 hover:text-slate-900 outline-none";
  const underline =
    "after:absolute after:left-0 after:-bottom-[8px] after:h-[2px] after:w-full after:scale-x-0 after:origin-left after:bg-slate-900 " +
    "after:transition-transform after:duration-150 hover:after:scale-x-100 " +
    "focus-visible:ring-2 focus-visible:ring-blue-500/50 rounded";

  return (
    <header
      role="banner"
      aria-label="Primary"
      className="sticky top-0 z-50 bg-white border-b border-slate-200"
      style={{ height: 72 }}
    >
      <div className="mx-auto max-w-7xl h-full px-3 sm:px-4">
        <div className="flex h-full items-center gap-3">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <Image
              src="/genesis_logo.png"
              alt="Genesis logo"
              width={44}
              height={44}
              className="h-11 w-11 object-contain"
              priority
            />
            <span className="leading-tight tracking-tight text-slate-900">
              <span className="block text-[16.5px] font-semibold">Genesis</span>
              <span className="block -mt-0.5 text-[13.5px] text-slate-600">
                Education Consultancy
              </span>
            </span>
          </Link>

          <div className="ml-auto hidden lg:flex items-center gap-7">
            <nav className="flex items-center gap-6">
              {nav.map(({ label, id }) => (
                <ScrollLink key={id} to={id} className={`${linkBase} ${underline}`}>
                  {label}
                </ScrollLink>
              ))}
            </nav>
            <Link
              href="/#contact"
              className="inline-flex h-10 items-center justify-center rounded-lg px-4 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 transition-colors"
            >
              Book free consultation
            </Link>
          </div>

          {/* mobile toggle */}
          <button
            className="lg:hidden ml-auto inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 transition"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-sheet"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </div>

      {/* mobile sheet */}
      <MobileSheet open={open} onClose={() => setOpen(false)}>
        <SheetHeader onClose={() => setOpen(false)} />
        <div className="px-3 sm:px-4 py-3 grid gap-1">
          {nav.map(({ label, id }) => (
            <ScrollLink
              key={id}
              to={id}
              onNavigate={() => setOpen(false)}
              className="block rounded-lg px-3 py-2 text-[15px] text-slate-800 hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50"
            >
              {label}
            </ScrollLink>
          ))}
          <Link
            href="/#contact"
            onClick={() => setOpen(false)}
            className="mt-2 inline-flex h-10 items-center justify-center rounded-lg bg-blue-600 px-3 text-sm font-medium text-white hover:bg-blue-700"
          >
            Book free consultation
          </Link>
        </div>
      </MobileSheet>
    </header>
  );
}

function MobileSheet({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const [root, setRoot] = React.useState<HTMLElement | null>(null);
  React.useEffect(() => {
    let node = document.getElementById("mobile-sheet-root") as HTMLElement | null;
    if (!node) {
      node = document.createElement("div");
      node.id = "mobile-sheet-root";
      document.body.appendChild(node);
    }
    setRoot(node);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!root) return null;

  return createPortal(
    <>
      <div
        className={`fixed inset-0 z-[100] bg-black/45 transition-opacity ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        aria-hidden
      />
      <div
        id="mobile-sheet"
        role="dialog"
        aria-modal="true"
        className={`fixed top-2 left-1/2 z-[101] w-[min(92vw,720px)]
          -translate-x-1/2 rounded-2xl border border-slate-200 bg-white shadow-xl
          transform-gpu transition-all duration-200
          ${open ? "translate-y-0 opacity-100" : "-translate-y-3 opacity-0 pointer-events-none"}`}
        onClick={(e) => e.stopPropagation()}
      >
        {children}
      </div>
    </>,
    root
  );
}

function SheetHeader({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex items-center justify-between px-3 sm:px-4 py-2.5 border-b border-slate-200">
      <div className="flex items-center gap-2">
        <Image
          src="/genesis_logo.png"
          alt="Genesis logo"
          width={28}
          height={28}
          className="h-7 w-7 object-contain"
        />
        <div className="leading-tight">
          <div className="text-sm font-semibold text-slate-900">Genesis</div>
          <div className="text-xs text-slate-600 -mt-0.5">Education Consultancy</div>
        </div>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close menu"
        className="inline-flex h-8 w-8 items-center justify-center rounded-md text-slate-600 hover:bg-slate-100"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
}
