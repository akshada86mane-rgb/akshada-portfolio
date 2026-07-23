import "./../styles/About.css";
import { motion } from "framer-motion";
import { FaDownload } from "react-icons/fa";

function About() {
  return (
    <section className="about" id="about">
      <motion.div
        className="about-left"
        initial={{ opacity: 0, x: -60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <span className="section-title">ABOUT ME</span>

        <h2>
          Passionate <span>Python Full Stack</span>
          <br />
          Developer
        </h2>

        <p>
          I am a <strong>B.Sc. Computer Science graduate</strong> and currently
          pursuing my <strong> Master of Computer Applications (MCA)</strong> at
          <strong> Dr. DY Patil Vidyapeeth, Pune</strong>. I am passionate about
          software development and continuously expanding my expertise in
          Python, Java, SQL, Web Development, and Data Science.
        </p>

        <p>
          I have hands-on knowledge of{" "}
          <strong>
            Python, Java, SQL, JavaScript, HTML5, CSS3, Django, React.js,
            MySQL, Git, GitHub, and VS Code
          </strong>
          . I enjoy building responsive, user-focused web applications while
          following clean coding practices.
        </p>

        <p>
          I am a quick learner, self-motivated, and enthusiastic about
          collaborating with teams to deliver impactful software solutions. I am
          currently seeking opportunities as a{" "}
          <strong>Software Developer, Python Developer,</strong> or{" "}
          <strong>Full Stack Developer.</strong>
        </p>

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
          <FaDownload className="download-icon" />
          Download Resume
       </a>
      </motion.div>

      <motion.div
        className="about-right"
        initial={{ opacity: 0, x: 60 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="about-card">

  <div className="info">
    <h3>🎓 Education</h3>
    <p>B.Sc. Computer Science</p>
    <small>MCA Pursuing - DY Patil College, Pune</small>
  </div>

  <div className="info">
    <h3>💻 Specialization</h3>
    <p>Python Full Stack Development</p>
  </div>

  <div className="info">
    <h3>🚀 Projects</h3>
    <p>4+ Full Stack Projects</p>
  </div>

  <div className="info">
    <h3>📍 Location</h3>
    <p>Maharashtra, India</p>
  </div>

  <div className="info">
    <h3>📧 Email</h3>
    <p>
      <a href="mailto:akshada86mane@gmail.com" className="email-link">
        akshada86mane@gmail.com
      </a>
    </p>
  </div>

</div>
      </motion.div>
    </section>
  );
}

export default About;