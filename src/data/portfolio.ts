export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const SITE_URL = "https://jegathiswaran-qa.github.io/QA-profile/";

export const PROFILE = {
  brand: "QA",
  name: "Jegathiswaran U",
  shortName: "Jegathiswaran",
  role: "QA Engineer",
  lead: "QA Engineer with 3+ years of experience across Android, iOS, Web and Flutter, using AI-assisted automation and custom QA tools to improve software quality.",
  about:
    "Detail-oriented Quality Assurance Engineer with 3+ years of experience in manual testing across Android, iOS, Web, and Flutter applications. Skilled in identifying defects, designing effective test cases, validating application functionality, and ensuring seamless user experiences. Experienced in AI-assisted automation using Antigravity and developing custom QA tools to streamline testing workflows and improve overall software quality.",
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
    colorDark: "0,212,255",
    colorLight: "8,145,178",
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
    period: "Mar 9, 2026 – Present · Full-time",
    role: "Quality Assurance Engineer · Webnox Technologies Pvt Ltd",
    stack: "Android · iOS · Web · Flutter · Antigravity AI",
    bullets: [
      "Execute manual and exploratory testing across Web, Android, iOS, and Flutter applications to validate functionality, UI responsiveness, and cross-platform quality.",
      "Design and run structured regression, smoke, and sanity test cycles alongside clear defect tracking and release verification before deployment.",
      "Apply AI-assisted testing workflows with Antigravity and custom QA utilities to accelerate test coverage while maintaining strong attention to detail.",
    ],
  },
  {
    period: "Jun 2025 – Feb 2026 · Full-time",
    role: "QA Engineer · SPAN Technology Services Private Limited",
    stack: "Web · US Tax Filing (1099 & W-2) · JIRA",
    bullets: [
      "Performed manual testing on a web-based US tax filing application, focusing on 1099 and W-2 filing modules to ensure accuracy and regulatory compliance.",
      "Analyzed business requirements, functional specifications, and user stories to design and execute detailed test cases and test scenarios.",
      "Conducted functional, regression, smoke, and sanity testing across multiple releases.",
      "Identified, logged, and tracked defects using JIRA, ensuring proper prioritization and timely resolution.",
      "Actively participated in Agile/Scrum ceremonies including sprint planning, daily stand-ups, sprint reviews, and retrospectives.",
      "Collaborated closely with developers, product owners, and business analysts to clarify requirements and verify fixes.",
      "Verified bug fixes and performed re-testing to ensure issues were resolved without impacting existing functionality.",
      "Ensured application quality by validating end-to-end tax filing workflows, data accuracy, and user experience.",
    ],
  },
  {
    period: "Mar 2023 – May 2025 · Full-time",
    role: "Software Tester · Skyraan Technologies (OPC) Pvt Ltd",
    stack: "Android · iOS · Web · Trello · App Store Connect",
    bullets: [
      "Conducted manual testing for Android, iOS, and website projects.",
      "Designed and executed comprehensive test plans and test cases based on business requirements and functional specifications.",
      "Identified, documented, and tracked defects using Trello, ensuring their resolution.",
      "Collaborated with developers in a development environment to clarify requirements and resolve issues.",
      "Ensured the bug-free stability of project deliverables.",
      "Researched and documented new features for updates.",
      "Distributed iOS apps via App Store Connect (App Store).",
      "Managed client project inquiries, acting as the primary point of contact to ensure clear communication and project alignment.",
      "Maintained strong relationships with clients, ensuring their ongoing satisfaction and project success.",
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
