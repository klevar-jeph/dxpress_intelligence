export const articleCategories = [
  "Workforce Intelligence",
  "Operational Resilience",
  "Regulatory Assurance",
  "Data and Technology",
  "Business Intelligence",
] as const;

export type ArticleCategory = (typeof articleCategories)[number];

export type ArticleSection = {
  heading?: string;
  paragraphs: string[];
  link?: { label: string; href: string; external?: boolean };
};

export type Article = {
  slug: string;
  title: string;
  category: ArticleCategory;
  excerpt: string;
  featured?: boolean;
  reviewRequired?: boolean;
  sections: ArticleSection[];
  related: string[];
  cta: { label: string; href: string };
};

export const articles: Article[] = [
  {
    slug: "why-workforce-compliance-needs-a-forward-looking-approach",
    title: "Why workforce compliance needs a forward-looking approach",
    category: "Workforce Intelligence",
    excerpt: "Today’s workforce position may not reveal upcoming review dates. A forward-looking approach provides time to investigate and act.",
    featured: true,
    sections: [
      {
        paragraphs: [
          "Maintaining accurate workforce records is important, but today’s position may not reveal upcoming concerns. Several employees may approach important review dates over the coming weeks. A forward-looking approach provides time to investigate.",
        ],
      },
      {
        heading: "Connect compliance with operational planning",
        paragraphs: [
          "Consider planned duties, training availability and alternative staffing arrangements. Not every upcoming review causes disruption. Establish owners, deadlines, escalation and evidence verification. Review emerging concerns regularly across suitable planning periods.",
        ],
      },
    ],
    related: [
      "understanding-operational-impact-of-workforce-compliance-gaps",
      "dbs-checks-and-ongoing-workforce-assurance",
    ],
    cta: { label: "Discuss your workforce assurance challenges with our team", href: "/contact" },
  },
  {
    slug: "understanding-operational-impact-of-workforce-compliance-gaps",
    title: "Understanding the operational impact of workforce compliance gaps",
    category: "Operational Resilience",
    excerpt: "An unresolved requirement could affect particular duties. Understanding planned assignments and dependencies helps managers investigate impact.",
    sections: [
      {
        paragraphs: [
          "An unresolved training requirement, incomplete competency assessment or outstanding employment check could affect particular duties. Actual impact depends on applicable requirements, individual circumstances and policy.",
        ],
      },
      {
        heading: "Consider future assignments and staffing dependencies",
        paragraphs: [
          "Investigate planned assignments and time required to resolve concerns. Consider the availability of appropriately qualified workers, training and evidence reviews. Technology supports investigation; authorised managers remain responsible for decisions.",
        ],
      },
    ],
    related: [
      "why-workforce-compliance-needs-a-forward-looking-approach",
      "connecting-workforce-risk-to-potential-operating-costs",
    ],
    cta: { label: "Explore Operational Impact Intelligence", href: "/solutions/operational-intelligence" },
  },
  {
    slug: "preparing-workforce-evidence-throughout-the-year",
    title: "Preparing workforce evidence throughout the year",
    category: "Regulatory Assurance",
    excerpt: "Structured evidence management can support oversight throughout the year rather than leaving preparation to the last minute.",
    reviewRequired: true,
    sections: [
      {
        paragraphs: [
          "Inspection preparation can be demanding when information is maintained across separate systems. Structured evidence management can support oversight throughout the year.",
        ],
      },
      {
        heading: "Identify relevant evidence and ownership",
        paragraphs: [
          "Determine applicable requirements and supporting records, including training, competency, recruitment, supervision and management reviews. Assign owners, review gaps, establish corrective actions and retain traceable decisions. Internal assessments do not establish legal compliance or replace regulatory judgement.",
        ],
      },
    ],
    related: [
      "why-fragmented-workforce-information-creates-management-challenges",
      "why-workforce-compliance-needs-a-forward-looking-approach",
    ],
    cta: { label: "Explore Inspection Readiness", href: "/solutions/inspection-readiness" },
  },
  {
    slug: "why-fragmented-workforce-information-creates-management-challenges",
    title: "Why fragmented workforce information creates management challenges",
    category: "Data and Technology",
    excerpt: "HR, training and rostering systems provide different perspectives. Workforce readiness may require information from all three.",
    sections: [
      {
        paragraphs: [
          "HR, training and rostering systems provide different perspectives. Understanding workforce readiness may require information from all three.",
        ],
      },
      {
        heading: "Information quality matters",
        paragraphs: [
          "Connecting systems does not automatically resolve accuracy, completeness, consistency or timeliness concerns. Establish information ownership and assess system capabilities, permissions and commercial arrangements before integrating.",
        ],
      },
    ],
    related: [
      "preparing-workforce-evidence-throughout-the-year",
      "understanding-operational-impact-of-workforce-compliance-gaps",
    ],
    cta: { label: "Tell us about your existing systems", href: "/contact" },
  },
  {
    slug: "dbs-checks-and-ongoing-workforce-assurance",
    title: "DBS checks and ongoing workforce assurance: understanding the difference",
    category: "Regulatory Assurance",
    excerpt: "DBS certificates reflect information available at the time of the check. There is no universal statutory expiry date for a DBS certificate.",
    reviewRequired: true,
    sections: [
      {
        paragraphs: [
          "DBS certificates reflect information available at the time of the check. There is no universal statutory expiry date for a DBS certificate. Further checks or reviews may be appropriate under applicable requirements and organisational policies.",
        ],
      },
      {
        heading: "Understand the Update Service",
        paragraphs: [
          "The DBS Update Service is a separate subscription arrangement for eligible certificates. Employer status checks are subject to relevant permissions and eligibility. Subscription renewal and employer status checks are separate considerations. Restrict sensitive information appropriately; authorised organisations remain responsible for suitability decisions.",
        ],
        link: {
          label: "For current guidance, visit the Disclosure and Barring Service",
          href: "https://www.gov.uk/government/organisations/disclosure-and-barring-service",
          external: true,
        },
      },
    ],
    related: [
      "why-workforce-compliance-needs-a-forward-looking-approach",
      "preparing-workforce-evidence-throughout-the-year",
    ],
    cta: { label: "Discuss workforce assurance with our team", href: "/contact" },
  },
  {
    slug: "connecting-workforce-risk-to-potential-operating-costs",
    title: "Connecting workforce risk to potential operating costs",
    category: "Business Intelligence",
    excerpt: "Unexpected staffing changes may lead to overtime, additional cover and administrative intervention. Transparent assumptions support investigation.",
    sections: [
      {
        paragraphs: [
          "Unexpected staffing changes may lead to overtime, additional cover and administrative intervention.",
        ],
      },
      {
        heading: "Establish transparent assumptions",
        paragraphs: [
          "Investigate potentially affected assignments and available staffing options. Use appropriate cost information and distinguish potential exposure from actual expenditure. Compare preventive options and avoid reporting estimated avoided costs as verified savings without evidence.",
        ],
      },
    ],
    related: [
      "understanding-operational-impact-of-workforce-compliance-gaps",
      "why-fragmented-workforce-information-creates-management-challenges",
    ],
    cta: { label: "Explore Financial Exposure Intelligence", href: "/solutions/financial-intelligence" },
  },
];

export function getArticle(slug: string) {
  return articles.find((article) => article.slug === slug);
}

export function getRelatedArticles(slug: string) {
  const current = getArticle(slug);
  if (!current) return [];
  return current.related.map((relatedSlug) => getArticle(relatedSlug)).filter((article): article is Article => Boolean(article));
}
