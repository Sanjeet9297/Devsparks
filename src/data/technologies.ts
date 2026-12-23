import { ProcessStep, WhyItem } from "@/types";

export const processData: ProcessStep[] = [
  {
    step: "01",
    phase: "DISCOVERY",
    title: "Discovery & Planning",
    description:
      "We understand your business goals, target users, core requirements, and project scope to build a clear roadmap.",
  },
  {
    step: "02",
    phase: "STRATEGY",
    title: "Research & Strategy",
    description:
      "We define the technical architecture, user flows, and feature priorities aligned with your budget and timeline.",
  },
  {
    step: "03",
    phase: "DESIGN",
    title: "UI/UX Design",
    description:
      "We craft clean, intuitive, and conversion-focused interfaces tailored for desktop, tablet, and mobile devices.",
  },
  {
    step: "04",
    phase: "ENGINEERING",
    title: "Development",
    description:
      "We build your frontend, backend, APIs, and integrations in structured milestones with regular progress updates.",
  },
  {
    step: "05",
    phase: "QUALITY",
    title: "Testing & Quality Assurance",
    description:
      "We test across browsers and devices for responsiveness, performance, security, and edge-case reliability.",
  },
  {
    step: "06",
    phase: "LAUNCH",
    title: "Deployment & Support",
    description:
      "We handle production deployment, monitoring setup, and ongoing technical support as your product grows.",
  },
];

export const whyDevSparksData: WhyItem[] = [
  {
    icon: "Target",
    title: "Business-Focused Solutions",
    description:
      "Every feature and interface is engineered around measurable business outcomes, usability, and lead conversion.",
  },
  {
    icon: "Cpu",
    title: "Modern Technology Stack",
    description:
      "We build with proven, modern frameworks like React, Next.js, Node.js, Laravel, and React Native.",
  },
  {
    icon: "Layers",
    title: "Scalable Architecture",
    description:
      "Systems designed to handle growing traffic, new features, and third-party integrations without costly rewrites.",
  },
  {
    icon: "Code2",
    title: "Clean and Maintainable Code",
    description:
      "Structured, type-safe, well-documented codebases that are easy for teams to maintain and extend long-term.",
  },
  {
    icon: "MessageSquare",
    title: "Transparent Communication",
    description:
      "Clear milestone tracking, honest timelines, and direct collaboration from initial discovery through launch.",
  },
  {
    icon: "LifeBuoy",
    title: "Ongoing Technical Support",
    description:
      "Reliable post-launch maintenance, security updates, performance tuning, and continuous improvements.",
  },
];

export interface TechnologyCategory {
  category: string;
  items: string[];
}

export const technologyCategories: TechnologyCategory[] = [
  {
    category: "Frontend",
    items: [
      "HTML",
      "CSS",
      "React.js",
      "Next.js",
      "JavaScript",
      "TypeScript",
      "Tailwind CSS",
    ],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "PHP", "Laravel", "Java", "Python", "AI / ML"],
  },
  {
    category: "Mobile",
    items: ["React Native", "Android", "iOS", "Flutter"],
  },
  {
    category: "Database",
    items: ["MongoDB", "MySQL", "PostgreSQL"],
  },
  {
    category: "Cloud & Tools",
    items: ["AWS", "Firebase", "Docker", "cPanel", "Git", "GitHub", "Selenium"],
  },
];

export const coreTechnologies = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "Laravel",
  "React Native",
  "MongoDB",
  "PostgreSQL",
  "AWS",
];
