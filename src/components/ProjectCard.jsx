import { Github, Globe } from "lucide-react";
import "../styles/ProjectCard.css";

function ProjectCard({
  title,
  label,
  description,
  tags,
  github,
  live,
  reverse = false,
}) {
  return (
    <article className={`project-card ${reverse ? "reverse" : ""}`}>
      {/* LEFT — Visual */}
      <div className="project-visual" aria-hidden="true">
        <span className="visual-label">{label}</span>
      </div>

      {/* RIGHT — Content */}
      <div className="project-content">
        <header className="project-header">
          <h3 className="project-title">{title}</h3>

          <div className="project-actions">
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} source code on GitHub (opens in a new tab)`}
              data-tooltip="View Code"
            >
              <Github size={18} aria-hidden="true" />
            </a>

            <a
              href={live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${title} live demo (opens in a new tab)`}
              data-tooltip="Live Demo"
            >
              <Globe size={18} aria-hidden="true" />
            </a>
          </div>
        </header>

        <p className="project-description" lang="en">
          {description}
        </p>

        <ul className="project-tags">
          {tags.map((tag, i) => (
            <li key={i}>{tag}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default ProjectCard;