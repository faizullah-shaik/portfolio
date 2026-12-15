/* Brand logos are copied into /public/logos from devicon (MIT) and simple-icons (CC0).
   Concept skills get thin line icons drawn in the same style. */

const BRAND: Record<string, { file: string; label: string; tint: string }> = {
  java: { file: "java.svg", label: "Java", tint: "#E76F00" },
  python: { file: "python.svg", label: "Python", tint: "#3776AB" },
  bash: { file: "bash.svg", label: "Bash", tint: "#4EAA25" },
  powershell: { file: "powershell.svg", label: "PowerShell", tint: "#2671BE" },
  docker: { file: "docker.svg", label: "Docker", tint: "#2496ED" },
  kubernetes: { file: "kubernetes.svg", label: "Kubernetes", tint: "#326CE5" },
  openshift: { file: "openshift.svg", label: "Red Hat OpenShift", tint: "#EE0000" },
  helm: { file: "helm.svg", label: "Helm", tint: "#0F1689" },
  jenkins: { file: "jenkins.svg", label: "Jenkins", tint: "#D33833" },
  azuredevops: { file: "azuredevops.svg", label: "Azure DevOps", tint: "#0078D7" },
  git: { file: "git.svg", label: "Git", tint: "#F05032" },
  artifactory: { file: "artifactory.svg", label: "JFrog Artifactory", tint: "#40BE46" },
  azure: { file: "azure.svg", label: "Microsoft Azure", tint: "#0078D4" },
  linux: { file: "linux.webp", label: "Linux", tint: "#FCC624" },
  splunk: { file: "splunk.svg", label: "Splunk", tint: "#65A637" },
  grafana: { file: "grafana.svg", label: "Grafana", tint: "#F46800" },
};

const CONCEPT: Record<string, React.ReactNode> = {
  database: (
    <>
      <ellipse cx="24" cy="12" rx="14" ry="5" />
      <path d="M10 12v24c0 2.8 6.3 5 14 5s14-2.2 14-5V12" />
      <path d="M10 24c0 2.8 6.3 5 14 5s14-2.2 14-5" />
    </>
  ),
  mesh: (
    <>
      <circle cx="12" cy="12" r="4" />
      <circle cx="36" cy="12" r="4" />
      <circle cx="12" cy="36" r="4" />
      <circle cx="36" cy="36" r="4" />
      <circle cx="24" cy="24" r="4" />
      <path d="M16 12h16M12 16v16M36 16v16M16 36h16M15 15l6 6M33 15l-6 6M15 33l6-6M33 33l-6-6" />
    </>
  ),
  copilot: (
    <>
      <rect x="9" y="14" width="30" height="22" rx="8" />
      <circle cx="18" cy="25" r="2.5" />
      <circle cx="30" cy="25" r="2.5" />
      <path d="M24 14V8M20 8h8" />
    </>
  ),
  release: (
    <>
      <circle cx="9" cy="24" r="3.5" />
      <circle cx="19" cy="24" r="3.5" />
      <circle cx="29" cy="24" r="3.5" />
      <circle cx="39" cy="24" r="3.5" />
      <path d="M12.5 24h3M22.5 24h3M32.5 24h3" />
    </>
  ),
  cicd: (
    <>
      <path d="M8 24a8 8 0 1 1 8 8h-4" />
      <path d="M40 24a8 8 0 1 1-8-8h4" />
      <path d="M14 29l-3 3 3 3M34 13l3 3-3 3" />
    </>
  ),
  container: (
    <>
      <rect x="8" y="14" width="32" height="22" rx="2" />
      <path d="M14 14v22M20 14v22M26 14v22M32 14v22M8 20h32" />
    </>
  ),
  cloud: (
    <>
      <path d="M14 34h21a8 8 0 0 0 0-16 11 11 0 0 0-21 3 6.5 6.5 0 0 0 0 13z" />
      <path d="M24 26v10M20 30l4-4 4 4" />
    </>
  ),
  iac: (
    <>
      <rect x="7" y="9" width="34" height="30" rx="3" />
      <path d="M7 16h34M16 24l-4 4 4 4M32 24l4 4-4 4M26 22l-4 12" />
    </>
  ),
  automation: (
    <>
      <circle cx="24" cy="24" r="6" />
      <path d="M24 8v5M24 35v5M8 24h5M35 24h5M12.7 12.7l3.6 3.6M31.7 31.7l3.6 3.6M12.7 35.3l3.6-3.6M31.7 16.3l3.6-3.6" />
    </>
  ),
  agile: (
    <>
      <path d="M38 24a14 14 0 1 1-4.1-9.9" />
      <path d="M38 10v6h-6" />
      <path d="M18 24l4 4 8-8" />
    </>
  ),
};

export function isBrand(key: string) {
  return key in BRAND;
}

export function brandTint(key: string) {
  return BRAND[key]?.tint ?? "#0d0d0d";
}

export default function TechLogo({
  name,
  size = 24,
  className = "",
  label,
}: {
  name: string;
  size?: number;
  className?: string;
  label?: string;
}) {
  const brand = BRAND[name];
  if (brand) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={`logos/${brand.file}`}
        alt={label ?? brand.label}
        width={size}
        height={size}
        className={className}
        style={{ width: size, height: size, objectFit: "contain" }}
        loading="lazy"
        decoding="async"
      />
    );
  }
  const concept = CONCEPT[name];
  return (
    <svg
      viewBox="0 0 48 48"
      width={size}
      height={size}
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={size > 60 ? 1.4 : 2}
      strokeLinecap="round"
      strokeLinejoin="round"
      role="img"
      aria-label={label ?? name}
    >
      {concept ?? <circle cx="24" cy="24" r="14" />}
    </svg>
  );
}
