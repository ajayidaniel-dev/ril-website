/**
 * Copy and structured content for `/contact`.
 */

export const CONTACT_HERO = {
  pill: "Get in Touch",
  titleLine1: "We'd love",
  titleLine2: "to hear from you.",
  subtitle:
    "Questions about our programs, partnerships, or lab space? Send us a message. We've got your back",
  ctaLabel: "Contact Us",
  ctaHref: "#contact-form",
} as const;

export const CONTACT_FORM_ASIDE = {
  pill: "Send a Message",
  title: "Tell us what's on your mind.",
  subtitle:
    "Fill out the form and our team will reach out to you in the shortest possible time.",
} as const;

export const CONTACT_FORM = {
  dividerLabel: "Fill in the form below",
  firstNamePlaceholder: "Your name",
  lastNamePlaceholder: "Your surname",
  emailPlaceholder: "Enter your email",
  subjectLabel: "Contact Subject",
  subjectPlaceholder: "What is this about?",
  messageLabel: "Anything Else You'd Like us to Know?",
  messagePlaceholder: "Tell us what you have in mind...",
  submitLabel: "Send Message",
} as const;

export const CONTACT_SUBJECT_OPTIONS = [
  "General Enquiry",
  "Memberships & Lab Access",
  "Programs & Workshops",
  "Partnerships & Sponsorships",
  "Press & Media",
  "Events",
  "Playground & Projects",
  "Other",
] as const;

export const CONTACT_FIND_US = {
  pill: "Find Us",
  title: "We're in the heart of Port Harcourt.",
  subtitle: "Feel free to stop by any time.",
} as const;

export const CONTACT_FIND_US_ITEMS = [
  {
    id: "address",
    title: "Office Address",
    body: "16B Adageorge Road, Opposite Father's House, Port Harcourt, Rivers State, Nigeria",
  },
  {
    id: "email",
    title: "Send a Mail",
    body: "contact@renaissancelabs.org",
    href: "mailto:contact@renaissancelabs.org",
  },
  {
    id: "phone",
    title: "Give us a Call",
    body: "(+234) 810 4261 331",
    href: "tel:+2348104261331",
  },
  {
    id: "hours",
    title: "Lab Hours",
    body: "Monday – Friday: 9AM – 5PM WAT",
  },
] as const;
