import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, Code2 } from "lucide-react";
import "./Hero.css";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-container">
        {/* Left side: Introduction */}
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="hero-greeting">
            <span className="hero-status"></span>
            AVAILABLE FOR OPPORTUNITIES
          </p>

          <h1>
            Hello, I'm <span className="text-accent">Tinsae</span>
            <br />I build things for the web.
          </h1>

          <h2>Aspiring Full-Stack Developer & Data Enthusiast</h2>

          <p className="hero-description">
            I enjoy turning ideas into practical digital solutions. My interests
            include full-stack development, data visualization, and building
            technology that solves real-world problems.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="hero-primary-btn">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="hero-secondary-btn">
              Let's Connect
            </a>
          </div>

          <div className="hero-socials">
            <span>Find me on</span>

            <a
              href="https://github.com/tin-blip"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/tinsae-fekadu/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

        {/* Right side: Developer visual */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="hero-visual-card">
            <div className="visual-header">
              <div className="visual-dots">
                <span></span>
                <span></span>
                <span></span>
              </div>
              <span>developer.js</span>
            </div>

            <div className="visual-code">
              <p>
                <span>01</span> <span className="code-purple">const</span>{" "}
                developer = {"{"}
              </p>
              <p>
                <span>02</span> &nbsp; name:{" "}
                <span className="code-green">'Tinsae Fekadu'</span>,
              </p>
              <p>
                <span>03</span> &nbsp; interests: [
              </p>
              <p>
                <span>04</span> &nbsp;&nbsp;{" "}
                <span className="code-green">'Web Development'</span>,
              </p>
              <p>
                <span>05</span> &nbsp;&nbsp;{" "}
                <span className="code-green">'Data Visualization'</span>
              </p>
              <p>
                <span>06</span> &nbsp; ],
              </p>
              <p>
                <span>07</span> &nbsp; mindset:{" "}
                <span className="code-green">'Always Learning'</span>
              </p>
              <p>
                <span>08</span> {"}"}
              </p>
            </div>

            <div className="visual-footer">
              <Code2 size={17} />
              <span>Building • Learning • Creating</span>
            </div>
          </div>

          <div className="hero-floating-tag">
            <span className="text-accent">✦</span> Turning ideas into reality
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
