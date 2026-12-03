import { createPageMetadata } from "@/lib/seo/metadata";
import { LegalPage } from "@/components/layout/legal-page";

export const metadata = createPageMetadata({
  title: "Privacy Notice",
  description: "Draft privacy notice for DXPRESS Intelligence website enquiries.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <LegalPage
      breadcrumbs={[{ label: "Home", href: "/" }, { label: "Privacy Notice" }]}
      title="Privacy Notice"
      titleLines={["Privacy Notice"]}
      summary="A pre-publication draft describing how DXPRESS LIMITED proposes to handle personal information collected through this website."
    >
      <p>DXPRESS LIMITED is responsible for personal information collected through this website for enquiries, research and related communications.</p>
      <p>We may collect names, professional roles, organisations, business contact details, enquiries, appointment details, preferences and necessary technical information. We use information to respond, arrange calls, conduct research, manage interest, protect the website and meet legal obligations.</p>
      <p>Appropriate lawful bases will be documented for each activity, including legitimate interests, consent, pre-contractual steps or legal obligations where applicable. Service providers may support hosting, communications, scheduling and security under appropriate arrangements. Information will be retained only as necessary.</p>
      <p>Depending on circumstances, individuals may have rights of access, correction, erasure, restriction, objection, portability and consent withdrawal. Do not submit employee records, DBS information, patient information or identity documents. Contact us with privacy questions; complaints may also be raised with the ICO at <a className="font-bold text-teal-dark underline decoration-2 underline-offset-4" href="https://ico.org.uk/" target="_blank" rel="noreferrer">https://ico.org.uk/</a>.</p>
      <p className="rounded-xl border-l-2 border-amber-300 bg-amber-50 p-5 text-sm leading-7 text-amber-950">Internal approval: complete the actual controller contact, lawful bases by purpose, retention periods or criteria, recipients, international transfers and safeguards, rights and complaint details before publishing.</p>
    </LegalPage>
  );
}
