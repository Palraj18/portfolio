import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import "../styles/Skills.css";

const skills = [
  {
    title: "Frontend",
    items: ["React", "JavaScript", "HTML", "CSS", "Framer Motion"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Express", "MongoDB", "REST APIs"],
  },
  {
    title: "Tools",
    items: ["Git", "GitHub", "VS Code", "Postman"],
  },
  {
    title: "Concepts",
    items: ["UI/UX", "Responsive Design", "Clean Code", "Performance"],
  },
];

function Skills() {
  return (
    <div className="skills-section">
      {/* SECTION HEADER (TOP, CENTERED) */}
      <SectionHeader title="SKILLS" />

      {/* TWO COLUMN CONTENT */}
      <motion.div
        className="skills"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {/* LEFT */}
        <div className="skills-left">
          <span className="skills-tag">TECH STACK</span>
          <h2>Skills & Tools</h2>
          <p>
            Technologies and tools I use to design, build, and scale modern web
            applications.
          </p>
        </div>

        {/* RIGHT */}
        <div className="skills-right">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="skill-card"
              whileHover={{ y: -8, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <h3>{skill.title}</h3>
              <ul>
                {skill.items.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default Skills;
