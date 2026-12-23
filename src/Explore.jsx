import { useEffect, useState } from "react";
import { project } from "./project.js";

export default function Explore() {
  const slides = project.filter((item) => item.image);
  const count = slides.length;
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);

  const next = () => setIndex((i) => (i < count ? i + 1 : i));

  const prev = () => {
    if (index === 0) {
      setAnimate(false);
      setIndex(count);
      setTimeout(() => {
        setAnimate(true);
        setIndex(count - 1);
      }, 50);
    } else {
      setIndex(index - 1);
    }
  };

  const handleTransitionEnd = () => {
    if (index === count) {
      setAnimate(false);
      setIndex(0);
      setTimeout(() => setAnimate(true), 50);
    }
  };

  useEffect(() => {
    if (paused || count < 2) return;
    const timer = setInterval(next, 4000);
    return () => clearInterval(timer);
  }, [paused, count]);

  if (count === 0) return null;

  const active = index % count;

  return (
    <section
      className="explore"
      aria-label="Project slideshow"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div
        className="track"
        style={{
          transform: `translateX(-${index * 100}%)`,
          transition: animate ? undefined : "none",
        }}
        onTransitionEnd={handleTransitionEnd}
      >
        {[...slides, slides[0]].map((item, i) => (
          <img
            key={i}
            src={import.meta.env.BASE_URL + item.image}
            alt={`Screenshot of ${item.title}`}
          />
        ))}
      </div>
      <button
        className="arrow prev"
        onClick={prev}
        aria-label="Previous project"
      >
        ‹
      </button>
      <button className="arrow next" onClick={next} aria-label="Next project">
        ›
      </button>
      <div className="caption">
        <strong>{slides[active].title}</strong>
        <span>
          {slides.map((item, i) => (
            <button
              key={item.title}
              className={i === active ? "dot active" : "dot"}
              onClick={() => setIndex(i)}
              aria-label={`Show ${item.title}`}
            />
          ))}
        </span>
      </div>
    </section>
  );
}
