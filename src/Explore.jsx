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

  return (
    <section
      className="explore"
      aria-label="Project slideshow"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <img
        src={import.meta.env.BASE_URL + slide.image}
        alt={`Screenshot of ${slide.title}`}
      />
      <button
        className="arrow prev"
        onClick={() => go(-1)}
        aria-label="Previous project"
      >
        ‹
      </button>
      <button
        className="arrow next"
        onClick={() => go(1)}
        aria-label="Next project"
      >
        ›
      </button>
      <div className="caption">
        <strong>{slide.title} </strong>
        <span>
          {slides.map((project, i) => (
            <button
              key={project.title}
              className={i === index ? "dot active" : "dot"}
              onClick={() => setIndex(i)}
              aria-label={`Show ${project.title}`}
            />
          ))}
        </span>
      </div>
    </section>
  );
}
