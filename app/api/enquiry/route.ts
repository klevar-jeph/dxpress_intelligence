import { NextResponse } from "next/server";
import { enquirySchema, getFieldErrors } from "@/lib/validation/enquiry";
import { getClientIdentifier, enforceEnquiryRateLimit } from "@/lib/security/rate-limit";
import { verifyTurnstileToken } from "@/lib/security/turnstile";
import { submitEnquiryToHubSpot } from "@/lib/leads/hubspot";
import { ProviderConfigurationError } from "@/lib/leads/errors";
import { sendEmailWithResend } from "@/lib/email/resend";
import { enquiryAcknowledgement, enquiryInternalNotification } from "@/lib/email/templates";

const maximumBodyBytes = 16 * 1024;

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type");
  if (!contentType?.includes("application/json")) {
    return NextResponse.json({ message: "We couldn’t submit your enquiry. Please try again." }, { status: 415 });
  }

  const rawBody = await request.text();
  if (rawBody.length > maximumBodyBytes) {
    return NextResponse.json({ message: "We couldn’t submit your enquiry. Please try again." }, { status: 413 });
  }

  let json: unknown;
  try {
    json = JSON.parse(rawBody);
  } catch {
    return NextResponse.json({ message: "We couldn’t submit your enquiry. Please try again." }, { status: 400 });
  }

  const parsed = enquirySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { message: "Please check the highlighted fields.", fieldErrors: getFieldErrors(parsed.error) },
      { status: 400 },
    );
  }

  const enquiry = parsed.data;
  const ip = getClientIdentifier(request);
  if (enquiry.honeypot || enquiry.elapsedMs < 1000) {
    return NextResponse.json({ message: "We couldn’t submit your enquiry. Please try again." }, { status: 400 });
  }

  const rateLimit = await enforceEnquiryRateLimit(ip);
  if (!rateLimit.allowed) {
    return NextResponse.json(
      { message: "We’ve received several enquiries from this connection. Please try again shortly." },
      { status: 429, headers: { "Retry-After": "60" } },
    );
  }

  const turnstileVerified = await verifyTurnstileToken(enquiry.turnstileToken, ip);
  if (!turnstileVerified) {
    return NextResponse.json(
      { message: "We couldn’t verify this enquiry. Please complete the verification and try again." },
      { status: 400 },
    );
  }

  const pageUri = enquiry.sourcePage ? new URL(`https://dxpress.intelligence${enquiry.sourcePage}`).toString() : "https://dxpress.intelligence/contact";
  let lead;
  try {
    lead = await submitEnquiryToHubSpot(enquiry, { ip, pageUri });
  } catch (error) {
    if (error instanceof ProviderConfigurationError) {
      return NextResponse.json(
        { message: "The enquiry service is not connected yet. Please try again once online enquiries are enabled." },
        { status: 503 },
      );
    }
    console.error("Enquiry lead submission failed", { enquiryType: enquiry.enquiryType });
    return NextResponse.json({ message: "We couldn’t submit your enquiry. Please try again." }, { status: 502 });
  }

  const internalTo = process.env.ENQUIRY_NOTIFICATION_EMAIL;
  const acknowledgement = enquiryAcknowledgement(enquiry);
  const internalNotification = enquiryInternalNotification(enquiry);
  const [internalResult, acknowledgementResult] = await Promise.allSettled([
    internalTo
      ? sendEmailWithResend({ to: internalTo, subject: internalNotification.subject, html: internalNotification.html, text: internalNotification.text, replyTo: enquiry.businessEmail })
      : Promise.reject(new ProviderConfigurationError("Enquiry notification email")),
    sendEmailWithResend({ to: enquiry.businessEmail, subject: acknowledgement.subject, html: acknowledgement.html, text: acknowledgement.text }),
  ]);

  const internalDelivered = internalResult.status === "fulfilled";
  const acknowledgementDelivered = acknowledgementResult.status === "fulfilled";

  if (internalDelivered && acknowledgementDelivered) {
    return NextResponse.json({
      status: "complete",
      message: "Thank you. Your enquiry has been received.",
      lead,
    });
  }

  return NextResponse.json(
    {
      status: "stored",
      message: acknowledgementDelivered
        ? "Your enquiry has been received. A confirmation has been sent, but our internal notification is temporarily unavailable."
        : "Your enquiry has been received, but we couldn’t send a confirmation email right now.",
      lead,
    },
    { status: 207 },
  );
}
