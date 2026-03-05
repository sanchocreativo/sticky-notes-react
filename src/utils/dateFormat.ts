// Formats an ISO 8601 date string to a human-readable date
// e.g. "2023-03-09T09:00:00.000Z" → "March 9, 2023"
export function formatDate(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}
