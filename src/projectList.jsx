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

        <div
          className="project-body"
          id={`panel-${i}`}
          role="region"
          aria-labelledby={`head-${i}`}
        >
          <div className="project-inner">
            {projects.video ? (
              <video
                controls
                preload="metadata"
                playsInline
                poster={
                  projects.image
                    ? import.meta.env.BASE_URL + projects.image
                    : undefined
                }
                src={import.meta.env.BASE_URL + projects.video}
              />
            ) : (
              projects.image && (
                <img
                  src={import.meta.env.BASE_URL + projects.image}
                  alt={`Screenshot of ${projects.title}`}
                />
              )
            )}
            <div className="project-links">
              {projects.link && <a href={projects.link}>View project</a>}
              {projects.website && <a href={projects.website}>View website</a>}
            </div>
          </div>
        </div>
      </article>
    );
  });
}
