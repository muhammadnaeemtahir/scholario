export type PublicationWorkType =
  | "Research article"
  | "Manuscript"
  | "Conference paper"
  | "Poster presentation"
  | "Other scientific work";

export type PublicationStatus =
  | "Draft"
  | "In preparation"
  | "Submitted"
  | "Under review"
  | "Accepted"
  | "Published"
  | "Presented"
  | "Illustrative only";

export type PublicationLink = {
  label: string;
  href: string;
};

export type Publication = {
  /** Stable key used for rendering. */
  id: string;
  title: string;
  workType: PublicationWorkType;
  description: string;
  status: PublicationStatus;
  /**
   * True for illustrative placeholders. The page always renders the
   * "Dummy Example — Not a Real Publication" label on these entries, so they
   * can never be mistaken for actual work.
   */
  isSample: boolean;
  /** Authors, only when they are factual and meaningful. */
  authors?: string[];
  /** Journal, conference, or event name, only when it is real. */
  venue?: string;
  /** Display date, only when the date is factual, e.g. "2026" or "March 2026". */
  date?: string;
  /** Genuine document or external links; never placeholder or invented URLs. */
  links?: PublicationLink[];
};

// Illustrative examples only. These titles describe generic research topics so
// the layout can be reviewed without implying that the work exists. Replace
// them with real entries (and set `isSample` to false) when work is available,
// filling `authors`, `venue`, `date`, and `links` only with confirmed facts.
export const publications: Publication[] = [
  {
    id: "sample-testing-content-sites",
    title: "Sample Research Topic: Testing Content-Driven Websites",
    workType: "Research article",
    description:
      "An illustrative topic outline on testing content-driven sites, from frontmatter validation to rendering and navigation checks.",
    status: "Illustrative only",
    isSample: true,
  },
  {
    id: "sample-accessible-data-visualization",
    title: "Sample Research Topic: Accessible Data Visualization",
    workType: "Conference paper",
    description:
      "An illustrative topic outline on making charts and data summaries readable with assistive technology and small screens.",
    status: "Illustrative only",
    isSample: true,
  },
  {
    id: "sample-reproducible-environments",
    title: "Sample Research Topic: Reproducible Development Environments",
    workType: "Poster presentation",
    description:
      "An illustrative topic outline on documenting tool versions, setup steps, and verification commands so a project can be reproduced.",
    status: "Illustrative only",
    isSample: true,
  },
];
