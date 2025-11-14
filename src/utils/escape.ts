/**
 * Escape text values according to RFC5545 (iCalendar).
 * - Backslash, semicolon, comma, newline
 */
export function escapeText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\r?\n/g, "\\n");
}