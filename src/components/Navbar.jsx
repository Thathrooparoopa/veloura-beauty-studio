import { useState } from "react";
import { FiArrowUpRight, FiMenu, FiScissors, FiX } from "react-icons/fi";

function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Services", "#services"],
    ["Gallery", "#gallery"],
    ["Pricing", "#pricing"],
    ["Testimonials", "#testimonials"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="navbar">
      <a className="brand" href="#home">
        <FiScissors />
        <span>Veloura</span>
        <small>BEAUTY STUDIO</small>
      </a>

      <nav className={open ? "nav-links open" : "nav-links"}>
        {links.map(([name, link]) => (
          <a key={name} href={link} onClick={() => setOpen(false)}>
            {name}
          </a>
        ))}
      </nav>

      <a className="nav-book" href="#contact">
        Book Now <FiArrowUpRight />
      </a>

      <button className="mobile-menu" onClick={() => setOpen(!open)}>
        {open ? <FiX /> : <FiMenu />}
      </button>
    </header>
  );
}

export default Navbar;