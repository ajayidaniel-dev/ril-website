import type {
  PlaygroundProject,
  PlaygroundProjectSeed,
} from "@/types/playground-project";

/** Cards per page */
export const PLAYGROUND_PROJECT_PAGE_SIZE = 8;

export const PLAYGROUND_PROJECTS_SECTION = {
  sectionLabel: "Projects",
  title: "Built inside the lab.",
} as const;

export const PLAYGROUND_PROJECT_FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "education", label: "Education" },
  { id: "ai", label: "AI" },
  { id: "design", label: "Design" },
  { id: "ml", label: "ML" },
  { id: "open-source", label: "Open Source" },
  { id: "productivity", label: "Productivity" },
  { id: "gaming", label: "Gaming" },
  { id: "health", label: "Health" },
  { id: "widget", label: "Widget" },
  { id: "drop", label: "Drop" },
  { id: "component", label: "Component" },
] as const;

export type PlaygroundProjectFilterId =
  (typeof PLAYGROUND_PROJECT_FILTERS)[number]["id"];

export function finalizePlaygroundProject(
  seed: PlaygroundProjectSeed,
): PlaygroundProject {
  const {
    categoryLabel,
    date,
    overview,
    images,
    contributors,
    demoUrl,
    heroHeading,
    ...rest
  } = seed;
  const trimmedDemo =
    typeof demoUrl === "string" && demoUrl.trim() !== ""
      ? demoUrl.trim()
      : undefined;

  return {
    ...rest,
    categoryLabel: categoryLabel ?? seed.tags[0] ?? "General",
    date: date ?? "—",
    overview: overview ?? seed.description,
    images: images ?? [],
    contributors: contributors ?? [],
    demoUrl: trimmedDemo,
    heroHeading,
  };
}

const PLAYGROUND_PROJECT_SEEDS: PlaygroundProjectSeed[] = [
  {
    id: "pg-1",
    slug: "text2sql",
    title: "Text2SQL",
    description:
      "Text2SQL is a natural language to SQL system using Google Generative AI. It takes user queries, processes them, and converts them into SQL queries, then returns the results in a text table or visualization.",
    tags: ["AI", "Open Source"],
    categories: ["ai", "open-source"],
    categoryLabel: "AI",
    date: "November 2024",
    heroHeading: { prefix: "Think", accent: "Forward" },
    overview:
      "Text2SQL is a natural language to SQL system using Google Generative AI. It takes user queries, processes them, and converts them into SQL queries, then returns the results in a text table or visualization.",
    images: [
      "/assets/images/innovation/project1a.png",
      "/assets/images/innovation/project1b.png",
    ],
    contributors: [
      { name: "Victor Oshimua", role: "Machine Learning Developer" },
    ],
    demoUrl: "https://www.philanthrolab.co/",
  },
  {
    id: "pg-2",
    slug: "techprep",
    title: "TechPrep",
    description:
      "A tool for aspiring tech professionals to practice problems, get expert feedback, and prepare with mock interviews and past questions.",
    tags: ["Education"],
    categories: ["education"],
    categoryLabel: "Education",
    date: "November 2024",
    heroHeading: { prefix: "Think", accent: "Forward" },
    overview:
      "TechPrep is an interview prep app for aspiring tech professionals. It offers practice problems, expert feedback, mock interviews, and a vast past questions to help users master front-end, back-end, and product design skills.",
    images: [
      "/assets/images/innovation/project2.png",
    ],
    contributors: [
      { name: "Vanessa Nzurum", role: "Product Designer" },
    ],
    demoUrl: "https://techprep.ril.com",
  },
  {
    id: "pg-3",
    slug: "tech-roadmap",
    title: "Tech Roadmap",
    description:
      "An interactive tool for planning and mastering tech learning journeys with tailored roadmaps.",
    tags: ["Education"],
    categories: ["education"],
    categoryLabel: "Education",
    date: "November 2024",
    heroHeading: { prefix: "Think", accent: "Forward" },
    overview:
      "Techroadmap is a tool designed to assist tech enthusiasts in planning and mastering their learning journeys by providing a clear, interactive roadmap tailored to their chosen tech course or field of study.",
    images: [
      "/assets/images/innovation/project3a.png",
      "/assets/images/innovation/project3b.png",
    ],
    contributors: [
      { name: "Precious Osonwa", role: "Frontend Developer" },
    ],
    demoUrl: "https://www.philanthrolab.co/",
  },
  {
    id: "pg-4",
    slug: "technavigator-ai",
    title: "TechNavigator AI",
    description:
      "An AI tool that creates personalised learning paths for tech careers like frontend, backend, or DevOps, based on where you are and where you want to go.",
    tags: ["AI"],
    categories: ["ai"],
    categoryLabel: "AI",
    date: "November 2024",
    heroHeading: { prefix: "Think", accent: "Forward" },
    overview:"TechNavigator AI is a powerful tool that generates personalized learning paths for tech enthusiasts. Users can input their preferred tech stack like frontend, backend, or DevOps and receive a custom, step-by-step roadmap tailored to their career goals.",
    images: [
      "/assets/images/innovation/project4.png",
    ],
    contributors: [
      { name: "David Aroh", role: "Frontend Developer" },
    ],
    demoUrl: "https://www.philanthrolab.co/",
  },
  {
    id: "pg-5",
    slug: "skillify-hub",
    title: "Skillify Hub",
    description:
      "Customisable tech knowledge quizzes across stacks and difficulty levels, built for self-assessment and progressive skill development for engineers at every stage.",
    tags: ["Education"],
    categories: ["education"],
    categoryLabel: "Education",
    date: "November 2024",
    heroHeading: { prefix: "Think", accent: "Forward" },
    overview:"Skillifyhub is a tech interview quiz website that aims at letting individuals test their knowledge on different tech stacks. It provides questions based on the level of difficulty and number of questions chosen by the individual.",
    images: [
      "/assets/images/innovation/project5.png",
    ],
    contributors: [
      { name: "Faith Okoli", role: "Product Designer" },
    ],
    demoUrl: "https://www.philanthrolab.co/",
  },
  {
    id: "pg-6",
    slug: "art-loft",
    title: "Art Loft",
    description:
      "An interactive platform connecting artists with audiences showcasing work through a curated, and community-driven gallery experience. Design meets technology.",
    tags: ["Design"],
    categories: ["design"],
    categoryLabel: "Design",
    date: "November 2024",
    heroHeading: { prefix: "Think", accent: "Forward" },
    overview:"Art Loft is an online gallery where visitors can explore curated artworks, from traditional to digital, and participate in virtual exhibitions. It connects collectors with artists, offers options for purchasing or inquiring about art, and keeps users updated on events. With its interactive design, Art Loft makes art accessible to a global audience, serving as both an educational resource and a marketplace for art lovers.",
    images: [
      "/assets/images/innovation/project6.png",
    ],
    contributors: [
      { name: "Faith Okoli", role: "Product Designer" },
    ],
    demoUrl: "https://www.philanthrolab.co/",
  },
  {
    id: "pg-7",
    slug: "brush-art",
    title: "Brush Art",
    description:
      "A design bringing contemporary art to life connecting artists with audiences through powerful themes of identity, culture, and social justice. Visual storytelling at its core.",
    tags: ["Design"],
    categories: ["design"],
    categoryLabel: "Design",
    date: "November 2024",
    heroHeading: { prefix: "Think", accent: "Forward" },
    overview:"Brush-Art is a vibrant art gallery showcasing an eclectic collection of contemporary paintings, prints, and sculptures. Our mission is to provide a platform for emerging and established artists to share their unique perspectives, exploring themes of identity, culture, and social justice.",
    images: [
      "/assets/images/innovation/project7.png",
    ],
    contributors: [
      { name: "Precious Osonwa", role: "Frontend Developer" },
    ],
    demoUrl: "https://www.philanthrolab.co/",
  },
  {
    id: "pg-8",
    slug: "ai-handwriting-detection",
    title: "AI Handwriting Detection",
    description:
      "This is a tool that uses OCR and Hugging Face Transformers to extract and display handwritten text from uploaded images.",
    tags: ["ML"],
    categories: ["ml"],
    categoryLabel: "ML",
    date: "November 2024",
    heroHeading: { prefix: "Think", accent: "Forward" },
    overview:"This project uses Hugging Face Transformers with an OCR model to recognize handwritten text from an uploaded image. The process involves using a pre-trained model that can extract text from an image, where users can upload their images, and the system will output the recognized text.",
    images: [
      "/assets/images/innovation/project8a.png",
      "/assets/images/innovation/project8b.png",
    ],
    contributors: [
      { name: "Victor Oshimua", role: "Machine Learning Developer" },
    ],
    demoUrl: "https://www.philanthrolab.co/",
  },
  {
    id: "pg-9",
    slug: "ai-paraphraser",
    title: "AI Paraphraser",
    description:
      "AI technology to help you rephrase sentences and paragraphs.",
    tags: ["Productivity"],
    categories: ["productivity", "ai"],
    categoryLabel: "Productivity",
    date: "November 2024",
    heroHeading: { prefix: "Think", accent: "Forward" },
    overview:"The AI Paraphrasing Tool Web App is an easy-to-use online platform that uses smart AI technology to help you rephrase sentences and paragraphs. The tool aims to assist users in rephrasing text while maintaining original meaning and coherence. \n\nBy leveraging the capabilities of state-of-the-art language models, the web app offers a seamless and efficient solution for generating paraphrased content.",
    images: [
      "/assets/images/innovation/project9.png",
    ],
    contributors: [
      { name: "Inyang Johnson Inyang", role: "Frontend Developer" },
    ],
    demoUrl: "https://www.philanthrolab.co/",
  },
  {
    id: "pg-10",
    slug: "article-merger",
    title: "Article Merger",
    description:
      "Leverages the OpenAI API to process user-provided text of two different articles.",
    tags: ["Learning"],
    categories: ["education", "ai"],
    categoryLabel: "Education",
    date: "November 2024",
    heroHeading: { prefix: "Think", accent: "Forward" },
    overview:"The Article Merger project aimed to create a user-friendly web application utilizing the OpenAI API to process user-provided text/link from two different articles. Users were able to specify their desired outcomes or information through prompts.\n\nThe application fetched and analyzed the content of the articles and provided users with relevant information based on their input.",
    images: [
      "/assets/images/innovation/project10.png",
    ],
    contributors: [
      { name: "Inyang Johnson Inyang", role: "Frontend Developer" },  
      { name: "Obianuju Ofodu", role: "Backend Developer" },
      { name: "Emmanuel Tammy", role: "Frontend Developer" },
    ],
    demoUrl: "https://www.philanthrolab.co/",
  },
  {
    id: "pg-11",
    slug: "geolocation-validator-package",
    title: "Geolocation Validator Package",
    description:
      "Shows more details about any type of Pokemon using its name.",
    tags: ["Productivity"],
    categories: ["productivity"],
  },
  {
    id: "pg-12",
    slug: "grimoire",
    title: "Grimoire",
    description:
      "Interactive story game app where user choices drive the plot.",
    tags: ["Gaming"],
    categories: ["gaming"],
  },
  {
    id: "pg-13",
    slug: "symptom-checker",
    title: "Symptom Checker",
    description:
      "An AI-powered application that provides health-related assistance to users.",
    tags: ["Health"],
    categories: ["health", "ai"],
  },
  {
    id: "pg-14",
    slug: "findive",
    title: "FinDive",
    description:
      "An AI Powered web app for detailed financial statement analysis.",
    tags: ["Productivity"],
    categories: ["productivity", "ai"],
  },
  {
    id: "pg-15",
    slug: "ai-recommendation-system",
    title: "AI Recommendation System",
    description:
      "Smart app for discovering new interests based on your preferences.",
    tags: ["Learning"],
    categories: ["education", "ai"],
  },
  {
    id: "pg-16",
    slug: "enigma",
    title: "Enigma",
    description:
      "A web app design crafted to connect artists with enthusiasts and showcase inspiring art.",
    tags: ["Design"],
    categories: ["design"],
  },
  {
    id: "pg-17",
    slug: "jdgen-widget",
    title: "JDGEN Widget",
    description:
      "A tool which aids in generating accurate job descriptions based on user input.",
    tags: ["Widget"],
    categories: ["widget"],
  },
  {
    id: "pg-18",
    slug: "wordlift",
    title: "Wordlift",
    description:
      "An affirmation tool for effortless expression of love and appreciation.",
    tags: ["Drop"],
    categories: ["drop"],
  },
  {
    id: "pg-19",
    slug: "postnote",
    title: "Postnote",
    description:
      "A web app to help you connect through the exchange of personal notes.",
    tags: ["Drop"],
    categories: ["drop"],
  },
  {
    id: "pg-20",
    slug: "outyn",
    title: "OUTYN",
    description: "A web app for planning social outings and events.",
    tags: ["Drop"],
    categories: ["drop"],
  },
  {
    id: "pg-21",
    slug: "image-slider",
    title: "Image Slider",
    description: "Animated Gallery Slider",
    tags: ["Component"],
    categories: ["component"],
  },
  {
    id: "pg-22",
    slug: "gallery-slider",
    title: "Gallery Slider",
    description: "Animated Gallery Slider",
    tags: ["Component"],
    categories: ["component"],
  },
  {
    id: "pg-23",
    slug: "product-details",
    title: "Product Details",
    description: "A reusable component based product detail.",
    tags: ["Components"],
    categories: ["component"],
  },
];

export const PLAYGROUND_PROJECTS: PlaygroundProject[] =
  PLAYGROUND_PROJECT_SEEDS.map(finalizePlaygroundProject);

export function getPlaygroundProjectBySlug(
  slug: string,
): PlaygroundProject | undefined {
  return PLAYGROUND_PROJECTS.find((p) => p.slug === slug);
}

export function mergePlaygroundProjects(
  base: PlaygroundProject[],
  incoming: PlaygroundProject[],
): PlaygroundProject[] {
  const map = new Map<string, PlaygroundProject>();
  for (const p of base) {
    map.set(p.id, p);
  }
  for (const p of incoming) {
    map.set(p.id, p);
  }
  return [...map.values()];
}
