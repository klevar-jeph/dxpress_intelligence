"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, CheckCircle2, Loader2, ShieldCheck } from "lucide-react";
import { enquiryLabels, enquirySchema, industries, locationCounts, workforceSizes, type EnquiryInput } from "@/lib/validation/enquiry";
import { cn } from "@/lib/utils";

type SubmissionState =
  | { type: "idle" }
  | { type: "submitting" }
  | { type: "success"; message: string }
  | { type: "error"; message: string };

type TurnstileApi = {
  render: (element: HTMLElement, options: {
    sitekey: string;
    action?: string;
    callback: (token: string) => void;
    "expired-callback": () => void;
    theme?: "light" | "dark";
  }) => string;
  remove: (widgetId: string) => void;
  reset: (widgetId?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const labelClass = "block text-sm font-bold text-navy";
const fieldClass =
  "mt-2 h-12 w-full rounded-lg border border-slate-200 bg-white px-3.5 text-sm text-navy transition-colors placeholder:text-slate-500 focus:border-teal focus:outline-none";
const errorClass = "mt-2 text-sm font-semibold text-red-700";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className={errorClass}>
      {message}
    </p>
  );
}

function submissionPayload(values: EnquiryInput, startedAt: number) {
  return { ...values, elapsedMs: Date.now() - startedAt };
}

export function EnquiryForm({
  defaultEnquiryType,
  sourcePage,
  submitLabel = "Submit Enquiry",
}: {
  defaultEnquiryType: EnquiryInput["enquiryType"];
  sourcePage: string;
  submitLabel?: string;
}) {
  const [state, setState] = useState<SubmissionState>({ type: "idle" });
  const [startedAt] = useState(() => Date.now());
  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
  const turnstileContainerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | undefined>(undefined);

  const {
    register,
    handleSubmit,
    setValue,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      businessEmail: "",
      organisation: "",
      jobTitle: "",
      enquiryType: defaultEnquiryType,
      requirements: "",
      marketingConsent: false,
      sourcePage,
      elapsedMs: 0,
      honeypot: "",
    },
  });

  useEffect(() => {
    if (!turnstileSiteKey || !turnstileContainerRef.current) return;
    const container = turnstileContainerRef.current;

    const renderWidget = () => {
      if (!window.turnstile || widgetIdRef.current) return;
      widgetIdRef.current = window.turnstile.render(container, {
        sitekey: turnstileSiteKey,
        action: "enquiry",
        theme: "light",
        callback: (token) => setValue("turnstileToken", token, { shouldValidate: true }),
        "expired-callback": () => setValue("turnstileToken", ""),
      });
    };

    const existingScript = document.querySelector<HTMLScriptElement>("script[data-dxpress-turnstile]");
    if (existingScript) {
      renderWidget();
    } else {
      const script = document.createElement("script");
      script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
      script.async = true;
      script.defer = true;
      script.dataset.dxpressTurnstile = "true";
      script.onload = renderWidget;
      document.head.appendChild(script);
    }

    return () => {
      if (widgetIdRef.current && window.turnstile) window.turnstile.remove(widgetIdRef.current);
      widgetIdRef.current = undefined;
    };
  }, [setValue, turnstileSiteKey]);

  const onSubmit = handleSubmit(async (values) => {
    setState({ type: "submitting" });
    let succeeded = false;
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(submissionPayload(values, startedAt)),
      });
      const result = (await response.json()) as {
        message?: string;
        fieldErrors?: Record<string, string>;
      };

      if (!response.ok && response.status !== 207) {
        for (const [fieldName, message] of Object.entries(result.fieldErrors ?? {})) {
          setError(fieldName as keyof EnquiryInput, { type: "server", message });
        }
        setState({ type: "error", message: result.message ?? "We couldn’t submit your enquiry. Please try again." });
        return;
      }

      succeeded = true;
      setState({ type: "success", message: result.message ?? "Thank you. Your enquiry has been received." });
    } catch {
      setState({ type: "error", message: "We couldn’t submit your enquiry. Please try again." });
    } finally {
      // The token is single-use: after any failed attempt reset the widget so
      // the next submission always carries a fresh token.
      if (!succeeded) {
        setValue("turnstileToken", "");
        if (window.turnstile && widgetIdRef.current) window.turnstile.reset(widgetIdRef.current);
      }
    }
  });

  if (state.type === "success") {
    return (
      <div className="rounded-2xl border border-teal/25 bg-teal/[0.06] p-7 sm:p-9" data-motion="scale">
        <CheckCircle2 aria-hidden="true" className="size-8 text-teal-dark" />
        <h2 className="mt-5 font-heading text-2xl font-bold text-navy">Enquiry received</h2>
        <p className="mt-4 text-sm leading-7 text-slate-600">{state.message}</p>
        <p className="mt-5 border-t border-teal/15 pt-5 text-xs leading-6 text-slate-600">
          Please do not include employee records, patient information, identity documents or sensitive personal information in any follow-up message.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-6">
      {state.type === "error" ? (
        <div className="flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4" role="alert">
          <AlertCircle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-red-700" />
          <div>
            <p className="text-sm font-bold text-red-900">{state.message}</p>
            <p className="mt-1 text-xs leading-5 text-red-800">Please check your details and try again, or use another contact route once live integrations are enabled.</p>
          </div>
        </div>
      ) : null}

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
        <p className="text-sm leading-6 text-amber-950">
          <strong>Please do not include employee records, patient information, identity documents or sensitive personal information.</strong>
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="firstName">First name</label>
          <input id="firstName" {...register("firstName")} className={cn(fieldClass, errors.firstName && "border-red-300")} autoComplete="given-name" aria-invalid={Boolean(errors.firstName)} aria-describedby={errors.firstName ? "firstName-error" : undefined} />
          <FieldError id="firstName-error" message={errors.firstName?.message} />
        </div>
        <div>
          <label className={labelClass} htmlFor="lastName">Last name</label>
          <input id="lastName" {...register("lastName")} className={cn(fieldClass, errors.lastName && "border-red-300")} autoComplete="family-name" aria-invalid={Boolean(errors.lastName)} aria-describedby={errors.lastName ? "lastName-error" : undefined} />
          <FieldError id="lastName-error" message={errors.lastName?.message} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="businessEmail">Business email</label>
          <input id="businessEmail" type="email" {...register("businessEmail")} className={cn(fieldClass, errors.businessEmail && "border-red-300")} autoComplete="email" aria-invalid={Boolean(errors.businessEmail)} aria-describedby={errors.businessEmail ? "businessEmail-error" : undefined} />
          <FieldError id="businessEmail-error" message={errors.businessEmail?.message} />
        </div>
        <div>
          <label className={labelClass} htmlFor="organisation">Organisation</label>
          <input id="organisation" {...register("organisation")} className={cn(fieldClass, errors.organisation && "border-red-300")} autoComplete="organization" aria-invalid={Boolean(errors.organisation)} aria-describedby={errors.organisation ? "organisation-error" : undefined} />
          <FieldError id="organisation-error" message={errors.organisation?.message} />
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="jobTitle">Job title <span className="font-semibold text-slate-600">(optional)</span></label>
          <input id="jobTitle" {...register("jobTitle")} className={fieldClass} autoComplete="organization-title" />
        </div>
        <div>
          <label className={labelClass} htmlFor="industry">Industry <span className="font-semibold text-slate-600">(optional)</span></label>
          <select id="industry" {...register("industry")} className={fieldClass} defaultValue="">
            <option value="">Select an industry</option>
            {industries.map((industry) => <option key={industry} value={industry}>{industry[0].toUpperCase()}{industry.slice(1)}</option>)}
          </select>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="workforceSize">Workforce size <span className="font-semibold text-slate-600">(optional)</span></label>
          <select id="workforceSize" {...register("workforceSize")} className={fieldClass} defaultValue="">
            <option value="">Select workforce size</option>
            {workforceSizes.map((size) => <option key={size} value={size}>{size.replace("over-300", "Over 300").replace("-", "–")}</option>)}
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="locations">Locations <span className="font-semibold text-slate-600">(optional)</span></label>
          <select id="locations" {...register("locations")} className={fieldClass} defaultValue="">
            <option value="">Select how many locations</option>
            {locationCounts.map((count) => {
              const range = count === "over-15" ? "Over 15" : count.replace("-", "–");
              return <option key={count} value={count}>{range === "1" ? "1 location" : `${range} locations`}</option>;
            })}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="enquiryType">Enquiry type</label>
        <select id="enquiryType" {...register("enquiryType")} className={cn(fieldClass, errors.enquiryType && "border-red-300")} aria-invalid={Boolean(errors.enquiryType)} aria-describedby={errors.enquiryType ? "enquiryType-error" : undefined}>
          {Object.entries(enquiryLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
        <FieldError id="enquiryType-error" message={errors.enquiryType?.message} />
      </div>

      <div>
        <label className={labelClass} htmlFor="requirements">Additional requirements <span className="font-semibold text-slate-600">(optional)</span></label>
        <textarea id="requirements" {...register("requirements")} rows={6} className="mt-2 w-full rounded-lg border border-slate-200 bg-white px-3.5 py-3 text-sm leading-7 text-navy transition-colors placeholder:text-slate-500 focus:border-teal focus:outline-none" placeholder="Tell us about your current processes, systems or workforce assurance priorities." aria-describedby="requirements-note" />
        <p id="requirements-note" className="mt-2 text-xs leading-6 text-slate-600">Maximum 2,000 characters. Do not include sensitive workforce or patient information.</p>
      </div>

      <input type="hidden" {...register("sourcePage")} />
      <input type="hidden" {...register("elapsedMs")} />
      <div aria-hidden="true" className="absolute left-[-9999px] top-[-9999px]">
        <label htmlFor="companyWebsite">Company website</label>
        <input id="companyWebsite" type="text" tabIndex={-1} autoComplete="off" {...register("honeypot")} />
      </div>

      {turnstileSiteKey ? (
        <div>
          <div ref={turnstileContainerRef} className="min-h-16" />
          <input type="hidden" {...register("turnstileToken")} />
          {errors.turnstileToken ? <p className={errorClass}>Please complete verification.</p> : null}
        </div>
      ) : null}

      <div className="space-y-4 border-t border-slate-200 pt-6">
        <label className="flex gap-3 text-sm leading-6 text-slate-600">
          <input type="checkbox" {...register("marketingConsent")} className="mt-1 size-4 shrink-0 accent-teal" />
          <span>I would like to receive occasional updates about DXPRESS Intelligence. This is optional and separate from this enquiry.</span>
        </label>
        <p className="text-xs leading-6 text-slate-600">
          By submitting this enquiry you acknowledge our <a href="/privacy" className="font-bold text-teal-dark underline decoration-2 underline-offset-4">Privacy Notice</a>.
        </p>
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-teal px-5 py-3 text-sm font-bold text-navy-deep transition-all hover:-translate-y-0.5 hover:bg-mint disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {isSubmitting ? <><Loader2 aria-hidden="true" className="size-4 animate-spin" />Submitting your enquiry…</> : submitLabel}
        </button>
        <p className="flex items-center gap-2 text-xs text-slate-600"><ShieldCheck aria-hidden="true" className="size-3.5 text-teal-dark" />Your enquiry is validated on the server and never stores sensitive workforce records.</p>
      </div>
    </form>
  );
}
