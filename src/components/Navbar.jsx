import { useState } from "react";
import "./Navbar.css";


const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="navbar">
      <div className="logo">MyPortfolio</div>

      <div className={`nav-links ${open ? "active" : ""}`}>
        <a href="#hero">Home</a>
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="menu-toggle" onClick={() => setOpen(!open)}>
        <div className={`bar ${open ? "rotate1" : ""}`}></div>
        <div className={`bar ${open ? "fade" : ""}`}></div>
        <div className={`bar ${open ? "rotate2" : ""}`}></div>
      </div>
    </div>
  );
};

export default Navbar;
