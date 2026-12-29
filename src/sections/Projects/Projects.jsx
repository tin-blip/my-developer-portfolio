import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Code2,
  FolderGit2,
} from 'lucide-react';
import './Projects.css';

function Projects() {
  const projects = [
    {
      number: "01",
      title: "AI-Powered ChatGPT Clone",
      category: "Full-Stack Development",
      description:
        "A conversational AI application with persistent chat history, a React interface, and a backend connected to the Gemini API.",
      technologies: ["React", "Node.js", "Express", "MySQL", "Gemini API"],
      github: "https://github.com/tin-blip/chatgpt-clone",
      demo: "https://tinsaedev.com/chatgpt",
    },
    {
      number: "02",
      title: "AI-Powered Forum",
      category: "Full-Stack Development",
      description:
        "A collaborative forum application featuring authentication and backend services, with AI-powered document question-answering functionality.",
      technologies: ["React", "Node.js", "MySQL", "REST API"],
      github: "https://github.com/tin-blip/Evangadi-Forum",
      demo: "https://tinsaedev.com/Evangadi-forum",
    },
    {
      number: "03",
      title: "Netflix Clone",
      category: "Frontend Development",
      description:
        "A Netflix-inspired streaming platform interface featuring a modern layout, movie and TV show sections, and a responsive user experience.",
      technologies: ["React", "Javascript", "CSS3", "TMDB API"],
      github: "https://github.com/tin-blip/netflix-clone",
      demo: "https://tinsaedev.com/netflix",
    },
    {
      number: "04",
      title: "Fraud Detection",
      category: "Data Science",
      description:
        "A machine learning project focused on analyzing transaction data and identifying potentially fraudulent activity.",
      technologies: ["Python", "Pandas", "Machine Learning"],
      github: "https://github.com/tin-blip/fraud-detection",
      demo: "",
    },
    {
      number: "05",
      title: "Credit Risk Analytics",
      category: "Machine Learning",
      description:
        "A credit risk modeling project involving feature engineering, model tracking, and an API for serving predictions.",
      technologies: ["Python", "FastAPI", "MLflow", "Docker"],
      github: "https://github.com/tin-blip/credit-risk-model",
      demo: "",
    },
    {
      number: "06",
      title: "Brent Oil Analysis",
      category: "Data Analytics",
      description:
        "An analytical project exploring historical Brent crude oil price data and market trends.",
      technologies: ["Python", "Pandas", "Data Visualization"],
      github: "https://github.com/tin-blip/brent-oil-analysis",
      demo: "",
    },
  ];

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">MY RECENT WORK</p>

          <h2 className="section-title">
            Featured <span className="text-accent">projects.</span>
          </h2>

          <p className="projects-subtitle">
            A selection of projects that reflect my interests, technical skills,
            and continuous learning journey.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              className="project-card"
              key={project.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="project-top">
                <div className="project-folder">
                  <FolderGit2 size={25} />
                </div>

                <span className="project-number">{project.number}</span>
              </div>

              <p className="project-category">{project.category}</p>

              <h3>{project.title}</h3>

              <p className="project-description">{project.description}</p>
              <div className="project-technologies">
                {project.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              <div className="project-links">
                {project.github ? (
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <Code2 size={17} />
                    Source Code
                    <ArrowUpRight size={15} />
                  </a>
                ) : (
                  <span className="project-link-placeholder">
                    <Code2 size={17} />
                    Repository coming soon
                  </span>
                )}

                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    Live Demo
                    <ArrowUpRight size={15} />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;