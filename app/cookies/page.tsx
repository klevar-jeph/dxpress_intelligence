import { createPageMetadata } from "@/lib/seo/metadata";
import { LegalPage } from "@/components/layout/legal-page";
import { CookiePreferencesTrigger } from "@/components/privacy/cookie-preferences-trigger";

export const metadata = createPageMetadata({
  title: "Cookie Notice",
  description: "Draft cookie notice and preference information for the DXPRESS Intelligence website.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <LegalPage
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Cookie Notice" }]}
      title="Cookie Notice"
      titleLines={["Cookie Notice"]}
      summary="A pre-publication draft explaining cookies, similar technologies and the website’s consent controls."
    >
      <p>Your privacy preferences. We use essential technologies to operate and protect this website. With your permission, we may use optional technologies to understand usage and improve your experience.</p>
      <p>Cookies and similar technologies support functionality, security and other services. Essential technologies may be necessary to provide requested functionality. Optional technologies will be subject to consent where required.</p>
      <h2 className="font-heading text-2xl font-bold text-navy">Current website technologies</h2>
      <p>At this stage, the website stores a single essential browser record containing your cookie preference choice. No optional analytics or marketing technology is currently enabled or loaded.</p>
      <h2 className="font-heading text-2xl font-bold text-navy">Review or change preferences</h2>
      <p>Review or change preferences using our cookie controls. Refer to our Privacy Notice for further information.</p>
      <p><CookiePreferencesTrigger variant="light" /></p>
      <p className="rounded-xl border-l-2 border-amber-300 bg-amber-50 p-5 text-sm leading-7 text-amber-950">Internal approval: inventory actual technologies, providers, purposes and durations; block optional technologies until appropriate consent.</p>
    </LegalPage>
  );
}
