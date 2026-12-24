import { useState } from "react";
import { project } from "./project.js";

export default function ProjectList() {
  const [openIndex, setOpenIndex] = useState(null);

  return project.map((projects, i) => {
    const open = openIndex === i;
    return (
      <article
        key={projects.title}
        className={open ? "project open" : "project"}
      >
        <button
          className="project-head"
          id={`head-${i}`}
          aria-expanded={open}
          aria-controls={`panel-${i}`}
          onClick={() => setOpenIndex(open ? null : i)}
        >
          <span>
            <strong>{projects.title}</strong>
            <small>{projects.description}</small>
          </span>
          <span className="chevron" aria-hidden="true">
            ⌄
          </span>
        </button>
      </article>
    );
  });
}
