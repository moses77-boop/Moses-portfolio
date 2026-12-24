import { useEffect, useState } from "react";
import { project } from "./project.js";
import About from "./About.jsx";
import Contact from "./Contact.jsx";
import Explore from "./Explore.jsx";
import ProjectList from "./projectList.jsx";

const pages = [
  { hash: "#home", label: "Home" },
  { hash: "#about", label: "About" },
  { hash: "#contact", label: "Contact" },
];

export default function App() {
  const [hash, setHash] = useState(window.location.hash || "#home");

  useEffect(() => {
    const update = () => setHash(window.location.hash || "#home");
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);

  return (
    <div className="layout">
      <nav>
        <strong className="brand">
          <b className="monogram">PM</b>Precious Moses
        </strong>
        {pages.map((page) => (
          <a
            key={page.hash}
            href={page.hash}
            aria-current={hash === page.hash ? "page" : undefined}
          >
            {page.label}
          </a>
        ))}
        <span>Links</span>
        <a href="https://github.com/moses77-boop">GitHub</a>
        <a href="https://www.linkedin.com/in/precious-moses-646709347">
          LinkedIn
        </a>
      </nav>

      <main>
        {hash === "#home" && (
          <>
            <header>
              <h1>Hi there! Welcome to my portfolio</h1>
              <p>Trainee software developer at CodeYourFuture</p>
            </header>
            <h2>Explore</h2>
            <Explore />
            <h2>Projects</h2>
            <ProjectList/>
          </>
        )}
        {hash === "#about" && <About />}
        {hash === "#contact" && <Contact />}
      </main>
    </div>
  );
}
