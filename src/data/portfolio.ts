export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const SITE_URL = "https://jegathiswaran-qa.github.io/QA-profile/";

export const PROFILE = {
  brand: "QA",
  name: "Jegathiswaran U",
  shortName: "Jegathiswaran",
  role: "QA Engineer",
  lead: "QA Engineer with 3 years of experience across Android, iOS, Web and Flutter, using AI-assisted automation and custom QA tools to improve software quality.",
  about:
    "Detail-oriented Quality Assurance Engineer with 3 years of experience in manual testing across Android, iOS, Web, and Flutter applications. Skilled in identifying defects, designing effective test cases, validating application functionality, and ensuring seamless user experiences. Experienced in AI-assisted automation using Antigravity and developing custom QA tools to streamline testing workflows and improve overall software quality.",
  email: "jegathiswaran.u@gmail.com",
  phone: "+91 73589 21423",
  phoneHref: "tel:+917358921423",
  linkedin: "https://www.linkedin.com/in/jegathiswaran-u-3a26a6246/",
  github: "https://github.com/jegathiswaran-QA",
  location: "Coimbatore, Tamil Nadu",
  typedWords: [
    "bug-free apps",
    "quality at every release",
    "great user experience",
  ],
  platforms: ["Android", "iOS", "Web", "Flutter", "Antigravity AI"],
} as const;

export const NAV_LINKS = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#awards", label: "Awards" },
  { href: "#domain", label: "Domain" },
] as const;

export type QaTabKey = "web" | "mobile" | "ai";

export interface QaTab {
  key: QaTabKey;
  label: string;
  rows: { label: string; status: string }[];
}

export const QA_TABS: QaTab[] = [
  {
    key: "web",
    label: "Web & Tax",
    rows: [
      { label: "1099 & W-2 Filing Validation", status: "Passed" },
      { label: "Functional & Regression Suite", status: "Passed" },
      { label: "GST & Commission Modules", status: "Passed" },
      { label: "JIRA Defect Verification", status: "Verified" },
    ],
  },
  {
    key: "mobile",
    label: "Mobile & Flutter",
    rows: [
      { label: "Android & iOS Release QA", status: "Passed" },
      { label: "App Store Connect Distribution", status: "Shipped" },
      { label: "Flutter Cross-Platform UI", status: "Passed" },
      { label: "Compatibility & Usability", status: "Verified" },
    ],
  },
  {
    key: "ai",
    label: "AI & Tools",
    rows: [
      { label: "Antigravity Script Generation", status: "Active" },
      { label: "AI-Assisted Test Automation", status: "Running" },
      { label: "Custom QA Utility Tools", status: "Ready" },
      { label: "Smoke & Sanity Gate", status: "Passed" },
    ],
  },
];

export interface StatItem {
  id: "years" | "domains" | "ai";
  count?: number;
  suffix?: string;
  staticValue?: string;
  label: string;
  colorDark: string;
  colorLight: string;
}

export const STATS: StatItem[] = [
  {
    id: "years",
    count: 3,
    suffix: "+",
    label: "Years of Experience",
    colorDark: "124,92,255",
    colorLight: "91,61,245",
  },
  {
    id: "domains",
    count: 9,
    label: "Domain Knowledge",
    colorDark: "229,184,75",
    colorLight: "168,115,18",
  },
  {
    id: "ai",
    staticValue: "AI",
    label: "Powered Automation",
    colorDark: "34,197,94",
    colorLight: "21,128,61",
  },
];

export interface SkillGroup {
  id: "manual" | "automation" | "process" | "tools" | "dev";
  title: string;
  colorClass: "c-blue" | "c-green" | "c-gray" | "c-purple" | "c-orange";
  chips: string[];
}

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "manual",
    title: "Manual Testing",
    colorClass: "c-blue",
    chips: [
      "Functional Testing",
      "Smoke Testing",
      "Sanity Testing",
      "Regression Testing",
      "Integration Testing",
      "System Testing",
      "Component Testing",
      "Compatibility Testing",
      "Usability Testing",
      "UAT",
    ],
  },
  {
    id: "automation",
    title: "Automation & AI-Assisted Testing",
    colorClass: "c-green",
    chips: [
      "Antigravity",
      "Automation Script Development",
      "AI-Assisted Test Automation",
      "Test Script Generation",
      "Test Workflow Automation",
      "Automation Tool Development",
    ],
  },
  {
    id: "process",
    title: "QA Processes & Methodologies",
    colorClass: "c-gray",
    chips: [
      "Test Case Design",
      "Test Scenario Creation",
      "Test Execution",
      "Defect Life Cycle",
      "Bug Reporting",
      "SDLC",
      "STLC",
      "Agile / Scrum",
      "Requirement Analysis",
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    colorClass: "c-purple",
    chips: ["Jira", "Trello", "App Store Connect", "Antigravity"],
  },
  {
    id: "dev",
    title: "Testing Tool Development",
    colorClass: "c-orange",
    chips: [
      "QA Utility Development",
      "Custom Testing Tools",
      "Test Workflow Optimization",
      "Testing Process Improvement",
      "AI-Assisted Development",
    ],
  },
];

export interface ExperienceItem {
  period: string;
  role: string;
  stack: string;
  bullets: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    period: "Jun 2025 – Feb 2026 · Full-time",
    role: "QA Engineer · SPAN Technology Services Pvt Ltd",
    stack: "Android · iOS · Web · Flutter",
    bullets: [
      "Led manual testing across Android, iOS, Web and Flutter products, from requirement analysis to release sign-off.",
      "Designed and executed test plans and test cases from business requirements and functional specifications.",
      "Logged, prioritized and tracked defects in Trello through to closure, keeping deliverables stable and bug-free.",
      "Worked with developers in the dev environment to clarify requirements and resolve issues quickly.",
      "Published iOS builds to the App Store via App Store Connect.",
      "Acted as primary client contact, handling project inquiries and keeping alignment and satisfaction high.",
      "Researched and documented new features for product updates.",
    ],
  },
  {
    period: "Mar 2023 – May 2025 · Full-time",
    role: "Software Tester · Skyraan Technologies (OPC) Pvt Ltd",
    stack: "Web · US Tax Filing (1099 & W-2)",
    bullets: [
      "Tested a web-based US tax filing application, focusing on the 1099 and W-2 modules for accuracy and regulatory compliance.",
      "Analyzed business requirements, functional specifications and user stories to write detailed test scenarios and cases.",
      "Ran functional, regression, smoke and sanity testing across multiple releases.",
      "Logged and tracked defects in JIRA, verified fixes and re-tested to protect existing functionality.",
      "Validated end-to-end tax filing workflows, data accuracy and user experience.",
      "Took part in Agile/Scrum ceremonies: sprint planning, stand-ups, reviews and retrospectives.",
      "Collaborated with developers, product owners and business analysts.",
    ],
  },
];

export interface EducationItem {
  id: "degree" | "cert";
  yearWatermark: string;
  badge: string;
  title: string;
  place: string;
  period: string;
  colorDark: string;
}

export const EDUCATION: EducationItem[] = [
  {
    id: "degree",
    yearWatermark: "2021",
    badge: "Degree",
    title: "BCA – Bachelor of Computer Applications",
    place: "KG College of Arts and Science, Coimbatore",
    period: "2018 – 2021",
    colorDark: "124,92,255",
  },
  {
    id: "cert",
    yearWatermark: "2022",
    badge: "Certification",
    title: "Software Testing",
    place: "QSpiders – Software Testing Training Institute, Bengaluru",
    period: "2021 – 2022",
    colorDark: "0,212,255",
  },
];

export const AWARD = {
  title: "Certificate of Appreciation",
  organization: "Webnox Technologies Pvt Ltd · Coimbatore",
  quote: "“Good Attention to Detail in QA”",
  recipient: "Jegathiswaran U",
  descriptionSuffix:
    "in recognition of thorough quality assurance execution, defect prevention, and dedicated contribution toward achieving company goals.",
  modalTag: "Award Certificate",
  modalTitle: "Certificate of Appreciation — Good Attention to Detail in QA",
  modalSubtitle:
    "Awarded to Jegathiswaran U · Webnox Technologies Pvt Ltd, Coimbatore",
  imageAlt:
    "Certificate of Appreciation awarded to Jegathiswaran U by Webnox Technologies Pvt Ltd for Good Attention to Detail in QA",
} as const;

export interface DomainItem {
  id:
    | "ecommerce"
    | "taxi"
    | "jobs"
    | "tax"
    | "erp"
    | "crm"
    | "realestate"
    | "subscription"
    | "ads";
  title: string;
  description: string;
  hue: number;
}

export const DOMAINS: DomainItem[] = [
  {
    id: "ecommerce",
    title: "E-commerce",
    description:
      "Single-vendor and multi-vendor marketplaces: catalog, cart, checkout, orders, vendor onboarding and payouts.",
    hue: 260,
  },
  {
    id: "taxi",
    title: "Taxi Application",
    description:
      "Testing of booking, driver matching, trip lifecycle, fare calculation, payments and ratings.",
    hue: 45,
  },
  {
    id: "jobs",
    title: "Job Search Platform",
    description:
      "Candidate and employer flows: profiles, job posting, search and filters, applications and notifications.",
    hue: 200,
  },
  {
    id: "tax",
    title: "US Tax Filing",
    description:
      "1099 and W-2 filing modules with focus on accuracy, compliance and end-to-end workflows.",
    hue: 150,
  },
  {
    id: "erp",
    title: "ERP Products",
    description:
      "Cross-module business workflows, data consistency and integration between modules.",
    hue: 30,
  },
  {
    id: "crm",
    title: "CRM",
    description:
      "Leads, contacts, deals and pipeline management, follow-ups and reporting.",
    hue: 320,
  },
  {
    id: "realestate",
    title: "Real Estate Application",
    description:
      "Property listings, search and filters, enquiries, agent and buyer flows.",
    hue: 170,
  },
  {
    id: "subscription",
    title: "Subscription & Commission",
    description:
      "Plans, renewals and commission calculation, with GST tax module validation on invoices and payouts.",
    hue: 100,
  },
  {
    id: "ads",
    title: "Google Ads Revenue",
    description:
      "Ad revenue modules: ad placement, earnings tracking and revenue reporting.",
    hue: 215,
  },
];
