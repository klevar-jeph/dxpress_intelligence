import { createPageMetadata } from "@/lib/seo/metadata";
import { LegalPage } from "@/components/layout/legal-page";

export const metadata = createPageMetadata({
  title: "Accessibility Statement",
  description: "DXPRESS Intelligence aims to provide an accessible, straightforward website.",
  path: "/accessibility",
});

export default function AccessibilityPage() {
  return (
    <LegalPage
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Accessibility" }]}
      title="Accessibility Statement"
      titleLines={["Accessibility Statement"]}
      summary="How DXPRESS Intelligence approaches accessible website design and feedback."
    >
      <p>DXPRESS Intelligence aims to provide an accessible, straightforward website. Our approach considers readable content, keyboard navigation, colour contrast, responsive layouts and accessible forms.</p>
      <p>We aim to assess against relevant Web Content Accessibility Guidelines. Contact us if you experience difficulties. We welcome feedback to improve accessibility.</p>
    </LegalPage>
  );
}
