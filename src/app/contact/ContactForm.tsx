"use client";

import { useEffect, useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

function makeCode() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID().replace(/-/g, "").slice(0, 8);
  }
  return Math.random().toString(36).slice(2, 10);
}

const LEVEL_VALUES = ["bachelors", "masters", "phd"] as const;
type Level = (typeof LEVEL_VALUES)[number];

const FormSchema = z.object({
  name: z.string().min(2, "Please enter your full name."),
  email: z.string().email("Enter a valid email."),
  phone: z.string().optional(),
  level: z.enum(LEVEL_VALUES, { message: "Please choose a study level." }),
  message: z.string().min(10, "Tell us a little more (min 10 characters)."),
  consent: z.boolean().refine((v) => v, { message: "Please tick the box to continue." }),
  website: z.string().max(0).optional(),
});
type FormValues = z.infer<typeof FormSchema>;

type ContactFormProps = {
  onClose?: () => void;
  initialOpen?: boolean;
  disableAutoClose?: boolean;
};

const LEVELS: Array<{ value: Level; label: string }> = [
  { value: "bachelors", label: "Bachelor’s" },
  { value: "masters", label: "Master’s" },
  { value: "phd", label: "Research / PhD" },
];

function LevelSelect({
  value,
  onChange,
  hasError,
}: {
  value: FormValues["level"] | undefined;
  onChange: (val: FormValues["level"]) => void;
  hasError?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const btnRef = useRef<HTMLButtonElement | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    function onDoc(e: MouseEvent) {
      if (
        open &&
        !btnRef.current?.contains(e.target as Node) &&
        !listRef.current?.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }
    function onEsc(e: KeyboardEvent) {
      if (open && e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onEsc);
    };
  }, [open]);

  const selectedLabel = LEVELS.find((l) => l.value === value)?.label ?? "Select one";

  return (
    <div className="relative">
      <button
        ref={btnRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={[
          "w-full h-12 rounded-lg bg-white/5 text-white",
          "pl-4 pr-10 text-left outline-none ring-1 ring-white/15",
          "focus:ring-2 focus:ring-blue-400/60",
          hasError ? "ring-red-500/70 focus:ring-red-400/70" : "",
        ].join(" ")}
      >
        {selectedLabel}
        <svg
          className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-white/60"
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 011.06 1.06l-4.24 4.24a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z" />
        </svg>
      </button>

      {open && (
        <ul
          ref={listRef}
          tabIndex={-1}
          role="listbox"
          className="absolute z-50 mt-2 w-full rounded-lg bg-[#0f1a2f] ring-1 ring-white/15 shadow-xl overflow-hidden"
        >
          {LEVELS.map((opt) => {
            const active = opt.value === value;
            return (
              <li key={opt.value}>
                <button
                  type="button"
                  role="option"
                  aria-selected={active}
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                    btnRef.current?.focus();
                  }}
                  className={[
                    "w-full text-left px-4 py-2.5 text-sm",
                    active ? "bg-blue-600/30 text-white" : "text-white/90 hover:bg-white/10",
                  ].join(" ")}
                >
                  {opt.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

export default function ContactForm({
  onClose,
  initialOpen = false,
  disableAutoClose = false,
}: ContactFormProps) {
  const router = useRouter();
  const pathname = usePathname();

  const [showSheet, setShowSheet] = useState(initialOpen);
  const [showSuccess, setShowSuccess] = useState(false);
  const [newRefCode, setNewRefCode] = useState<string>("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Open via global event
  useEffect(() => {
    const onOpen = () => setShowSheet(true);
    window.addEventListener("open-consult", onOpen as EventListener);
    return () => window.removeEventListener("open-consult", onOpen as EventListener);
  }, []);

  useEffect(() => {
    if (disableAutoClose) return;
    setShowSheet(false);
    setShowSuccess(false);
  }, [pathname, disableAutoClose]);

  useEffect(() => {
    const u = new URL(window.location.href);
    const code = u.searchParams.get("ref");
    if (code) sessionStorage.setItem("ref", code);
  }, []);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      level: undefined,
      message: "",
      consent: false,
      website: "",
    },
  });

  const closeSheet = () => setShowSheet(false);

  const closeSuccess = () => {
    setShowSuccess(false);
    if (onClose) onClose();
    else router.push("/");
  };

  async function onSubmit(values: FormValues) {
    try {

      if (values.website && values.website.trim().length > 0) {
        reset();
        setShowSheet(false);
        setShowSuccess(true);
        return;
      }

      const url = new URL(window.location.href);
      const utm = {
        source: url.searchParams.get("utm_source") || undefined,
        medium: url.searchParams.get("utm_medium") || undefined,
        campaign: url.searchParams.get("utm_campaign") || undefined,
      };
      const refFromUrl = url.searchParams.get("ref");
      const ref = refFromUrl || sessionStorage.getItem("ref") || undefined;

      const payload = { ...values, utm, ref, page: window.location.href };

      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        const msg =
          data?.errors?.formErrors?.join(", ") ||
          data?.message ||
          "Submission failed. Please try again.";
        alert(msg);
        return;
      }

      const generated = makeCode();
      setNewRefCode(generated);
      try {
        localStorage.setItem("refCode", generated);
      } catch { }

      reset();
      setShowSheet(false);
      setShowSuccess(true);

      try {
        sessionStorage.removeItem("ref");
      } catch { }
    } catch (e) {
      console.error(e);
      alert("Network error — please try again.");
    }
  }

  return (
    <>
      {showSheet && !showSuccess && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[60] grid place-items-center bg-black/40"
        >
          <div
            ref={scrollRef}
            className="consult-scroll relative w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#0c1526]/95 p-8 sm:p-10 shadow-2xl ring-1 ring-white/10 rounded-none [color-scheme:dark]"
          >
            {/* close */}
            <button
              onClick={closeSheet}
              aria-label="Close"
              className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-white/15 text-white/80"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <h2 className="text-3xl sm:text-[34px] font-semibold text-white font-[var(--font-playfair)]">
              Book a free consultation
            </h2>
            <p className="mt-1 text-white/70">
              Tell us a bit about your study plans. We’ll get back to you shortly.
            </p>

            <form
              className="mt-6 grid gap-6"
              onSubmit={handleSubmit(onSubmit)}
              noValidate
              aria-busy={isSubmitting}
            >
              <label className="sr-only" htmlFor="website">Website</label>
              <input id="website" type="text" autoComplete="off" tabIndex={-1} {...register("website")} className="hidden" />

              <div>
                <label className="block text-sm text-white/80" htmlFor="name">Full name</label>
                <input
                  id="name"
                  type="text"
                  {...register("name")}
                  placeholder="e.g. Aisha Khan"
                  disabled={isSubmitting}
                  className={[
                    "mt-2 w-full rounded-lg bg-white/5 text-white placeholder-white/40",
                    "h-12 px-4 outline-none ring-1 ring-white/15 focus:ring-2 focus:ring-blue-400/60",
                    errors.name ? "ring-red-500/70 focus:ring-red-400/70" : "",
                    isSubmitting ? "opacity-80" : "",
                  ].join(" ")}
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="mt-1 text-sm text-red-400">{errors.name.message}</p>}
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label className="block text-sm text-white/80" htmlFor="email">Email</label>
                  <input
                    id="email"
                    type="email"
                    {...register("email")}
                    placeholder="you@example.com"
                    disabled={isSubmitting}
                    className={[
                      "mt-2 w-full rounded-lg bg-white/5 text-white placeholder-white/40",
                      "h-12 px-4 outline-none ring-1 ring-white/15 focus:ring-2 focus:ring-blue-400/60",
                      errors.email ? "ring-red-500/70 focus:ring-red-400/70" : "",
                      isSubmitting ? "opacity-80" : "",
                    ].join(" ")}
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="block text-sm text-white/80" htmlFor="phone">Phone (optional)</label>
                  <input
                    id="phone"
                    type="tel"
                    {...register("phone")}
                    placeholder="+44 7xxxx xxxxx"
                    disabled={isSubmitting}
                    className={[
                      "mt-2 w-full rounded-lg bg-white/5 text-white placeholder-white/40",
                      "h-12 px-4 outline-none ring-1 ring-white/15 focus:ring-2 focus:ring-blue-400/60",
                      errors.phone ? "ring-red-500/70 focus:ring-red-400/70" : "",
                      isSubmitting ? "opacity-80" : "",
                    ].join(" ")}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-white/80">Study level</label>
                <div className="mt-2">
                  <Controller
                    control={control}
                    name="level"
                    render={({ field: { value, onChange } }) => (
                      <LevelSelect value={value} onChange={onChange} hasError={!!errors.level} />
                    )}
                  />
                </div>
                {errors.level && <p className="mt-1 text-sm text-red-400">{errors.level.message}</p>}
              </div>

              <div>
                <label className="block text-sm text-white/80" htmlFor="message">Your goals / questions</label>
                <textarea
                  id="message"
                  rows={5}
                  {...register("message")}
                  placeholder="Tell us about your course interest, intake, IELTS, documents, etc."
                  disabled={isSubmitting}
                  className={[
                    "mt-2 w-full rounded-lg bg-white/5 text-white placeholder-white/40",
                    "px-4 py-3 outline-none ring-1 ring-white/15 focus:ring-2 focus:ring-blue-400/60",
                    errors.message ? "ring-red-500/70 focus:ring-red-400/70" : "",
                    isSubmitting ? "opacity-80" : "",
                  ].join(" ")}
                  aria-invalid={!!errors.message}
                />
                {errors.message && <p className="mt-1 text-sm text-red-400">{errors.message.message}</p>}
              </div>

              <div>
                <label className="flex items-start gap-3 text-sm text-white/80">
                  <input
                    type="checkbox"
                    {...register("consent")}
                    disabled={isSubmitting}
                    className={[
                      "mt-1 h-4 w-4 shrink-0 rounded border-white/25 bg-white/10",
                      "focus:ring-2 focus:ring-blue-400/60",
                      errors.consent ? "ring-1 ring-red-500/70" : "",
                    ].join(" ")}
                  />
                  I agree to be contacted about my enquiry and I accept the{" "}
                  <Link href="/privacy" className="underline underline-offset-2">Privacy Policy</Link>.
                </label>
                {errors.consent && <p className="mt-1 text-sm text-red-400">{errors.consent.message}</p>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-blue-600 text-white font-medium shadow hover:bg-blue-700 disabled:opacity-60 focus:outline-none focus:ring-2 focus:ring-blue-400/60"
              >
                {isSubmitting && (
                  <svg className="h-5 w-5 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="9" className="opacity-25" />
                    <path d="M21 12a9 9 0 0 1-9 9" />
                  </svg>
                )}
                {isSubmitting ? "Submitting…" : "Submit"}
              </button>
            </form>
          </div>
        </div>
      )}

      {showSuccess && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[70] grid place-items-center bg-black/40 p-4"
        >
          <div className="relative w-full max-w-md rounded-lg bg-[#0e2f55] text-white shadow-2xl">
            {/* close */}
            <button
              onClick={closeSuccess}
              aria-label="Close"
              className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10 hover:bg-white/15"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>

            <div className="px-6 pt-8 pb-7 text-center">
              <span className="mx-auto mb-4 inline-flex h-10 w-10 items-center justify-center rounded-full ring-2 ring-emerald-400/80">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-emerald-400">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </span>

              <h3 className="text-xl font-semibold">Thank You</h3>
              <p className="mt-2 text-sm text-white/85">
                We’ve received your details and noted your interest. One of our advisors will get back to you soon.
                Please use the link below to refer a friend to us.
              </p>

              <button
                onClick={() => {
                  const code = newRefCode || makeCode();
                  try { localStorage.setItem("refCode", code); } catch { }
                  setShowSuccess(false);
                  setShowSheet(false);
                  router.push(`/refer?code=${encodeURIComponent(code)}`);
                }}
                className="mt-5 inline-flex h-10 items-center justify-center rounded-full bg-emerald-400 px-5 text-[#0e2f55] font-medium hover:bg-emerald-300"
              >
                Refer a Friend
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
