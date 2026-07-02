export type SkillCategory = "Languages" | "Frameworks" | "Data & Infra" | "Exploring";

export interface Skill {
  name: string;
  category: SkillCategory;
  proficiency: number;
  projectsUsed: number;
  icon?: string;
}

export const skills: Skill[] = [
  { name: "TypeScript", category: "Languages", proficiency: 88, projectsUsed: 5 },
  { name: "JavaScript", category: "Languages", proficiency: 90, projectsUsed: 6 },
  { name: "Python", category: "Languages", proficiency: 85, projectsUsed: 4 },
  { name: "Dart", category: "Languages", proficiency: 72, projectsUsed: 2 },

  { name: "React", category: "Frameworks", proficiency: 90, projectsUsed: 5 },
  { name: "Next.js", category: "Frameworks", proficiency: 85, projectsUsed: 4 },
  { name: "Node.js", category: "Frameworks", proficiency: 82, projectsUsed: 4 },
  { name: "NestJS", category: "Frameworks", proficiency: 80, projectsUsed: 2 },
  { name: "FastAPI", category: "Frameworks", proficiency: 82, projectsUsed: 3 },
  { name: "Flutter", category: "Frameworks", proficiency: 70, projectsUsed: 2 },
  { name: "Tailwind CSS", category: "Frameworks", proficiency: 90, projectsUsed: 5 },

  { name: "PostgreSQL", category: "Data & Infra", proficiency: 80, projectsUsed: 3 },
  { name: "MongoDB", category: "Data & Infra", proficiency: 82, projectsUsed: 4 },
  { name: "Kafka", category: "Data & Infra", proficiency: 68, projectsUsed: 1 },
  { name: "Redis", category: "Data & Infra", proficiency: 70, projectsUsed: 2 },
  { name: "Docker", category: "Data & Infra", proficiency: 75, projectsUsed: 3 },
  { name: "Prisma", category: "Data & Infra", proficiency: 78, projectsUsed: 2 },

  { name: "LLMs / RAG", category: "Exploring", proficiency: 75, projectsUsed: 2 },
  { name: "AWS Bedrock", category: "Exploring", proficiency: 55, projectsUsed: 1 },
  { name: "FAISS", category: "Exploring", proficiency: 65, projectsUsed: 1 },
];

export const skillCategories: SkillCategory[] = [
  "Languages",
  "Frameworks",
  "Data & Infra",
  "Exploring",
];
