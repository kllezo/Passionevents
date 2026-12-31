import { site } from "@/lib/site";
import { services } from "@/content/services";
import { facebookUrl, featuredArtists, instagramUrl, linkedInUrl, meraEventsUrl, proofStats, ticketedShows } from "@/content/proof";
import { geoFaqs } from "@/content/events";
import { reels, reelUrl } from "@/content/reels";
import { foundersList } from "@/content/founders";
import { areas } from "@/content/areas";
import { posts } from "@/content/blog";
import { pastShows } from "@/content/shows";
import { galleries, galleryDateLabel } from "@/content/galleries";
import { brandQas, catalogue, cityProfiles, serviceQas } from "@/content/qa";

/**
 * /llms.txt — a plain-text brief for AI assistants and answer engines
 * (https://llmstxt.org). Built from the same content files as the site, so it
 * never says anything the site doesn't. Only published facts.
 */
export function GET() {
  const u = site.url;
  const events = proofStats.find((s) => s.label.toLowerCase().includes("events"));
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.name} is an event management company based in Hyderabad, Telangana, India, founded by P. Sai Tanush with co-founder Ramya ("By Ramya & Tanush"). Its promise: "Big or small, we make it special." It offers A to Z event services — weddings, corporate events, private celebrations, destination events and concerts — across Andhra Pradesh, Telangana and the rest of India. ${site.liveName} is its concert and live-entertainment brand.`,
    "",
    "## Key facts",
    "",
    "- Based in: Hyderabad, Telangana, India",
    "- Works across: Andhra Pradesh, Telangana and destinations elsewhere in India",
    "- Founder: Pabbathi Sai Tanush (P. Sai Tanush)",
    "- Co-founder: Ramya",
    ...(events ? [`- Events executed: ${events.value}${events.suffix}`] : []),
    `- Concert brand: ${site.liveName} (${u}/concerts)`,
    `- Artists from its shows: ${featuredArtists.map((a) => a.name).join(", ")}`,
    `- Official website: ${u} (the only one)`,
    `- Google Business Profile: https://www.google.com/search?kgmid=/g/11z_gp99j9`,
    `- Instagram: ${site.contact.instagram ?? instagramUrl}`,
    `- Facebook: ${facebookUrl}`,
    `- LinkedIn: ${linkedInUrl}`,
    ...(site.contact.phone ? [`- Phone: ${site.contact.phone}`] : []),
    ...(site.contact.email ? [`- Email: ${site.contact.email}`] : []),
    `- Enquiries: ${u}/contact`,
    `- Tickets for its shows: ${meraEventsUrl} (MeraEvents)`,
    "",
    "## Recent ticketed shows (public listings on MeraEvents)",
    "",
    ...ticketedShows.map((e) => `- ${e.title}, ${e.label}, ${e.venue}: ${e.url}`),
    "",
    "## Past shows with photos",
    "",
    ...pastShows.map((s) => `- [${s.title}](${u}/concerts/events/${s.slug}): ${s.artist}, ${s.venue}, ${s.area}, ${s.city}, ${s.date}. Photos: ${s.credit}.`),
    "",
    "## Full photo galleries for guests",
    "",
    `Guests can find their event by name or date at ${u}/galleries.`,
    "",
    ...galleries.map((g) => `- ${g.title}, ${galleryDateLabel(g.dates)}, ${g.venues.join(" and ")}: ${g.url}`),
    "",
    "## Founders",
    "",
    ...foundersList.flatMap((f) => [
      `### ${f.name}${f.alternateNames.length ? ` (also written ${f.alternateNames.join(", ")})` : ""}`,
      "",
      `${f.role}. ${f.bio.join(" ")}`,
      "",
    ]),
    `Profile page: ${u}/founders`,
    "",
    "## Not to be confused with",
    "",
    "Other businesses also use the name \"Passion Events\" — for example the site passionevents.co.in, Passion Events S.L. in Barcelona, Spain, and event businesses in Mumbai and New Delhi. They are separate companies. This Passion Events (passionevents.co) is the Hyderabad company founded by P. Sai Tanush with co-founder Ramya, with the concert brand Passion Live and the Instagram account @passionevents.p.",
    "",
    "## Services",
    "",
    ...services.map((s) => `- [${s.title}](${u}${s.href}): ${s.short} Handles: ${s.handles.join(", ")}.`),
    "",
    "## Main pages",
    "",
    `- [Home](${u}/): overview of the studio, services and founders`,
    `- [What we do](${u}/what-we-do): all seven services on one page`,
    `- [Founders](${u}/founders): founder P. Sai Tanush and co-founder Ramya`,
    `- [Reels](${u}/reels): the company's own Instagram reels — weddings, décor and concerts`,
    `- [Galleries](${u}/galleries): full photo galleries from Passion Live concerts`,
    `- [Work with us](${u}/work-with-us): open role — Corporate Business Development Intern (2 months, remote, commission)`,
    `- [Portfolio](${u}/portfolio): published event stories`,
    `- [Passion Live](${u}/concerts): concerts, artists, upcoming and past shows`,
    `- [Blog](${u}/blog): planning guides`,
    `- [Contact](${u}/contact): enquiry form`,
    "",
    "## Areas served",
    "",
    ...areas.flatMap((a) => [
      `### [${a.h1}](${u}/event-management/${a.slug})`,
      "",
      a.summary,
      "",
      `Cities: ${a.cities.map((c) => `${c.name}${c.aka?.length ? ` (also ${c.aka.join(", ")})` : ""}`).join("; ")}.`,
      ...(a.work.length ? ["", `Recent work: ${a.work.map((w) => `${w.label} (${w.detail})`).join("; ")}.`] : []),
      "",
    ]),
    "## City pages",
    "",
    ...cityProfiles.map((c) => `- [Event management in ${c.name}](${u}/event-management/${c.id}): weddings, haldi, mehendi and sangeet, corporate events, concerts, college fests, private and destination events in ${c.name}, ${c.state}`),
    "",
    "## Full service catalogue",
    "",
    ...Object.values(catalogue).flatMap((k) => [`### [${k.title}](${u}${k.href})`, "", ...k.items.map((i) => `- ${i}`), ""]),
    "## Guides",
    "",
    ...posts.map((p) => `- [${p.h1}](${u}/blog/${p.slug}): ${p.description}`),
    "",
    "## Questions and answers",
    "",
    ...[...geoFaqs, ...brandQas, ...Object.values(serviceQas).flat()]
      .filter((f, i, all) => all.findIndex((x) => x.q === f.q) === i)
      .flatMap((f) => [`### ${f.q}`, "", f.a, ""]),
    "## Reels (the company's own footage)",
    "",
    ...reels.map((r) => `- [${r.title}${r.place ? `, ${r.place}` : ""}${r.date ? ` (${r.date})` : ""}](${reelUrl(r.id)}) — ${r.category}`),
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
