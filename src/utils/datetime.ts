interface FormatOptions {
  dateOnly?: boolean;
  timeZone?: string;
  isUtc?: boolean;
}

/**
 * Format a Date from the given perspective:
 * - UTC (with trailing 'Z')
 * - Local representation in given timeZone with TZID
 * - Date-only (YYYYMMDD)
 *
 * Returns the formatted value and an optional TZID param.
 */
export function formatDateTime(
  input: Date | string,
  options: FormatOptions = {}
): { value: string; tzidParam?: string } {
  const { dateOnly, timeZone, isUtc } = options;
  const date = typeof input === "string" ? new Date(input) : input;

  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid date: ${input}`);
  }

  if (dateOnly) {
    const y = date.getUTCFullYear();
    const m = pad(date.getUTCMonth() + 1);
    const d = pad(date.getUTCDate());
    return { value: `${y}${m}${d}` };
  }

  if (isUtc || !timeZone) {
    const y = date.getUTCFullYear();
    const m = pad(date.getUTCMonth() + 1);
    const d = pad(date.getUTCDate());
    const hh = pad(date.getUTCHours());
    const mm = pad(date.getUTCMinutes());
    const ss = pad(date.getUTCSeconds());
    return { value: `${y}${m}${d}T${hh}${mm}${ss}Z` };
  }

  // Format in a specific IANA timeZone, but as a "floating" time with TZID
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false
  }).formatToParts(date);

  const get = (type: string) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);

  const y = get("year");
  const m = pad(get("month"));
  const d = pad(get("day"));
  const hh = pad(get("hour"));
  const mm = pad(get("minute"));
  const ss = pad(get("second"));

  return {
    value: `${y}${m}${d}T${hh}${mm}${ss}`,
    tzidParam: `TZID=${timeZone}`
  };
}

function pad(n: number): string {
  return n.toString().padStart(2, "0");
}