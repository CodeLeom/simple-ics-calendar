import { CalendarEventOptions, CalendarMetadata } from "../types";
import { buildEvent } from "./event";

/**
 * Build a full VCALENDAR content (as string) for one or more events.
 */
export function buildCalendar(
  events: CalendarEventOptions | CalendarEventOptions[],
  metadata: CalendarMetadata = {}
): string {
  const evts = Array.isArray(events) ? events : [events];

  const lines: string[] = [];
  lines.push("BEGIN:VCALENDAR");
  lines.push("VERSION:2.0");
  lines.push("CALSCALE:GREGORIAN");
  lines.push(`PRODID:-//${metadata.prodId || "simple-ics-calendar"}//EN`);

  if (metadata.name) {
    lines.push(`X-WR-CALNAME:${metadata.name}`);
  }

  if (metadata.description) {
    lines.push(`X-WR-CALDESC:${metadata.description}`);
  }

  for (const ev of evts) {
    lines.push(...buildEvent(ev));
  }

  lines.push("END:VCALENDAR");

  // ICS needs CRLF line endings
  return lines.join("\r\n");
}