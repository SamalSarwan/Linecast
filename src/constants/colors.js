// Color tokens. Used by tailwind.config.js, so this must stay CommonJS.
// In components use classes (bg-primary, text-on-surface): they switch with the
// color scheme. Import this file only where a class can't be used.

// From DESIGN.md.
const light = {
  // Chrome
  background: "#F5F0E8",
  surface: "#FFFFFF",
  "on-surface": "#1A1A1A",
  "on-surface-variant": "#6B7280",
  border: "#1A1A1A",
  muted: "#E5E7EB",

  // Brand
  primary: "#E85D3A",
  "primary-pressed": "#D4512F",
  "on-primary": "#FFFFFF",
  secondary: "#1A1A1A",
  "on-secondary": "#FFFFFF",
  accent: "#E8B93A",
  "on-accent": "#1A1A1A",

  // Categories
  "cat-coral": "#E85D3A",
  "cat-blue": "#3A6BE8",
  "cat-green": "#7BB069",
  "cat-yellow": "#E8B93A",
  "cat-pink": "#E85D8A",

  // Status
  error: "#EF4444",
  success: "#7BB069",

  // Progress track on `secondary` cards
  "track-secondary": "#3A3A3A",
};

// Not in DESIGN.md: ink and cream swap roles, saturated colors stay.
const dark = {
  ...light,
  background: "#141311",
  surface: "#24221F",
  "on-surface": "#F5F0E8",
  "on-surface-variant": "#A8A29A",
  border: "#F5F0E8",
  muted: "#3D3A36",
  secondary: "#F5F0E8",
  "on-secondary": "#1A1A1A",
  "cat-blue": "#6B90F0", // lighter, so small text stays readable on dark surfaces
  "track-secondary": "#D6CFC2",
};

module.exports = { light, dark };
