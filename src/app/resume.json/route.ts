// Machine-readable résumé in the JSON Resume format (https://jsonresume.org/schema),
// generated from the same data as the page so the two never drift apart.
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE, PROJECTS, SITE_URL, SKILL_GROUPS } from "@/lib/data";

export const dynamic = "force-static";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
function isoMonth(s: string | undefined): string | undefined {
  const m = s && /^([A-Z][a-z]{2}) (\d{4})$/.exec(s.trim());
  if (!m) return undefined;
  return `${m[2]}-${String(MONTHS.indexOf(m[1]) + 1).padStart(2, "0")}`;
}

export function GET() {
  const resume = {
    $schema: "https://raw.githubusercontent.com/jsonresume/resume-schema/v1.0.0/schema.json",
    basics: {
      name: PROFILE.fullName,
      label: PROFILE.role,
      email: PROFILE.email,
      url: SITE_URL,
      summary: `${PROFILE.resumeSummary} ${PROFILE.extraLine}`,
      location: { region: "ON", countryCode: "CA" },
      profiles: [
        { network: "LinkedIn", url: PROFILE.linkedin },
        { network: "GitHub", username: "faizullah-shaik", url: "https://github.com/faizullah-shaik" },
      ],
    },
    work: [...EXPERIENCE].reverse().map((e) => {
      const [from, to] = e.when.split("–").map((x) => x.trim());
      const [position, name] = [e.title, e.place.split("·")[0].trim()];
      return { name, position, startDate: isoMonth(from), endDate: isoMonth(to), summary: e.detail };
    }),
    education: EDUCATION.map((e) => ({ institution: e.place.split(",")[0], studyType: e.title })),
    certificates: CERTIFICATIONS.map((c) => ({ name: c.title, issuer: c.issuer })),
    skills: SKILL_GROUPS.map((g) => ({ name: g.family, keywords: g.skills.map((s) => s.name) })),
    projects: PROJECTS.map((p) => ({
      name: p.title,
      description: p.description,
      highlights: p.features,
      keywords: p.tech.map((t) => t.name),
    })),
  };
  return Response.json(resume);
}
