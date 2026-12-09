export const leadershipSections = [
  "Leadership & Awards",
  "Volunteering & Community",
  "Programs & Participation",
] as const;

export type LeadershipSection = (typeof leadershipSections)[number];

export type LeadershipEntry = {
  /** Stable key used for rendering. */
  id: string;
  section: LeadershipSection;
  title: string;
  /** Organization or provider, only when one was supplied. */
  organization?: string;
  /** Label for `highlight`, e.g. "Role" or "Recognition". */
  highlightLabel: string;
  /** Role, recognition, outcome, or achievement. */
  highlight: string;
  /** Event or credential type, only when one was supplied. */
  type?: string;
  /** Display date, e.g. "2023" or a full date range. */
  date: string;
  /** Sort key: the collection is ordered newest first by it. */
  sortYear: number;
  /** Short factual context supplied with the entry. */
  notes?: string[];
  /** External verification page, only when one was supplied. */
  verificationUrl?: string;
};

// Demo data only. These entries demonstrate the layout and do not describe real
// roles, awards, or programs. Replace them with your own confirmed records.
const entries: LeadershipEntry[] = [
  {
    id: "example-leadership-award",
    section: "Leadership & Awards",
    title: "Example Leadership Award",
    organization: "Example Organization",
    highlightLabel: "Recognition",
    highlight: "Demo recognition",
    date: "2024",
    sortYear: 2024,
    notes: ["Illustrative entry for layout demonstration only."],
  },
  {
    id: "example-community-program",
    section: "Volunteering & Community",
    title: "Example Community Program",
    organization: "Example Organization",
    highlightLabel: "Role",
    highlight: "Demo volunteer role",
    date: "2023",
    sortYear: 2023,
    notes: ["Illustrative entry for layout demonstration only."],
  },
  {
    id: "example-participation-program",
    section: "Programs & Participation",
    title: "Example Participation Program",
    organization: "Example Organization",
    highlightLabel: "Outcome",
    highlight: "Demo completion",
    date: "2022",
    sortYear: 2022,
    notes: ["Illustrative entry for layout demonstration only."],
  },
];

// Array#sort is stable, so entries sharing a year keep the order used above.
export const leadershipEntries: LeadershipEntry[] = entries.sort(
  (a, b) => b.sortYear - a.sortYear
);
