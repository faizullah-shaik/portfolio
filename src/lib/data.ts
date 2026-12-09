/**
 * Every piece of text on the site comes from Faizullah_Shaik_Resume.pdf.
 * Components only read from this file. Edit here to update the site.
 */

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
  github: string | null; // not on the résumé yet
  linkedin: string;
  resume: string | null; // null when the host cannot serve the PDF
  workEligibility: string;
};

export const PROFILE: Profile = {
  name: "Faiz",
  fullName: "Faizullah Shaik",
  initials: "FS",
  role: "DevOps Consultant",
  email: "faizullahshaik@gmail.com",
  phone: null,
  phoneHref: null,
  location: "Toronto, ON",
  resumeSummary:
    "Experienced DevOps Consultant with 5+ years of hands-on experience in implementing CI/CD pipelines, containerization, and cloud-native deployments. Proficient in Java, Helm, Azure DevOps, OpenShift, Docker, Jenkins, and Artifactory. Skilled in orchestrating scalable solutions using Kubernetes and OpenShift, with deep expertise in automation, infrastructure as code, and cloud platforms.",
  extraLine:
    "Implemented and managed CI/CD pipelines using Jenkins, Git, and Azure DevOps, resulting in a 50% reduction in deployment time.",
  github: "https://github.com/faizullah-shaik",
  linkedin: "https://www.linkedin.com/in/faizullah-shaik-990b75b8/",
  resume: process.env.NEXT_PUBLIC_NO_RESUME ? null : "Faizullah_Shaik_Resume.pdf",
  workEligibility: "Canadian Permanent Resident",
};

export const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;

export type Family = "Languages" | "Containers" | "CI/CD" | "Cloud & OS" | "Observability" | "Practices";

export type Skill = {
  name: string;
  symbol: string;
  family: Family;
  logo: string; // key into TechLogo BRAND or CONCEPT map
};

export const FAMILIES: Family[] = ["Languages", "Containers", "CI/CD", "Cloud & OS", "Observability", "Practices"];

export const SKILL_GROUPS: { family: Family; skills: Skill[] }[] = [
  {
    family: "Languages",
    skills: [
      { name: "Java", symbol: "Ja", family: "Languages", logo: "java" },
      { name: "Python", symbol: "Py", family: "Languages", logo: "python" },
      { name: "Bash", symbol: "Ba", family: "Languages", logo: "bash" },
      { name: "PowerShell", symbol: "Ps", family: "Languages", logo: "powershell" },
    ],
  },
  {
    family: "Containers",
    skills: [
      { name: "Docker", symbol: "Do", family: "Containers", logo: "docker" },
      { name: "Kubernetes", symbol: "K8", family: "Containers", logo: "kubernetes" },
      { name: "OpenShift", symbol: "Os", family: "Containers", logo: "openshift" },
      { name: "Helm", symbol: "He", family: "Containers", logo: "helm" },
    ],
  },
  {
    family: "CI/CD",
    skills: [
      { name: "Jenkins", symbol: "Je", family: "CI/CD", logo: "jenkins" },
      { name: "Azure DevOps", symbol: "Ad", family: "CI/CD", logo: "azuredevops" },
      { name: "Git", symbol: "Gi", family: "CI/CD", logo: "git" },
      { name: "Artifactory", symbol: "Ar", family: "CI/CD", logo: "artifactory" },
    ],
  },
  {
    family: "Cloud & OS",
    skills: [
      { name: "Microsoft Azure", symbol: "Az", family: "Cloud & OS", logo: "azure" },
      { name: "Linux", symbol: "Li", family: "Cloud & OS", logo: "linux" },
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
    family: "Practices",
    skills: [
      { name: "CI/CD", symbol: "Ci", family: "Practices", logo: "cicd" },
      { name: "Containerization", symbol: "Ct", family: "Practices", logo: "container" },
      { name: "Cloud-native", symbol: "Cn", family: "Practices", logo: "cloud" },
      { name: "Infrastructure as Code", symbol: "Ic", family: "Practices", logo: "iac" },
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
  description: string;
  features: string[];
  tech: { name: string; logo: string }[];
  github: string | null;
  ui: "messaging" | "migration";
};

export const PROJECTS: Project[] = [
  {
    id: "messaging",
    index: "01",
    title: "Centralized Messaging Platform",
    kicker: "CIBC · DevOps",
    description:
      "CIBC centralized messaging application to send email alerts, SMS, and notifications to the end user.",
    features: [
      "Scalable, containerized applications designed and deployed on OpenShift using Helm charts",
      "Reusable Helm templates for Java-based services with tailored configurations for each environment",
      "CI/CD pipelines with Jenkins, Git, and Azure DevOps: 50% reduction in deployment time",
      "Automation tools in Bash, Python, and PowerShell",
    ],
    tech: [
      { name: "OpenShift", logo: "openshift" },
      { name: "Helm", logo: "helm" },
      { name: "Java", logo: "java" },
      { name: "Azure DevOps", logo: "azuredevops" },
      { name: "Jenkins", logo: "jenkins" },
      { name: "Docker", logo: "docker" },
      { name: "Artifactory", logo: "artifactory" },
      { name: "Splunk", logo: "splunk" },
      { name: "Grafana", logo: "grafana" },
    ],
    github: null,
    ui: "messaging",
  },
  {
    id: "migration",
    index: "02",
    title: "OpenShift 3.11 → 4.10 & Azure Migration",
    kicker: "CIBC · Platform",
    description:
      "Migration of applications from OpenShift 3.11 to OpenShift 4.10, cloud, and on-premises environments.",
    features: [
      "Migrated applications from on-premises OpenShift to Microsoft Azure",
      "Moved workloads from OpenShift 3.11 to OpenShift 4.10",
      "Covered cloud and on-premises environments",
      "Deployments driven by Helm and Azure DevOps",
    ],
    tech: [
      { name: "OpenShift", logo: "openshift" },
      { name: "Microsoft Azure", logo: "azure" },
      { name: "Helm", logo: "helm" },
      { name: "Azure DevOps", logo: "azuredevops" },
      { name: "Linux", logo: "linux" },
    ],
    github: null,
    ui: "migration",
  },
];

export const CERTIFICATIONS = [{ title: "Microsoft Azure Developer (AZ-204)", issuer: "Microsoft" }];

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
    place: "University of Windsor, Windsor, Ontario",
    detail: "",
    kind: "education",
  },
];

export const EXPERIENCE: Stop[] = [
  {
    when: "Sep 2019 – Apr 2020",
    title: "Service Specialist (DevOps Engineer)",
    place: "BlackBerry Limited · Waterloo, ON",
    detail:
      "Used Azure DevOps for application deployment, worked in an Agile team (daily scrums, requirements gathering), documented every delivered solution and resolved issues to improve operations.",
    kind: "work",
  },
  {
    when: "May 2021 – Current",
    title: "DevOps Consultant",
    place: "CIBC · Toronto, ON",
    detail:
      "Deploys containerized Java services on OpenShift with Helm, migrated applications from OpenShift 3.11 to 4.10 and to Microsoft Azure, and cut deployment time by 50% with Jenkins, Git and Azure DevOps pipelines.",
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
    value: 5,
    suffix: "+",
    label: "Years hands-on",
    caption: "DevOps experience",
    detail: "CI/CD, containerization, cloud-native",
    logo: "kubernetes",
    tint: "#326CE5",
  },
  {
    value: 204,
    prefix: "AZ-",
    label: "Microsoft certified",
    caption: "Azure Developer",
    detail: "Microsoft Azure Developer (AZ-204)",
    logo: "azure",
    tint: "#0078D4",
  },
  {
    value: 4.1,
    decimals: 2,
    prefix: "v",
    label: "OpenShift upgrade",
    caption: "3.11 → 4.10",
    detail: "Applications migrated across cloud and on-prem",
    logo: "openshift",
    tint: "#EE0000",
  },
];
