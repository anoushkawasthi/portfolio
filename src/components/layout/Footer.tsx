import { siteConfig } from "@/data/config";
import { Code2, Link, Mail } from "lucide-react";
import { TerminalShortcutHint } from "@/components/ui/TerminalShortcutHint";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      className="border-t py-8"
      style={{ borderColor: "var(--border-color)" }}
    >
      <div className="section-container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <div className="flex flex-col items-center gap-3 sm:items-start">
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            © {year} {siteConfig.name}. Built with Next.js.
          </p>
          <TerminalShortcutHint />
        </div>
        <div className="flex items-center gap-4">
          <a
            href={siteConfig.socials.github}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--text-accent)]"
            style={{ color: "var(--text-secondary)" }}
            aria-label="GitHub"
          >
            <Code2 className="h-5 w-5" />
          </a>
          <a
            href={siteConfig.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--text-accent)]"
            style={{ color: "var(--text-secondary)" }}
            aria-label="LinkedIn"
          >
            <Link className="h-5 w-5" />
          </a>
          <a
            href={siteConfig.socials.email}
            className="transition-colors hover:text-[var(--text-accent)]"
            style={{ color: "var(--text-secondary)" }}
            aria-label="Email"
          >
            <Mail className="h-5 w-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
