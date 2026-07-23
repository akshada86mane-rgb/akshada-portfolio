import "./../styles/Projects.css";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Food Donation Platform",
    image: "/donation.jpeg",
    tech: "Python • Django • SQLite",
    description:
      "Developed a full-stack Food Donation Platform using Python Django to reduce food wastage by connecting food donors with NGOs. Features include secure authentication, user dashboard, food donation management, volunteer registration, NGO matching, delivery tracking, contact, feedback, and an admin panel.",
    github: "https://github.com/akshada86mane-rgb",
    demo: "#",
  },
  
  {
    title: "Focus Coaching Classes Website",
    image: "/images.jpeg",
    tech: "React.js • HTML • CSS • JavaScript",
    description:
      "Built a modern educational website using React.js featuring course pages, blogs, gallery, latest updates, responsive design, smooth navigation, and an interactive contact section with professional UI/UX.",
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
            initial={{ opacity: 0, y: 60, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: index * 0.12, duration: 0.6 }}
            viewport={{ once: true }}
            whileHover={{ y: -12, scale: 1.02 }}
          >
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>

              <span>{project.tech}</span>

              <p>{project.description}</p>

              <div className="project-buttons">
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