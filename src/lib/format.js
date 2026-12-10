export const CATEGORIES = ["Technology", "Marketing", "Sales", "Finance", "HR", "Operations", "Design", "Other"];
export const POSTED = [{ value: "1", label: "last 24 hours" }, { value: "7", label: "last 7 days" }, { value: "30", label: "last 30 days" }];
const DAY = 864e5;
export function ago(date, now = Date.now()) {
  if (!date) return "";
  const d = Math.floor((now - new Date(date).getTime()) / DAY);
  if (d <= 0) return "today";
  if (d === 1) return "yesterday";
  if (d < 30) return `${d} days ago`;
  const m = Math.floor(d / 30);
  return m === 1 ? "a month ago" : `${m} months ago`;
}
export const dateText = (d) => (d ? new Date(d).toLocaleDateString("en-PK", { day: "numeric", month: "short", year: "numeric" }) : "");
export const cityLabel = (c) => (c ? c[0].toUpperCase() + c.slice(1) : "");
export const STATUS_TONE = { pending: "sand", reviewed: "sand", shortlisted: "yellow", interview: "yellow", hired: "green", rejected: "grey" };
