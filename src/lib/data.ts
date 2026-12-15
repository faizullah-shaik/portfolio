/**
 * Every piece of text on the site comes from Faizullah_Shaik_Resume.pdf.
 * Components only read from this file. Edit here to update the site.
 */

/** Canonical address of the site, used for social previews, the sitemap and structured data. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://faizullah-shaik.github.io";

export type Profile = {
  name: string;
  fullName: string;
  initials: string;
  role: string;
  email: string;
  phone: string | null; // hidden by choice
  phoneHref: string | null;
  location: string;
  resumeSummary: string;
  extraLine: string;
  github: string | null; // portfolio source repo
  linkedin: string;
  resume: string | null; // null when the host cannot serve the PDF
  workEligibility: string;
};

export const PROFILE: Profile = {
  name: "Faiz",
  fullName: "Faizullah Shaik",
  initials: "FS",
  role: "Senior DevOps Consultant",
  email: "faizullahshaik@gmail.com",
  phone: null,
  phoneHref: null,
  location: "Guelph, ON",
  resumeSummary:
    "Senior DevOps Consultant with 7+ years of IT experience, including 6+ years in DevOps and cloud platforms at CIBC and BlackBerry. Builds and runs CI/CD pipelines, containerized Java services and Kubernetes workloads on OpenShift and Azure (AKS) for large-scale banking applications.",
  extraLine:
    "Cut deployment time by 50% with Jenkins and Azure DevOps pipelines and led migrations from OpenShift 3.11 to 4.10 and from on-premises to Microsoft Azure. Microsoft Certified Azure Developer (AZ-204) who uses GitHub Copilot to write Helm charts, and is building toward MLOps and AI engineering.",
  github: "https://github.com/faizullah-shaik/portfolio",
  linkedin: "https://www.linkedin.com/in/faizullah-shaik-990b75b8/",
  resume: process.env.NEXT_PUBLIC_NO_RESUME ? null : "Faizullah_Shaik_Resume.pdf",
  workEligibility: "Canadian Citizen",
};

export const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "lab", label: "Lab" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

export type Family = "Languages" | "Containers" | "CI/CD" | "Cloud & OS" | "Observability" | "Data & AI" | "Practices";

export type Skill = {
  name: string;
  symbol: string;
  family: Family;
  logo: string; // key into TechLogo BRAND or CONCEPT map
};

export const FAMILIES: Family[] = ["Languages", "Containers", "CI/CD", "Cloud & OS", "Observability", "Data & AI", "Practices"];

export const SKILL_GROUPS: { family: Family; skills: Skill[] }[] = [
  {
    family: "Languages",
    skills: [
      { name: "Java", symbol: "Ja", family: "Languages", logo: "java" },
      { name: "Python", symbol: "Py", family: "Languages", logo: "python" },
      { name: "Bash", symbol: "Ba", family: "Languages", logo: "bash" },
      { name: "PowerShell", symbol: "Ps", family: "Languages", logo: "powershell" },
      { name: "SQL", symbol: "Sq", family: "Languages", logo: "database" },
    ],
  },
  {
    family: "Containers",
    skills: [
      { name: "Docker", symbol: "Do", family: "Containers", logo: "docker" },
      { name: "Kubernetes", symbol: "K8", family: "Containers", logo: "kubernetes" },
      { name: "OpenShift", symbol: "Os", family: "Containers", logo: "openshift" },
      { name: "Azure Kubernetes Service (AKS)", symbol: "Ak", family: "Containers", logo: "kubernetes" },
      { name: "Helm", symbol: "He", family: "Containers", logo: "helm" },
      { name: "Service mesh", symbol: "Sm", family: "Containers", logo: "mesh" },
    ],
  },
  {
    family: "CI/CD",
    skills: [
      { name: "Jenkins", symbol: "Je", family: "CI/CD", logo: "jenkins" },
      { name: "Azure DevOps", symbol: "Ad", family: "CI/CD", logo: "azuredevops" },
      { name: "UrbanCode Deploy", symbol: "Ud", family: "CI/CD", logo: "cicd" },
      { name: "Git", symbol: "Gi", family: "CI/CD", logo: "git" },
      { name: "Artifactory", symbol: "Ar", family: "CI/CD", logo: "artifactory" },
    ],
  },
  {
    family: "Cloud & OS",
    skills: [
      { name: "Microsoft Azure", symbol: "Az", family: "Cloud & OS", logo: "azure" },
      { name: "Linux (Ubuntu, CentOS)", symbol: "Li", family: "Cloud & OS", logo: "linux" },
    ],
  },
  {
    family: "Observability",
    skills: [
      { name: "Splunk", symbol: "Sp", family: "Observability", logo: "splunk" },
      { name: "Grafana", symbol: "Gf", family: "Observability", logo: "grafana" },
    ],
  },
  {
    family: "Data & AI",
    skills: [
      { name: "Apache Cassandra", symbol: "Ca", family: "Data & AI", logo: "database" },
      { name: "GitHub Copilot", symbol: "Gc", family: "Data & AI", logo: "copilot" },
    ],
  },
  {
    family: "Practices",
    skills: [
      { name: "Infrastructure as Code", symbol: "Ic", family: "Practices", logo: "iac" },
      { name: "Release management", symbol: "Rm", family: "Practices", logo: "release" },
      { name: "Automation", symbol: "Au", family: "Practices", logo: "automation" },
      { name: "Agile", symbol: "Ag", family: "Practices", logo: "agile" },
    ],
  },
];

export type Project = {
  id: string;
  index: string;
  title: string;
  kicker: string;
  /** The problem: what the team needed (case-study "Challenge"). */
  description: string;
  /** What Faiz did (case-study "Approach"). */
  features: string[];
  /** The result, in one line. Lead with a number when there is a real one. */
  outcome: string;
  /** Up to 3 headline numbers shown as stats. Only real, shareable figures; leave empty otherwise. */
  metrics: { value: string; label: string }[];
  tech: { name: string; logo: string }[];
  github: string | null;
  ui: "release" | "messaging" | "migration";
};

export const PROJECTS: Project[] = [
  {
    id: "auth",
    index: "01",
    title: "Client Authentication Hub",
    kicker: "CIBC · DevOps",
    description:
      "CIBC's Client Authentication Hub, the front door to its banking services, has to ship reliably to both OpenShift and Azure Kubernetes Service, through four environments.",
    features: [
      "CI/CD pipelines in Jenkins and Azure DevOps, with artifact management in Artifactory",
      "Workloads on OpenShift and AKS using reusable Helm charts with per-environment configuration",
      "Releases driven through UAT, PTE, Production and DR",
      "Observability with Splunk and Grafana; service mesh for service-to-service traffic",
    ],
    outcome:
      "One repeatable release path for a bank's client authentication service, from UAT through Production and DR, on two platforms.",
    metrics: [
      { value: "4", label: "environments per release" },
      { value: "2", label: "platforms: OpenShift + AKS" },
    ],
    tech: [
      { name: "OpenShift", logo: "openshift" },
      { name: "AKS", logo: "kubernetes" },
      { name: "Helm", logo: "helm" },
      { name: "Jenkins", logo: "jenkins" },
      { name: "Azure DevOps", logo: "azuredevops" },
      { name: "Artifactory", logo: "artifactory" },
      { name: "Splunk", logo: "splunk" },
      { name: "Grafana", logo: "grafana" },
      { name: "GitHub Copilot", logo: "copilot" },
    ],
    github: null,
    ui: "release",
  },
  {
    id: "messaging",
    index: "02",
    title: "Centralized Messaging Platform",
    kicker: "CIBC · Application Operations",
    description:
      "CIBC's centralized messaging platform sends clients their email, SMS and push alerts, and its containerized Java services needed a faster, automated release path.",
    features: [
      "Built and deployed containerized Java services on OpenShift",
      "Defined the CI/CD roadmap and built automated pipelines with Jenkins and UrbanCode Deploy",
      "Reusable Helm templates for Java-based services, tailored for each environment",
      "CI/CD pipelines with Jenkins, Git and Azure DevOps: 50% reduction in deployment time",
    ],
    outcome: "Deployments for the platform that sends clients their email, SMS and push alerts got 50% faster.",
    metrics: [
      { value: "50%", label: "faster deployments" },
      { value: "3", label: "channels: email, SMS, push" },
    ],
    tech: [
      { name: "OpenShift", logo: "openshift" },
      { name: "Helm", logo: "helm" },
      { name: "Java", logo: "java" },
      { name: "Jenkins", logo: "jenkins" },
      { name: "UrbanCode Deploy", logo: "cicd" },
      { name: "Azure DevOps", logo: "azuredevops" },
      { name: "Git", logo: "git" },
      { name: "Docker", logo: "docker" },
    ],
    github: null,
    ui: "messaging",
  },
  {
    id: "migration",
    index: "03",
    title: "OpenShift 3.11 → 4.10 & Azure Migration",
    kicker: "CIBC · Platform",
    description:
      "Applications ran on on-premises OpenShift 3.11, which had reached end of life, and had to move to OpenShift 4.10 and to Microsoft Azure without disrupting releases.",
    features: [
      "Moved workloads from OpenShift 3.11 to OpenShift 4.10",
      "Migrated applications from on-premises OpenShift to Microsoft Azure",
      "Documented and coached application deployments across UAT, PTE, Production and DR",
      "Deployments driven by Helm and CI/CD pipelines",
    ],
    outcome:
      "Applications moved off an end-of-life OpenShift 3.11 platform onto 4.10 and Microsoft Azure, with documented, repeatable deployments.",
    metrics: [
      { value: "3.11 → 4.10", label: "OpenShift upgrade" },
      { value: "On-prem → Azure", label: "cloud migration" },
    ],
    tech: [
      { name: "OpenShift", logo: "openshift" },
      { name: "Microsoft Azure", logo: "azure" },
      { name: "Helm", logo: "helm" },
      { name: "Jenkins", logo: "jenkins" },
      { name: "Linux", logo: "linux" },
    ],
    github: null,
    ui: "migration",
  },
];

export type LabProject = {
  id: string;
  title: string;
  status: "Live" | "Building" | "Personal project";
  description: string;
  stack: string[];
  repo: string | null; // public repo link; null keeps the card but hides the button
  demo: "chat" | null; // "chat" opens the résumé assistant on this page
};

/**
 * Lab: Faiz's own AI/ML and automation work, outside the day job.
 * TODO(Faiz): confirm the two personal-project descriptions and add repo links when public.
 */
export const LAB: LabProject[] = [
  {
    id: "bills",
    title: "Utility Bill Notifier",
    status: "Personal project",
    description: "Python automation that uses the Gmail API to find utility bills in my inbox and remind me before they are due.",
    stack: ["Python", "Gmail API", "Automation"],
    repo: null,
    demo: null,
  },
  {
    id: "screener",
    title: "Retail Stock Screener",
    status: "Building",
    description: "A Python screener that pulls market data and ranks retail stocks, my sandbox for data pipelines and scikit-learn models.",
    stack: ["Python", "pandas", "scikit-learn"],
    repo: null,
    demo: null,
  },
];

/**
 * The "Ask my résumé" card (chat/ Worker) is off: it needs a paid Claude API key.
 * To bring it back, add this entry to LAB and build with NEXT_PUBLIC_CHAT_URL set:
 *
 *   {
 *     id: "ask",
 *     title: "Ask my résumé",
 *     status: "Live",
 *     description:
 *       "An AI assistant on this site that answers questions about my experience. A Cloudflare Worker calls Claude, grounded only on my résumé data, with rate limiting and a spend cap.",
 *     stack: ["Claude API", "Cloudflare Workers", "TypeScript", "Prompt grounding"],
 *     repo: "https://github.com/faizullah-shaik/portfolio/tree/main/chat",
 *     demo: "chat",
 *   },
 */

/** What Faiz is learning now, shown under the Lab. */
export const LEARNING = ["MLOps on Kubernetes", "LLM apps and evals", "scikit-learn", "Model serving on AKS"];

/** Set NEXT_PUBLIC_CHAT_URL at build time to the deployed chat Worker to switch the assistant on. */
export const CHAT_URL = process.env.NEXT_PUBLIC_CHAT_URL ?? null;

export const CERTIFICATIONS = [{ title: "Microsoft Certified: Azure Developer Associate (AZ-204)", issuer: "Microsoft" }];

export type Stop = {
  when: string;
  title: string;
  place: string;
  detail: string;
  kind: "education" | "work";
};

/** Education first (the résumé gives no years), then roles in date order. */
export const EDUCATION: Stop[] = [
  {
    when: "Degree",
    title: "Bachelor of Technology, Computer Science",
    place: "Osmania University, Hyderabad, India",
    detail: "",
    kind: "education",
  },
  {
    when: "Degree",
    title: "Master of Applied Computing",
    place: "University of Windsor, Windsor, ON",
    detail: "",
    kind: "education",
  },
];

export const EXPERIENCE: Stop[] = [
  {
    when: "Sep 2017 – Feb 2018",
    title: "Analyst",
    place: "FNF India · Bangalore, India",
    detail:
      "Automated a manual process with stored procedures, cutting effort and time by 80%, and built database features, dashboards and management reports.",
    kind: "work",
  },
  {
    when: "Mar 2018 – Aug 2018",
    title: "Associate Software Engineer",
    place: "Accenture · Bangalore, India",
    detail:
      "Optimized application code, ran unit and manual testing, and wrote specifications and user training manuals.",
    kind: "work",
  },
  {
    when: "Sep 2019 – Apr 2020",
    title: "Service Engineering Specialist",
    place: "BlackBerry · Waterloo, ON",
    detail:
      "Designed, deployed and supported highly available, multi-data-centre Cassandra clusters, built Ubuntu and CentOS VMs, and deployed applications with Azure DevOps in an Agile team.",
    kind: "work",
  },
  {
    when: "May 2021 – Aug 2022",
    title: "Senior Application Developer — DevOps Engineer",
    place: "CIBC · Toronto, ON",
    detail:
      "Implemented CI/CD pipelines with Jenkins, Git and Azure DevOps, cutting deployment time by 50%, developed reusable Helm templates for Java services, and built automation in Bash, Python and PowerShell.",
    kind: "work",
  },
  {
    when: "Aug 2022 – Oct 2026",
    title: "Consultant, Application Operations",
    place: "CIBC · Toronto, ON",
    detail:
      "Migrated applications from OpenShift 3.11 to 4.10 and to Microsoft Azure, built containerized Java services for the centralized messaging platform, and defined the CI/CD roadmap with Jenkins and UrbanCode Deploy.",
    kind: "work",
  },
  {
    when: "Oct 2026 – Present",
    title: "Senior Consultant, DevOps",
    place: "CIBC · Toronto, ON",
    detail:
      "Delivers DevOps for the Client Authentication Hub: Jenkins and Azure DevOps pipelines, OpenShift and AKS workloads with Helm, releases through UAT, PTE, Production and DR, and observability with Splunk and Grafana.",
    kind: "work",
  },
];

export type Achievement = {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  label: string;
  caption: string;
  detail: string;
  logo: string;
  tint: string;
};

export const ACHIEVEMENTS: Achievement[] = [
  {
    value: 50,
    suffix: "%",
    label: "Faster deployments",
    caption: "CI/CD at CIBC",
    detail: "Jenkins, Git and Azure DevOps pipelines",
    logo: "jenkins",
    tint: "#D33833",
  },
  {
    value: 6,
    suffix: "+",
    label: "Years in DevOps",
    caption: "7+ years in IT",
    detail: "DevOps and cloud platforms at CIBC and BlackBerry",
    logo: "kubernetes",
    tint: "#326CE5",
  },
  {
    value: 204,
    prefix: "AZ-",
    label: "Microsoft certified",
    caption: "Azure Developer",
    detail: "Azure Developer Associate (AZ-204)",
    logo: "azure",
    tint: "#0078D4",
  },
  {
    value: 4.1,
    decimals: 2,
    prefix: "v",
    label: "OpenShift upgrade",
    caption: "3.11 → 4.10",
    detail: "Plus on-premises to Microsoft Azure",
    logo: "openshift",
    tint: "#EE0000",
  },
];
