import { enquiryWhatsappNumber } from "./enquiry-whatsapp";
import { internship } from "@/content/careers";

export type Application = {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  college: string;
  course: string;
  linkedin: string;
  resume: string; // a link, or empty when the PDF will be sent in the chat
  experience: string;
  salesExperience: string;
  languages: string[];
  availability: string;
  reason: string;
  answers: string[]; // "Yes" / "No", same order as internship.screening
};

/**
 * The application as one WhatsApp message, in the applicant's voice (they
 * press Send). WhatsApp shows *text* in bold.
 */
export function applicationMessage(a: Application) {
  const v = (s: string) => s.trim();
  const opt = (label: string, s: string) => [`${label}: ${v(s) || "None"}`];
  return [
    "Hi Passion Events team,",
    "",
    `I'd like to apply for the *${internship.title}* internship.`,
    "",
    "*About me*",
    `Name: ${v(a.fullName)}`,
    `Email: ${v(a.email)}`,
    `Mobile: ${v(a.phone)}`,
    `City and state: ${v(a.city)}`,
    "",
    "*Education*",
    `College / university: ${v(a.college)}`,
    `Course and year: ${v(a.course)}`,
    "",
    "*Profile*",
    `LinkedIn: ${v(a.linkedin)}`,
    `Resume: ${v(a.resume) || "I'll send the PDF in this chat."}`,
    ...opt("Previous internship / work experience", a.experience),
    ...opt("Previous sales or marketing experience", a.salesExperience),
    `Languages I can speak with clients: ${a.languages.join(", ")}`,
    `Weekly availability: ${a.availability}`,
    "",
    "*Screening questions*",
    ...internship.screening.map((q, i) => `${i + 1}. ${q} *${a.answers[i]}*`),
    "",
    "*Why I'm applying*",
    v(a.reason),
    "",
    "Thank you,",
    v(a.fullName),
    "",
    "(Sent from passionevents.co/work-with-us)",
  ].join("\n");
}

export function applicationWhatsappUrl(a: Application) {
  if (!enquiryWhatsappNumber) return null;
  return `https://wa.me/${enquiryWhatsappNumber}?text=${encodeURIComponent(applicationMessage(a))}`;
}
