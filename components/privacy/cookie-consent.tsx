"use client";

import { useEffect, useRef, useState } from "react";
import { Cookie, ShieldCheck, X } from "lucide-react";

type Consent = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  version: 1;
  updatedAt: string;
};

const storageKey = "dxpress-cookie-consent-v1";

function readConsent(): Consent | null {
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Consent;
    if (parsed.version !== 1 || parsed.necessary !== true) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [manageOpen, setManageOpen] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const manageButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (readConsent()) return;
    const frame = window.requestAnimationFrame(() => setVisible(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    const openPreferences = () => {
      setVisible(true);
      setManageOpen(true);
      window.setTimeout(() => manageButtonRef.current?.focus(), 30);
    };
    window.addEventListener("dxpress:open-cookie-preferences", openPreferences);
    return () => window.removeEventListener("dxpress:open-cookie-preferences", openPreferences);
  }, []);

  const save = (preferences: { analytics: boolean; marketing: boolean }) => {
    const consent: Consent = {
      necessary: true,
      analytics: preferences.analytics,
      marketing: preferences.marketing,
      version: 1,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(storageKey, JSON.stringify(consent));
    setVisible(false);
    setManageOpen(false);
  };

  if (!visible) return null;

  return (
    <section
      aria-label="Your privacy preferences"
      className="fixed inset-x-3 bottom-3 z-[80] rounded-2xl border border-white/15 bg-navy-deep/98 p-4 text-white shadow-[0_24px_80px_rgba(2,12,24,0.45)] backdrop-blur-xl sm:inset-x-auto sm:right-6 sm:max-w-md sm:p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3"><Cookie aria-hidden="true" className="size-5 text-mint" /><h2 className="font-heading text-lg font-bold">Your privacy preferences</h2></div>
        {manageOpen ? <button type="button" onClick={() => setManageOpen(false)} className="rounded-md p-1 text-slate-300 hover:text-white" aria-label="Close preference categories"><X aria-hidden="true" className="size-4" /></button> : null}
      </div>
      <p className="mt-3 text-sm leading-6 text-slate-300">We use essential technologies to operate and protect this website. With your permission, we may use optional technologies to understand usage and improve your experience.</p>

      {manageOpen ? (
        <div className="mt-5 space-y-3">
          <div className="rounded-lg border border-white/10 bg-white/[0.05] p-4">
            <div className="flex items-center justify-between gap-4"><label htmlFor="cookie-analytics" className="text-sm font-bold">Analytics</label><input id="cookie-analytics" type="checkbox" checked={analytics} onChange={(event) => setAnalytics(event.target.checked)} className="size-4 accent-teal" /></div>
            <p className="mt-2 text-xs leading-5 text-slate-400">Optional. No analytics technology is currently enabled or loaded.</p>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.05] p-4">
            <div className="flex items-center justify-between gap-4"><label htmlFor="cookie-marketing" className="text-sm font-bold">Marketing</label><input id="cookie-marketing" type="checkbox" checked={marketing} onChange={(event) => setMarketing(event.target.checked)} className="size-4 accent-teal" /></div>
            <p className="mt-2 text-xs leading-5 text-slate-400">Optional. No marketing technology is currently enabled or loaded.</p>
          </div>
        </div>
      ) : null}

      <div className="mt-5 flex flex-col gap-2 sm:flex-row">
        <button type="button" onClick={() => save({ analytics, marketing })} className="min-h-11 rounded-lg bg-teal px-4 py-2.5 text-sm font-bold text-navy-deep transition-colors hover:bg-mint">Accept Optional Cookies</button>
        <button type="button" onClick={() => save({ analytics: false, marketing: false })} className="min-h-11 rounded-lg border border-white/25 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10">Reject Optional Cookies</button>
        {manageOpen ? (
          <button ref={manageButtonRef} type="button" onClick={() => save({ analytics, marketing })} className="min-h-11 rounded-lg border border-white/25 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10">Save Preferences</button>
        ) : (
          <button ref={manageButtonRef} type="button" onClick={() => setManageOpen(true)} className="min-h-11 rounded-lg border border-white/25 px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-white/10">Manage Preferences</button>
        )}
      </div>
      <p className="mt-4 flex items-start gap-2 border-t border-white/10 pt-3 text-xs leading-5 text-slate-400"><ShieldCheck aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-mint" />Essential storage is used to remember your choice. Optional technologies remain blocked until consent and provider approval.</p>
    </section>
  );
}
