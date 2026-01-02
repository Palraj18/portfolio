import { motion } from "framer-motion";
import SectionHeader from "../components/SectionHeader";
import "../styles/About.css";

function About() {
  return (
    <div className="about-section">
      {/* SECTION HEADER (TOP, CENTERED) */}
      <SectionHeader title="ABOUT" />

      {/* TWO COLUMN CONTENT */}
      <motion.div
        className="about"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {/* LEFT */}
        <div className="about-left">
          <span className="about-tag">ABOUT ME</span>
          <h2>Who I Am</h2>
          <p>
            I’m a passionate web developer focused on building modern, scalable,
            and user-friendly applications. I enjoy turning complex problems
            into clean, intuitive experiences using React and modern web tools.
          </p>
        </div>

        {/* RIGHT */}
        <div className="about-right">
          <div className="about-card">
            <h3>Background</h3>
            <p>
              Final-year IT student with hands-on experience in full-stack
              development and real-world projects.
            </p>
          </div>

          <div className="about-card">
            <h3>Focus</h3>
            <p>
              Building clean UI, writing maintainable code, and improving user
              experience.
            </p>
          </div>

          <div className="about-card">
            <h3>Interests</h3>
            <p>
              UI engineering, performance optimization, and learning new
              technologies.
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default About;
