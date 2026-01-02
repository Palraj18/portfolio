import { useState } from "react";
import { motion } from "framer-motion";
import ProjectModal from "./ProjectModal";
import SectionHeader from "./SectionHeader";
import "../styles/Projects.css";

const projects = [
  {
    title: "GymEvolve",
    desc: "Fitness management platform",
    longDesc:
      "GymEvolve is a complete fitness management system including workouts, diet plans, session tracking and secure payments.",
    tech: "React · Node · MongoDB · Stripe",
  },
  {
    title: "Rent It",
    desc: "Vehicle rental platform",
    longDesc:
      "Rent It allows secure vehicle booking with authentication, payments and admin management.",
    tech: "MERN · JWT · Payments",
  },
  {
    title: "Cyber Threat Detection",
    desc: "Security analytics system",
    longDesc:
      "Detects malicious behavior using logs and machine learning techniques.",
    tech: "Python · ML · Security",
  },
];

function Projects() {
  const [selected, setSelected] = useState(null);

  return (
    <div className="projects-section">
      {/* HEADER — FULL WIDTH */}
      <SectionHeader title="PROJECTS" />

      {/* TWO COLUMN CONTENT */}
      <motion.div
        className="projects"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {/* LEFT */}
        <div className="projects-left">
          <span className="projects-tag">MY WORK</span>
          <h2>Projects</h2>
          <p>Click on any project to view full details.</p>
        </div>

        {/* RIGHT */}
        <div className="projects-right">
          {projects.map((p, i) => (
            <motion.div
              key={i}
              className="project-card"
              whileHover={{ y: -8 }}
              transition={{ type: "spring", stiffness: 200 }}
              onClick={() => setSelected(p)}
            >
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <span>{p.tech}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </div>
  );
}

export default Projects;
