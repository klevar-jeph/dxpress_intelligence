export const moduleIcons = [
  "dashboard",
  "workforce",
  "risk",
  "operations",
  "financial",
  "actions",
  "passport",
  "evidence",
  "inspection",
  "integrations",
  "assistant",
  "administration",
  "audit",
] as const;

export type PlatformModule = {
  name: string;
  description: string;
  group: "Intelligence" | "Workforce" | "Assurance" | "Foundation";
  icon: (typeof moduleIcons)[number];
};

export const platformModules: PlatformModule[] = [
  { name: "Executive Intelligence Dashboard", description: "Management overview of emerging risks, operational exposure, evidence coverage and outstanding actions.", group: "Intelligence", icon: "dashboard" },
  { name: "Workforce Register", description: "Structured workforce profiles, roles, locations, credentials and relevant requirements.", group: "Workforce", icon: "workforce" },
  { name: "Predictive Risk Command Centre", description: "Forward-looking assessments across future planning periods.", group: "Intelligence", icon: "risk" },
  { name: "Operational Impact Centre", description: "Potentially affected assignments, staffing dependencies and service continuity concerns.", group: "Intelligence", icon: "operations" },
  { name: "Financial Exposure Centre", description: "Configurable modelling of potential additional operating costs.", group: "Intelligence", icon: "financial" },
  { name: "Preventive Action Centre", description: "Responsibilities, deadlines and verification of corrective actions.", group: "Assurance", icon: "actions" },
  { name: "Digital Workforce Passport", description: "Relevant credentials, supporting evidence and review requirements.", group: "Workforce", icon: "passport" },
  { name: "Employee Training and Evidence Portal", description: "Training responsibilities, evidence submissions and management reviews.", group: "Workforce", icon: "evidence" },
  { name: "Inspection Readiness Centre", description: "Workforce evidence mapping, internal assessments and inspection preparation.", group: "Assurance", icon: "inspection" },
  { name: "Cross-System Integration Hub", description: "Structured imports, validation and potential connections with existing systems.", group: "Foundation", icon: "integrations" },
  { name: "Management Intelligence Assistant", description: "Structured briefings, risk summaries and recommendations supporting human judgement.", group: "Foundation", icon: "assistant" },
  { name: "Customer Administration", description: "Organisation profiles, user administration and configuration.", group: "Foundation", icon: "administration" },
  { name: "Audit and Activity History", description: "Traceable information changes, evidence reviews and decisions.", group: "Assurance", icon: "audit" },
];
