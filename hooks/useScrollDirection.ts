"use client";

import { useEffect, useState, useRef } from "react";

const THRESHOLD = 80;

export function useScrollDirection(): "up" | "down" {
  const [direction, setDirection] = useState<"up" | "down">("up");
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = window.scrollY;

    function onScroll() {
      const y = window.scrollY;
      if (y > lastY.current && y > THRESHOLD) {
        setDirection("down");
      } else if (y < lastY.current) {
        setDirection("up");
      }
      lastY.current = y;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return direction;
}
