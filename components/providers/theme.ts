import { createTheme, type MantineColorsTuple } from "@mantine/core";

/**
 * Mantine theme mapped onto the JUXBRYTE token system.
 * To rebrand, update these tuples alongside the CSS variables in globals.css.
 */
const signal: MantineColorsTuple = [
  "#fff8e6", "#ffefc0", "#ffe08a", "#ffd050", "#f6bf24",
  "#f2a900", "#d99400", "#b37700", "#8f5f00", "#6b4700",
];

const freight: MantineColorsTuple = [
  "#e7f1fb", "#c5dbf2", "#9cc0e6", "#6fa3d8", "#4b93d6",
  "#0e5aa7", "#0c4f93", "#0a3f76", "#082f58", "#05203c",
];

export const theme = createTheme({
  primaryColor: "signal",
  primaryShade: { light: 5, dark: 5 },
  colors: { signal, freight },
  fontFamily: "var(--font-sans)",
  headings: { fontFamily: "var(--font-display)", fontWeight: "800" },
  defaultRadius: "sm",
  cursorType: "pointer",
});
