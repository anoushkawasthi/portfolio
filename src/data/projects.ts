export interface Project {
  id: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  coverImage: string;
  images: string[];
  tags: string[];
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  embedUrl?: string;
  featured?: boolean;
  year: number;
  features?: string[];
  challenges?: string;
}

export const projects: Project[] = [
  {
    id: "konta",
    title: "Konta",
    shortDescription:
      "A privacy-first Chrome extension that transforms browsing history into a searchable personal knowledge base.",
    fullDescription:
      "Konta is a local-first browser intelligence system that converts browsing activity into an on-device knowledge graph. It generates semantic embeddings entirely on the user's device, enabling fast and private search across browsing history while preserving user privacy. The system links pages through semantic, temporal, and contextual relationships to provide richer retrieval. Built with Team Aegis for the Samsung PRISM Web Agent Hackathon.",
    coverImage: "/projects/konta.svg",
    images: ["/projects/konta.svg"],
    tags: ["AI", "Chrome Extension", "Productivity"],
    techStack: [
      "TypeScript",
      "React",
      "Plasmo",
      "Transformers.js",
      "IndexedDB",
      "Chrome Extension API",
    ],
    githubUrl: "https://github.com/aahil-khan/prism",
    linkedinUrl:
      "https://www.linkedin.com/posts/anoushka-awasthi-a87754247_samsungprism-hackathon-chromeextension-activity-7438619197510754304-VoY4",
    year: 2026,
    featured: true,
    features: [
      "Local-first architecture with no cloud dependency",
      "On-device semantic embeddings",
      "Knowledge graph connecting related pages",
      "Sessionization using context-boundary detection",
      "Fast semantic search over browsing history",
      "Privacy-preserving AI inference",
    ],
  },
  {
    id: "flowsync",
    title: "FlowSync",
    shortDescription:
      "AI-powered project memory system for coding agents and developers.",
    fullDescription:
      "FlowSync captures Git activity and AI agent interactions to build persistent project memory. It combines a VS Code extension, an MCP server, and a serverless AWS backend to enable branch-aware semantic search and Retrieval-Augmented Generation over development history.",
    coverImage: "/projects/flowsync.svg",
    images: ["/projects/flowsync.svg"],
    tags: ["AI", "Developer Tools", "Cloud"],
    techStack: [
      "Next.js",
      "TypeScript",
      "Python",
      "Amazon Bedrock",
      "AWS Lambda",
      "API Gateway",
      "DynamoDB",
      "S3",
      "MCP",
    ],
    githubUrl: "https://github.com/anoushkawasthi/flowsync",
    liveUrl: "https://flowsync.aahil-khan.tech/",
    linkedinUrl:
      "https://www.linkedin.com/posts/anoushka-awasthi-a87754247_aiforbharat-aiengineering-llm-activity-7443256213481590784-5Fqs",
    year: 2026,
    features: [
      "Persistent AI project memory",
      "VS Code Extension",
      "Branch-aware semantic retrieval",
      "Serverless AWS architecture",
      "Code diff understanding using LLMs",
      "Low-latency RAG pipeline",
    ],
  },
  {
    id: "gina",
    title: "GINA",
    shortDescription:
      "Conversational analytics platform that converts natural language into SQL queries.",
    fullDescription:
      "GINA enables users to query relational databases using natural language. It employs a multi-model NL-to-SQL pipeline, structured outputs, and streaming responses to deliver fast, grounded analytics while maintaining conversational context across multiple interactions.",
    coverImage: "/projects/gina.svg",
    images: ["/projects/gina.svg"],
    tags: ["AI", "Analytics", "Full Stack"],
    techStack: [
      "Next.js",
      "TypeScript",
      "Fastify",
      "PostgreSQL",
      "Supabase",
      "Server Sent Events",
    ],
    githubUrl: "https://github.com/VanshGupta18/Gina_cfp",
    liveUrl: "https://gina-cfp.vercel.app/",
    year: 2025,
    features: [
      "Natural Language to SQL generation",
      "Context-aware multi-turn conversations",
      "Streaming query responses",
      "Semantic schema correction",
      "Reliable structured outputs",
      "Failure-tolerant analytics pipeline",
    ],
  },
  {
    id: "serverkit",
    title: "ServerKit",
    shortDescription:
      "An object-oriented Python SDK and REPL for inspecting Linux servers through fluent, chainable APIs.",
    fullDescription:
      "ServerKit is a Python library that reimagines Linux server administration through object-oriented design principles. Instead of relying on shell pipelines, it models processes, memory, logs, services, and other host resources as typed collections with fluent filtering APIs. The project features a unified facade for local and remote hosts, a JSON-based workflow engine for reusable server checks, and an interactive REPL that maps commands directly to SDK operations.",
    coverImage: "/projects/serverkit.svg",
    images: ["/projects/serverkit.svg"],
    tags: ["Python", "Developer Tools", "CLI", "Open Source"],
    techStack: ["Python", "psutil", "Paramiko", "Rich", "Typer", "PyPI"],
    githubUrl: "https://github.com/Serverkit-OOP/Serverkit",
    liveUrl: "https://pypi.org/project/serverkit/",
    linkedinUrl:
      "https://www.linkedin.com/posts/anoushka-awasthi-a87754247_python-opensource-softwareengineering-activity-7472607886158843904-Wht0",
    year: 2026,
    features: [
      "Object-oriented API for Linux server inspection",
      "Fluent, chainable collections for processes, memory, logs, and services",
      "Unified local and remote server interface using the Facade pattern",
      "Versioned JSON workflow engine for reusable server health checks",
      "Interactive REPL that maps commands directly to SDK calls",
      "SSH support with API parity between local and remote hosts",
      "Published on PyPI — install with pip install \"serverkit[rich]\"",
    ],
  },
  {
    id: "distributed-url-shortener",
    title: "Distributed URL Shortener",
    shortDescription:
      "A horizontally scalable URL shortening service built with Snowflake IDs and ZooKeeper for collision-free distributed ID generation.",
    fullDescription:
      "This project explores the system design challenges behind building a distributed URL shortener. Instead of relying on database counters or random UUIDs, it uses Snowflake-style IDs to generate globally unique, time-sortable identifiers without introducing a central bottleneck. Apache ZooKeeper acts as the coordination layer, assigning unique worker IDs to each server instance using ephemeral sequential nodes, enabling safe horizontal scaling.",
    coverImage: "/projects/url-shortener.svg",
    images: ["/projects/url-shortener.svg"],
    tags: ["System Design", "Distributed Systems", "Backend", "Scalability"],
    techStack: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Apache ZooKeeper",
      "Snowflake ID",
      "Docker",
    ],
    githubUrl: "https://github.com/anoushkawasthi/url_shortner",
    linkedinUrl: "https://lnkd.in/p/db98czS6",
    year: 2026,
    features: [
      "Collision-free distributed ID generation using Snowflake IDs",
      "Automatic worker ID assignment through ZooKeeper coordination",
      "Time-sortable identifiers without database-backed counters",
      "Click analytics for shortened URLs",
      "Health check endpoints for service monitoring",
      "Graceful shutdown to prevent interrupted requests",
      "Fallback local worker mode when ZooKeeper is unavailable",
    ],
  },
  {
    id: "skillmap",
    title: "SkillMap",
    shortDescription:
      "A backend-driven platform that generates personalized coding roadmaps and problem recommendations from users' coding activity.",
    fullDescription:
      "SkillMap is a backend-first learning platform designed to help developers improve their problem-solving skills through personalized recommendations. By analyzing a user's recent coding activity and submission history, the platform suggests relevant coding problems and generates tailored learning paths. Built with a modular architecture integrating LeetCode APIs and scalable REST endpoints.",
    coverImage: "/projects/skillmap.svg",
    images: ["/projects/skillmap.svg"],
    tags: ["Backend", "Education", "Developer Tools", "API"],
    techStack: ["Node.js", "Express.js", "MongoDB", "REST APIs", "JavaScript"],
    githubUrl: "https://github.com/aahil-khan/skillmap",
    liveUrl: "https://skillmap-five.vercel.app",
    year: 2025,
    features: [
      "Personalized coding problem recommendations",
      "Learning roadmap generation based on recent coding activity",
      "LeetCode integration for submission analysis",
      "Modular backend architecture for scalability and maintainability",
      "RESTful APIs for frontend and third-party integrations",
      "Efficient data processing pipeline for recommendation generation",
    ],
  },
  {
    id: "edutube-shorts",
    title: "EduTube Shorts",
    shortDescription:
      "Educational technology platform for short-form learning content, built as a faculty-mentored development project.",
    fullDescription:
      "EduTube Shorts was a development project at Thapar University under faculty mentorship, focused on building features for short-form educational content delivery. The work sat in a research-oriented environment — prototyping edtech flows, iterating on UX for learners, and shipping functional pieces of a larger educational platform.",
    coverImage: "/projects/edutube-shorts.svg",
    images: ["/projects/edutube-shorts.svg"],
    tags: ["Education", "Web", "EdTech"],
    techStack: ["Next.js", "TypeScript", "React", "Node.js"],
    year: 2026,
    features: [
      "Short-form educational content delivery",
      "Faculty-mentored research-oriented development",
      "Iterative UX for learner-focused flows",
      "Built as part of the EduTube platform at Thapar University",
    ],
  },
  {
    id: "chef-claude",
    title: "Chef Claude",
    shortDescription:
      "An AI-powered recipe generator that creates personalized meals from the ingredients you have.",
    fullDescription:
      "Chef Claude was my first React application and served as my introduction to modern frontend development and API integration. Users add the ingredients they have at home, and the app uses Google's Gemini model to generate complete, personalized recipes with cooking instructions, serving sizes, and preparation times.",
    coverImage: "/projects/chef-claude.svg",
    images: ["/projects/chef-claude.svg"],
    tags: ["React", "AI", "Frontend", "Web App"],
    techStack: [
      "React",
      "Vite",
      "JavaScript",
      "HTML",
      "CSS",
      "Google Gemini API",
    ],
    githubUrl: "https://github.com/anoushkawasthi/my-app",
    liveUrl: "https://my-app-two-tawny-87.vercel.app",
    year: 2024,
    features: [
      "Generate personalized recipes using Google Gemini",
      "Interactive ingredient management with add and remove functionality",
      "AI-generated recipes with quantities, servings, and cooking time",
      "Step-by-step cooking instructions for every recipe",
      "Responsive React interface with reusable components",
      "Secure API key management using environment variables",
    ],
  },
];

export const projectFilters = [
  "All",
  "AI",
  "Developer Tools",
  "Backend",
  "Open Source",
] as const;
export type ProjectFilter = (typeof projectFilters)[number];
