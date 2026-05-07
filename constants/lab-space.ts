/**
 * Copy and assets for `/build-with-us/lab-space`.
 * Swap for CMS / Strapi later if needed.
 */

export const LAB_SPACE_HERO = {
  pill: "The Lab Space",
  titleLines: ["Innovating the", "way people work."] as const,
  description:
    "A physical workspace built for building. A community of people working on things that matter.",
  ctaHref: "/about/lab",
  ctaLabel: "Join the Lab",
} as const;

export const LAB_SPACE_MISSION = {
  pill: "Mission",
  heading: "Our Mission",
  stepNumber: 1,
  stepTitle: "The Mission is simple",
  stepBody:
    "To ensure everyone can find space instantly to get their best work done.",
} as const;

export const LAB_SPACE_AMENITIES = {
  pill: "Amenities",
  title: "Amenities you get.",
  subtitle: "We have made it a perfect home away from home",
  items: [
    {
      title: "Uninterrupted Power Supply",
      description:
        "Never lose progress to a power cut. The lab runs on reliable backup power throughout operating hours.",
    },
    {
      title: "High internet Bandwidth",
      description:
        "Starlink-powered fast, stable internet for development, research, video calls, and heavy data work.",
    },
    {
      title: "Event spaces",
      description:
        "Dedicated areas for workshops, presentations, meetups, and collaborative sessions.",
    },
    {
      title: "Private Spaces",
      description:
        "Quiet, dedicated areas for focused work or private meetings. Available to private workspace members.",
    },
    {
      title: "Community Engagement",
      description:
        "Be part of a growing community of builders, designers, and technologists working alongside you every day.",
    },
    {
      title: "Relaxation Lounge",
      description:
        "A space to step back, recharge, and connect with others in the lab between work sessions.",
    },
  ],
} as const;

export const LAB_SPACE_WHY = {
  pill: "Why the Lab",
  title: "A space built for the work you're doing.",
  cards: [
    {
      title: "Networking Opportunities",
      description:
        "Expand your network by connecting with a diverse range of like-minded individuals who can spark new opportunities and collaborations.",
      image: "/assets/images/buildWithUs/image1.png",
    },
    {
      title: "Fast Internet network",
      description:
        "Starlink-powered high-bandwidth internet connection — reliable, fast, and built for people doing serious work.",
      image: "/assets/images/buildWithUs/image2.png",
    },
    {
      title: "Quiet and Serene Environment",
      description:
        "A calm, focused workspace away from distractions. Designed for deep work, collaborative sessions, and building things that matter.",
      image: "/assets/images/buildWithUs/image3.png",
    },
  ],
} as const;
