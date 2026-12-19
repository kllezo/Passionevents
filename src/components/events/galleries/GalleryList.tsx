"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { ArrowUpRight, CalendarDays, MapPin, Search, X } from "lucide-react";
import { galleries, galleryDateLabel, type Gallery } from "@/content/galleries";
import { Pic } from "@/components/shared/Pic";
import { ImageReveal } from "@/motion/primitives";
import { gsap, ScrollTrigger, useGSAP, media, whenVisible } from "@/motion/gsap";
import { searchGalleries } from "@/lib/gallery-search";
import { site } from "@/lib/site";
import { useLenis } from "@/motion/SmoothScroll";

const allDates = [...new Set(galleries.flatMap((g) => g.dates))].sort().reverse();

/**
 * A search icon on a line, which opens into a name field with the event dates
 * below it, above alternating gallery cards: photo left / details right, then
 * mirrored. Each card is one link to the gallery (opens in a new tab).
 */
export function GalleryList() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [date, setDate] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const iconRef = useRef<HTMLButtonElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const active = text.trim() !== "" || date !== "";
  const found = active ? searchGalleries(galleries, text, date) : galleries;
  const count = found.length;

  // The page gets shorter or longer: scroll-driven effects below must re-measure.
  useEffect(() => {
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 620);
    return () => window.clearTimeout(t);
  }, [count, open]);

  const show = () => {
    // Focus has to happen inside the tap itself, or phones won't open the keyboard.
    flushSync(() => setOpen(true));
    inputRef.current?.focus();
  };

  const clear = () => {
    setText("");
    setDate("");
  };

  const close = () => {
    clear();
    flushSync(() => setOpen(false));
    iconRef.current?.focus();
  };

  return (
    <>
      <form
        role="search"
        aria-label="Find your event"
        onKeyDown={(e) => {
          if (e.key === "Escape" && open) close();
        }}
        onSubmit={(e) => {
          e.preventDefault();
          inputRef.current?.blur(); // closes the phone keyboard
          const el = resultsRef.current;
          if (!el) return;
          if (lenis) lenis.scrollTo(el, { offset: -110, duration: 1.1 });
          else window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 110);
        }}
        className="max-w-3xl"
      >
        <div className="group/search relative flex h-16 items-center">
          <button
            ref={iconRef}
            type="button"
            onClick={show}
            aria-label="Search events"
            aria-expanded={open}
            aria-controls="gallery-search-options"
            className={`flex h-full shrink-0 items-center rounded-sm text-ink transition-colors duration-300 hover:text-rose-deep ${open ? "w-12" : "w-40"}`}
          >
            <Search aria-hidden="true" strokeWidth={1.5} className="size-7" />
          </button>
          <div inert={!open} className={`flex h-full min-w-0 flex-1 items-center transition-opacity duration-500 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}>
            <input
              ref={inputRef}
              id="gallery-search"
              type="text"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              spellCheck={false}
              aria-label="Event name"
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                setDate("");
              }}
              placeholder="Event or artist name"
              className="h-full w-full min-w-0 bg-transparent font-serif text-2xl text-ink outline-none! placeholder:text-stone md:text-3xl"
            />
            <button type="button" onClick={close} aria-label="Close search" className="grid size-12 shrink-0 place-items-center rounded-full text-ink transition-colors hover:text-rose-deep">
              <X aria-hidden="true" strokeWidth={1.5} className="size-6" />
            </button>
          </div>
          <span
            aria-hidden="true"
            className={`absolute bottom-0 left-0 h-px bg-ink/50 transition-[width,background-color] duration-700 ease-[var(--ease-silk)] group-focus-within/search:bg-rose-deep motion-reduce:transition-none ${open ? "w-full" : "w-40"}`}
          />
        </div>

        <div
          id="gallery-search-options"
          inert={!open}
          className={`-mx-1 grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-silk)] motion-reduce:transition-none ${open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        >
          <div className="min-h-0 overflow-hidden">
            <div role="group" aria-labelledby="gallery-dates" className="px-1 pb-1 pt-6">
              <p id="gallery-dates" className="text-sm text-stone">
                Or choose the event date
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {allDates.map((d) => (
                  <button
                    key={d}
                    type="button"
                    aria-pressed={date === d}
                    onClick={() => {
                      setText("");
                      setDate(date === d ? "" : d);
                    }}
                    className={`min-h-11 rounded-full! border px-5 text-sm font-semibold transition-colors duration-300 ${
                      date === d ? "border-rose-deep bg-rose-deep text-ivory" : "border-rose/50 text-ink hover:border-rose-deep hover:text-rose-deep"
                    }`}
                  >
                    {formatShort(d, true)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        <p role="status" className={active && count > 0 ? "mt-5 text-sm text-stone" : "sr-only"}>
          {active ? (count === 0 ? "No matching gallery" : `${count} ${count === 1 ? "gallery" : "galleries"} found`) : ""}
        </p>
      </form>

      <div ref={resultsRef}>
      {count > 0 ? (
        <ol className="mt-12 space-y-10 md:mt-16 md:space-y-14 lg:space-y-20">
          {found.map((g, i) => (
            <GalleryRow key={g.slug} g={g} i={i} n={galleries.indexOf(g) + 1} />
          ))}
        </ol>
      ) : (
        <NoMatch
            onClear={() => {
              clear();
              inputRef.current?.focus();
            }}
          />
      )}
      </div>
    </>
  );
}

function NoMatch({ onClear }: { onClear: () => void }) {
  const { phone } = site.contact;
  return (
    <div className="mt-16 max-w-2xl md:mt-24">
      <h2 className="font-serif text-4xl font-light leading-tight text-ink md:text-5xl">We couldn&apos;t find that event.</h2>
      <p className="mt-5 text-lg leading-relaxed text-stone">
        Try just the artist&apos;s name, or only the date. If your event isn&apos;t here, its photos may not be up yet. Ask us and we&apos;ll check.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button type="button" onClick={onClear} className="rounded-full bg-ink px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-ivory transition-colors hover:bg-rose-deep">
          Show all galleries
        </button>
        {phone && (
          <a href={`tel:${phone.replace(/\s/g, "")}`} className="rounded-full border border-ink/20 px-6 py-4 text-sm font-semibold text-ink transition-colors hover:border-rose-deep hover:text-rose-deep">
            Call {phone}
          </a>
        )}
      </div>
    </div>
  );
}

function GalleryRow({ g, i, n: num }: { g: Gallery; i: number; n: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const flip = i % 2 === 1;
  const n = String(num).padStart(2, "0");
  const date = galleryDateLabel(g.dates);

  // Details rise in one after another when the row scrolls into view.
  useGSAP(
    () => {
      const el = ref.current!;
      const mm = gsap.matchMedia();
      mm.add(media.ok, () => {
        const tl = gsap.timeline({ paused: true });
        tl.fromTo(el.querySelectorAll("[data-rise]"), { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 1.2, stagger: 0.09, ease: "expo.out" }, 0.25)
          .fromTo(el.querySelectorAll("[data-rule]"), { scaleX: 0 }, { scaleX: 1, duration: 1.3, stagger: 0.1, ease: "power3.inOut" }, 0.35);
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
        className="group grid items-center rounded-[2rem]! border border-rose/60 bg-paper p-3 shadow-[0_30px_70px_-45px_rgb(94_52_64/0.5)] outline-none transition-[border-color,box-shadow] duration-700 ease-[var(--ease-silk)] hover:border-rose-deep hover:shadow-[0_40px_90px_-40px_rgb(94_52_64/0.6)] focus-visible:ring-2 focus-visible:ring-rose-deep focus-visible:ring-offset-4 focus-visible:ring-offset-ivory md:p-4 lg:grid-cols-12"
      >
        {/* Photo */}
        <div className={`relative lg:col-span-7 ${flip ? "lg:order-2" : ""}`}>
          <div className="relative overflow-hidden rounded-[1.25rem] [transform:translateZ(0)]">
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
        <div className={`px-3 pb-5 pt-8 md:px-6 md:pb-7 lg:col-span-5 lg:px-10 lg:py-8 xl:px-14 ${flip ? "lg:order-1" : ""}`}>
          <p data-rise="" className="flex items-baseline gap-4">
            <span className="font-serif text-5xl font-light italic leading-none text-rose md:text-6xl">{n}</span>
            <span className="eyebrow text-rose-deep">Photo gallery</span>
          </p>
          <h2
            data-rise=""
            className="mt-6 font-serif text-[clamp(2.2rem,3.7vw,3.9rem)] font-light leading-[1.02] tracking-[-0.02em] text-ink transition-colors duration-500 group-hover:text-rose-deep"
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

const formatShort = (iso: string, withYear = false) =>
  new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", ...(withYear ? { year: "numeric" } : {}), timeZone: "Asia/Kolkata" }).format(new Date(`${iso}T12:00:00+05:30`));
