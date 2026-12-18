"use client";

import { useRef } from "react";
import { ArrowUpRight, CalendarDays, MapPin } from "lucide-react";
import { galleries, galleryDateLabel, type Gallery } from "@/content/galleries";
import { Pic } from "@/components/shared/Pic";
import { ImageReveal } from "@/motion/primitives";
import { gsap, useGSAP, media, whenVisible } from "@/motion/gsap";

/**
 * Alternating gallery rows: photo left / details right, then mirrored.
 * The whole row is one link to the gallery (opens in a new tab).
 */
export function GalleryList() {
  return (
    <ol className="space-y-24 md:space-y-32 lg:space-y-40">
      {galleries.map((g, i) => (
        <GalleryRow key={g.slug} g={g} i={i} />
      ))}
    </ol>
  );
}

function GalleryRow({ g, i }: { g: Gallery; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const flip = i % 2 === 1;
  const n = String(i + 1).padStart(2, "0");
  const date = galleryDateLabel(g.dates);

  // Details rise in one after another when the row scrolls into view.
  useGSAP(
    () => {
      const el = ref.current!;
      const mm = gsap.matchMedia();
      mm.add(media.ok, () => {
        const tl = gsap.timeline({ paused: true });
        tl.fromTo(el.querySelectorAll("[data-rise]"), { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.09, ease: "expo.out" }, 0.25)
          .fromTo(el.querySelectorAll("[data-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 1.3, stagger: 0.1, ease: "power3.inOut" }, 0.35)
          .fromTo(el.querySelector("[data-frame]"), { autoAlpha: 0, x: flip ? -28 : 28, y: 28 }, { autoAlpha: 1, x: 0, y: 0, duration: 1.6, ease: "expo.out" }, 0.5);
        return whenVisible(el, () => tl.play());
      });
    },
    { scope: ref }
  );

  return (
    <li ref={ref}>
      <a
        href={g.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${g.title}, ${date}, ${g.venues.join(" and ")}. Open the photo gallery on ${g.host} (opens in a new tab)`}
        className="group grid items-center gap-y-9 rounded-[2rem] outline-none focus-visible:ring-2 focus-visible:ring-rose-deep focus-visible:ring-offset-8 focus-visible:ring-offset-ivory lg:grid-cols-12 lg:gap-x-16"
      >
        {/* Photo */}
        <div className={`relative lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
          <span
            data-frame=""
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 hidden rounded-[2rem] border border-rose/35 transition-transform duration-[1.2s] ease-[var(--ease-silk)] md:block ${
              flip
                ? "-translate-x-4 translate-y-4 group-hover:-translate-x-6 group-hover:translate-y-6"
                : "translate-x-4 translate-y-4 group-hover:translate-x-6 group-hover:translate-y-6"
            }`}
          />
          <div className="relative overflow-hidden rounded-[2rem] shadow-[0_40px_80px_-40px_rgb(94_52_64/0.45)] transition-[transform,box-shadow] duration-[1.2s] ease-[var(--ease-silk)] [transform:translateZ(0)] group-hover:-translate-y-1.5 group-hover:shadow-[0_50px_100px_-40px_rgb(94_52_64/0.6)]">
            <ImageReveal shape="up" className="aspect-[4/3] w-full bg-graphite md:aspect-[16/11]">
              <Pic
                image={g.cover}
                tone="dark"
                sizes="(max-width: 1024px) 92vw, 56vw"
                priority={i === 0}
                className="transition-transform duration-[1.8s] ease-[var(--ease-silk)] group-hover:scale-[1.06]"
              />
            </ImageReveal>
            {/* Soft shade so the chips stay readable on bright stage light. */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/0 to-ink/25 opacity-70 transition-opacity duration-700 group-hover:opacity-100" />
            <span className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between md:inset-x-6 md:top-6">
              <span className="rounded-full border border-white/25 bg-ink/35 px-3.5 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-ivory backdrop-blur-md">
                {g.host}
              </span>
              <span
                aria-hidden="true"
                className="grid size-12 place-items-center rounded-full bg-ivory text-ink shadow-lg transition-[transform,background-color,color] duration-700 ease-[var(--ease-silk)] group-hover:scale-110 group-hover:bg-rose-deep group-hover:text-ivory md:size-14"
              >
                <ArrowUpRight className="size-5 transition-transform duration-700 ease-[var(--ease-silk)] group-hover:rotate-45 md:size-6" />
              </span>
            </span>
          </div>
        </div>

        {/* Details: event name, date, venue */}
        <div className={`lg:col-span-5 ${flip ? "lg:order-1 lg:pl-4" : "lg:pr-4"}`}>
          <p data-rise="" className="flex items-baseline gap-4">
            <span className="font-serif text-5xl font-light italic leading-none text-rose md:text-6xl">{n}</span>
            <span className="eyebrow text-rose-deep">Photo gallery</span>
          </p>
          <h2
            data-rise=""
            className="mt-6 font-serif text-[clamp(2.2rem,4.2vw,3.9rem)] font-light leading-[1.02] tracking-[-0.02em] text-ink transition-colors duration-500 group-hover:text-rose-deep"
          >
            {g.title}
          </h2>

          <dl className="mt-9 text-ink">
            <div data-rise="" className="relative flex items-start gap-4 py-4">
              <span data-rule="" aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-rose/30" />
              <dt className="sr-only">Date</dt>
              <CalendarDays aria-hidden="true" className="mt-0.5 size-[1.15rem] shrink-0 text-rose-deep" />
              <dd className="text-base leading-snug md:text-lg">
                {g.dates.length === 1 ? <time dateTime={g.dates[0]}>{date}</time> : date}
              </dd>
            </div>
            <div data-rise="" className="relative flex items-start gap-4 py-4">
              <span data-rule="" aria-hidden="true" className="absolute inset-x-0 top-0 h-px origin-left bg-rose/30" />
              <dt className="sr-only">Venue</dt>
              <MapPin aria-hidden="true" className="mt-0.5 size-[1.15rem] shrink-0 text-rose-deep" />
              <dd className="text-base leading-snug md:text-lg">
                {g.venues.map((v, k) => (
                  <span key={v} className="block">
                    {v}
                    {g.venues.length > 1 && <span className="text-stone"> · {formatShort(g.dates[k])}</span>}
                  </span>
                ))}
              </dd>
            </div>
            <span data-rule="" aria-hidden="true" className="block h-px origin-left bg-rose/30" />
          </dl>

          <div data-rise="" className="mt-9 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
            <span className="inline-flex items-center gap-3 rounded-full bg-ink py-3 pl-6 pr-3 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-colors duration-500 group-hover:bg-rose-deep">
              View the photos
              <span className="grid size-7 place-items-center rounded-full bg-gradient-to-br from-coral to-rose text-ink transition-transform duration-700 ease-[var(--ease-silk)] group-hover:rotate-45">
                <ArrowUpRight className="size-3.5" />
              </span>
            </span>
            {g.credit && <span className="text-xs text-stone">Photos: {g.credit}</span>}
          </div>
        </div>
      </a>
    </li>
  );
}

const formatShort = (iso: string) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "Asia/Kolkata" }).format(new Date(`${iso}T12:00:00+05:30`));
