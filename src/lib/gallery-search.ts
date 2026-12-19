import type { Gallery } from "@/content/galleries";

/**
 * Forgiving search for /galleries. Guests type names by ear ("geeta",
 * "bangalore") and dates in every format ("12 dec", "12/12/2026"), so words
 * match by prefix or with a small spelling slip, and each night of a gallery
 * is matched on its own ("9 may" must not match a 23 May + 9 October set).
 */
const ALIASES: Record<string, string> = { bengaluru: "bangalore blr", hyderabad: "hyd" };

const words = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/(\d)(st|nd|rd|th)\b/g, "$1")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .split(" ")
    .filter(Boolean);

function dateWords(iso: string) {
  const [y, m, d] = iso.split("-");
  const month = new Intl.DateTimeFormat("en-GB", { month: "long", timeZone: "UTC" }).format(new Date(`${iso}T00:00:00Z`));
  return [y, m, d, String(Number(m)), String(Number(d)), month.toLowerCase()];
}

/** Edit distance, stopping early once it passes `max`. */
function within(a: string, b: string, max: number) {
  if (Math.abs(a.length - b.length) > max) return false;
  let prev = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const row = [i];
    for (let j = 1; j <= b.length; j++) {
      row[j] = Math.min(prev[j] + 1, row[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    if (Math.min(...row) > max) return false;
    prev = row;
  }
  return prev[b.length] <= max;
}

function wordMatches(q: string, hay: string[], typing: boolean) {
  // Numbers are days, months and years: exact, except the one still being typed.
  if (/^\d+$/.test(q)) return hay.some((h) => h === q || (typing && h.startsWith(q)));
  const slips = q.length >= 8 ? 2 : q.length >= 5 ? 1 : 0;
  return hay.some((h) => h.startsWith(q) || (slips > 0 && /^[a-z]/.test(h) && within(q, h, slips)));
}

export function searchGalleries(all: Gallery[], text: string, date: string) {
  const q = words(text).filter((w) => !["and", "at", "in", "the", "of", "on"].includes(w));
  return all.filter((g) =>
    g.dates.some((night, i) => {
      if (date && night !== date) return false;
      const base = words(`${g.title} ${g.venues[i] ?? ""}`);
      const hay = [...base, ...base.flatMap((w) => (ALIASES[w] ?? "").split(" ").filter(Boolean)), ...dateWords(night)];
      return q.every((w, k) => wordMatches(w, hay, k === q.length - 1));
    })
  );
}
