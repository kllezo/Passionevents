import { CalendarDays, Check, Laptop, Award, BadgeIndianRupee } from "lucide-react";
import { pageMetadata, breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";
import { internship } from "@/content/careers";
import { JsonLd } from "@/components/shared/JsonLd";
import { SectionLabel } from "@/components/events/SectionLabel";
import { ApplicationForm } from "@/components/events/careers/ApplicationForm";
import { RevealText } from "@/motion/RevealText";

export const metadata = pageMetadata({
  title: "Work With Us — Business Development Internship",
  description: "Join Passion Events as a Corporate Business Development Intern: 2 months, fully remote, commission on every event you bring in, and a certificate.",
  path: "/work-with-us",
});

const icons = [CalendarDays, Laptop, BadgeIndianRupee, Award];

export default function WorkWithUsPage() {
  const { email } = site.contact;
  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Work with us", path: "/work-with-us" },
          ]),
          {
            "@context": "https://schema.org",
            "@type": "JobPosting",
            title: internship.title,
            description: `<p>${internship.whoCanApply}</p><p>What you will do:</p><ul>${internship.youWill.map((x) => `<li>${x}</li>`).join("")}</ul><p>What you get:</p><ul>${internship.youGet.map((x) => `<li>${x}</li>`).join("")}</ul><p>Duration: 2 months. Fully remote. Incentive: commission per converted event.</p>`,
            datePosted: internship.posted,
            employmentType: "INTERN",
            jobLocationType: "TELECOMMUTE",
            applicantLocationRequirements: { "@type": "Country", name: "India" },
            hiringOrganization: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.name, sameAs: site.url },
            directApply: true,
            skills: internship.skills.join(", "),
            url: `${site.url}/work-with-us`,
          },
        ]}
      />
      <section className="relative overflow-hidden bg-ivory pb-24 pt-36 md:pb-32 md:pt-44" aria-labelledby="work-title">
        <div className="pointer-events-none absolute -left-40 top-10 size-[640px] rounded-full bg-blush/30 blur-[140px]" />
        <div className="relative mx-auto max-w-[1600px] px-5 md:px-10">
          <div className="grid items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <SectionLabel index="01">Work with us · we&apos;re hiring</SectionLabel>
              <RevealText as="h1" id="work-title" className="mt-8 font-serif text-[clamp(3.1rem,7.2vw,8.2rem)] font-light leading-[0.88] tracking-[-0.03em] text-ink">
                Build connections. <em className="text-rose-deep">Create opportunities.</em>
              </RevealText>
            </div>
            <div className="max-w-md lg:col-span-4 lg:justify-self-end">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-rose-deep">Open role</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-ink md:text-4xl">{internship.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-stone">Help companies find Passion Events for their corporate events, and earn on every event you bring in.</p>
            </div>
          </div>

          <dl className="mt-16 grid grid-cols-2 border-y border-rose/30 md:mt-20 lg:grid-cols-4">
            {internship.facts.map((f, i) => {
              const Icon = icons[i];
              return (
                <div key={f.label} className={`flex gap-4 py-7 pr-4 ${i % 2 ? "pl-4 md:pl-8" : ""} ${i > 0 ? "lg:border-l lg:border-rose/30 lg:pl-8" : ""} ${i % 2 ? "border-l border-rose/30" : ""} ${i < 2 ? "max-lg:border-b max-lg:border-rose/30" : ""}`}>
                  <Icon aria-hidden="true" strokeWidth={1.5} className="mt-1 size-6 shrink-0 text-rose-deep" />
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-stone">{f.label}</dt>
                    <dd className="mt-1 font-serif text-2xl text-ink md:text-3xl">{f.value}</dd>
                    {"note" in f && f.note && <dd className="mt-1 text-sm text-stone">{f.note}</dd>}
                  </div>
                </div>
              );
            })}
          </dl>

          <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-4">
              <h2 className="font-serif text-4xl text-ink">What you&apos;ll do</h2>
              <ul className="mt-6 space-y-3">
                {internship.youWill.map((x) => (
                  <li key={x} className="flex gap-3 text-lg leading-snug text-ink">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-coral-deep" /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-4">
              <h2 className="font-serif text-4xl text-ink">What you get</h2>
              <ul className="mt-6 space-y-3">
                {internship.youGet.map((x) => (
                  <li key={x} className="flex gap-3 text-lg leading-snug text-ink">
                    <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-coral-deep" /> {x}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-4">
              <h2 className="font-serif text-4xl text-ink">Who can apply</h2>
              <p className="mt-6 text-lg leading-relaxed text-ink">{internship.whoCanApply}</p>
              <p className="mt-8 text-sm font-semibold text-stone">Skills that help</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {internship.skills.map((x) => (
                  <li key={x} className="rounded-full border border-rose/40 px-3.5 py-1.5 text-sm text-ink">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id="apply" className="relative scroll-mt-28 bg-paper py-24 md:py-32" aria-labelledby="apply-title">
        <div className="mx-auto grid max-w-[1600px] gap-14 px-5 md:px-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-32">
              <SectionLabel index="02">Apply</SectionLabel>
              <h2 id="apply-title" className="mt-8 font-serif text-5xl font-light leading-[0.95] text-ink md:text-6xl">
                Apply in <em className="text-rose-deep">five minutes.</em>
              </h2>
              <p className="mt-6 max-w-sm text-lg leading-relaxed text-stone">
                Fill in the form and press Submit. WhatsApp opens with your application written out to our team. Press Send there and you&apos;re done.
              </p>
              {email && (
                <p className="mt-6 max-w-sm text-sm leading-relaxed text-stone">
                  You can also email your resume to{" "}
                  <a href={`mailto:${email}?subject=${encodeURIComponent(`Application: ${internship.title}`)}`} className="font-semibold text-ink underline underline-offset-4">
                    {email}
                  </a>
                  .
                </p>
              )}
            </div>
          </div>
          <div className="lg:col-span-8">
            <ApplicationForm />
          </div>
        </div>
      </section>
    </>
  );
}
