import "./../styles/Projects.css";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Food Donation Platform",
    image: `${import.meta.env.BASE_URL}donation.jpeg`,
    tech: "Python • Django • SQLite",
    description:
      "Developed a full-stack Food Donation Platform using Python Django to connect food donors with NGOs, featuring authentication, donation management, volunteer support, and an admin dashboard.",
    github: "https://github.com/akshada86mane-rgb",
    demo: "#",
  },
  {
    title: "Focus Coaching Classes Website",
    image: `${import.meta.env.BASE_URL}images.jpeg`,
    tech: "React.js • HTML • CSS • JavaScript",
    description:
      "Built a modern educational website using React.js featuring responsive design, animated UI, course pages, blogs, gallery, contact page, and smooth user experience.",
    github: "https://github.com/akshada86mane-rgb",
    demo: "#",
  },
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <motion.span
        className="section-title"
        initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 120 }}
        viewport={{ once: true }}
      >
        ✨ MY PROJECTS
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Featured Projects
      </motion.h2>

      <motion.p
        className="project-text"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        viewport={{ once: true }}
      >
        Here are some of my academic and personal projects showcasing my
        experience in Full Stack Development.
      </motion.p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.div
            className="project-card"
            key={index}
            style={{
              width: "550px",
              minHeight: "720px",
            }}
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: index * 0.15, duration: 0.7 }}
            viewport={{ once: true }}
            whileHover={{
              y: -12,
              scale: 1.03,
            }}
          >
            <div
              className="project-image"
              style={{
                height: "350px",
                overflow: "hidden",
                borderRadius: "18px 18px 0 0",
              }}
            >
              <img
                src={project.image}
                alt={project.title}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block",
                }}
              />
            </div>

            <div
              className="project-content"
              style={{
                padding: "28px",
              }}
            >
              <h3
                style={{
                  fontSize: "1.7rem",
                  marginBottom: "12px",
                }}
              >
                {project.title}
              </h3>

              <span
                style={{
                  fontSize: "1.05rem",
                  fontWeight: "600",
                  color: "#7b2ff7",
                }}
              >
                {project.tech}
              </span>

              <p
                style={{
                  marginTop: "18px",
                  fontSize: "1rem",
                  lineHeight: "1.8",
                }}
              >
                {project.description}
              </p>

              <div
                className="project-buttons"
                style={{
                  marginTop: "30px",
                }}
              >
                <a href={project.github} target="_blank" rel="noreferrer">
                  <FaGithub /> GitHub
                </a>

                <a href={project.demo}>
                  <FaExternalLinkAlt /> Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Projects;