import type { Enquiry } from "@/lib/validation/enquiry";
import { ProviderConfigurationError } from "@/lib/leads/errors";

function field(name: string, value: string) {
  return { objectTypeId: "0-1", name, value };
}

export async function submitEnquiryToHubSpot(enquiry: Enquiry, context: { ip: string; pageUri: string }) {
  const portalId = process.env.HUBSPOT_PORTAL_ID;
  const formGuid = process.env.HUBSPOT_ENQUIRY_FORM_GUID;
  const accessToken = process.env.HUBSPOT_PRIVATE_APP_TOKEN;
  if (!portalId || !formGuid || !accessToken) throw new ProviderConfigurationError("HubSpot");

  const fields = [
    field("firstname", enquiry.firstName),
    field("lastname", enquiry.lastName),
    field("email", enquiry.businessEmail),
    field("company", enquiry.organisation),
    field("jobtitle", enquiry.jobTitle ?? ""),
    field("industry", enquiry.industry ?? ""),
    field("workforce_size", enquiry.workforceSize ?? ""),
    field("number_of_locations", enquiry.locations ?? ""),
    field("enquiry_type", enquiry.enquiryType),
    field("requirements", enquiry.requirements ?? ""),
    field("marketing_consent", enquiry.marketingConsent ? "true" : "false"),
    field("source_page", enquiry.sourcePage ?? ""),
  ];

  const leadStatus = process.env.HUBSPOT_DEFAULT_LEAD_STATUS;
  const ownerIdentifier = process.env.HUBSPOT_DEFAULT_OWNER_ID;
  if (leadStatus) fields.push(field("hs_lead_status", leadStatus));
  if (ownerIdentifier) fields.push(field("hubspot_owner_id", ownerIdentifier));

  const response = await fetch(`https://api.hsforms.com/submissions/v3/integration/secure/submit/${portalId}/${formGuid}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      fields,
      context: { ipAddress: context.ip, pageUri: context.pageUri, pageName: "DXPRESS Intelligence enquiry" },
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`HubSpot submission failed: ${response.status} ${detail.slice(0, 240)}`);
  }

  return { provider: "hubspot", accepted: true as const };
}
