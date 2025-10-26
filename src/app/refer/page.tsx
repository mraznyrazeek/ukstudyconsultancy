// src/app/refer/page.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Clipboard, Mail, Share2, MessageCircle, RefreshCw } from "lucide-react";

function makeCode() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID().replace(/-/g, "").slice(0, 8);
  }
  return Math.random().toString(36).slice(2, 10);
}

export default function ReferPage() {
  const [code, setCode] = useState("");
  const [shareUrl, setShareUrl] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const qs = new URLSearchParams(window.location.search);
    const fromQuery = qs.get("code")?.trim() || null;

    let c = fromQuery ?? localStorage.getItem("refCode") ?? "";
    if (!c) c = makeCode();

    try {
      localStorage.setItem("refCode", c);
    } catch { }
    setCode(c);
  }, []);

  useEffect(() => {
    if (!code) return;
    setShareUrl(`${location.origin}/?ref=${encodeURIComponent(code)}`);
  }, [code]);

  async function copyLink() {
    if (!shareUrl) return;
    await navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 1200);
  }

  function regenerate() {
    const c = makeCode();
    setCode(c);
    try {
      localStorage.setItem("refCode", c);
    } catch { }
  }

  const msg = "Hey! Book a free UK study consultation here:";
  const wa = shareUrl
    ? `https://wa.me/?text=${encodeURIComponent(msg)}%20${encodeURIComponent(shareUrl)}`
    : "#";
  const mail = shareUrl
    ? `mailto:?subject=Free UK Study Consultation&body=${encodeURIComponent(msg)}%0D%0A${encodeURIComponent(shareUrl)}`
    : "#";

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#0b1426] to-[#0e2f55] flex items-center justify-center px-4 py-10 text-white">
      <div className="w-full max-w-lg">
        <Link href="/" className="text-white/70 hover:underline"> Back</Link>

        <div className="mt-4 rounded-2xl bg-white/5 ring-1 ring-white/10 shadow-2xl backdrop-blur-sm">
          <div className="px-6 pt-6 pb-2">
            <h1 className="text-2xl sm:text-3xl font-semibold">Refer a Friend</h1>
            <p className="mt-2 text-white/80 leading-relaxed">
              Tap or use WhatsApp/Email to share your link.
            </p>

            {/* Show the code + regenerate action */}
            {/* <div className="mt-4 flex items-center gap-2">
              <span className="inline-flex items-center rounded-lg bg-white/10 ring-1 ring-white/15 px-3 h-9 font-mono">
                {code || "…"}
              </span>
              <button
                onClick={regenerate}
                className="inline-flex items-center gap-2 h-9 px-3 rounded-lg bg-white/10 ring-1 ring-white/15 hover:bg-white/15 text-sm"
                title="Generate a new referral code"
              >
                <RefreshCw className="h-4 w-4" />
                New code
              </button>
            </div> */}
          </div>

          {/* Link + Copy */}
          <div className="px-6 pb-2">
            <div className="mt-4 grid gap-2">
              <label className="text-xs uppercase tracking-wide text-white/60">Shareable link</label>
              <div className="flex gap-2">
                <input
                  readOnly
                  value={shareUrl || ""}
                  placeholder="Generating link…"
                  className="h-11 w-full rounded-xl bg-white/10 ring-1 ring-white/15 px-4 font-mono text-white/90 placeholder-white/40 outline-none"
                />
                <button
                  onClick={copyLink}
                  disabled={!shareUrl}
                  className="shrink-0 h-11 px-4 rounded-xl bg-blue-600 text-white ring-1 ring-white/10 hover:brightness-105 disabled:opacity-50 inline-flex items-center gap-2"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Clipboard className="h-4 w-4" />}
                  {copied ? "Copied" : "Copy"}
                </button>
              </div>
              {copied && <div className="text-sm text-emerald-300 mt-1">Link copied to clipboard.</div>}
            </div>
          </div>

          {/* Stacked actions */}
          <div className="px-6 pt-4 pb-6">
            <div className="grid gap-3">
              <a
                href={wa}
                target="_blank"
                rel="noreferrer noopener"
                className="h-12 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] text-white font-medium shadow-lg ring-1 ring-black/10 hover:brightness-105"
              >
                <MessageCircle className="h-5 w-5" />
                Share on WhatsApp
              </a>

              <a
                href={mail}
                className="h-12 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#0e2f55] font-medium shadow ring-1 ring-black/10 hover:bg-white/95"
              >
                <Mail className="h-5 w-5" />
                Share by Email
              </a>

              <button
                onClick={() => navigator.share?.({ title: "Free UK Study Consultation", text: msg, url: shareUrl })}
                disabled={!("share" in navigator) || !shareUrl}
                className="h-12 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 text-white font-medium ring-1 ring-white/15 hover:bg-white/15 disabled:opacity-50"
                title={("share" in navigator) ? "Share via device" : "Not supported on this device"}
              >
                <Share2 className="h-5 w-5" />
                Share via Device
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
