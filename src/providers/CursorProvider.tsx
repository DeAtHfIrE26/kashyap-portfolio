"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";

export type CursorState = "default" | "link" | "project" | "button" | "drag";

type CursorContextType = {
  cursorState: CursorState;
  cursorColor: string;
  setCursorState: (state: CursorState) => void;
};

const CursorContext = createContext<CursorContextType | null>(null);

const sectionColorMap: Record<string, string> = {
  hero: "var(--c-accent)",
  about: "var(--c-accent-2)",
  experience: "var(--c-warning)",
  skills: "var(--c-success)",
  projects: "var(--c-accent)",
  research: "var(--c-warning)",
  contact: "var(--c-pink)",
};

export function CursorProvider({ children }: { children: React.ReactNode }) {
  const [cursorState, setCursorState] = useState<CursorState>("default");
  const [cursorColor, setCursorColor] = useState<string>("var(--c-accent)");

  useEffect(() => {
    const onMouseOver = (event: MouseEvent): void => {
      const element = event.target as HTMLElement | null;
      if (!element) {
        setCursorState("default");
        return;
      }

      const cursorValue = element.closest<HTMLElement>("[data-cursor]")?.dataset
        .cursor as CursorState | undefined;
      setCursorState(cursorValue ?? "default");

      const sectionId = element.closest<HTMLElement>("section[id]")?.id;
      if (sectionId && sectionColorMap[sectionId]) {
        setCursorColor(sectionColorMap[sectionId]);
      }
    };

    window.addEventListener("mouseover", onMouseOver);
    return () => {
      window.removeEventListener("mouseover", onMouseOver);
    };
  }, []);

  const value = useMemo(
    () => ({ cursorState, cursorColor, setCursorState }),
    [cursorState, cursorColor],
  );

  return <CursorContext.Provider value={value}>{children}</CursorContext.Provider>;
}

export function useCursor(): CursorContextType {
  const context = useContext(CursorContext);
  if (!context) {
    throw new Error("useCursor must be used within CursorProvider");
  }
  return context;
}
