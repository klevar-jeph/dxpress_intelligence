export const solutionVisualKinds = [
  "compliance",
  "predictive",
  "operational",
  "financial",
  "credentials",
  "evidence",
  "inspection",
  "preventive",
] as const;

export type SolutionVisualKind = (typeof solutionVisualKinds)[number];

export type Solution = {
  slug: string;
  order: number;
  name: string;
  shortName: string;
  headline: string;
  headlineLines: [string, string];
  summary: string;
  cardSummary: string;
  cta: string;
  seoTitle: string;
  seoDescription: string;
  visual: SolutionVisualKind;
  problemTitle: string;
  problemCopy: string;
  problemNote: string;
  capabilities: Array<{ title: string; copy: string }>;
  workflow: Array<{ title: string; copy: string }>;
  limitation: string;
};

export const solutions: Solution[] = [
  {
    slug: "workforce-compliance",
    order: 1,
    name: "Workforce Compliance Intelligence",
    shortName: "Workforce Compliance",
    headline: "Workforce compliance with greater clarity.",
    headlineLines: ["Workforce compliance", "with greater clarity."],
    summary: "Our proposed capabilities are designed to support the following approach. Consolidate relevant training, qualifications, professional registrations, employment checks and configurable requirements. Identify missing evidence and approaching reviews. Connect concerns with responsible owners, deadlines and verification. Structured records and validation support consistent management reporting.",
    cardSummary: "Consolidate requirements, identify missing evidence and connect concerns with responsible owners and verification.",
    cta: "Discuss Your Workforce Compliance Requirements",
    seoTitle: "Workforce Compliance Intelligence",
    seoDescription: "Workforce compliance with greater clarity. Explore our proposed approach to workforce compliance intelligence.",
    visual: "compliance",
    problemTitle: "A record can tell you what exists. It may not show what happens next.",
    problemCopy: "Workforce information is often distributed across recruitment systems, HR platforms, training records and spreadsheets. Understanding whether evidence is complete, when a review is approaching and who should act can require considerable manual investigation.",
    problemNote: "DXPRESS Intelligence is developing technology to connect these areas. The proposed platform supports authorised management review; it does not automatically determine a person’s eligibility or replace employer responsibilities.",
    capabilities: [
      { title: "Consolidate relevant requirements", copy: "Bring relevant training, qualifications, professional registrations, employment checks and configurable requirements into a structured view." },
      { title: "Identify what needs attention", copy: "Identify missing evidence and approaching reviews across suitable planning periods." },
      { title: "Connect ownership and verification", copy: "Connect concerns with responsible owners, deadlines and appropriate evidence verification." },
      { title: "Support consistent reporting", copy: "Use structured records and validation to support consistent management reporting and oversight." },
    ],
    workflow: [
      { title: "Requirement identified", copy: "Moving and handling review in 5 days" },
      { title: "Evidence investigated", copy: "Submission received; authorised review required" },
      { title: "Owner connected", copy: "Training Lead assigned preventive action" },
      { title: "Verification recorded", copy: "Evidence reviewed before risk reassessment" },
    ],
    limitation: "Forecasts and management reporting depend on available information, applicable requirements, data quality and technical feasibility.",
  },
  {
    slug: "predictive-risk",
    order: 2,
    name: "Predictive Risk Intelligence",
    shortName: "Predictive Risk",
    headline: "Anticipate emerging workforce risks.",
    headlineLines: ["Anticipate emerging", "workforce risks."],
    summary: "Our proposed capabilities are designed to support the following approach. Explore 30, 60 and 90-day planning periods. Prioritise concerns by timing, potential impact and dependencies. Explain the underlying rules and assumptions, and connect risks to preventive actions. Forecasts depend on available information and applicable requirements.",
    cardSummary: "Explore future planning periods, understand dependencies and connect emerging concerns with preventive action.",
    cta: "Explore Predictive Workforce Intelligence",
    seoTitle: "Predictive Risk Intelligence",
    seoDescription: "Anticipate emerging workforce risks. Explore our proposed approach to predictive risk intelligence.",
    visual: "predictive",
    problemTitle: "Today’s position may not reveal tomorrow’s concerns.",
    problemCopy: "Maintaining accurate workforce records is important, but today’s position may not reveal upcoming concerns. Several employees may approach important review dates over the coming weeks. A forward-looking approach provides time to investigate.",
    problemNote: "Forecasts are designed to support investigation, not automate employment or deployment decisions. Their usefulness depends on available information, applicable requirements and the assumptions made visible to managers.",
    capabilities: [
      { title: "Explore future planning periods", copy: "Review emerging requirements across proposed 30, 60 and 90-day planning horizons." },
      { title: "Prioritise with context", copy: "Consider timing, potential impact and operational dependencies rather than dates in isolation." },
      { title: "Explain rules and assumptions", copy: "Make the underlying rules, information and assumptions available for management investigation." },
      { title: "Connect risks to action", copy: "Link emerging concerns with responsible owners and proposed preventive actions." },
    ],
    workflow: [
      { title: "Planning horizon selected", copy: "Illustrative 30-day view of upcoming requirements" },
      { title: "Dependencies assessed", copy: "Planned duties and staffing dependencies reviewed" },
      { title: "Assumptions explained", copy: "Rules and available information visible to managers" },
      { title: "Action connected", copy: "Owner and preventive review assigned" },
    ],
    limitation: "A forecast is only as reliable as the information and requirements available. It does not guarantee an event, outcome or avoided disruption.",
  },
  {
    slug: "operational-intelligence",
    order: 3,
    name: "Operational Impact Intelligence",
    shortName: "Operational Impact",
    headline: "Protect the continuity of your operations.",
    headlineLines: ["Protect the continuity", "of your operations."],
    summary: "Our proposed capabilities are designed to support the following approach. Connect workforce readiness with planned responsibilities and staffing availability. Investigate potentially affected services and alternative arrangements. Forecasts support authorised management decisions and do not automatically determine eligibility or deployment.",
    cardSummary: "Connect workforce readiness with planned responsibilities, service dependencies and alternative staffing arrangements.",
    cta: "Discuss Your Operational Challenges",
    seoTitle: "Operational Impact Intelligence",
    seoDescription: "Protect the continuity of your operations. Explore our proposed approach to operational impact intelligence.",
    visual: "operational",
    problemTitle: "A workforce concern can become an operational concern.",
    problemCopy: "An unresolved training requirement, incomplete competency assessment or outstanding employment check could affect particular duties. Actual impact depends on applicable requirements, individual circumstances and policy.",
    problemNote: "The proposed platform supports authorised management investigation. It does not automatically determine eligibility, suitability or deployment, and it does not replace operational judgement.",
    capabilities: [
      { title: "Connect readiness with responsibilities", copy: "Relate workforce readiness to planned duties and staffing availability." },
      { title: "Investigate affected services", copy: "Explore potentially affected assignments, locations and service continuity concerns." },
      { title: "Assess alternatives", copy: "Consider the availability of appropriately qualified workers, training and evidence reviews." },
      { title: "Support authorised decisions", copy: "Give managers context for investigating alternative arrangements and preventive action." },
    ],
    workflow: [
      { title: "Requirement connected", copy: "Competency requirement linked to planned assignments" },
      { title: "Impact investigated", copy: "Potentially affected services and locations reviewed" },
      { title: "Alternatives assessed", copy: "Suitable cover and resolution time considered" },
      { title: "Decision supported", copy: "Authorised manager reviews preventive options" },
    ],
    limitation: "Operational impact is illustrative until validated against real duties, staffing arrangements, applicable requirements and customer information.",
  },
  {
    slug: "financial-intelligence",
    order: 4,
    name: "Financial Exposure Intelligence",
    shortName: "Financial Exposure",
    headline: "Understand the potential cost of workforce disruption.",
    headlineLines: ["Understand the potential cost", "of workforce disruption."],
    summary: "Our proposed capabilities are designed to support the following approach. Explore estimated additional cover, overtime and administrative costs associated with potentially affected assignments. Compare preventive scenarios using transparent assumptions. Estimated exposure is not confirmed expenditure or verified savings.",
    cardSummary: "Explore potential cover, overtime and administrative costs using transparent, configurable scenario assumptions.",
    cta: "Explore Financial Exposure Intelligence",
    seoTitle: "Financial Exposure Intelligence",
    seoDescription: "Understand the potential cost of workforce disruption. Explore our proposed approach to financial exposure intelligence.",
    visual: "financial",
    problemTitle: "Operational disruption can have a cost beyond the immediate record.",
    problemCopy: "Unexpected staffing changes may lead to overtime, additional cover and administrative intervention. Understanding the potential consequence requires appropriate cost information and a clear view of the affected assignments.",
    problemNote: "Scenario estimates are not confirmed expenditure, guaranteed savings or financial advice. Actual costs depend on real staffing arrangements, customer cost information and the options selected by authorised managers.",
    capabilities: [
      { title: "Explore potential additional costs", copy: "Consider additional cover, overtime and administrative costs associated with affected assignments." },
      { title: "Use transparent assumptions", copy: "Make assignment counts, cost assumptions and mitigation inputs visible within a scenario." },
      { title: "Compare preventive options", copy: "Assess alternative preventive scenarios without presenting estimates as actual outcomes." },
      { title: "Distinguish exposure from expenditure", copy: "Keep potential operating costs separate from confirmed expenditure and verified savings." },
    ],
    workflow: [
      { title: "Assignments identified", copy: "24 fictional assignments potentially affected" },
      { title: "Assumptions entered", copy: "Illustrative £80 additional cover cost per assignment" },
      { title: "Scenario compared", copy: "Configurable 50% assumed mitigation applied" },
      { title: "Exposure reviewed", copy: "Residual estimate assessed without claiming savings" },
    ],
    limitation: "All financial illustrations are scenarios. They require validation against actual costs and must never be reported as confirmed expenditure or verified savings.",
  },
  {
    slug: "digital-credentials",
    order: 5,
    name: "Digital Workforce Credentials",
    shortName: "Digital Credentials",
    headline: "A clearer view of individual workforce credentials.",
    headlineLines: ["A clearer view of individual", "workforce credentials."],
    summary: "Our proposed capabilities are designed to support the following approach. Bring relevant training, qualifications, registration, competency and employment check records together. Monitor reviews and missing evidence, record authorised verification and restrict access appropriately. Future portability requires separate legal, technical and verification assessment.",
    cardSummary: "Bring relevant credential and evidence records together with clear reviews, verification and appropriate access controls.",
    cta: "Explore Digital Workforce Credentials",
    seoTitle: "Digital Workforce Credentials",
    seoDescription: "A clearer view of individual workforce credentials. Explore our proposed approach to digital workforce credentials.",
    visual: "credentials",
    problemTitle: "Individual readiness depends on more than one credential.",
    problemCopy: "Relevant training, qualifications, registration, competency and employment check records can be difficult to interpret when maintained across separate records. Managers also need to understand review requirements and evidence status.",
    problemNote: "A digital workforce passport is a proposed view of relevant records, not a universally portable identity or verification credential. Any future portability requires separate legal, technical and verification assessment.",
    capabilities: [
      { title: "Bring relevant records together", copy: "Present training, qualifications, registration, competency and employment check records in one proposed view." },
      { title: "Monitor reviews and evidence", copy: "Identify approaching reviews and missing supporting evidence." },
      { title: "Record authorised verification", copy: "Retain an appropriate history of evidence reviews and authorised verification." },
      { title: "Restrict access appropriately", copy: "Propose role-appropriate access to relevant credentials and supporting information." },
    ],
    workflow: [
      { title: "Credential view opened", copy: "Relevant records presented for a fictional worker" },
      { title: "Review requirement identified", copy: "Upcoming competency review highlighted" },
      { title: "Evidence verified", copy: "Authorised review and decision recorded" },
      { title: "Access retained", copy: "Relevant information available to authorised roles" },
    ],
    limitation: "The concept does not create a portable legal identity, guarantee authenticity or replace source verification and employer suitability decisions.",
  },
  {
    slug: "employee-evidence",
    order: 6,
    name: "Employee Training and Evidence Management",
    shortName: "Employee Evidence",
    headline: "A clearer process for employees and managers.",
    headlineLines: ["A clearer process", "for employees and managers."],
    summary: "Our proposed capabilities are designed to support the following approach. Give employees visibility of training requirements and outstanding actions. Provide a structured route for evidence submission, authorised review and requests for additional information. Reassess relevant risks after appropriate verification.",
    cardSummary: "Give employees clear responsibilities and managers a structured route for submission, review and verification.",
    cta: "Discuss Your Employee Evidence Processes",
    seoTitle: "Employee Training and Evidence Management",
    seoDescription: "A clearer process for employees and managers. Explore our proposed approach to employee training and evidence management.",
    visual: "evidence",
    problemTitle: "Evidence processes need clarity on both sides.",
    problemCopy: "Employees need to understand training responsibilities and outstanding actions. Managers need a structured route to review submissions, request additional information and record authorised decisions.",
    problemNote: "The proposed workflow does not ask website visitors to submit employee records or identity documents. Any future production evidence portal requires appropriate privacy, security, access and contractual arrangements.",
    capabilities: [
      { title: "Clarify employee responsibilities", copy: "Give employees visibility of training requirements and outstanding actions." },
      { title: "Structure evidence submission", copy: "Provide a proposed route for submitting relevant evidence for authorised review." },
      { title: "Request further information", copy: "Support manager review and requests for additional information where appropriate." },
      { title: "Reassess after verification", copy: "Review relevant risks only after appropriate evidence verification and authorised decisions." },
    ],
    workflow: [
      { title: "Responsibility visible", copy: "Employee sees an outstanding training requirement" },
      { title: "Evidence submitted", copy: "Fictional submission enters a simulated review state" },
      { title: "Manager review", copy: "Authorised reviewer requests information or verifies" },
      { title: "Risk reassessed", copy: "Relevant concern reviewed after verification" },
    ],
    limitation: "Simulated role switching and evidence submission are not production authentication, document storage or verification services.",
  },
  {
    slug: "inspection-readiness",
    order: 7,
    name: "Inspection and Regulatory Readiness",
    shortName: "Inspection Readiness",
    headline: "Maintain readiness throughout the year.",
    headlineLines: ["Maintain readiness", "throughout the year."],
    summary: "Our proposed capabilities are designed to support the following approach. Organise evidence against applicable workforce requirements, identify gaps, assign corrective actions and prepare structured evidence packs. Initial focus includes relevant workforce requirements for domiciliary care in England. Internal assessments do not constitute CQC ratings, certification or guarantees of compliance.",
    cardSummary: "Organise workforce evidence, review gaps and coordinate corrective action throughout the year.",
    cta: "Explore Inspection Readiness",
    seoTitle: "Inspection and Regulatory Readiness",
    seoDescription: "Maintain readiness throughout the year. Explore our proposed approach to inspection and regulatory readiness.",
    visual: "inspection",
    problemTitle: "Preparation is harder when evidence is assembled at the last minute.",
    problemCopy: "Inspection preparation can be demanding when information is maintained across separate systems. Structured evidence management can support oversight throughout the year.",
    problemNote: "Internal readiness assessments are not official CQC ratings, legal compliance determinations or certification. Organisations remain responsible for regulatory judgement and applicable requirements.",
    capabilities: [
      { title: "Organise relevant evidence", copy: "Map training, competency, recruitment, supervision and management review records to applicable requirements." },
      { title: "Identify and own gaps", copy: "Review evidence gaps and assign owners and corrective actions." },
      { title: "Retain traceable decisions", copy: "Keep supporting records, review history and authorised decisions together." },
      { title: "Prepare structured packs", copy: "Explore structured evidence packs for internal preparation and management review." },
    ],
    workflow: [
      { title: "Evidence mapped", copy: "Fictional workforce records mapped to internal requirements" },
      { title: "Gap identified", copy: "Outstanding evidence assigned for management review" },
      { title: "Action tracked", copy: "Owner, corrective action and supporting evidence retained" },
      { title: "Pack prepared", copy: "Illustrative internal evidence snapshot assembled" },
    ],
    limitation: "Evidence mapping is illustrative, not an exhaustive CQC checklist. Readiness indicators do not establish legal compliance or predict inspection outcomes.",
  },
  {
    slug: "preventive-actions",
    order: 8,
    name: "Preventive Action Management",
    shortName: "Preventive Actions",
    headline: "Turn workforce intelligence into accountable action.",
    headlineLines: ["Turn workforce intelligence", "into accountable action."],
    summary: "Our proposed capabilities are designed to support the following approach. Assign owners, deadlines and escalation arrangements. Monitor progress and record supporting evidence and authorised decisions before closing actions. Maintain a traceable history of concerns and verification.",
    cardSummary: "Assign responsibility, monitor progress and retain evidence and authorised decisions before closing actions.",
    cta: "Explore Preventive Action Management",
    seoTitle: "Preventive Action Management",
    seoDescription: "Turn workforce intelligence into accountable action. Explore our proposed approach to preventive action management.",
    visual: "preventive",
    problemTitle: "Identifying a concern is only the beginning.",
    problemCopy: "Management teams also need to understand who is responsible, when action is required, how progress will be reviewed and what evidence is needed before a concern can be closed.",
    problemNote: "Proposed action tracking supports management accountability; it does not automate managerial decisions or verify evidence without appropriate human review.",
    capabilities: [
      { title: "Assign clear ownership", copy: "Connect concerns with responsible owners, deadlines and escalation arrangements." },
      { title: "Monitor progress", copy: "Review open, pending and completed actions across relevant planning periods." },
      { title: "Require supporting evidence", copy: "Record supporting information and authorised decisions before closing actions." },
      { title: "Maintain a traceable history", copy: "Retain the history of concerns, actions, information changes and verification." },
    ],
    workflow: [
      { title: "Concern prioritised", copy: "Upcoming requirement selected for preventive review" },
      { title: "Owner assigned", copy: "Responsible manager and deadline recorded" },
      { title: "Progress monitored", copy: "Action status and supporting evidence reviewed" },
      { title: "Closure authorised", copy: "Decision recorded before the concern is closed" },
    ],
    limitation: "Action status in the concept is simulated. It does not demonstrate production notifications, escalation, authentication or evidence verification.",
  },
];

export function getSolution(slug: string) {
  return solutions.find((solution) => solution.slug === slug);
}

export function getRelatedSolutions(slug: string) {
  const index = solutions.findIndex((solution) => solution.slug === slug);
  if (index < 0) return [];
  return [solutions[(index + 1) % solutions.length], solutions[(index + 2) % solutions.length]];
}
