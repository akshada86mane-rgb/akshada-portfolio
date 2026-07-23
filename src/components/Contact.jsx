import "./../styles/Contact.css";
import { motion } from "framer-motion";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <motion.span
        className="section-title"
        initial={{ opacity: 0, scale: 0.5 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        📩 CONTACT ME
      </motion.span>

      <h2>Let's Work Together</h2>

      <p className="contact-text">
        Have a project, opportunity, or question? Feel free to contact me.
      </p>

      <div className="contact-container">
        {/* Left Side */}
        <motion.div
          className="contact-info"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="contact-card">
            <FaEnvelope />
            <div>
              <h3>Email</h3>
              <a href="mailto:akshada86mane@gmail.com">
                akshada86mane@gmail.com
              </a>
            </div>
          </div>

          <div className="contact-card">
            <FaPhoneAlt />
            <div>
              <h3>Phone</h3>
              <a href="tel:+918149698970">
                +91 8149698970
              </a>
            </div>
          </div>

          <div className="contact-card">
            <FaMapMarkerAlt />
            <div>
              <h3>Location</h3>
              <p>Maharashtra, India</p>
            </div>
          </div>
        </motion.div>

        {/* Right Side Form */}
        <motion.form
          className="contact-form"
          action="https://formspree.io/f/xwvgnzlg"
          method="POST"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
          />

          <textarea
            name="message"
            placeholder="Your Message"
            required
          ></textarea>

          <button type="submit">
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
}

export default Contact;