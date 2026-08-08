export interface Skill {
  name: string;
  level: string; // e.g., "Expert", "Advanced", "Intermediate"
  experience: string; // e.g., "5+ years", "3 years"
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  iconName: string; // We'll map this to a Lucide icon in the component
  skills: Skill[];
}

export const skillsData: SkillCategory[] = [
  {
    id: "programming-languages",
    title: "Programming Languages",
    description: "Core languages used for robust backend systems and scripting.",
    iconName: "Code2",
    skills: [
      { name: "Java", level: "Advanced", experience: "2+ years" },
      { name: "JavaScript", level: "Advanced", experience: "2+ years" },
      { name: "Python (Basics)", level: "Familiar", experience: "<1 year" },
    ],
  },
  {
    id: "frontend-development",
    title: "Frontend Development",
    description: "Building responsive, accessible, and interactive user interfaces.",
    iconName: "Layout",
    skills: [
      { name: "React.js", level: "Advanced", experience: "2+ years" },
      { name: "Next.js", level: "Intermediate", experience: "1+ year" },
      { name: "Tailwind CSS", level: "Advanced", experience: "2+ years" },
      { name: "Bootstrap", level: "Advanced", experience: "2+ years" },
      { name: "HTML & CSS", level: "Expert", experience: "3+ years" },
    ],
  },
  {
    id: "backend-development",
    title: "Backend Development",
    description: "Architecting robust APIs, microservices, and server-side logic.",
    iconName: "Server",
    skills: [
      { name: "Spring Boot", level: "Advanced", experience: "2+ years" },
      { name: "REST APIs", level: "Advanced", experience: "2+ years" },
      { name: "Node.js (Basics)", level: "Intermediate", experience: "1 year" },
      { name: "Express.js (Basics)", level: "Intermediate", experience: "1 year" },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Designing efficient schemas and managing structured data.",
    iconName: "Database",
    skills: [
      { name: "MySQL", level: "Advanced", experience: "2+ years" },
    ],
  },
  {
    id: "developer-tools",
    title: "Developer Tools",
    description: "Optimizing development workflow and maintaining code quality.",
    iconName: "Wrench",
    skills: [
      { name: "Git & GitHub", level: "Advanced", experience: "3+ years" },
      { name: "VS Code", level: "Expert", experience: "3+ years" },
      { name: "Eclipse", level: "Advanced", experience: "2+ years" },
      { name: "Postman", level: "Advanced", experience: "2+ years" },
    ],
  },
  {
    id: "ai-machine-learning",
    title: "AI / Machine Learning",
    description: "Applying AI concepts and immersive technologies like AR.",
    iconName: "BrainCircuit",
    skills: [
      { name: "Python", level: "Familiar", experience: "1 year" },
      { name: "Three.js", level: "Familiar", experience: "<1 year" },
      { name: "AR Technology", level: "Familiar", experience: "<1 year" },
    ],
  },
  {
    id: "soft-skills",
    title: "Soft Skills",
    description: "Collaborating effectively and delivering value in Agile teams.",
    iconName: "Users",
    skills: [
      { name: "Agile Development", level: "Advanced", experience: "1+ year" },
      { name: "Team Collaboration", level: "Expert", experience: "3+ years" },
      { name: "Problem Solving", level: "Expert", experience: "3+ years" },
      { name: "Clean Architecture", level: "Advanced", experience: "2+ years" },
    ],
  },
];
