import type { SiteImage } from "./media";

/**
 * Full photo galleries from Passion Events nights, hosted where the
 * photographers delivered them (Pic-Time by 24 Frames Photography, Google
 * Drive). Each card on /galleries opens the gallery in a new tab.
 *
 * Dates and venues match the show records (src/content/shows.ts,
 * src/content/proof.ts and the live event pages).
 */
export type Gallery = {
  slug: string;
  title: string;
  /** ISO dates (YYYY-MM-DD) of the night(s) in the gallery, oldest first. */
  dates: string[];
  /** One venue per night, same order as `dates`. */
  venues: string[];
  host: "Pic-Time" | "Google Drive";
  url: string;
  cover: SiteImage;
  credit?: string;
};

export const galleries: Gallery[] = [
  {
    slug: "geetha-madhuri-live-bengaluru",
    title: "Geetha Madhuri — Live in Concert",
    dates: ["2026-12-12"],
    venues: ["DND – The Venue, Bengaluru"],
    host: "Google Drive",
    url: "https://drive.google.com/drive/folders/1nwVW0oYqhMhN-tplG5rW94TslcYHpjCq?usp=sharing",
    cover: {
      src: "/media/sized/geetha-blr-stage.webp",
      alt: "Geetha Madhuri singing with her band at DND – The Venue, Bengaluru, under the Passion Events logo and her name on the LED wall",
      focus: "50% 45%",
      focusMobile: "48% 50%",
    },
  },
  {
    slug: "sameera-bharadwaj-live",
    title: "Sameera Bharadwaj — Live",
    dates: ["2026-05-23", "2026-10-09"],
    venues: ["Illuzion 2.0, Hyderabad", "DND – The Venue, Bengaluru"],
    host: "Pic-Time",
    url: "https://24frames.pic-time.com/LGAqZZSXTg9ot",
    cover: {
      src: "/media/sized/sameera-hyd-stage.webp",
      alt: "Sameera Bharadwaj on stage under crossed blue beams with Passion Events on the LED wall",
      focus: "50% 62%",
      focusMobile: "50% 64%",
    },
    credit: "24 Frames Photography",
  },
  {
    slug: "mohana-bhogaraju-live-hyderabad",
    title: "Mohana Bhogaraju — Live at Illuzion",
    dates: ["2026-07-05"],
    venues: ["Illuzion 2.0, Jubilee Hills, Hyderabad"],
    host: "Pic-Time",
    url: "https://24frames.pic-time.com/qdrYdOxZOq6Sa",
    cover: {
      src: "/media/sized/mohana-hyd-stage.webp",
      alt: "Mohana Bhogaraju and her band on stage at Illuzion 2.0, Hyderabad, with Passion Events on the LED wall and cold sparks",
      focus: "50% 50%",
    },
    credit: "24 Frames Photography",
  },
];

const fmt = (iso: string, withYear: boolean) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", ...(withYear ? { year: "numeric" } : {}), timeZone: "Asia/Kolkata" }).format(
    new Date(`${iso}T12:00:00+05:30`)
  );

/** "12 December 2026", or "23 May & 9 October 2026" for a two-night gallery. */
export function galleryDateLabel(dates: string[]) {
  const years = new Set(dates.map((d) => d.slice(0, 4)));
  if (years.size === 1) {
    return dates.map((d, i) => fmt(d, i === dates.length - 1)).join(" & ");
  }
  return dates.map((d) => fmt(d, true)).join(" & ");
}
