export const TERMINAL_SHORTCUTS = {
  open: [{ key: "m", ctrl: true, label: "Ctrl + M" }],
  palette: { key: "k", metaOrCtrl: true, label: "⌘K / Ctrl+K" },
  storageKeys: {
    theme: "portfolio-theme",
    terminalHintSeen: "portfolio-terminal-hint-seen",
    bootSeen: "portfolio-boot-seen",
  },
} as const;
