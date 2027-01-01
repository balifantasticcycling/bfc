"use client";

import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

type AosInitProps = {
  duration?: number;
  delay?: number;
};

export function AosInit({ duration = 500, delay = 500 }: AosInitProps) {
  useEffect(() => {
    AOS.init({
      duration,
      delay,
      once: true,
    });
    AOS.refresh();
  }, [duration, delay]);

  return null;
}
