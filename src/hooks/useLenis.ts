"use client";

import { useEffect, useState } from "react";
import Lenis from "lenis";

export function useLenis(): Lenis | null {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }
    const shared = (window as Window & { __lenis?: Lenis }).__lenis ?? null;
    setLenis(shared);
  }, []);

  return lenis;
}
