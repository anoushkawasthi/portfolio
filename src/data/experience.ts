export type ExperienceType = "education" | "work" | "project";

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  dateRange: string;
  /** Fractional year for ordering, e.g. 2025.5 = mid-2025 */
  startYear: number;
  endYear?: number | null;
  description: string;
  type: ExperienceType;
  /** Highlight as a current role on the timeline */
  current?: boolean;
}

export const experience: ExperienceItem[] = [
  {
    id: "edu-x",
    role: "Class X — 94.5%",
    organization: "ICSE",
    dateRange: "2020",
    startYear: 2020,
    endYear: 2020,
    description:
      "Completed secondary school with a strong foundation in sciences and mathematics.",
    type: "education",
  },
  {
    id: "edu-xii",
    role: "Class XII — 96.5%",
    organization: "ISC",
    dateRange: "2022",
    startYear: 2022,
    endYear: 2022,
    description:
      "Completed higher secondary with a focus on physics, chemistry, and mathematics.",
    type: "education",
  },
  {
    id: "edu-btech",
    role: "B.Tech Computer Engineering",
    organization: "Thapar Institute of Engineering & Technology (TIET), Patiala",
    dateRange: "2023 — Present",
    startYear: 2023,
    endYear: null,
    description:
      "CGPA 8.81. Coursework in data structures, algorithms, software engineering, and AI. Started exploring full-stack development and machine learning in the first year.",
    type: "education",
    current: true,
  },
  {
    id: "glyptika",
    role: "2D Animator & Product Manager",
    organization: "Glyptika Studios",
    dateRange: "Aug 2024 — Dec 2024",
    startYear: 2024.67,
    endYear: 2024.92,
    description:
      "Campus startup role spanning product planning, 2D animation, design, and coordination with developers and founders.",
    type: "work",
  },
  {
    id: "hackathon-ulster",
    role: "Innovation Award",
    organization: "Agentic AI Hackathon · Ulster University",
    dateRange: "Oct 2025",
    startYear: 2025.83,
    endYear: 2025.83,
    description:
      "Won the innovation award for an AI-driven solution built during the Agentic AI Hackathon.",
    type: "project",
  },
  {
    id: "edutube",
    role: "Development Project — EduTube",
    organization: "Thapar University · faculty mentor",
    dateRange: "Dec 2025 — Mar 2026",
    startYear: 2025.92,
    endYear: 2026.25,
    description:
      "Built educational technology features under faculty mentorship in a research-oriented development environment.",
    type: "project",
  },
  {
    id: "hackathon-samsung",
    role: "Winner — Web Agent Hackathon",
    organization: "Samsung PRISM · Team Aegis",
    dateRange: "Mar 2026",
    startYear: 2026.25,
    endYear: 2026.25,
    description:
      "Built Konta — a privacy-first Chrome extension with on-device embeddings and a personal knowledge graph — and won the Samsung PRISM Web Agent Hackathon.",
    type: "project",
  },
  {
    id: "bharatrohan",
    role: "SDE Intern",
    organization: "BharatRohan · Gurgaon",
    dateRange: "2026 — Present",
    startYear: 2026.33,
    endYear: null,
    description:
      "Software development intern at an agritech startup, working on production features and backend systems.",
    type: "work",
    current: true,
  },
];

export const sortedExperience = [...experience].sort((a, b) => a.startYear - b.startYear);
