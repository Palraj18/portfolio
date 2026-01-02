import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import "../styles/Connect.css";

function Connect() {
  return (
    <motion.div
      className="connect"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
    >
      {/* SECTION HEADER */}
      <SectionHeader title="CONNECT" />

      {/* ACTION BUTTONS */}
      <div className="connect-actions">
        <a
          href="mailto:palrajthevar.tech@gmail.com"
          className="connect-btn"
        >
          📧 Email
        </a>

        <a
          href="https://linkedin.com/in/palrajthevar"
          target="_blank"
          rel="noreferrer"
          className="connect-btn"
        >
          💼 LinkedIn
        </a>

        <a
          href="https://github.com/Palraj18"
          target="_blank"
          rel="noreferrer"
          className="connect-btn"
        >
          🧑‍💻 GitHub
        </a>

        <a
          href="https://your-portfolio-link.vercel.app"
          target="_blank"
          rel="noreferrer"
          className="connect-btn"
        >
          🌐 Portfolio
        </a>
      </div>
    </motion.div>
  );
}

export default Connect;
