import type { Enquiry } from "@/lib/validation/enquiry";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character] ?? character);
}

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif";

const typeHeadings = {
  general: "Thank you for your enquiry",
  demo: "Your demonstration request",
  discovery: "Your discovery call request",
  "early-access": "Early access registration",
  partnership: "Partnership enquiry",
} as const;

const typeLabels = {
  general: "General",
  demo: "Demonstration",
  discovery: "Discovery call",
  "early-access": "Early access",
  partnership: "Partnership",
} as const;

/** Shared branded shell: navy wordmark header, teal accent, white body, navy footer. */
function emailShell({ eyebrow, heading, body }: { eyebrow: string; heading: string; body: string }) {
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(heading)}</title>
</head>
<body style="margin:0;padding:0;background:#f1f5f9;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f1f5f9;">
<tr><td align="center" style="padding:32px 16px;">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
<tr><td style="background:#0b1f33;padding:24px 32px;">
<p style="margin:0;font-family:${FONT};font-size:19px;font-weight:800;letter-spacing:0.16em;color:#ffffff;">DXPRESS <span style="color:#5eead4;">INTELLIGENCE</span></p>
<p style="margin:8px 0 0;font-family:${FONT};font-size:10px;font-weight:600;letter-spacing:0.2em;text-transform:uppercase;color:#94a3b8;">Workforce Risk Intelligence &amp; Operational Assurance</p>
</td></tr>
<tr><td style="height:4px;background:#0d9488;font-size:0;line-height:0;">&nbsp;</td></tr>
<tr><td style="padding:32px;">
<p style="margin:0;font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:#0d9488;">${escapeHtml(eyebrow)}</p>
<h1 style="margin:10px 0 18px;font-family:${FONT};font-size:24px;line-height:1.3;font-weight:800;color:#0b1f33;">${escapeHtml(heading)}</h1>
${body}
</td></tr>
<tr><td style="background:#0b1f33;padding:22px 32px;">
<p style="margin:0;font-family:${FONT};font-size:13px;font-weight:800;letter-spacing:0.14em;color:#5eead4;">PREDICT. PREVENT. PROTECT.</p>
<p style="margin:10px 0 0;font-family:${FONT};font-size:11px;line-height:1.7;color:#94a3b8;">DXPRESS Intelligence is a trading name of DXPRESS LIMITED, registered in England and Wales (company number 13465555). &copy; 2026 DXPRESS LIMITED. All rights reserved.<br><a href="https://dxpressintelligence.com" style="color:#5eead4;text-decoration:underline;">dxpressintelligence.com</a></p>
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

export function enquiryAcknowledgement(enquiry: Enquiry) {
  const phrases = {
    general: "Thank you for contacting DXPRESS Intelligence. We have received your enquiry and will be in touch to discuss your requirements.",
    demo: "Thank you for requesting a demonstration. We look forward to introducing our interactive product concept and exploring the areas relevant to your organisation. We will be in touch to arrange a suitable time.",
    discovery: "Thank you for contacting DXPRESS Intelligence about a discovery call. We will be in touch to discuss your workforce challenges and priorities.",
    "early-access": "Thank you for registering your interest. We may contact you to discuss your requirements, arrange a demonstration or explore future pilot opportunities.",
    partnership: "Thank you for your interest in working with us. We will review your enquiry and contact you to discuss potential opportunities.",
  } as const;

  const phrase = phrases[enquiry.enquiryType];
  const body = `<p style="margin:0 0 14px;font-family:${FONT};font-size:15px;line-height:1.7;color:#334155;">Hello,</p>
<p style="margin:0 0 8px;font-family:${FONT};font-size:15px;line-height:1.7;color:#334155;">${escapeHtml(phrase)}</p>
<p style="margin:0 0 24px;font-size:0;line-height:0;">&nbsp;</p>
<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0;"><tr>
<td style="background:#0d9488;border-radius:8px;"><a href="https://dxpressintelligence.com" style="display:inline-block;padding:12px 26px;font-family:${FONT};font-size:14px;font-weight:700;color:#071827;text-decoration:none;">Visit our website</a></td>
</tr></table>
<p style="margin:24px 0 0;font-family:${FONT};font-size:15px;line-height:1.7;color:#334155;">Kind regards,<br><strong style="color:#0b1f33;">DXPRESS Intelligence</strong></p>`;

  return {
    subject: enquiry.enquiryType === "demo"
      ? "Your DXPRESS Intelligence demonstration request"
      : enquiry.enquiryType === "discovery"
        ? "Your DXPRESS Intelligence discovery call"
        : enquiry.enquiryType === "early-access"
          ? "Your DXPRESS Intelligence early access registration"
          : enquiry.enquiryType === "partnership"
            ? "Your DXPRESS Intelligence partnership enquiry"
            : "Thank you for contacting DXPRESS Intelligence",
    html: emailShell({ eyebrow: "Enquiry received", heading: typeHeadings[enquiry.enquiryType], body }),
    text: `Hello,\n\n${phrase}\n\nKind regards,\nDXPRESS Intelligence\nPredict. Prevent. Protect.\n\nhttps://dxpressintelligence.com`,
  };
}

export function enquiryInternalNotification(enquiry: Enquiry) {
  const rows = [
    ["Enquiry type", typeLabels[enquiry.enquiryType]],
    ["Name", `${enquiry.firstName} ${enquiry.lastName}`],
    ["Business email", enquiry.businessEmail],
    ["Organisation", enquiry.organisation],
    ["Job title", enquiry.jobTitle ?? "Not supplied"],
    ["Industry", enquiry.industry ?? "Not supplied"],
    ["Workforce size", enquiry.workforceSize ?? "Not supplied"],
    ["Locations", enquiry.locations ?? "Not supplied"],
    ["Source page", enquiry.sourcePage ?? "Not supplied"],
    ["Marketing consent", enquiry.marketingConsent ? "Yes" : "No"],
  ] as const;

  const htmlRows = rows.map(([label, value], index) => {
    const border = index === rows.length - 1 ? "none" : "1px solid #e2e8f0";
    return `<tr>
<td width="170" style="background:#f8fafc;padding:11px 14px;border-bottom:${border};font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:0.08em;text-transform:uppercase;color:#64748b;">${escapeHtml(label)}</td>
<td style="padding:11px 14px;border-bottom:${border};font-family:${FONT};font-size:14px;line-height:1.6;color:#334155;">${escapeHtml(value)}</td>
</tr>`;
  }).join("");

  const requirements = enquiry.requirements ?? "No additional requirements supplied.";
  const body = `<p style="margin:0 0 18px;font-family:${FONT};font-size:15px;line-height:1.7;color:#334155;">A new enquiry has been submitted through the DXPRESS Intelligence website.</p>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;border-collapse:collapse;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;">
${htmlRows}
</table>
<p style="margin:24px 0 8px;font-family:${FONT};font-size:11px;font-weight:700;letter-spacing:0.18em;text-transform:uppercase;color:#0d9488;">Requirements</p>
<div style="padding:14px 16px;background:#f1f5f9;border:1px solid #e2e8f0;border-radius:8px;font-family:${FONT};font-size:14px;line-height:1.7;color:#334155;">${escapeHtml(requirements)}</div>
<p style="margin:20px 0 0;font-family:${FONT};font-size:13px;line-height:1.7;color:#64748b;">Reply to this email to respond directly to the enquirer.</p>`;

  return {
    subject: `New DXPRESS enquiry: ${typeLabels[enquiry.enquiryType]}`,
    html: emailShell({ eyebrow: "Website enquiry", heading: "New website enquiry", body }),
    text: `New website enquiry\n\n${rows.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\nRequirements:\n${requirements}`,
  };
}
