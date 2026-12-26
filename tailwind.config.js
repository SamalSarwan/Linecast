const plugin = require("tailwindcss/plugin");

const { light, dark } = require("./src/constants/colors");
const {
  spacing,
  borderRadius,
  fontFamily,
  fontSize,
  getShadows,
} = require("./src/constants/theme");

const DARK = "@media (prefers-color-scheme: dark)";

const isNative = ["ios", "android"].includes(process.env.NATIVEWIND_OS);

// "#E85D3A" -> "232 93 58", so opacity classes like bg-primary/50 work.
const toChannels = (hex) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)).join(" ");

const toVariables = (palette) =>
  Object.fromEntries(
    Object.entries(palette).map(([name, hex]) => [
      `--color-${name}`,
      toChannels(hex),
    ]),
  );

const colors = Object.fromEntries(
  Object.keys(light).map((name) => [
    name,
    `rgb(var(--color-${name}) / <alpha-value>)`,
  ]),
);

// NativeWind's own shadow classes don't draw zero-blur shadows on Android,
// so on native these set React Native's `boxShadow` style instead.
// On web, going through --tw-shadow lets focus rings and shadows show together.
const toShadowUtilities = (shadows) =>
  Object.fromEntries(
    Object.entries(shadows).map(([name, value]) => [
      `.shadow-${name}`,
      isNative
        ? { "-rn-box-shadow": `"${value}"` }
        : {
            "--tw-shadow": value,
            "box-shadow":
              "var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)",
          },
    ]),
  );

/** @type {import('tailwindcss').Config} */
module.exports = {
  // NOTE: Update this to include the paths to all files that contain Nativewind classes.
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: { colors, spacing, borderRadius, fontFamily, fontSize },
  },
  plugins: [
    plugin(({ addBase, addUtilities }) => {
      addBase({
        ":root": toVariables(light),
        [DARK]: { ":root": toVariables(dark) },
      });
      // Works around NativeWind 4.2 throwing "Cannot manually set color scheme"
      // on web when dark mode follows the system.
      if (!isNative) {
        addBase({ ":root": { "--css-interop-darkMode": "initial" } });
      }
      addUtilities(toShadowUtilities(getShadows(light.border)));
      addUtilities({ [DARK]: toShadowUtilities(getShadows(dark.border)) });
    }),
  ],
};
