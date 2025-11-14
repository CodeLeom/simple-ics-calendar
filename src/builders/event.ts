import { CalendarEventOptions, Attendee, AlarmOptions } from "../types";
import { escapeText } from "../utils/escape";
import { formatDateTime } from "../utils/datetime";
import { buildRRule } from "./rrule";

function generateUid(): string {
  // Simple UID: timestamp + random. You can swap for UUID if desired.
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function buildAttendeeLines(attendees: Attendee[] | undefined): string[] {
  if (!attendees || attendees.length === 0) return [];

  return attendees.map((a) => {
    const params: string[] = [];
    if (a.role) {
      params.push(`ROLE=${a.role}`);
    }
    params.push(`CN=${escapeText(a.name)}`);
    return `ATTENDEE;${params.join(";")}:mailto:${a.email}`;
  });
}

function buildAlarmLines(
  alarms: AlarmOptions[] | undefined
): string[] {
  if (!alarms || alarms.length === 0) return [];

  const lines: string[] = [];
  for (const alarm of alarms) {
    const minutes = alarm.triggerMinutesBefore ?? 15;
    const desc = alarm.description || "Reminder";
    lines.push("BEGIN:VALARM");
    lines.push(`TRIGGER:-PT${minutes}M`);
    lines.push("ACTION:DISPLAY");
    lines.push(`DESCRIPTION:${escapeText(desc)}`);
    lines.push("END:VALARM");
  }
  return lines;
}

/**
 * VEVENT block for a single event.
 */
export function buildEvent(event: CalendarEventOptions): string[] {
  const uid = event.uid || generateUid();

  const now = new Date();
  const dtStamp = formatDateTime(now, {
    isUtc: !event.timeZone,
    timeZone: event.timeZone
  });

  const start = formatDateTime(event.start, {
    dateOnly: !!event.allDay,
    isUtc: event.isUtc,
    timeZone: event.timeZone
  });

  // If end is not provided:
  // - for allDay: use same day
  // - for timed: you could add 1 hour (here we require explicit end)
  const endInput = event.end ?? event.start;
  const end = formatDateTime(endInput, {
    dateOnly: !!event.allDay,
    isUtc: event.isUtc,
    timeZone: event.timeZone
  });

  const lines: string[] = [];
  lines.push("BEGIN:VEVENT");
  lines.push(`UID:${uid}`);
  lines.push(`DTSTAMP:${dtStamp.value}`);

  if (event.allDay) {
    lines.push(`DTSTART;VALUE=DATE:${start.value}`);
    lines.push(`DTEND;VALUE=DATE:${end.value}`);
  } else {
    if (start.tzidParam) {
      lines.push(`DTSTART;${start.tzidParam}:${start.value}`);
    } else {
      lines.push(`DTSTART:${start.value}`);
    }
    if (end.tzidParam) {
      lines.push(`DTEND;${end.tzidParam}:${end.value}`);
    } else {
      lines.push(`DTEND:${end.value}`);
    }
  }

  lines.push(`SUMMARY:${escapeText(event.title)}`);

  if (event.description) {
    lines.push(`DESCRIPTION:${escapeText(event.description)}`);
  }

  if (event.location) {
    lines.push(`LOCATION:${escapeText(event.location)}`);
  }

  if (event.url) {
    lines.push(`URL:${escapeText(event.url)}`);
  }

  if (event.organizer) {
    lines.push(
      `ORGANIZER;CN=${escapeText(event.organizer.name)}:mailto:${event.organizer.email}`
    );
  }

  lines.push(...buildAttendeeLines(event.attendees));

  const rruleLine = buildRRule(event.recurrence);
  if (rruleLine) {
    lines.push(rruleLine);
  }

  lines.push(...buildAlarmLines(event.alarms));

  lines.push("END:VEVENT");
  return lines;
}