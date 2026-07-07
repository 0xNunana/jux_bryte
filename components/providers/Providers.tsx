"use client";

import { useEffect } from "react";
import {
  MantineProvider,
  useMantineColorScheme,
  useComputedColorScheme,
} from "@mantine/core";
import type { ReactNode } from "react";
import { theme } from "@/components/providers/theme";

/** Syncs Mantine's computed color scheme with the Tailwind `.dark` class our tokens use. */
function ColorSchemeBridge() {
  const computed = useComputedColorScheme("light", { getInitialValueInEffect: true });
  useEffect(() => {
    document.documentElement.classList.toggle("dark", computed === "dark");
  }, [computed]);
  return null;
}

export function Providers({ children }: { children: ReactNode }) {
  return (
    <MantineProvider theme={theme} defaultColorScheme="light">
      <ColorSchemeBridge />
      {children}
    </MantineProvider>
  );
}

/** Reusable hook + button logic for toggling color scheme, used by the navbar. */
export function useThemeToggle() {
  const { setColorScheme } = useMantineColorScheme();
  const computed = useComputedColorScheme("light", { getInitialValueInEffect: true });
  const toggle = () => setColorScheme(computed === "dark" ? "light" : "dark");
  return { computed, toggle };
}
