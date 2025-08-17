import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import "./index.scss";

const NavBar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`header ${isScrolled ? "scrolled" : ""}`}>
      <div className="container">
        {/* Logo */}
        <a href="/" className="logo">
          <img
            src={
              isScrolled
                ? "/logos/dex-agency-logo.png"
                : "/logos/dex-agency-logo-white.png"
            }
            alt="Dex Agency Logo"
          />
          <span className={isScrolled ? "text-dark" : "text-light"}>
            DEX<span>AGENCY</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="nav-links">
          <a href="#models">Models</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>

        {/* Mobile Menu Toggle */}
        <button className="menu-btn" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Nav */}
        <div className={`mobile-nav ${isOpen ? "open" : ""}`}>
          <a href="#models" onClick={() => setIsOpen(false)}>Models</a>
          <a href="#about" onClick={() => setIsOpen(false)}>About</a>
          <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
      </div>
    </header>
  );
};

export default NavBar;
