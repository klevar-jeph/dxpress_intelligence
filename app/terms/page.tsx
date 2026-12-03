import { createPageMetadata } from "@/lib/seo/metadata";
import { LegalPage } from "@/components/layout/legal-page";

export const metadata = createPageMetadata({
  title: "Website Terms",
  description: "Draft website terms of use for DXPRESS Intelligence.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <LegalPage
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Website Terms" }]}
      title="Website Terms of Use"
      titleLines={["Website Terms of Use"]}
      summary="A pre-publication draft describing the basis on which this website and its product-concept information are provided."
    >
      <p>This website provides information about DXPRESS Intelligence, proposed technology, customer research and product development. Descriptions and demonstrations may represent proposed functionality. Availability and commercial arrangements may change. Website information is not an offer to supply a live service unless separately agreed in writing.</p>
      <p>Content is general information, not legal, regulatory, financial or professional advice. Organisations remain responsible for applicable requirements. Demonstrations use fictional information and simulated workflows; illustrative results are not verified savings or guarantees.</p>
      <p>Original materials owned by DXPRESS LIMITED are protected by applicable intellectual property laws. Third-party marks remain their owners’ property. Visitors must not misuse the website, attempt unauthorised access or submit unlawful information. External sites are outside our control. Personal information is handled under our Privacy Notice. Contact us through our Contact page with questions.</p>
    </LegalPage>
  );
}
