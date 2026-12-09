import { remark } from "remark";
import html from "remark-html";

type MarkdownNode = {
  type?: string;
  depth?: number;
  value?: string;
  children?: MarkdownNode[];
};

function normalizeHeadingText(value: string) {
  return value.replace(/\s+/g, " ").trim().toLowerCase();
}

function nodeText(node: MarkdownNode): string {
  if (typeof node.value === "string") {
    return node.value;
  }

  return node.children?.map(nodeText).join("") ?? "";
}

// The page renders the title as h1, so drop the first Markdown heading only
// when it is an h1 that repeats that title. Other headings are preserved.
function removeDuplicateTitle(title: string) {
  const target = normalizeHeadingText(title);

  return (tree: unknown) => {
    if (!target) {
      return;
    }

    const children = (tree as MarkdownNode).children;

    if (!Array.isArray(children)) {
      return;
    }

    const index = children.findIndex((node) => node.type === "heading");

    if (index === -1) {
      return;
    }

    const heading = children[index];

    if (
      heading.depth === 1 &&
      normalizeHeadingText(nodeText(heading)) === target
    ) {
      children.splice(index, 1);
    }
  };
}

// The page already provides the title as h1, so clamp remaining h1 to h2 and
// leave deeper headings (h2–h6) at their authored depth.
function demoteHeadings() {
  return (tree: unknown) => {
    const walk = (node: MarkdownNode) => {
      if (node.type === "heading" && node.depth === 1) {
        node.depth = 2;
      }

      node.children?.forEach(walk);
    };

    walk(tree as MarkdownNode);
  };
}

// Markdown → sanitized HTML for every long-form surface (blog posts and project
// case studies). `remark-html` runs with no options, so its default
// `sanitize: true` applies; never pass `sanitize: false`.
export async function renderMarkdown(content: string, title?: string) {
  const processed = await remark()
    .use(removeDuplicateTitle, title ?? "")
    .use(demoteHeadings)
    .use(html)
    .process(content);
  return processed.toString();
}

// YAML frontmatter arrives as `unknown`, so the loaders prove each value with
// these helpers instead of casting the whole frontmatter object.

// Trimmed, non-empty string; undefined for anything else.
export function stringField(value: unknown) {
  if (typeof value !== "string") {
    return undefined;
  }

  const trimmed = value.trim();
  return trimmed ? trimmed : undefined;
}

// Array of trimmed, non-empty strings; undefined when the value is not a list.
export function stringArrayField(value: unknown) {
  if (!Array.isArray(value)) {
    return undefined;
  }

  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

const isoDatePattern = /^\d{4}-\d{2}-\d{2}$/;

// Normalizes a frontmatter date to `YYYY-MM-DD`. Accepts quoted ISO dates
// (validated as real calendar dates) and `Date` instances produced by unquoted
// YAML dates (normalized to their UTC day). Returns null for anything else, so
// callers can reject or omit the value instead of guessing.
export function normalizeDate(value: unknown) {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime())
      ? null
      : value.toISOString().slice(0, 10);
  }

  if (typeof value !== "string") {
    return null;
  }

  const trimmed = value.trim();

  if (!isoDatePattern.test(trimmed)) {
    return null;
  }

  const parsed = new Date(`${trimmed}T00:00:00Z`);

  return Number.isNaN(parsed.getTime()) ||
    parsed.toISOString().slice(0, 10) !== trimmed
    ? null
    : trimmed;
}

// Long-form display date for content frontmatter (`YYYY-MM-DD`). Returns null
// when the value cannot be normalized to a real date, so callers render nothing
// instead of substituting a date.
export function formatDate(value: unknown) {
  const isoDate = normalizeDate(value);

  if (!isoDate) {
    return null;
  }

  const date = new Date(`${isoDate}T00:00:00`);

  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

// Content identity guard: two records may not claim the same canonical slug,
// and one record's slug may not equal another record's filename (the filename
// alias). A record's own filename may differ from its slug; that alias stays
// valid, so filename lookup behaviour is unchanged.
export function assertUniqueContentIdentities(
  collection: string,
  records: { fileName: string; slug: string }[]
) {
  const slugOwner = new Map<string, string>();

  for (const record of records) {
    const existing = slugOwner.get(record.slug);

    if (existing) {
      throw new Error(
        `${collection}: duplicate slug "${record.slug}" used by ${existing}.md and ${record.fileName}.md`
      );
    }

    slugOwner.set(record.slug, record.fileName);
  }

  const byFileName = new Map(
    records.map((record) => [record.fileName, record] as const)
  );

  for (const record of records) {
    const owner = byFileName.get(record.slug);

    if (owner && owner !== record) {
      throw new Error(
        `${collection}: slug "${record.slug}" in ${record.fileName}.md conflicts with the filename of ${owner.fileName}.md`
      );
    }
  }
}
