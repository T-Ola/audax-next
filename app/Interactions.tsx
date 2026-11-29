"use client";

import { useEffect } from "react";
import { initInteractions } from "./interactions";

// Wires up the carousels, pricing toggle, ROI calculator, sticky CTA and theme
// toggle once React has hydrated the page, so the listeners always attach to
// the elements actually on screen. Each feature guards itself, so running
// twice (React Strict Mode in dev) never doubles the listeners.
export default function Interactions() {
  useEffect(() => {
    initInteractions();
  }, []);
  return null;
}
