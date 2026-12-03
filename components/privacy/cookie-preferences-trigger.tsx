"use client";

export function CookiePreferencesTrigger({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const styles =
    variant === "light"
      ? "text-teal-dark underline decoration-2 underline-offset-4 transition-colors hover:text-navy"
      : "text-slate-300 transition-colors hover:text-mint";

  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("dxpress:open-cookie-preferences"))}
      className={`rounded-sm text-sm font-semibold ${styles}`}
    >
      Manage Cookie Preferences
    </button>
  );
}
