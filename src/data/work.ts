/**
 * Portfolio data model — intentionally empty at launch.
 * Future client projects are added here (and nowhere else) once delivered and
 * approved for publication. Never add personal academic projects as client work.
 */

export type Project = {
  slug: string;
  title: string;
  clientOrIndustry: string;
  description: string;
  technologies: string[];
  image: string | null;
  liveUrl: string | null;
  caseStudyUrl: string | null;
  year: string;
  featured?: boolean;
};

export const projects: Project[] = [];

export const emptyPortfolio = {
  eyebrow: "Our Work",
  heading: "Your Project Could Be Here.",
  description:
    "We are excited to collaborate with businesses and entrepreneurs to build their next digital experience.",
  supporting:
    "BUILTWITH is a new studio. Instead of filling this page with borrowed screenshots or invented client names, we are reserving it for real work — published with permission, once it ships.",
} as const;

/** A reusable shape the work page uses to explain what each future card holds. */
export const projectCardFields = [
  "Project title",
  "Client or industry",
  "Project description",
  "Technologies used",
  "Project image",
  "Live website link",
  "Case study link",
] as const;
