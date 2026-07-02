"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileDown, Search } from "lucide-react";
import { ThemePicker } from "@/components/ui/ThemePicker";
import { useCommandPalette } from "@/components/providers/CommandPaletteProvider";
import { siteConfig } from "@/data/config";
import { useScrolled } from "@/hooks/useTypingEffect";
import { useActiveSection } from "@/hooks/useActiveSection";
import { navSections } from "@/lib/sections";
import { cn, scrollToSection } from "@/lib/utils";

const navLinks = navSections.map((s) => ({ label: s.label, id: s.id }));

export function Navbar() {
  const scrolled = useScrolled(50);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { open: openPalette } = useCommandPalette();
  const activeSection = useActiveSection();

  const isMac =
    typeof navigator !== "undefined" &&
    /Mac|iPhone|iPad/.test(navigator.platform);

  const handleNav = (id: string) => {
    scrollToSection(id);
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={cn(
          "fixed left-0 right-0 top-0 z-50 transition-all duration-300",
          scrolled ? "glass-nav" : "bg-transparent"
        )}
      >
        <nav className="section-container flex h-16 items-center justify-between">
          <button
            type="button"
            onClick={() => handleNav("hero")}
            className="group flex items-center gap-1.5 font-display text-base font-semibold transition-colors hover:text-[var(--text-accent)]"
            style={{ color: "var(--text-primary)" }}
          >
            <span
              className="inline-block h-2.5 w-2.5 rounded-full transition-transform group-hover:scale-125 group-hover:rotate-45"
              style={{ background: "var(--text-accent)" }}
            />
            {siteConfig.name.split(" ")[0].toLowerCase()}
          </button>

          <div className="hidden items-center gap-7 md:flex">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className="relative text-sm transition-colors hover:text-[var(--text-accent)]"
                  style={{
                    color: isActive ? "var(--text-accent)" : "var(--text-secondary)",
                  }}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active"
                      className="absolute -bottom-1.5 left-0 right-0 mx-auto h-px"
                      style={{ background: "var(--text-accent)" }}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={openPalette}
              className="hidden items-center gap-2 rounded-lg border px-2.5 py-1.5 font-mono text-xs transition-colors hover:border-[var(--text-accent)] sm:flex"
              style={{
                borderColor: "var(--border-color)",
                color: "var(--text-secondary)",
              }}
              aria-label="Open command palette"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Search</span>
              <kbd
                className="rounded border px-1 py-0.5 text-[10px]"
                style={{ borderColor: "var(--border-color)" }}
              >
                {isMac ? "⌘K" : "Ctrl+K"}
              </kbd>
            </button>
            <ThemePicker />
            <a
              href={siteConfig.resumeUrl}
              download
              className="btn-primary hidden !py-2 !text-xs sm:inline-flex"
              data-cursor-ring
            >
              <FileDown className="h-4 w-4" />
              Resume
            </a>
            <button
              type="button"
              className="rounded-lg p-2 md:hidden"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 z-50 w-64 border-l p-6 pt-20 md:hidden"
            style={{
              background: "var(--bg-secondary)",
              borderColor: "var(--border-color)",
            }}
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleNav(link.id)}
                  className="text-left text-lg font-medium"
                  style={{ color: "var(--text-primary)" }}
                >
                  {link.label}
                </button>
              ))}
              <a
                href={siteConfig.resumeUrl}
                download
                className="btn-primary mt-4"
              >
                <FileDown className="h-4 w-4" />
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
