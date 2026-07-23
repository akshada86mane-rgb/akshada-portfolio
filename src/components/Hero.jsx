import "./../styles/Hero.css";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaDownload } from "react-icons/fa";

function Hero() {
  return (
    <section className="home-hero" id="home">
      <div className="hero-left">
        <motion.h1
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Hello, I’m <br />
          Akshada Mane
        </motion.h1>
        <h2 className="python">
  Python Full Stack Developer
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
        >
          I’m a Freelance <span>Full Stack Developer</span> and{" "}
          <span>Python Django Developer</span>. I build modern, responsive and
          user-friendly web applications using Django, React, JavaScript and
          MySQL.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <a href="#contact" className="say-btn">Say Hello!</a>

         <a
            href={`${import.meta.env.BASE_URL}Akshada_S_Mane_Resume.pdf`}
            target="_blank"
            rel="noopener noreferrer"
            className="resume-btn"
          >
           <FaDownload /> Resume
         </a>
        </motion.div>
           
           
        <div className="hero-socials">
          <a
            href="https://github.com/akshada86mane-rgb"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </a>

          <a
             href="https://www.linkedin.com/in/akshada-mane-7ab819249?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>

          <a href="mailto:akshada86mane@gmail.com">
            <FaEnvelope />
          </a>
        </div>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
        >
          <div>
            <h3>4+</h3>
            <p>Projects</p>
          </div>
          <div>
            <h3>10+</h3>
            <p>Skills</p>
          </div>
          <div>
            <h3>4</h3>
            <p>Certificates</p>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hero-right"
        initial={{ opacity: 0, x: 55 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9 }}
      >
      <div className="photo-card">
        <img
           src={`${import.meta.env.BASE_URL}profile.jpg`}
           alt="Akshada Mane"
        />
      </div>
      </motion.div>
    </section>
  );
}

export default Hero;