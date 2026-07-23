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
                    href={`${import.meta.env.BASE_URL}Akshada_S_Mane_Resume.pdf`}
                    download
                    className="download-resume-btn"
                    style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              padding: "16px 35px",
              background: "linear-gradient(135deg,#7b2ff7,#b84dff)",
              color: "#fff",
              textDecoration: "none",
              borderRadius: "12px",
              fontWeight: "700",
              fontSize: "18px",
              boxShadow: "0 10px 25px rgba(123,47,247,.35)",
            }}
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