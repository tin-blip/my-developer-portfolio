import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import './Navbar.css';

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'About', href: '#about' },
        { name: 'Skills', href: '#skills' },
        { name: 'Projects', href: '#projects' },
        { name: 'My Journey', href: '#experience' },
        { name: 'Contact', href: '#contact' },
    ];

    return (
        <header className="navbar">
            <div className="container navbar-inner">
        <a href="#home" className="navbar-logo">
            Tinsae<span className="text-accent"> Fekadu</span>
        </a>

        <nav className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
            {navLinks.map((link) => (
            <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
            >
                {link.name}
            </a>
            ))}
        </nav>

        <a href="#contact" className="navbar-cta">
            Let's Talk <ArrowUpRight size={16} />
        </a>

        <button
            className="navbar-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isMenuOpen}
        >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}

export default Navbar;