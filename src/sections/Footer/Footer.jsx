import { ArrowUp, Heart } from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <a href="#home" className="footer-logo">
            Tinsae Fekadu<span>.</span>
          </a>

          <p>Building ideas into digital experiences.</p>

          <a href="#home" className="back-to-top">
            Back to top <ArrowUp size={16} />
          </a>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Tinsae <span className="text-accent">Fekadu</span>. All rights reserved.</p>

          {/* <p className="footer-made">
            Made with <Heart size={14} /> and curiosity.
          </p> */}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
