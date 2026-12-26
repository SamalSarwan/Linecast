// Non-color tokens from DESIGN.md. Used by tailwind.config.js, so this must stay CommonJS.

const spacing = {
  xs: "4px",
  sm: "8px",
  md: "12px",
  lg: "16px",
  xl: "24px",
  "2xl": "32px",
  gutter: "24px",
  "card-padding": "16px",
  "section-gap": "32px",
  // Component sizes
  control: "44px", // buttons, inputs, icon buttons, tab items
  "control-lg": "56px", // FAB, list avatars
};

const borderRadius = {
  sm: "8px",
  md: "12px",
  lg: "16px",
  xl: "20px",
  "2xl": "24px",
  full: "9999px",
};

// Each weight is its own font file in React Native, so the weight lives in the name.
const fontFamily = {
  heading: ["Fraunces_700Bold"],
  flourish: ["Fraunces_400Regular_Italic"],
  body: ["Inter_500Medium"],
  "body-regular": ["Inter_400Regular"],
  label: ["Inter_700Bold"],
};

// letterSpacing is DESIGN.md's em value multiplied by the font size.
const fontSize = {
  "display-md": ["30px", { lineHeight: "36px", letterSpacing: "-0.3px" }],
  "headline-lg": ["24px", { lineHeight: "28px", letterSpacing: "-0.12px" }],
  "headline-md": ["20px", { lineHeight: "24px" }],
  "headline-sm": ["18px", { lineHeight: "22px" }],
  "card-numeral": ["18px", { lineHeight: "20px" }],
  "body-md": ["14px", { lineHeight: "20px" }],
  "body-sm": ["12px", { lineHeight: "16px" }],
  "body-italic": ["12px", { lineHeight: "16px" }],
  "label-md": ["12px", { lineHeight: "16px", letterSpacing: "0.72px" }],
  "label-sm": ["10px", { lineHeight: "12px", letterSpacing: "0.8px" }],
  "tab-label": ["10px", { lineHeight: "12px", letterSpacing: "0.8px" }],
};

// Hard shadows use the border color, which changes with the color scheme.
const getShadows = (borderColor) => ({
  none: "0px 0px 0px transparent",
  "hard-sm": `2px 2px 0px ${borderColor}`,
  hard: `4px 4px 0px ${borderColor}`,
  "tab-bar": "0px -2px 10px rgba(0,0,0,0.05)",
});

module.exports = { spacing, borderRadius, fontFamily, fontSize, getShadows };
