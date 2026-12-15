// /llms.txt (https://llmstxt.org): a plain-text profile for AI assistants and AI-powered recruiting tools.
import { ACHIEVEMENTS, CERTIFICATIONS, EXPERIENCE, LAB, LEARNING, PROFILE, PROJECTS, SITE_URL, SKILL_GROUPS } from "@/lib/data";

export const dynamic = "force-static";

export function GET() {
  const lines = [
    `# ${PROFILE.fullName}`,
    "",
    `> ${PROFILE.role}. ${PROFILE.resumeSummary}`,
    "",
    PROFILE.extraLine,
    "",
    `Work eligibility: ${PROFILE.workEligibility}. Based in Ontario, Canada.`,
    "",
    "## Contact",
    `- Email: ${PROFILE.email}`,
    `- LinkedIn: ${PROFILE.linkedin}`,
    `- GitHub: https://github.com/faizullah-shaik`,
    `- Website: ${SITE_URL}`,
    `- Résumé (JSON Resume): ${SITE_URL}/resume.json`,
    "",
    "## Experience",
    ...[...EXPERIENCE].reverse().map((e) => `- ${e.title}, ${e.place} (${e.when}): ${e.detail}`),
    "",
    "## Projects",
    ...PROJECTS.map((p) => `- ${p.title} (${p.kicker}): ${p.description} ${p.features.join("; ")}. Result: ${p.outcome}`),
    "",
    "## Lab (personal AI, ML and automation projects)",
    ...LAB.map((p) => `- ${p.title} (${p.status}; ${p.stack.join(", ")}): ${p.description}${p.repo ? ` Code: ${p.repo}` : ""}`),
    `- Learning now: ${LEARNING.join(", ")}`,
    "",
    "## Highlights",
    ...ACHIEVEMENTS.map((a) => `- ${a.label}: ${a.caption}. ${a.detail}.`),
    "",
    "## Skills",
    ...SKILL_GROUPS.map((g) => `- ${g.family}: ${g.skills.map((s) => s.name).join(", ")}`),
    "",
    "## Certifications",
    ...CERTIFICATIONS.map((c) => `- ${c.title}`),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
