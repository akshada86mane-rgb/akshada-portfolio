import "./../styles/navbar.css";
import { useState } from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="logo">
        <span>A</span>
        <h2>Akshada</h2>
      </div>

      <button
        className="menu-icon"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle Menu"
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li><a href="#home" className="active" onClick={closeMenu}>Home</a></li>
        <li><a href="#about" onClick={closeMenu}>About</a></li>
        <li><a href="#timeline" onClick={closeMenu}>Timeline</a></li>
        <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
        <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
        <li><a href="#contact" onClick={closeMenu}>Contact</a></li>
        
      </ul>

      <div className="nav-icons">
        <a href="mailto:akshada86mane@gmail.com"><FaEnvelope /></a>
        <a  href="https://www.linkedin.com/in/akshada-mane-7ab819249?utm_source=share_via&utm_content=profile&utm_medium=member_ios" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
        <a href="https://github.com/akshada86mane-rgb" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
      </div>
    </nav>
  );
}

export default Navbar;
