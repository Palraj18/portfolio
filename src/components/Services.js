import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import "../styles/Services.css";

const services = [
  {
    title: "Web Development",
    desc: "React, JavaScript, modern frameworks with scalable architecture.",
  },
  {
    title: "UI / UX Design",
    desc: "Clean, modern interfaces with strong usability principles.",
  },
  {
    title: "Responsive Design",
    desc: "Pixel-perfect layouts that work on all devices.",
  },
];

function Services() {
  return (
    <div className="services-section">
      {/* SECTION HEADER (TOP, CENTERED) */}
      <SectionHeader title="SERVICES" />

      {/* TWO COLUMN CONTENT */}
      <motion.div
        className="services"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {/* LEFT */}
        <div className="services-left">
          <span className="services-tag">WHAT I DO</span>
          <h2>Services</h2>
          <p>
            I help build modern, performant, and visually appealing web
            applications focused on real-world usability.
          </p>
        </div>

        {/* RIGHT */}
        <div className="services-right">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="service-card"
              whileHover={{ y: -8, scale: 1.03 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default Services;
