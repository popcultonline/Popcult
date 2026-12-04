export type SiteSeason = "classic" | "christmas" | "december";
// A reversible presentation switch; never changes the November offer dates.
export function getSiteSeason(now: Date, override = process.env.POPCULT_THEME): SiteSeason {
  if (override === "classic") return "classic";
  if (override === "christmas" || override === "december") return override;
  const date = new Intl.DateTimeFormat("en-CA", { timeZone: "America/New_York", year: "numeric", month: "2-digit", day: "2-digit" }).formatToParts(now);
  const part = (key: string) => Number(date.find(p => p.type === key)?.value);
  if (part("year") !== 2026 || part("month") !== 12) return "classic";
  return part("day") <= 25 ? "christmas" : "december";
}
export const decemberSpecials = ["Pop figures", "Blind boxes", "Squishies", "DIY craft kits", "Anime figures"];
