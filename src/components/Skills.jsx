import "../styles/Skills.css";
import { motion } from "framer-motion";
import {
  SiHtml5,
  SiCss3,
  SiJavascript,
  SiReact,
  SiSass,
  SiTailwindcss,
  SiBootstrap,
  SiFramer,
  SiNodedotjs,
  SiNpm,
  SiPython,
  SiMysql,
  SiFirebase,
  SiGit,
  SiGithub,
  SiVite,
  SiFigma,
  SiVercel,
  SiGithubpages,
  SiReactrouter,
  SiTypescript,
  SiExpress,
  SiMongodb,
  SiNextdotjs,
} from "react-icons/si";
import { ChartColumn } from "lucide-react";

/* ---------------- data ---------------- */

const frontendSkills = [
  { name: "HTML", icon: SiHtml5 },
  { name: "CSS", icon: SiCss3 },
  { name: "JavaScript", icon: SiJavascript },
  { name: "React", icon: SiReact },
  { name: "React Router", icon: SiReactrouter },
  { name: "Sass", icon: SiSass },
  { name: "Tailwind", icon: SiTailwindcss },
  { name: "Bootstrap", icon: SiBootstrap },
  { name: "Framer Motion", icon: SiFramer },
  { name: "Recharts", icon: ChartColumn },
];

const webProgrammingSkills = [
  { name: "Node.js", icon: SiNodedotjs },
  { name: "npm", icon: SiNpm },
  { name: "Python", icon: SiPython },
  { name: "MySQL", icon: SiMysql, logoType: "mysql" },
  { name: "Firebase", icon: SiFirebase },
];

const learningSkills = [
  { name: "Express.js", icon: SiExpress },
  { name: "MongoDB", icon: SiMongodb },
  { name: "TypeScript", icon: SiTypescript },
  { name: "Next.js", icon: SiNextdotjs },
];

const toolsSkills = [
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: SiGithub },
  { name: "Vite", icon: SiVite },
  { name: "Figma", icon: SiFigma },
  { name: "Vercel", icon: SiVercel },
  { name: "GitHub Pages", icon: SiGithubpages, logoType: "github-pages" },
];

/* ---------------- motion ---------------- */

const sectionFade = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

/* ---------------- components ---------------- */

function SkillSection({ title, skills }) {
  return (
    <motion.div
      className="skills-section-block"
      variants={sectionFade}
    >
      <h3 className="skills-title">{title}</h3>

      <ul className="skills-grid">
        {skills.map(({ name, icon: Icon, logoType }) => (
          <li className="skill-item" key={name}>
            <Icon className="skill-icon" data-logo={logoType} aria-hidden="true" />
            <span className="skill-name">{name}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="skills-container section">
      <div className="section-inner skills-inner">
        <motion.header
          className="skills-header"
          variants={sectionFade}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <h2 className="section-heading">Skills</h2>
          <p className="section-subtitle">
            The technologies I build with, and the ones I’m adding next.
          </p>
        </motion.header>

        <motion.div
          className="skills-sections"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
        >
          <SkillSection title="Frontend" skills={frontendSkills} />
          <SkillSection title="Web Programming" skills={webProgrammingSkills} />
          <SkillSection title="Tools & Deployment" skills={toolsSkills} />
          <SkillSection title="Currently Learning" skills={learningSkills} />
        </motion.div>
      </div>
    </section>
  );
}