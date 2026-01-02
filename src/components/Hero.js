import { motion } from "framer-motion";
import "../styles/Hero.css";

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          Hi, I’m <span>Zetsu</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          I build scalable, modern web experiences.
        </motion.p>

        <motion.a
          href="#connect"
          className="hero-btn"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          Let’s Connect
          <span className="arrow">→</span>
        </motion.a>
      </div>
    </section>
  );
}
