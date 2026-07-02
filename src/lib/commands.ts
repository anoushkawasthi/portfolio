import type { LucideIcon } from "lucide-react";
import {
  Home,
  User,
  Briefcase,
  Gamepad2,
  Clock,
  Mail,
  Palette,
  FileDown,
  Copy,
  Terminal,
  Code2,
  Link,
} from "lucide-react";
import { siteConfig } from "@/data/config";
import { projects } from "@/data/projects";
import { themes, type ThemeName } from "@/data/themes";
import { scrollToSection } from "@/lib/utils";

export type CommandGroup = "Navigation" | "Projects" | "Themes" | "Actions";

export interface Command {
  id: string;
  label: string;
  description?: string;
  group: CommandGroup;
  keywords: string[];
  icon: LucideIcon;
  perform: () => void | Promise<void>;
  shortcut?: string;
}

export interface CommandPaletteHandlers {
  onOpenProject: (id: string) => void;
  onOpenTerminal?: () => void;
  onSetTheme: (name: ThemeName) => void;
}

const GROUP_ORDER: CommandGroup[] = [
  "Navigation",
  "Projects",
  "Themes",
  "Actions",
];

export function groupCommands(commands: Command[]): Map<CommandGroup, Command[]> {
  const map = new Map<CommandGroup, Command[]>();
  for (const g of GROUP_ORDER) map.set(g, []);
  for (const cmd of commands) {
    map.get(cmd.group)?.push(cmd);
  }
  return map;
}

export function buildCommands(handlers: CommandPaletteHandlers): Command[] {
  const { onOpenProject, onOpenTerminal, onSetTheme } = handlers;

  const sections = [
    { id: "hero", label: "Home", icon: Home, description: "Back to hero" },
    { id: "about", label: "About", icon: User, description: "About me" },
    { id: "projects", label: "Work", icon: Briefcase, description: "Project deep dive" },
    { id: "play", label: "Arcade", icon: Gamepad2, description: "Play a quick game" },
    { id: "experience", label: "Journey", icon: Clock, description: "Timeline" },
    { id: "contact", label: "Contact", icon: Mail, description: "Get in touch" },
  ];

  const navCommands: Command[] = sections.map((s) => ({
    id: `nav-${s.id}`,
    label: `Go to ${s.label}`,
    description: s.description,
    group: "Navigation",
    keywords: [s.label, s.id, "section", "navigate", "jump", s.description ?? ""],
    icon: s.icon,
    perform: () => scrollToSection(s.id),
  }));

  const projectCommands: Command[] = projects.map((p) => ({
    id: `project-${p.id}`,
    label: p.title,
    description: p.shortDescription,
    group: "Projects",
    keywords: [
      p.title,
      p.id,
      ...p.tags,
      ...p.techStack,
      p.shortDescription,
      "project",
      "open",
    ],
    icon: Code2,
    perform: () => {
      scrollToSection("projects");
      onOpenProject(p.id);
    },
  }));

  const themeCommands: Command[] = themes.map((t) => ({
    id: `theme-${t.name}`,
    label: `Theme: ${t.label}`,
    description: `Switch to ${t.label} theme`,
    group: "Themes",
    keywords: [t.name, t.label, "theme", "color", "appearance", "mode"],
    icon: Palette,
    perform: () => onSetTheme(t.name),
  }));

  const actionCommands: Command[] = [
    {
      id: "action-resume",
      label: "Download Resume",
      description: siteConfig.resumeUrl,
      group: "Actions",
      keywords: ["resume", "cv", "pdf", "download"],
      icon: FileDown,
      perform: () => {
        const a = document.createElement("a");
        a.href = siteConfig.resumeUrl;
        a.download = "resume.pdf";
        a.click();
      },
    },
    {
      id: "action-copy-email",
      label: "Copy Email",
      description: siteConfig.email,
      group: "Actions",
      keywords: ["email", "contact", "copy", "mail"],
      icon: Copy,
      perform: () => navigator.clipboard.writeText(siteConfig.email),
    },
    {
      id: "action-copy-github",
      label: "Copy GitHub URL",
      description: siteConfig.socials.github,
      group: "Actions",
      keywords: ["github", "copy", "link", "repo"],
      icon: Copy,
      perform: () => navigator.clipboard.writeText(siteConfig.socials.github),
    },
    {
      id: "action-copy-linkedin",
      label: "Copy LinkedIn URL",
      description: siteConfig.socials.linkedin,
      group: "Actions",
      keywords: ["linkedin", "copy", "link", "social"],
      icon: Link,
      perform: () => navigator.clipboard.writeText(siteConfig.socials.linkedin),
    },
    {
      id: "action-terminal",
      label: "Open Terminal",
      description: "Ctrl + M",
      group: "Actions",
      keywords: ["terminal", "cli", "console", "shell"],
      icon: Terminal,
      shortcut: "Ctrl+M",
      perform: () => onOpenTerminal?.(),
    },
  ];

  return [...navCommands, ...projectCommands, ...themeCommands, ...actionCommands];
}

export { GROUP_ORDER };
