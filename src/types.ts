export type Frequency = "DAILY" | "WEEKLY" | "MONTHLY" | "YEARLY";

export type Weekday = "MO" | "TU" | "WE" | "TH" | "FR" | "SA" | "SU";

export interface Organizer {
  name: string;
  email: string;
}

export interface Attendee {
  name: string;
  email: string;
  role?: "REQ-PARTICIPANT" | "OPT-PARTICIPANT";
}

export interface RecurrenceRule {
  freq: Frequency;
  interval?: number;
  count?: number;
  until?: Date | string;
  byWeekday?: Weekday[];
  byMonthDay?: number[];
}

export interface AlarmOptions {
  /**
   * Minutes before the event start when the alarm should trigger
   */
  triggerMinutesBefore: number;
  description?: string;
}

export interface CalendarEventOptions {
  uid?: string;
  title: string;
  description?: string;
  location?: string;
  url?: string;

  start: Date | string;
  // optional; if missing, you can treat as 1h or allDay
  end?: Date | string; 

  /**
   * If true, treat as an all-day event (date only)
   */
  allDay?: boolean;

  /**
   * IANA timezone id, e.g. "Africa/Lagos", "Europe/London"
   * If provided, dates are formatted as floating times with TZID.
   */
  timeZone?: string;

  /**
   * If true, dates are serialized as UTC with trailing 'Z'
   * (timeZone will be ignored for formatting)
   */
  isUtc?: boolean;

  organizer?: Organizer;
  attendees?: Attendee[];

  recurrence?: RecurrenceRule;

  alarms?: AlarmOptions[];
}

export interface CalendarMetadata {
  prodId?: string;
  name?: string;
  description?: string;
}