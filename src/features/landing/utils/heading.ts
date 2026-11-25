/**
 * Split a section title into a primary lead segment and a gradient-highlighted
 * trailing segment using delimiters ("..", "،") or trailing word count.
 */
export function splitTitleHighlight(
  rawTitle?: string,
  trailingWordCount = 2
): { title: string; highlight: string } {
  if (!rawTitle) {
    return { title: "", highlight: "" };
  }

  const trimmed = rawTitle.trim();
  const doubleDotIndex = trimmed.indexOf("..");
  if (doubleDotIndex !== -1) {
    const first = trimmed.slice(0, doubleDotIndex + 2).trim();
    const second = trimmed.slice(doubleDotIndex + 2).trim();
    if (first && second) {
      return { title: first, highlight: second };
    }
  }

  const commaIndex = trimmed.indexOf("،");
  if (commaIndex !== -1) {
    const first = trimmed.slice(0, commaIndex + 1).trim();
    const second = trimmed.slice(commaIndex + 1).trim();
    if (first && second) {
      return { title: first, highlight: second };
    }
  }

  const words = trimmed.split(/\s+/);
  if (trailingWordCount > 0 && words.length > trailingWordCount) {
    const splitAt = words.length - trailingWordCount;
    return {
      title: words.slice(0, splitAt).join(" "),
      highlight: words.slice(splitAt).join(" "),
    };
  }

  return { title: trimmed, highlight: "" };
}

/**
 * Parse a metric string (e.g. "+10", "99.9%", "3 أيام") into numeric CountUp
 * parts or return raw text when non-numeric (e.g. "24/7").
 */
export interface ParsedStatMetric {
  numeric: number | null;
  decimals: number;
  prefix?: string;
  suffix?: string;
  unit?: string;
  raw: string;
}

export function parseStatMetric(rawValue: string | number | undefined): ParsedStatMetric {
  const raw = rawValue === undefined || rawValue === null ? "" : String(rawValue).trim();
  const match = raw.match(/^([+]?)(\d+(?:\.\d+)?)\s*(.*)$/);

  if (match) {
    const [, prefix, numStr, rest] = match;
    const numeric = Number(numStr);
    if (!Number.isNaN(numeric)) {
      const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
      const cleanRest = rest.trim();
      const isWordUnit = cleanRest.length > 0 && !/^[%+$€£]+$/.test(cleanRest);
      return {
        numeric,
        decimals,
        prefix: prefix || undefined,
        suffix: !isWordUnit && cleanRest ? cleanRest : undefined,
        unit: isWordUnit ? cleanRest : undefined,
        raw,
      };
    }
  }

  return { numeric: null, decimals: 0, raw };
}
