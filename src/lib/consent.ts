export const CONSENT_COOKIE = "consent_prefs";
export const CONSENT_VERSION = 1;

export type Consent = {
  v: 1;
  ts: number;
  categories: {
    necessary: true;
    analytics: boolean;
    marketing: boolean;
  };
};

// Default (show banner)
export const defaultConsent: Consent = {
  v: CONSENT_VERSION,
  ts: 0,
  categories: { necessary: true, analytics: false, marketing: false },
};

// Read cookie (client only)
export function getConsentClient(): Consent | null {
  if (typeof document === "undefined") return null;
  const raw = document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${CONSENT_COOKIE}=`))
    ?.split("=")[1];
  if (!raw) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(raw));
    if (
      parsed?.v === CONSENT_VERSION &&
      parsed?.categories?.necessary === true
    ) {
      return parsed as Consent;
    }
  } catch {}
  return null;
}
// Write cookie (client only)
export function setConsentClient(c: Consent) {
  if (typeof document === "undefined") return;
  // 180 days
  const maxAge = 60 * 60 * 24 * 180;
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie =
    `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(c))}` +
    `; Path=/; Max-Age=${maxAge}; SameSite=Lax${secure}`;
}
