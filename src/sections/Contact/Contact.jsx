import { motion } from "framer-motion";
import { Mail, Send, ArrowUpRight } from "lucide-react";
import "./Contact.css";

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: "tinsaefekadu554@gmail.com",
    link: "mailto:tinsaefekadu554@gmail.com",
  },
  {
    label: "GitHub",
    value: "Explore my repositories",
    link: "https://github.com/tin-blip",
  },
  {
    label: "LinkedIn",
    value: "Connect professionally",
    link: "https://www.linkedin.com/in/tinsae-fekadu/",
  },
];

function Contact() {
  return (
    <section className="contact-section section" id="contact">
      <div className="container">
        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">GET IN TOUCH</span>

          <h2 className="section-title">
            Let's build something <span className="text-accent">together.</span>
          </h2>

          <p className="contact-description">
            I'm always interested in connecting with people, exploring
            opportunities, and collaborating on meaningful projects. Have an
            idea or opportunity? Let's talk.
          </p>

          <a
            href="mailto:your.email@example.com"
            className="contact-main-button"
          >
            <Send size={18} />
            Send me an email
            <ArrowUpRight size={18} />
          </a>

          <div className="contact-methods">
            {contactMethods.map((method) => {
              const Icon = method.icon;

              return (
                <a
                  href={method.link}
                  key={method.label}
                  className="contact-method"
                  target={method.label === "Email" ? undefined : "_blank"}
                  rel={method.label === "Email" ? undefined : "noreferrer"}
                >
                  <div className="contact-method-icon">
                    {Icon ? (
                      <Icon size={20} />
                    ) : (
                      <span className="contact-brand-icon">
                        {method.label === "GitHub" ? "GH" : "in"}
                      </span>
                    )}
                  </div>

                  <div>
                    <span>{method.label}</span>
                    <p>{method.value}</p>
                  </div>

                  <ArrowUpRight className="contact-arrow" size={18} />
                </a>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Contact;
