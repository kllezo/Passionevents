import Link from "next/link";
import { getUpcomingLiveEvents, getPastLiveEvents, safeRead } from "@/lib/events";
import { liveDateParts } from "@/lib/event-format";
import { pastShows, pastShowAsEvent } from "@/content/shows";

/**
 * Bottom of every show page: who runs Passion Live and links to the other
 * shows, so each show page sits inside the concert section (not a dead end).
 * Facts only, the same ones stated on /concerts/about and /founders.
 */
export async function MoreShows({ current }: { current: string }) {
  const [upcoming, past] = await Promise.all([
    safeRead("more shows upcoming", () => getUpcomingLiveEvents(), []),
    safeRead("more shows past", () => getPastLiveEvents(), []),
  ]);
  const known = new Set([...upcoming, ...past].map((e) => e.slug));
  const shows = [...upcoming, ...past, ...pastShows.filter((s) => !known.has(s.slug)).map(pastShowAsEvent)].filter(
    (e, i, all) => e.slug !== current && all.findIndex((x) => x.slug === e.slug) === i
  );

  return (
    <section className="border-t border-white/10 bg-void py-16 md:py-20" aria-labelledby="more-shows-title">
      <div className="mx-auto grid max-w-[1700px] gap-12 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="font-grotesk text-[0.72rem] uppercase tracking-[0.4em] text-volt">About Passion Live</p>
          <p className="mt-6 font-grotesk text-lg leading-relaxed text-fog">
            Passion Live is the concert brand of{" "}
            <Link href="/" className="text-white underline decoration-volt underline-offset-4">
              Passion Events
            </Link>
            , the Hyderabad event management company founded by P. Sai Tanush with co-founder Ramya. For each show the team handles artist
            coordination, stage, sound and lighting, and the night on the ground.
          </p>
          <p className="mt-4 font-grotesk text-sm text-fog">
            <Link href="/concerts/about" className="text-white hover:text-volt">About Passion Live</Link>
            {" · "}
            <Link href="/blog/how-a-live-concert-is-produced" className="text-white hover:text-volt">How a live concert is produced</Link>
            {" · "}
            <Link href="/concerts/partners" className="text-white hover:text-volt">Partner on a show</Link>
          </p>
        </div>
        {shows.length > 0 && (
          <div className="lg:col-span-6 lg:col-start-7">
            <h2 id="more-shows-title" className="font-display text-3xl uppercase text-white md:text-5xl">
              More shows
            </h2>
            <ul className="mt-6 border-t border-white/10">
              {shows.map((e) => {
                const d = liveDateParts(e.startsAt);
                return (
                  <li key={e.slug} className="border-b border-white/10">
                    <Link href={`/concerts/events/${e.slug}`} className="group flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                      <span className="font-grotesk text-lg text-white transition-colors group-hover:text-volt">{e.title}</span>
                      <span className="font-grotesk text-xs uppercase tracking-[0.25em] text-white/50">
                        {[e.city, d ? `${d.day} ${d.month} ${d.year}` : null].filter(Boolean).join(" · ")}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
