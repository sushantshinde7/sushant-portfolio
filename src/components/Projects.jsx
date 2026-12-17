import ProjectCard from "./ProjectCard";
import "../styles/Projects.css";
import { ArrowRight } from "lucide-react";

function Projects() {
  const projectList = [
    {
      title: "Finsights",
      label: "Finance Analytics",
      description:
        "A personal finance and analytics app. Firebase authentication (email/password and Google) with a read-only guest mode, transaction CRUD with undo, validated CSV import and export, and a client-side analytics engine that turns the active dataset into KPIs, charts and rule-based insights. Data is stored locally per account for now; API and database persistence are next.",
      tags: [
        "React 19",
        "Vite",
        "React Router",
        "Firebase Auth",
        "Context API",
        "Recharts",
        "Framer Motion",
      ],
      github: "https://github.com/sushantshinde7/finsights",
      live: "https://finsights-web.vercel.app/",
    },
    {
      title: "React Time Tools",
      label: "Time Utilities",
      description:
        "Alarm, timer, stopwatch and world clock in one app. A scheduler that prevents duplicate rings and never stacks snoozes, repeat schedules, drag-and-drop world clocks with live timezone updates, lap tracking with fastest/slowest highlighting, and Pomodoro presets. Every tool persists its state in LocalStorage and loads on demand.",
      tags: [
        "React",
        "Vite",
        "Context API",
        "Hooks",
        "LocalStorage",
      ],
      github: "https://github.com/sushantshinde7/react-time-tools",
      live: "https://react-time-tools.vercel.app/",
    },
    {
      title: "TaskForge",
      label: "Modular To-Do PWA",
      description:
        "An installable, offline-capable to-do app in vanilla JavaScript. ES-module architecture split into tasks, UI, config and state layers, with inline editing, pinning, filters with live counts, FLIP reorder animations, toasts and keyboard-first input. Includes offline caching and a service-worker update banner.",
      tags: [
        "JavaScript (ES Modules)",
        "PWA",
        "Service Worker",
        "LocalStorage",
        "Accessibility",
      ],
      github: "https://github.com/sushantshinde7/modular-todo-js",
      live: "https://sushantshinde7.github.io/modular-todo-js/",
    },
  ];

  return (
    <section id="projects" className="project-container section">
      <div className="section-inner  projects-inner">
        <div className="division" aria-hidden="true"></div>

        <div className="content-text">
          <h2>Projects</h2>
          <p>Selected projects I’ve built, deployed and documented.</p>
        </div>

        <div className="projects-list">
          {projectList.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              label={project.label}
              description={project.description}
              tags={project.tags}
              github={project.github}
              live={project.live}
              reverse={index % 2 !== 0}
            />
          ))}
        </div>

        <div className="projects-cta">
          <a
            className="btn btn-secondary btn-projects"
            href="https://github.com/sushantshinde7?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
          >
            More on GitHub <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Projects;