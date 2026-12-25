import { motion } from "framer-motion";
import {
  Monitor,
  Server,
  Database,
  BarChart3,
  Code2,
  Wrench,
} from "lucide-react";
import "./Skills.css";

function Skills() {
  const skillCategories = [
    {
      icon: <Monitor size={24} />,
      title: "Frontend Development",
      description: "Creating responsive and interactive user interfaces.",
      skills: ["React", "JavaScript", "HTML5", "CSS3"],
    },
    {
      icon: <Server size={24} />,
      title: "Backend Development",
      description: "Building APIs and server-side applications.",
      skills: ["Node.js", "Express.js", "FastAPI"],
    },
    {
      icon: <Database size={24} />,
      title: "Databases",
      description: "Designing and managing application data.",
      skills: ["MySQL", "MongoDB"],
    },
    {
      icon: <BarChart3 size={24} />,
      title: "Data & Analytics",
      description: "Exploring data and extracting useful insights.",
      skills: ["Python", "Pandas", "NumPy", "Matplotlib"],
    },
    {
      icon: <Code2 size={24} />,
      title: "Programming",
      description: "Writing structured code to solve problems.",
      skills: ["JavaScript", "Python"],
    },
    {
      icon: <Wrench size={24} />,
      title: "Tools & Workflow",
      description: "Working with development and collaboration tools.",
      skills: ["Git", "GitHub", "Docker", "MLflow"],
    },
  ];

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">WHAT I WORK WITH</p>

          <h2 className="section-title">
            My technical <span className="text-accent">toolkit.</span>
          </h2>

          <p className="skills-subtitle">
            Technologies and tools I use to turn ideas into practical solutions.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <motion.div
              className="skill-card"
              key={category.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="skill-icon">{category.icon}</div>

              <h3>{category.title}</h3>

              <p>{category.description}</p>

              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
