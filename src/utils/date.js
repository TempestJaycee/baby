/**
 * Safely parses a date string from config.js.
 * Falls back to a valid date if the user left a placeholder string so the
 * live counter never displays NaN.
 */
export function parseSafeDate(rawDate) {
  if (!rawDate) {
    return new Date('2024-02-14T18:30:00');
  }
  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) {
    return new Date('2024-02-14T18:30:00');
  }
  return parsed;
}

/**
 * Computes elapsed days, hours, minutes, and seconds from startDate until now.
 */
export function getElapsedDuration(startDate, now = new Date()) {
  const diffMs = Math.max(0, now.getTime() - startDate.getTime());
  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return { days, hours, minutes, seconds };
}

/**
 * Replaces `{name}` tokens inside config strings cleanly.
 */
export function formatWithHerName(template, herName) {
  if (!template) return '';
  return template.replaceAll('{name}', herName || '[NAME]');
}
