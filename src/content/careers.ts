/**
 * Open roles at Passion Events. Copy is from the client's hiring poster
 * (Corporate Business Development Intern, December 2026). The commission is
 * agreed per person, so no amount or percentage is published.
 */
export const internship = {
  slug: "corporate-business-development-intern",
  title: "Corporate Business Development Intern",
  posted: "2026-12-22",
  facts: [
    { label: "Duration", value: "2 months" },
    { label: "Work mode", value: "100% remote", note: "Work from anywhere" },
    { label: "Incentive", value: "Commission", note: "Agreed with you, per converted event" },
    { label: "Certificate", value: "Yes", note: "Internship completion certificate" },
  ],
  youWill: [
    "Identify and approach companies that could hold events with us.",
    "Connect with HR managers, business owners and decision-makers.",
    "Generate leads for corporate events.",
    "Build professional relationships.",
    "Help grow Passion Events' corporate network.",
  ],
  youGet: [
    "Commission for every event you bring in that goes ahead.",
    "An official internship completion certificate.",
    "Practical experience in business development.",
    "Professional networking opportunities.",
  ],
  whoCanApply: "College students and freshers with good communication skills and an interest in business development.",
  skills: [
    "Communication",
    "Business development",
    "Lead generation",
    "Sales and negotiation",
    "LinkedIn networking",
    "Client relationship management",
    "Email communication",
    "Research",
    "Time management",
  ],
  /** Yes / No questions every applicant answers. */
  screening: [
    "Are you comfortable approaching HR managers, business owners and corporate decision-makers?",
    "Do you have experience in sales, marketing, networking or business development?",
    "Are you comfortable reaching out to companies through LinkedIn, email and phone calls?",
    "Do you have any existing corporate or professional connections?",
    "Are you comfortable working on a commission-based structure?",
    "Can you dedicate enough time to this internship for two months?",
    "Are you confident communicating with corporate clients?",
    "Are you willing to work towards weekly lead-generation targets?",
  ],
  languages: ["English", "Telugu", "Hindi", "Tamil", "Kannada"],
  availability: ["Up to 10 hours a week", "10 to 20 hours a week", "20 to 30 hours a week", "More than 30 hours a week"],
} as const;
