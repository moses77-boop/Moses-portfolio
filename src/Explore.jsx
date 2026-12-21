import { useEffect, useState } from "react";
import { project } from "./project.js";

export default function Explore() {
  const slides = project.filter((projects) => projects.image);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % slides.length),
      4000,
    );
    return () => clearInterval(timer);
  }, [paused, slides.length]);

  if (slides.length === 0) return null;

  const go = (step) =>
    setIndex((i) => (i + step + slides.length) % slides.length);
  const slide = slides[index];
}
