import { motion } from "framer-motion";
import { Code2, Database, Lightbulb, Rocket } from "lucide-react";
import "./About.css";

function About() {
  const highlights = [
    {
      icon: <Code2 size={22} />,
      title: "Full-Stack Development",
      description:
        "Building responsive interfaces and functional backend systems.",
    },
    {
      icon: <Database size={22} />,
      title: "Data & Analytics",
      description:
        "Exploring data to uncover patterns and meaningful insights.",
    },
    {
      icon: <Lightbulb size={22} />,
      title: "Problem Solving",
      description: "Turning complex problems into practical solutions.",
    },
    {
      icon: <Rocket size={22} />,
      title: "Continuous Learning",
      description: "Always exploring new technologies and improving my skills.",
    },
  ];

  return (
    <section id="about" className="about section">
      <div className="container">
        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="section-label">GET TO KNOW ME</p>
          <h2 className="section-title">
            A little about <span className="text-accent">me.</span>
          </h2>
        </motion.div>

        <div className="about-grid">
          <motion.div
            className="about-intro"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h3>
              Curious mind.{" "}
              <span className="text-accent">Creative builder.</span>
            </h3>

            <p>
              I'm an aspiring software developer interested in creating useful
              digital experiences through technology.
            </p>

            <p>
              My journey has been driven by curiosity, continuous learning, and
              a desire to solve real-world problems. I enjoy working across
              frontend development, backend systems, and data visualization.
            </p>

            <p>
              I believe good software is more than code. It's about
              understanding people's needs and building solutions that make a
              meaningful difference.
            </p>
          </motion.div>

          <div className="about-highlights">
            {highlights.map((item, index) => (
              <motion.div
                className="about-card"
                key={item.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="about-card-icon">{item.icon}</div>

                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
