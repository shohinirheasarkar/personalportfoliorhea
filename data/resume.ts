import { timelineEntries } from "@/data/timeline";

export type ExperienceHighlight = {
  id: string;
  date: string;
  organization: string;
  role: string;
  highlights: string[];
};

export const resumePdfPath = "/resume.pdf";

export const resumeSummary =
  "I study computer science on the machine learning track at the University of Maryland, graduating in May 2027. I've done research at UCSF, the Army Research Laboratory, Fermilab and Berkeley Lab, and I interned at Amazon Web Services. These days I work on AI safety and interpretability.";

export const relevantCoursework: string[] = [
  "Generative AI Agents (graduate course)",
  "Natural Language Processing",
  "Intro to Machine Learning",
  "Intro to Artificial Intelligence",
  "Intro to Data Science",
  "Computer Systems",
  "Object Oriented Programming",
  "Algorithms",
  "Probability & Statistics",
  "Discrete Math",
  "Multivariable Calculus",
  "Linear Algebra",
];

/** Three roles highlighted on the resume page (from homepage timeline). */
const highlightedExperienceIds = [
  "amazon-2026",
  "ucsf-tensorlab",
  "umd-app-dev-leo",
] as const;

function timelineToHighlight(
  entry: (typeof timelineEntries)[number],
): ExperienceHighlight {
  return {
    id: entry.id,
    date: entry.date,
    organization: entry.organization,
    role: entry.role,
    highlights: [
      ...(entry.description.trim() ? [entry.description.trim()] : []),
      ...(entry.highlights ?? []),
    ],
  };
}

export const experienceHighlights: ExperienceHighlight[] =
  highlightedExperienceIds
    .map((id) => timelineEntries.find((entry) => entry.id === id))
    .filter((entry): entry is (typeof timelineEntries)[number] => !!entry)
    .map(timelineToHighlight);
