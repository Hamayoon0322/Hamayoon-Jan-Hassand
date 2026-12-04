import type { ExpertiseArea } from "@/types/content";

export const expertiseAreas: ExpertiseArea[] = [
  {
    id: "software-engineering",
    title: "Software engineering",
    context: "Study and practice",
    description:
      "Learning the foundations of building software systems that are understandable, maintainable and useful.",
  },
  {
    id: "artificial-intelligence",
    title: "Artificial intelligence",
    context: "Area of interest",
    description:
      "Exploring how AI methods work, where they can help and what careful use asks of a designer and engineer.",
  },
  {
    id: "requirements-systems",
    title: "Requirements and systems",
    context: "Academic project context",
    description:
      "Making needs, constraints and relationships clearer before they become implementation decisions. AREA is the current academic project context.",
    relatedProjectSlugs: ["area"],
  },
];
