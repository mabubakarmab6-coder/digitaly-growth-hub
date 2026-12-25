/** Small inline format used in the site's copy: **bold** and [link text](/path). */
export type RichPart =
  | { type: "text"; text: string }
  | { type: "bold"; text: string }
  | { type: "link"; text: string; href: string; bold: boolean };

export interface FaqItem {
  question: string;
  answer: string;
}

const PATTERN = /(\*\*)?\[([^\]]+)\]\(([^)\s]+)\)(?:\*\*)?|\*\*([^*]+)\*\*/g;

export function parseRichText(source: string): RichPart[] {
  const parts: RichPart[] = [];
  let end = 0;
  for (const match of source.matchAll(PATTERN)) {
    if (match.index > end) parts.push({ type: "text", text: source.slice(end, match.index) });
    if (match[4] !== undefined) {
      parts.push({ type: "bold", text: match[4] });
    } else {
      parts.push({
        type: "link",
        text: match[2] ?? "",
        href: match[3] ?? "",
        bold: Boolean(match[1]),
      });
    }
    end = match.index + match[0].length;
  }
  if (end < source.length) parts.push({ type: "text", text: source.slice(end) });
  return parts;
}

/** The same text without formatting, for structured data and word counts. */
export function plainText(source: string) {
  return parseRichText(source)
    .map((part) => part.text)
    .join("");
}
