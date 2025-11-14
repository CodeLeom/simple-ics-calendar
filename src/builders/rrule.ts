import { RecurrenceRule } from "../types";

/**
 * Example output:
 * RRULE:FREQ=WEEKLY;INTERVAL=1;BYDAY=MO,WE,FR;COUNT=10
 */
export function buildRRule(rule: RecurrenceRule | undefined): string | null {
  if (!rule) return null;

  const segments: string[] = [];

  segments.push(`FREQ=${rule.freq}`);

  if (rule.interval && rule.interval > 1) {
    segments.push(`INTERVAL=${rule.interval}`);
  }

  if (rule.count && rule.count > 0) {
    segments.push(`COUNT=${rule.count}`);
  }

  if (rule.until) {
    const untilDate =
      typeof rule.until === "string" ? new Date(rule.until) : rule.until;
    if (Number.isNaN(untilDate.getTime())) {
      throw new Error(`Invalid RRULE.until date: ${rule.until}`);
    }
    const y = untilDate.getUTCFullYear();
    const m = (untilDate.getUTCMonth() + 1).toString().padStart(2, "0");
    const d = untilDate.getUTCDate().toString().padStart(2, "0");
    const hh = untilDate.getUTCHours().toString().padStart(2, "0");
    const mm = untilDate.getUTCMinutes().toString().padStart(2, "0");
    const ss = untilDate.getUTCSeconds().toString().padStart(2, "0");
    segments.push(`UNTIL=${y}${m}${d}T${hh}${mm}${ss}Z`);
  }

  if (rule.byWeekday && rule.byWeekday.length > 0) {
    segments.push(`BYDAY=${rule.byWeekday.join(",")}`);
  }

  if (rule.byMonthDay && rule.byMonthDay.length > 0) {
    segments.push(`BYMONTHDAY=${rule.byMonthDay.join(",")}`);
  }

  return `RRULE:${segments.join(";")}`;
}