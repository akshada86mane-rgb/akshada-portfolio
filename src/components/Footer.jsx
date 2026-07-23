import "./../styles/Footer.css";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
  FaArrowUp
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-left">

          <h2>Akshada Mane</h2>

          <p className="footer-role">
            Python Full Stack Developer
          </p>

          <p>
            Passionate Full Stack Developer focused on building modern,
            responsive, and user-friendly web applications using Python,
            Django, React, JavaScript, and MySQL.
          </p>

        </div>

        <div className="footer-center">

          <h3>Quick Links</h3>

          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>

        </div>

        <div className="footer-right">

          <h3>Contact</h3>

          <p>
            <FaEnvelope />
            akshada86mane@gmail.com
          </p>

          <p>
            <FaPhoneAlt />
            +91 8149698970
          </p>

          <p>
            📍 Maharashtra, India
          </p>

          <div className="footer-social">

            <a
              href="https://github.com/akshada86mane-rgb"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
             href="https://www.linkedin.com/in/akshada-mane-7ab819249?utm_source=share_via&utm_content=profile&utm_medium=member_ios"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a
              href="mailto:akshada86mane@gmail.com"
            >
              <FaEnvelope />
            </a>

          </div>

          <a
            href="/resume.pdf"
            target="_blank"
            className="resume-footer"
          >
            Download Resume
          </a>

        </div>

      </div>

      <hr />

      <div className="footer-bottom">

        <p>
          © 2026 Akshada Mane. All Rights Reserved.
        </p>

        <a href="#home" className="top-btn">
          <FaArrowUp />
        </a>

      </div>

    </footer>
  );
}

export default Footer;