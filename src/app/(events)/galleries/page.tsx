import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { galleries, galleryDateLabel } from "@/content/galleries";
import { JsonLd } from "@/components/shared/JsonLd";
import { SectionLabel } from "@/components/events/SectionLabel";
import { EnquirySection } from "@/components/events/EnquirySection";
import { GalleryList } from "@/components/events/galleries/GalleryList";
import { RevealText } from "@/motion/RevealText";

export const metadata = pageMetadata({
  title: "Photo Galleries — Passion Live Concerts",
  description: "Full photo galleries from Passion Events concerts: Geetha Madhuri and Sameera Bharadwaj in Bengaluru, and Mohana Bhogaraju at Illuzion, Hyderabad.",
  path: "/galleries",
});

export default function GalleriesPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Galleries", path: "/galleries" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "Passion Events photo galleries",
            itemListElement: galleries.map((g, i) => ({
              "@type": "ListItem",
              position: i + 1,
              item: {
                "@type": "ImageGallery",
                name: `${g.title} — photo gallery`,
                description: `${g.title}, ${galleryDateLabel(g.dates)}, ${g.venues.join(" and ")}. Presented by Passion Events.`,
                url: g.url,
                image: `${site.url}${g.cover.src.replace(/\.webp$/, "-1200.webp")}`,
                ...(g.credit ? { creator: { "@type": "Organization", name: g.credit } } : {}),
              },
            })),
          },
        ]}
      />
      <section className="relative overflow-hidden bg-ivory pb-28 pt-36 md:pb-40 md:pt-44" aria-labelledby="galleries-title">
        <div className="pointer-events-none absolute -left-40 top-10 size-[640px] rounded-full bg-blush/30 blur-[140px]" />
        <div className="pointer-events-none absolute -right-48 top-[55%] size-[560px] rounded-full bg-blush/25 blur-[140px]" />
        <div className="relative mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionLabel index="01">Galleries · every frame</SectionLabel>
              <RevealText as="h1" id="galleries-title" className="mt-8 font-serif text-[clamp(3.1rem,7.2vw,8.2rem)] font-light leading-[0.88] tracking-[-0.03em] text-ink">
                The nights, <em className="text-rose-deep">in full.</em>
              </RevealText>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-stone lg:col-span-4 lg:justify-self-end">
              Complete photo sets from our concerts — the stage, the artists and the crowd. Find your event by name or date, then tap it to open every photo.
            </p>
          </div>
          <div className="mt-14 md:mt-20">
            <GalleryList />
          </div>
        </div>
      </section>
      <EnquirySection index="02" />
    </>
  );
}
