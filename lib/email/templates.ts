import type { Enquiry } from "@/lib/validation/enquiry";

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character] ?? character);
}

export function enquiryAcknowledgement(enquiry: Enquiry) {
  const phrases = {
    general: "Thank you for contacting DXPRESS Intelligence. We have received your enquiry and will be in touch to discuss your requirements.",
    demo: "Thank you for requesting a demonstration. We look forward to introducing our interactive product concept and exploring the areas relevant to your organisation. We will be in touch to arrange a suitable time.",
    discovery: "Thank you for contacting DXPRESS Intelligence about a discovery call. We will be in touch to discuss your workforce challenges and priorities.",
    "early-access": "Thank you for registering your interest. We may contact you to discuss your requirements, arrange a demonstration or explore future pilot opportunities.",
    partnership: "Thank you for your interest in working with us. We will review your enquiry and contact you to discuss potential opportunities.",
  } as const;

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
    html: `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#334155;background:#ffffff">
<p>Hello,</p>
<p>${escapeHtml(phrases[enquiry.enquiryType])}</p>
<p>Kind regards,<br><strong>DXPRESS Intelligence</strong><br>Predict. Prevent. Protect.</p>
</body></html>`,
    text: `Hello,\n\n${phrases[enquiry.enquiryType]}\n\nKind regards,\nDXPRESS Intelligence\nPredict. Prevent. Protect.`,
  };
}

export function enquiryInternalNotification(enquiry: Enquiry) {
  const rows = [
    ["Enquiry type", enquiry.enquiryType],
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

  const htmlRows = rows.map(([label, value]) => `<tr><th align="left">${escapeHtml(label)}</th><td>${escapeHtml(value)}</td></tr>`).join("");
  return {
    subject: `New DXPRESS enquiry: ${enquiry.enquiryType}`,
    html: `<!doctype html><html><body style="font-family:Arial,sans-serif;color:#334155">
<h2>New website enquiry</h2>
<table border="1" cellpadding="8" cellspacing="0" style="border-collapse:collapse">${htmlRows}</table>
<h3>Requirements</h3><p>${escapeHtml(enquiry.requirements ?? "No additional requirements supplied.")}</p>
</body></html>`,
    text: `New website enquiry\n\n${rows.map(([label, value]) => `${label}: ${value}`).join("\n")}\n\nRequirements:\n${enquiry.requirements ?? "None supplied"}`,
  };
}
