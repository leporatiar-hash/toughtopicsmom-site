export function formatPostDate(isoDate: string): string {
  // Parse as UTC so the date doesn't shift a day in US time zones.
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
