import "../styles/Contact.css";
import { motion } from "framer-motion";

export default function ContactForm() {
  return (
    <section id="contact" className="contact">
      <h2>Contact Me</h2>
      <motion.form
        className="contact-form"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <input type="text" placeholder="Name" required />
        <input type="email" placeholder="Email" required />
        <textarea placeholder="Message" required></textarea>
        <button type="submit">Send</button>
      </motion.form>
    </section>
  );
}
