"use client";

import { useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { Check, MessageCircle } from "lucide-react";
import { internship } from "@/content/careers";
import { applicationWhatsappUrl, type Application } from "@/lib/application-whatsapp";
import { gsap } from "@/motion/gsap";

const label = "text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-stone";
const input =
  "mt-2 w-full border-0 border-b border-ink/20 bg-transparent px-0 py-3 text-lg text-ink placeholder:text-stone-light/70 transition-colors focus:border-rose-deep focus:outline-none focus:ring-0 aria-[invalid=true]:border-coral-deep";
const chip =
  "relative cursor-pointer select-none rounded-full border border-ink/15 px-4 py-2.5 text-sm text-ink/80 transition-colors hover:border-ink/40 has-[:checked]:border-ink has-[:checked]:bg-ink has-[:checked]:text-ivory has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2";

const s = (fd: FormData, k: string) => String(fd.get(k) ?? "").trim();
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const isUrl = (v: string) => /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(v);

/**
 * Internship application. Nothing is stored on our server: on submit the
 * answers become one WhatsApp message to the Passion Events team, and the
 * applicant presses Send in WhatsApp.
 */
export function ApplicationForm() {
  const uid = useId();
  const id = (k: string) => `${uid}-${k}`;
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState<{ url: string; name: string; opened: boolean; pdf: boolean } | null>(null);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const pdf = fd.get("resumeInChat") === "yes";
    const a: Application = {
      fullName: s(fd, "fullName"),
      email: s(fd, "email"),
      phone: s(fd, "phone"),
      city: s(fd, "city"),
      college: s(fd, "college"),
      course: s(fd, "course"),
      linkedin: s(fd, "linkedin"),
      resume: pdf ? "" : s(fd, "resume"),
      experience: s(fd, "experience"),
      salesExperience: s(fd, "salesExperience"),
      languages: [...fd.getAll("languages").map(String), s(fd, "otherLanguage")].filter(Boolean),
      availability: s(fd, "availability"),
      reason: s(fd, "reason"),
      answers: internship.screening.map((_, i) => s(fd, `q${i}`)),
    };

    const fe: Record<string, string> = {};
    if (a.fullName.length < 2) fe.fullName = "Please enter your full name.";
    if (!isEmail(a.email)) fe.email = "Please enter a valid email address.";
    if (a.phone.replace(/\D/g, "").length < 10) fe.phone = "Please enter a mobile number with at least 10 digits.";
    if (a.city.length < 2) fe.city = "Please enter your city and state.";
    if (a.college.length < 2) fe.college = "Please enter your college or university.";
    if (a.course.length < 2) fe.course = "Please enter your course and year.";
    if (!/linkedin\.com\//i.test(a.linkedin) || !isUrl(a.linkedin)) fe.linkedin = "Please paste the link to your LinkedIn profile.";
    if (!pdf && !isUrl(a.resume)) fe.resume = "Paste a link to your resume, or tick the box to send the PDF in WhatsApp.";
    if (a.languages.length === 0) fe.languages = "Choose at least one language.";
    if (!a.availability) fe.availability = "Choose your weekly availability.";
    internship.screening.forEach((_, i) => {
      if (!a.answers[i]) fe[`q${i}`] = "Please answer Yes or No.";
    });
    if (a.reason.length < 20) fe.reason = "Please tell us in a sentence or two why you're applying.";

    setErrors(fe);
    const first = Object.keys(fe)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first === "languages" ? "languages" : first}"]`)?.focus();
      return;
    }

    const url = applicationWhatsappUrl(a);
    if (!url) return;
    // Opened inside the tap itself, so browsers don't block it.
    const w = window.open(url, "_blank");
    if (w) w.opener = null;
    setDone({ url, name: a.fullName.split(" ")[0], opened: Boolean(w), pdf });
    requestAnimationFrame(() => {
      const el = doneRef.current;
      if (!el) return;
      el.focus();
      el.scrollIntoView({ block: "center" });
      gsap.from(el.children, { autoAlpha: 0, y: 24, stagger: 0.08, duration: 1, ease: "expo.out" });
    });
  }

  if (done) {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="rounded-[2rem] bg-cream p-10 text-ink outline-none md:p-16">
        <span className="grid size-16 place-items-center rounded-full bg-coral text-ivory">
          <Check className="size-7" />
        </span>
        <h3 className="mt-8 font-serif text-5xl font-light">Almost done{done.name ? `, ${done.name}` : ""}.</h3>
        <p className="mt-4 max-w-lg text-lg text-stone">
          {done.opened
            ? "WhatsApp has opened with your application written out. Press Send in WhatsApp to deliver it to the Passion Events team."
            : "Your application is written out as a WhatsApp message. Press the button, then press Send in WhatsApp."}
          {done.pdf && " Then attach your resume PDF in the same chat."}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-5">
          <a href={done.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-forest">
            <MessageCircle className="size-4" /> {done.opened ? "Open WhatsApp again" : "Send on WhatsApp"}
          </a>
          <button type="button" onClick={() => setDone(null)} className="text-sm font-semibold text-rose-deep underline underline-offset-4">
            Edit my answers
          </button>
        </div>
      </div>
    );
  }

  const err = (k: string) =>
    errors[k] && (
      <p id={`${id(k)}-err`} className="mt-2 text-sm text-coral-deep">
        {errors[k]}
      </p>
    );
  const aria = (k: string) => ({ id: id(k), name: k, "aria-invalid": Boolean(errors[k]) || undefined, "aria-describedby": errors[k] ? `${id(k)}-err` : undefined });
  const field = (k: string, text: string, control: ReactNode, span = "") => (
    <div className={span}>
      <label htmlFor={id(k)} className={label}>
        {text}
      </label>
      {control}
      {err(k)}
    </div>
  );
  const group = (no: string, title: string, children: ReactNode) => (
    <fieldset className="border-t border-ink/15 pt-8">
      <legend className="mb-8 flex items-baseline gap-4">
        <span className="font-serif text-lg italic text-rose">{no}</span>
        <span className="font-serif text-3xl text-ink">{title}</span>
      </legend>
      {children}
    </fieldset>
  );

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onChange={(e) => {
        // Clear a field's message as soon as its answer changes.
        const n = (e.target as unknown as HTMLInputElement).name;
        const k = n === "otherLanguage" ? "languages" : n === "resumeInChat" ? "resume" : n;
        if (errors[k])
          setErrors((prev) => {
            const next = { ...prev };
            delete next[k];
            return next;
          });
      }}
      noValidate className="space-y-14" aria-label="Internship application">
      {group(
        "01",
        "About you",
        <div className="grid gap-8 md:grid-cols-2">
          {field("fullName", "Full name *", <input {...aria("fullName")} type="text" autoComplete="name" className={input} placeholder="Your name" />, "md:col-span-2")}
          {field("email", "Email address *", <input {...aria("email")} type="email" autoComplete="email" className={input} placeholder="you@example.com" />)}
          {field("phone", "Mobile number *", <input {...aria("phone")} type="tel" autoComplete="tel" inputMode="tel" className={input} placeholder="+91" />)}
          {field("city", "Current city and state *", <input {...aria("city")} type="text" autoComplete="address-level2" className={input} placeholder="Hyderabad, Telangana" />, "md:col-span-2")}
        </div>
      )}

      {group(
        "02",
        "Your studies",
        <div className="grid gap-8 md:grid-cols-2">
          {field("college", "College / university *", <input {...aria("college")} type="text" className={input} placeholder="Name of your college" />)}
          {field("course", "Current course and year *", <input {...aria("course")} type="text" className={input} placeholder="e.g. BBA, 2nd year" />)}
        </div>
      )}

      {group(
        "03",
        "Your profile",
        <div className="grid gap-8 md:grid-cols-2">
          {field("linkedin", "LinkedIn profile link *", <input {...aria("linkedin")} type="url" inputMode="url" autoComplete="url" className={input} placeholder="linkedin.com/in/your-name" />)}
          <div>
            {field("resume", "Resume link (PDF) *", <input {...aria("resume")} type="url" inputMode="url" className={input} placeholder="Google Drive link to your resume" />)}
            <label className="mt-4 flex cursor-pointer items-start gap-3 text-sm text-stone">
              <input type="checkbox" name="resumeInChat" value="yes" className="mt-0.5 size-4 accent-[var(--color-rose-deep)]" />
              No link? I&apos;ll attach my resume PDF in the WhatsApp chat.
            </label>
          </div>
          {field("experience", "Previous internship / work experience", <textarea {...aria("experience")} rows={3} maxLength={600} className={`${input} resize-y`} placeholder="Optional" />)}
          {field("salesExperience", "Previous sales or marketing experience", <textarea {...aria("salesExperience")} rows={3} maxLength={600} className={`${input} resize-y`} placeholder="Optional" />)}
          <fieldset className="md:col-span-2" aria-describedby={errors.languages ? `${id("languages")}-err` : undefined}>
            <legend className={label}>Communication skills: languages you can speak with clients *</legend>
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              {internship.languages.map((l) => (
                <label key={l} className={chip}>
                  <input type="checkbox" name="languages" value={l} className="sr-only" />
                  {l}
                </label>
              ))}
              <input name="otherLanguage" type="text" aria-label="Other language" maxLength={40} placeholder="Other" className="h-11 w-36 rounded-full! border border-ink/15 bg-transparent px-4 text-sm text-ink outline-none! placeholder:text-stone focus:border-ink" />
            </div>
            {err("languages")}
          </fieldset>
          <fieldset className="md:col-span-2" aria-describedby={errors.availability ? `${id("availability")}-err` : undefined}>
            <legend className={label}>Weekly availability *</legend>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {internship.availability.map((a) => (
                <label key={a} className={chip}>
                  <input type="radio" name="availability" value={a} className="sr-only" />
                  {a}
                </label>
              ))}
            </div>
            {err("availability")}
          </fieldset>
        </div>
      )}

      {group(
        "04",
        "A few questions",
        <ol className="divide-y divide-ink/10">
          {internship.screening.map((q, i) => (
            <li key={q} className="py-5 first:pt-0">
              <fieldset aria-describedby={errors[`q${i}`] ? `${id(`q${i}`)}-err` : undefined} className="grid gap-4 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-10">
                <legend className="float-left flex gap-4 text-lg leading-snug text-ink">
                  <span className="font-serif italic text-rose">{i + 1}.</span>
                  {q} *
                </legend>
                <div className="clear-left flex gap-2.5 md:clear-none">
                  {["Yes", "No"].map((v) => (
                    <label key={v} className={`${chip} min-w-20 text-center`}>
                      <input type="radio" name={`q${i}`} value={v} className="sr-only" />
                      {v}
                    </label>
                  ))}
                </div>
              </fieldset>
              {err(`q${i}`)}
            </li>
          ))}
        </ol>
      )}

      {group(
        "05",
        "Why you",
        field("reason", "Why are you applying? *", <textarea {...aria("reason")} rows={5} maxLength={1000} className={`${input} resize-y`} placeholder="What interests you about this role, and what would you bring?" />)
      )}

      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p role="status" aria-live="polite" className="max-w-md text-sm text-stone">
          {Object.keys(errors).length > 0
            ? <span className="text-coral-deep">Please check the highlighted answers.</span>
            : "Submit opens WhatsApp with your application written out. Press Send there to deliver it."}
        </p>
        <button type="submit" className="inline-flex min-w-[220px] items-center justify-center gap-3 rounded-full bg-ink px-9 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-ivory transition-colors hover:bg-forest">
          <MessageCircle className="size-4" /> Submit on WhatsApp
        </button>
      </div>
    </form>
  );
}
