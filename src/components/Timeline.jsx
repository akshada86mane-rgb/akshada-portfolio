import "./../styles/Timeline.css";
import { motion } from "framer-motion";

const timeline = [

    {
  year: "2020",
  title: "Secondary School Certificate (SSC)",
  college: "Pushpavati Rungta Kanya Vidyalaya",
  university: "Maharashtra State Board",
  marks: "SSC - 85.60%",
  description:
    "Successfully completed Secondary School Certificate (SSC) with 85.60%, building a strong academic foundation and developing analytical, communication, and problem-solving skills.",
},
  {
    year: "2020 - 2022",
    title: "Higher Secondary Education - Science",
    college: "K.K. Wagh Higher Secondary School & Junior College",
      university: "Maharashtra State Board",
    marks: "HSC - 61.33%",
    description:
      "Completed Higher Secondary Education in the Science stream, building a strong foundation in analytical thinking, problem-solving, and computer science fundamentals.",
  },
  {
    year: "2022 - 2025",
    title: "B.Sc Computer Science",
    college: "K.K. Wagh College, Nashik",
    university: "Savitribai Phule Pune University",
    marks: "CGPA - 8.38",
    description:
      "Completed B.Sc. Computer Science with strong knowledge of programming fundamentals, databases, web development, and software development concepts.",
  },
  {
    year: "2025 - Present",
    title: "Master of Computer Applications (MCA)",
    college: "Dr. D.Y. Patil Vidyapeeth , Pune",
    university: "Dnyan Prasad University",
    marks: "Pursuing",
    description:
      "Currently pursuing MCA while improving my skills in Python, Django, React, Java, SQL, Data Science, and Full Stack Development.",
  },
  {
    year: "2025",
    title: "Python Full Stack Developer",
    college: "Portfolio Projects",
    university: "Self Learning & Practical Projects",
    marks: "4+ Projects",
    description:
      "Developed projects including Food Donation Platform, Luggage Booking System, Focus Coaching Website, and Emergency Ambulance Portal.",
  },
];

function Timeline() {
  return (
    <section className="timeline-section" id="timeline">
      <motion.span
        className="section-title"
        initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 120 }}
        viewport={{ once: true }}
      >
        MY JOURNEY
      </motion.span>

      <h2>Education & Experience</h2>

      <div className="timeline">
        {timeline.map((item, index) => (
          <motion.div
            className="timeline-item"
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <div className="timeline-dot"></div>

            <div className="timeline-content">
              <span className="timeline-year">{item.year}</span>

              <h3>{item.title}</h3>

              <h4>{item.college}</h4>

              <p className="timeline-university">{item.university}</p>

              <p className="timeline-marks">{item.marks}</p>

              <p>{item.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default Timeline;