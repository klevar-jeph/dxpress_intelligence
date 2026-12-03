export type NavigationLink = {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
};

export type NavigationItem = NavigationLink & {
  children?: NavigationLink[];
};

export const navigation: NavigationItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Platform",
    href: "/platform",
    children: [
      { label: "Platform overview", href: "/platform", description: "Thirteen proposed modules within one connected architecture." },
      { label: "Management intelligence", href: "/platform#module-architecture", description: "See how intelligence, workforce, assurance and foundation modules relate." },
      { label: "Integration approach", href: "/integrations", description: "Connect relevant information from existing workforce systems." },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      { label: "Solutions overview", href: "/solutions", description: "Intelligence for the challenges that matter." },
      { label: "Workforce Compliance", href: "/solutions/workforce-compliance", description: "Workforce compliance with greater clarity." },
      { label: "Predictive Risk", href: "/solutions/predictive-risk", description: "Anticipate emerging workforce risks." },
      { label: "Operational Impact", href: "/solutions/operational-intelligence", description: "Protect the continuity of your operations." },
      { label: "Financial Exposure", href: "/solutions/financial-intelligence", description: "Understand potential workforce disruption costs." },
      { label: "Digital Credentials", href: "/solutions/digital-credentials", description: "A clearer view of workforce credentials." },
      { label: "Employee Evidence", href: "/solutions/employee-evidence", description: "A clearer process for employees and managers." },
      { label: "Inspection Readiness", href: "/solutions/inspection-readiness", description: "Maintain readiness throughout the year." },
      { label: "Preventive Actions", href: "/solutions/preventive-actions", description: "Turn intelligence into accountable action." },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "Industries overview", href: "/industries", description: "Our initial care focus and longer-term industry vision." },
      { label: "Domiciliary care", href: "/industries/domiciliary-care", description: "Protect care delivery through better workforce intelligence." },
    ],
  },
  {
    label: "Resources",
    href: "/insights",
    children: [
      { label: "Insights", href: "/insights", description: "Practical perspectives on workforce risk, evidence and technology." },
      { label: "FAQs", href: "/faq", description: "Answers about the proposed workforce intelligence platform." },
      { label: "Demonstrations", href: "/request-demo", description: "Request a guided demonstration of the product concept." },
      { label: "Early access", href: "/early-access", description: "Register interest in discovery and future pilots." },
    ],
  },
  {
    label: "Company",
    href: "/about",
    children: [
      { label: "About DXPRESS Intelligence", href: "/about", description: "Our mission, vision and responsible development approach." },
      { label: "Trust and Security", href: "/trust-security", description: "Proposed privacy, security and human oversight requirements." },
      { label: "Partnerships", href: "/partnerships", description: "Technology, industry and research collaboration." },
      { label: "Contact", href: "/contact", description: "Discuss workforce challenges, demonstrations and partnerships." },
    ],
  },
];
