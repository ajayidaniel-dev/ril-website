/**
 * Copy and options for `/partnership/sponsorship-form`.
 */

export const SPONSORSHIP_FORM = {
  pill: "Sponsorship",
  title: "Give to our programs. Fuel builders.",
  subtitle:
    "Your sponsorship goes directly into the programs that power the next generation of builders.",
  githubHref: "https://github.com/sponsors/Renaissance-Innovation-Labs",
  githubTitle: "Sponsor via GitHub Sponsors",
  githubSubtitle: "Recurring or one time · Secure",
  dividerLabel: "or fill in the form below",
  programPlaceholder: "Select a program",
  sponsorshipTypePlaceholder: "Select type",
  submitLabel: "Send Sponsorship Enquiry",
  footerNote:
    "Our partnerships team reviews all enquiries and will reach out within 3–5 business days to schedule a conversation.",
} as const;

export const SPONSORSHIP_PROGRAM_OPTIONS = [
  "Workshops",
  "Kids Code Club (KCC)",
  "Hackathons",
  "Innovation Space",
  "Robotics",
  "AI Lab",
  "Open: I'll let RIL decide where it's most needed",
] as const;

export const SPONSORSHIP_TYPE_OPTIONS = [
  "Monthly Recurring",
  "One-Time",
] as const;
