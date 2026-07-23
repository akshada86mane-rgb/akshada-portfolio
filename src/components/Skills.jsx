import "./../styles/skills.css";
import { motion } from "framer-motion";

import {
  FaPython,
  FaJava,
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaGitAlt,
  FaGithub,
  FaDatabase,
} from "react-icons/fa";

import { SiDjango, SiMysql, SiSqlite } from "react-icons/si";
import { VscCode } from "react-icons/vsc";

function Skills() {
  const skills = [
    { icon: <FaPython />, name: "Python" },
    { icon: <FaJava />, name: "Java" },
    { icon: <FaJs />, name: "JavaScript" },
    { icon: <FaHtml5 />, name: "HTML5" },
    { icon: <FaCss3Alt />, name: "CSS3" },
    { icon: <FaReact />, name: "React.js" },
    { icon: <SiDjango />, name: "Django" },
    { icon: <SiMysql />, name: "MySQL" },
    { icon: <SiSqlite />, name: "SQLite" },
    { icon: <FaDatabase />, name: "Data Science" },
    { icon: <FaGitAlt />, name: "Git" },
    { icon: <FaGithub />, name: "GitHub" },
    { icon: <VscCode />, name: "VS Code" },
  ];

  return (
    <section className="skills-section" id="skills">
      <motion.span
        className="section-title"
        initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 120 }}
        viewport={{ once: true }}
      >
        ✨ MY SKILLS
      </motion.span>

      <motion.h2
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        Technical Skills
      </motion.h2>

      <motion.p
        className="skills-text"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        viewport={{ once: true }}
      >
        Technologies and tools I use to build modern, responsive, scalable and
        user-friendly web applications.
      </motion.p>

      <div className="skills-grid">
        {skills.map((skill, index) => (
          <motion.div
            className="skill-box"
            key={index}
            initial={{ opacity: 0, y: 60, scale: 0.8 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: index * 0.08, duration: 0.5 }}
            viewport={{ once: true }}
            whileHover={{ y: -12, scale: 1.08, rotate: 2 }}
          >
            <motion.div
              className="skill-icon"
              whileHover={{ rotate: 360, scale: 1.2 }}
              transition={{ duration: 0.6 }}
            >
              {skill.icon}
            </motion.div>

            <h3>{skill.name}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Skills;