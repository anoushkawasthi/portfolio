export interface SectionMeta {
  id: string;
  index: string;
  label: string;
  kicker: string;
  /** show in top navbar */
  inNav?: boolean;
}

export const sections: SectionMeta[] = [
  { id: "hero", index: "00", label: "Intro", kicker: "Start" },
  { id: "manifesto", index: "01", label: "Approach", kicker: "How I work" },
  { id: "about", index: "02", label: "Identity", kicker: "About", inNav: true },
  { id: "projects", index: "03", label: "Work", kicker: "Selected projects", inNav: true },
  { id: "experience", index: "04", label: "Journey", kicker: "Timeline", inNav: true },
  { id: "contact", index: "05", label: "Connect", kicker: "Say hi", inNav: true },
  { id: "play", index: "06", label: "Arcade", kicker: "Take a break", inNav: true },
];

export const navSections = sections.filter((s) => s.inNav);
