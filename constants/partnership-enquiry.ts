/**
 * Copy and options for `/partnership/partnership-enquiry`.
 */

export const PARTNERSHIP_ENQUIRY_FORM = {
  pill: "Partnership Enquiry",
  titleLine1: "Let's build",
  titleLine2: "something together.",
  subtitle:
    "Partner with RIL and open doors for the next generation of builders.",
  programPlaceholder: "Select a program",
  partnershipTypePlaceholder: "Select partnership type",
  commitmentPlaceholder: "Select type",
  submitLabel: "Send Partnership Enquiry",
  footerNote:
    "Our partnerships team reviews all enquiries and will reach out within 3–5 business days to schedule a conversation.",
  benefitsLabel: "Benefits You'd Expect From Partnering With RIL",
  benefitsPlaceholder:
    "e.g. talent access, brand visibility, speaking opportunities, co-branded events, social coverage...",
  noteLabel: "Anything else you'd like us to know?",
  notePlaceholder:
    "Any other context, requirements or questions for our team...",
} as const;

export const PARTNERSHIP_ENQUIRY_PROGRAM_OPTIONS = [
  "Workshops",
  "Kids Code Club (KCC)",
  "Hackathons",
  "Innovation Space",
  "Robotics",
  "AI Lab",
  "Open: Multiple/General",
] as const;

export const PARTNERSHIP_ENQUIRY_TYPE_OPTIONS = [
  "Co-sponsor / Fund a program or event",
  "Provide community benefits (credits, swags, tools, etc)",
  "Both: sponsorship + community benefits",
  "Other / Custom arrangement",
] as const;

export const PARTNERSHIP_ENQUIRY_COMMITMENT_OPTIONS = [
  "Monthly Recurring",
  "One-Time",
] as const;
