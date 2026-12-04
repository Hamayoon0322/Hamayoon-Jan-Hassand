export const portfolioProfile = {
  name: "Hamayoon Jan Hassand",
  role: "Full-Stack Web Developer",
  location: "Kabul, Afghanistan",
  education: "B.Sc. Software Engineering, Kabul University",
  educationDates: "2023–2027 · expected",
  email: "hamayoonhassand2@gmail.com",
  summary:
    "I’m a Software Engineering student at Kabul University with a focus on full-stack web development and a growing interest in AI and machine learning. I enjoy turning ideas into thoughtful, useful software and learning how the pieces of a product fit together.",
  callToAction:
    "Open to software engineering opportunities, web development roles, and thoughtful technical collaborations.",
  portrait: "/images/portfolio/hamayoon-home.webp",
  aboutPortrait: "/images/portfolio/hamayoon-about.webp",
} as const;

export const publicLinks = [
  { label: "GitHub", href: "https://github.com/Hamayoon0322" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/hamayoon-jan-hassand-593b64308" },
  { label: "YouTube", href: "https://www.youtube.com/@HamayoonHassand" },
] as const;

export interface PortfolioProject {
  slug: string;
  name: string;
  kind: string;
  stage: string;
  summary: string;
  role: string;
  technologies: readonly string[];
  image?: string;
  imageAlt?: string;
  repository?: string;
  note?: string;
}

export const portfolioProjects: readonly PortfolioProject[] = [
  {
    slug: "applicatio",
    name: "APPLICATIO",
    kind: "Co-founded technology initiative",
    stage: "Packaged application · local-first",
    summary:
      "A corporate artifact and document workspace for organizing branded materials, reusable templates, and document workflows.",
    role:
      "Co-founder & CEO. Supplied project direction, corporate materials, requirements, design direction, and ongoing review.",
    technologies: ["React", "TypeScript", "Vite", "Tailwind CSS", "IndexedDB"],
    image: "/images/portfolio/applicatio-dashboard.webp",
    imageAlt: "APPLICATIO workspace dashboard showing its artifact catalogue and document tools",
    repository: "https://github.com/Hamayoon0322/Applicatio",
    note:
      "The supplied project notes describe a local-first application and identify synchronization, authentication, backup, and print-proofing limitations. Sample organizations and worked examples are fictional demo content.",
  },
  {
    slug: "area",
    name: "AREA",
    kind: "University final-year project",
    stage: "Requirements gathering & architecture",
    summary:
      "An academic project exploring how AI could support the review and improvement of software requirements, with human review kept in the loop.",
    role: "Final-year project team member; currently working on requirements and architecture.",
    technologies: ["AI-assisted requirements engineering", "Software architecture"],
    note:
      "AREA is in early planning. Features and technologies described in the proposal are proposed scope, not completed implementation. No public repository or demo is available yet.",
  },
  {
    slug: "omnifood",
    name: "Omnifood",
    kind: "Front-end course project",
    stage: "Completed course project",
    summary:
      "A responsive static front-end built as part of a web-development course, using semantic HTML, CSS layouts, and JavaScript interactions.",
    role: "Course project.",
    technologies: ["HTML", "CSS", "JavaScript", "Responsive design"],
    image: "/images/portfolio/omnifood-meals.webp",
    imageAlt: "Omnifood course-project page with sample meal cards and dietary filters",
    repository: "https://github.com/Hamayoon0322/Omni-Food",
    note:
      "This is a course/template project, not a real food business. Example prices, testimonials, ratings, recipe counts, and service claims shown in the template are illustrative demo content—not personal results or business metrics.",
  },
];

export const learningAreas = [
  {
    title: "Frontend",
    items: ["HTML & CSS", "JavaScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    title: "Backend & data",
    items: ["Python", "Django", "REST APIs", "MySQL", "PostgreSQL"],
  },
  {
    title: "Exploring",
    items: ["TypeScript", "AI & machine learning", "Flutter & Dart", "Software architecture"],
  },
] as const;

export const languages = [
  { name: "Pashto", level: "Native" },
  { name: "Dari", level: "Fluent" },
  { name: "English", level: "Upper-intermediate" },
] as const;
