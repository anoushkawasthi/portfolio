"use client";

import { useCallback, useState } from "react";
import { siteConfig } from "@/data/config";
import { projects } from "@/data/projects";
import { skills } from "@/data/skills";
import { themes, type ThemeName } from "@/data/themes";
import { useThemeContext } from "@/components/providers/ThemeProvider";
import { sections } from "@/lib/sections";
import { scrollToSection } from "@/lib/utils";
import type { Project } from "@/data/projects";

const COMMANDS = [
  "help",
  "whoami",
  "about",
  "ls",
  "projects",
  "cat",
  "open",
  "random",
  "skills",
  "neofetch",
  "status",
  "now",
  "facts",
  "contact",
  "copy",
  "goto",
  "resume",
  "clear",
  "theme",
  "socials",
  "exit",
  "close",
] as const;

export const TERMINAL_QUICK_COMMANDS = [
  "neofetch",
  "projects",
  "goto contact",
  "status",
  "random",
  "help",
] as const;

const GOTO_SECTIONS = sections
  .map((s) => s.id)
  .filter((id) => id !== "hero");

const NEOFETCH_LOGO = [
  "        .   *   .        ",
  "     *    \\  |  /    *    ",
  "       .   \\ | /   .      ",
  "  * --=====( ★ )=====-- * ",
  "       .   / | \\   .      ",
  "     *    /  |  \\    *    ",
  "        '   *   '        ",
];

function buildNeofetch(themeName: string): string {
  const years = new Date().getFullYear() - 2020;
  const info = [
    `${siteConfig.firstName.toLowerCase()}@portfolio`,
    "-----------------",
    "OS: Next.js 14 (App Router)",
    "Kernel: React 18.3",
    "Shell: terminal.tsx",
    "DE: Tailwind CSS + Framer Motion",
    `Uptime: ${years} years coding`,
    "Languages: TypeScript · Python · Dart",
    "Backend: Nest · FastAPI · Node",
    "Data: Postgres · Mongo · Kafka · Redis",
    `Theme: ${themeName}`,
    `Internships: ${siteConfig.internshipSeason}`,
  ];
  const width = 26;
  const rows = Math.max(NEOFETCH_LOGO.length, info.length);
  const lines: string[] = [];
  for (let i = 0; i < rows; i += 1) {
    const left = (NEOFETCH_LOGO[i] ?? "").padEnd(width);
    const right = info[i] ?? "";
    lines.push(`${left}  ${right}`.trimEnd());
  }
  return lines.join("\n");
}

function formatProjectList(): string {
  return projects
    .map((p) => `${p.id.padEnd(14)} ${p.title} (${p.year})`)
    .join("\n");
}

function formatProjectCard(project: Project): string {
  return [
    `${project.title} (${project.year})`,
    project.shortDescription,
    `Stack: ${project.techStack.join(" · ")}`,
    project.liveUrl ? `Live: ${project.liveUrl}` : "",
    project.githubUrl ? `Code: ${project.githubUrl}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export interface TerminalAction {
  label: string;
  command: string;
}

export interface TerminalOutput {
  type: "input" | "output" | "error" | "ascii" | "actions";
  content: string;
  actions?: TerminalAction[];
}

interface UseTerminalOptions {
  onOpenProject?: (id: string) => void;
  onClose?: () => void;
}

export function useTerminal({ onOpenProject, onClose }: UseTerminalOptions = {}) {
  const { setTheme, themeName } = useThemeContext();
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [outputs, setOutputs] = useState<TerminalOutput[]>([]);
  const [introDone, setIntroDone] = useState(false);

  const addOutput = useCallback(
    (
      content: string,
      type: TerminalOutput["type"] = "output",
      actions?: TerminalAction[]
    ) => {
      setOutputs((prev) => [...prev, { type, content, actions }]);
    },
    []
  );

  const executeCommand = useCallback(
    (raw: string) => {
      const input = raw.trim();
      if (!input) return;

      setOutputs((prev) => [...prev, { type: "input", content: input }]);
      setHistory((prev) => [...prev, input]);
      setHistoryIndex(-1);

      const [cmd, ...args] = input.toLowerCase().split(/\s+/);

      switch (cmd) {
        case "help":
          addOutput(
            [
              "Navigation",
              "  goto <section>   — scroll to a section",
              "  open <id>        — open a project",
              "  random           — pick a random project",
              "",
              "Explore",
              "  whoami · about · status · now · facts",
              "  ls / projects    — list projects",
              "  cat <id>         — project details",
              "  skills · neofetch · socials · contact",
              "",
              "Utility",
              "  copy email       — copy email to clipboard",
              "  theme <name>     — switch theme (or theme next)",
              "  resume · clear · exit",
              "",
              `Sections: ${GOTO_SECTIONS.join(", ")}`,
            ].join("\n"),
            "output",
            [
              { label: "neofetch", command: "neofetch" },
              { label: "projects", command: "projects" },
              { label: "goto contact", command: "goto contact" },
              { label: "random", command: "random" },
            ]
          );
          break;

        case "whoami":
          addOutput(
            [
              siteConfig.name,
              siteConfig.role,
              siteConfig.location,
              siteConfig.tagline,
              "",
              `Internships: ${siteConfig.internshipSeason}`,
            ].join("\n")
          );
          break;

        case "about":
          addOutput(`${siteConfig.name} — ${siteConfig.role}\n\n${siteConfig.bio}`);
          break;

        case "ls":
        case "projects":
          addOutput(`total ${projects.length}\n\n${formatProjectList()}`, "output", [
            ...projects.slice(0, 4).map((p) => ({
              label: `open ${p.id}`,
              command: `open ${p.id}`,
            })),
            { label: "random", command: "random" },
          ]);
          break;

        case "cat": {
          const id = args[0];
          if (!id) {
            addOutput("Usage: cat <project-id>", "error");
            break;
          }
          const project = projects.find((p) => p.id === id);
          if (!project) {
            addOutput(`Project not found: ${id}`, "error");
            break;
          }
          addOutput(formatProjectCard(project), "output", [
            { label: `open ${project.id}`, command: `open ${project.id}` },
            { label: "goto projects", command: "goto projects" },
          ]);
          break;
        }

        case "open": {
          const id = args[0];
          if (!id) {
            addOutput("Usage: open <project-id>", "error");
            break;
          }
          const project = projects.find((p) => p.id === id);
          if (!project) {
            addOutput(`Project not found: ${id}`, "error");
            break;
          }
          addOutput(`Opening ${project.title}...`);
          onOpenProject?.(id);
          scrollToSection("projects");
          break;
        }

        case "random": {
          const project = projects[Math.floor(Math.random() * projects.length)];
          addOutput(
            `🎲 ${project.title}\n${project.shortDescription}`,
            "output",
            [
              { label: `open ${project.id}`, command: `open ${project.id}` },
              { label: "another", command: "random" },
            ]
          );
          break;
        }

        case "skills":
          addOutput(
            skills.map((s) => `${s.name} (${s.proficiency}%) — ${s.category}`).join("\n")
          );
          break;

        case "neofetch":
          setOutputs((prev) => [
            ...prev,
            { type: "ascii", content: buildNeofetch(themeName) },
          ]);
          break;

        case "status":
          addOutput(
            [
              siteConfig.available ? "● Available" : "○ Not available",
              `Internship window: ${siteConfig.internshipSeason}`,
              siteConfig.availabilityText,
              "",
              "Interested? → goto contact",
            ].join("\n"),
            "output",
            [
              { label: "goto contact", command: "goto contact" },
              { label: "copy email", command: "copy email" },
            ]
          );
          break;

        case "now":
          addOutput(siteConfig.nowExploring.map((item) => `→ ${item}`).join("\n"));
          break;

        case "facts":
          addOutput(siteConfig.funFacts.map((fact) => `• ${fact}`).join("\n"));
          break;

        case "contact":
          addOutput(
            [
              `Email: ${siteConfig.email}`,
              `GitHub: ${siteConfig.socials.github}`,
              `LinkedIn: ${siteConfig.socials.linkedin}`,
              `Internships: ${siteConfig.internshipSeason}`,
            ].join("\n"),
            "output",
            [
              { label: "copy email", command: "copy email" },
              { label: "goto contact", command: "goto contact" },
            ]
          );
          break;

        case "copy": {
          const target = args.join(" ");
          if (target !== "email") {
            addOutput("Usage: copy email", "error");
            break;
          }
          navigator.clipboard
            .writeText(siteConfig.email)
            .then(() => addOutput(`Copied ${siteConfig.email} to clipboard ✓`))
            .catch(() => addOutput("Could not copy to clipboard.", "error"));
          break;
        }

        case "goto": {
          const section = args[0];
          if (!section || !GOTO_SECTIONS.includes(section)) {
            addOutput(
              `Unknown section. Try: ${GOTO_SECTIONS.join(", ")}`,
              "error"
            );
            break;
          }
          scrollToSection(section);
          addOutput(`Scrolling to ${section}...`);
          break;
        }

        case "resume":
          addOutput("Opening resume...");
          window.open(siteConfig.resumeUrl, "_blank");
          break;

        case "clear":
          setOutputs([]);
          break;

        case "theme": {
          const arg = args[0] as ThemeName | "next" | undefined;
          if (!arg) {
            addOutput(
              `Current: ${themeName}\nAvailable: ${themes.map((t) => t.name).join(", ")}`,
              "output",
              themes.map((t) => ({
                label: t.name,
                command: `theme ${t.name}`,
              }))
            );
            break;
          }
          if (arg === "next") {
            const idx = themes.findIndex((t) => t.name === themeName);
            const next = themes[(idx + 1) % themes.length];
            setTheme(next.name);
            addOutput(`Theme switched to: ${next.name}`);
            break;
          }
          if (!themes.find((t) => t.name === arg)) {
            addOutput(`Unknown theme: ${arg}`, "error");
            break;
          }
          setTheme(arg);
          addOutput(`Theme switched to: ${arg}`);
          break;
        }

        case "socials":
          addOutput(
            `GitHub: ${siteConfig.socials.github}\nLinkedIn: ${siteConfig.socials.linkedin}\nEmail: ${siteConfig.email}`,
            "output",
            [{ label: "copy email", command: "copy email" }]
          );
          break;

        case "exit":
        case "close":
          addOutput("Closing terminal...");
          onClose?.();
          break;

        default:
          addOutput(
            `Command not found: ${cmd}. Type 'help' for available commands.`,
            "error",
            [{ label: "help", command: "help" }]
          );
      }
    },
    [addOutput, onClose, onOpenProject, setTheme, themeName]
  );

  const navigateHistory = useCallback(
    (direction: "up" | "down"): string | null => {
      if (history.length === 0) return null;

      let newIndex = historyIndex;
      if (direction === "up") {
        newIndex = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      } else {
        newIndex = historyIndex === -1 ? -1 : Math.min(history.length - 1, historyIndex + 1);
        if (newIndex === history.length - 1 && historyIndex === history.length - 1) {
          newIndex = -1;
        }
      }

      setHistoryIndex(newIndex);
      return newIndex === -1 ? "" : history[newIndex];
    },
    [history, historyIndex]
  );

  const getCompletions = useCallback((input: string): string[] => {
    const trimmed = input.trim().toLowerCase();
    if (!trimmed) return [];

    const parts = trimmed.split(/\s+/);
    if (parts.length === 1) {
      return COMMANDS.filter((c) => c.startsWith(parts[0]));
    }
    if (parts[0] === "open" && parts.length === 2) {
      return projects
        .filter((p) => p.id.startsWith(parts[1]))
        .map((p) => `open ${p.id}`);
    }
    if (parts[0] === "cat" && parts.length === 2) {
      return projects
        .filter((p) => p.id.startsWith(parts[1]))
        .map((p) => `cat ${p.id}`);
    }
    if (parts[0] === "goto" && parts.length === 2) {
      return GOTO_SECTIONS.filter((s) => s.startsWith(parts[1])).map((s) => `goto ${s}`);
    }
    if (parts[0] === "theme" && parts.length === 2) {
      const themeCompletions = themes
        .filter((t) => t.name.startsWith(parts[1]))
        .map((t) => `theme ${t.name}`);
      if ("next".startsWith(parts[1])) themeCompletions.push("theme next");
      return themeCompletions;
    }
    if (parts[0] === "copy" && parts.length === 2 && "email".startsWith(parts[1])) {
      return ["copy email"];
    }
    return [];
  }, []);

  const getCompletionSuffix = useCallback(
    (input: string): string => {
      const completions = getCompletions(input);
      if (completions.length !== 1) return "";
      const completion = completions[0];
      if (completion.startsWith(input)) return completion.slice(input.length);
      if (completion.startsWith(input.toLowerCase())) {
        return completion.slice(input.length);
      }
      return "";
    },
    [getCompletions]
  );

  const runIntro = useCallback(() => {
    const intro = [
      `Hey — welcome to ${siteConfig.firstName}'s portfolio terminal.`,
      "Type a command or tap a shortcut below.",
      `I'm open for internships ${siteConfig.internshipSeason}.`,
    ].join("\n");

    setOutputs([
      {
        type: "output",
        content: intro,
        actions: TERMINAL_QUICK_COMMANDS.map((command) => ({
          label: command,
          command,
        })),
      },
    ]);
    setIntroDone(true);
  }, []);

  const showCompletions = useCallback(
    (input: string) => {
      const completions = getCompletions(input);
      if (completions.length > 1) {
        addOutput(`Suggestions:\n${completions.map((c) => `  ${c}`).join("\n")}`);
      }
    },
    [addOutput, getCompletions]
  );

  return {
    outputs,
    executeCommand,
    navigateHistory,
    getCompletions,
    getCompletionSuffix,
    showCompletions,
    runIntro,
    introDone,
    clearOutputs: () => setOutputs([]),
  };
}

export type { Project };
