import { motion } from 'framer-motion';
import { BriefcaseBusiness, GraduationCap, Code2 } from 'lucide-react';
import './Experience.css';

const experiences = [
  {
    type: 'Project Experience',
    icon: Code2,
    title: 'AI-Powered Forum',
    organization: 'Evangadi',
    period: 'Team Project',
    description:
      'Collaborating on an AI-powered discussion platform, contributing to frontend authentication interfaces and backend document management features for a RAG-based PDF system.',
    highlights: [
      'Built login and registration interfaces using React.',
      'Worked with Node.js, Express.js, and MySQL.',
      'Implemented document retrieval, listing, and deletion endpoints with ownership checks.',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MySQL', 'REST API'],
  },
  {
    type: 'Training',
    icon: BriefcaseBusiness,
    title: 'AI Mastery Training Program',
    organization: 'Kifiya — Mastercard Foundation',
    period: '3-month intensive program · Cohort 9',
    description:
      'Participated in an intensive AI training program focused on practical learning through individual projects and hands-on assignments.',
    highlights: [
      'Completed weekly individual projects.',
      'Strengthened practical AI and problem-solving skills.',
    ],
    technologies: ['Python', 'AI', 'Data Analysis'],
  },
  {
    type: 'Training',
    icon: BriefcaseBusiness,
    title: 'Global Consumer Intelligence',
    organization: 'University of Tokyo — Matsuo Lab',
    period: '3-month intensive program',
    description:
      'Participated in data engineering training and worked toward a final project involving real-world data.',
    highlights: [
      'Developed practical data engineering knowledge.',
      'Worked on a final project as part of the program.',
    ],
    technologies: ['Data Engineering', 'Python'],
  },
  {
    type: 'Training',
    icon: GraduationCap,
    title: 'Data Structures and Algorithms Bootcamp',
    organization: 'Nexus',
    period: '2-month bootcamp',
    description:
      'Strengthened programming fundamentals and problem-solving through structured data structures and algorithms practice.',
    highlights: [
      'Practiced algorithmic thinking.',
      'Improved problem-solving skills through coding exercises.',
    ],
    technologies: ['Programming', 'Data Structures', 'Algorithms'],
  },
];

function Experience() {
  return (
    <section className="experience-section section" id="experience">
      <div className="container">
        <motion.div
          className="experience-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">MY JOURNEY</span>
          <h2 className="section-title">
            Experience & <span className="text-accent">Learning</span>
          </h2>
          <p>
            My journey through practical projects, technical training, and
            continuous learning.
          </p>
        </motion.div>

        <div className="experience-timeline">
          {experiences.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="experience-card"
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="experience-icon">
                  <Icon size={22} />
                </div>

                <div className="experience-content">
                  <div className="experience-meta">
                    <span className="experience-type">{item.type}</span>
                    <span className="experience-period">{item.period}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <h4>{item.organization}</h4>
                  <p className="experience-description">{item.description}</p>

                  <ul className="experience-highlights">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>

                  <div className="experience-technologies">
                    {item.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Experience;