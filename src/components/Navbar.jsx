
import { useState } from "react";
import { motion } from "motion/react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Achievements", "#achievements"],
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const handleNavigation = (event, href) => {
    event.preventDefault();
    closeMenu();

    const target = document.querySelector(href);

    if (!target) return;

    const offset = 115;
    const targetPosition =
      target.getBoundingClientRect().top +
      window.scrollY -
      offset;

    window.scrollTo({
      top: targetPosition,
      behavior: "smooth",
    });
  };

  return (
    <motion.nav
      className="navbar"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <a
        href="#home"
        className="logo"
        onClick={(event) => handleNavigation(event, "#home")}
      >
        vidwath<span>.dev</span>
      </a>

      <div className="nav-links">
        {links.map(([name, href]) => (
          <a
            href={href}
            key={name}
            onClick={(event) => handleNavigation(event, href)}
          >
            {name}
          </a>
        ))}
      </div>

      <a
        href="#contact"
        className="nav-contact"
        onClick={(event) => handleNavigation(event, "#contact")}
      >
        Let's talk <ArrowUpRight size={15} />
      </a>

      <button
        type="button"
        className="mobile-menu-toggle"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={23} /> : <Menu size={23} />}
      </button>

      {menuOpen && (
        <div className="mobile-nav-menu">
          {links.map(([name, href]) => (
            <a
              href={href}
              key={name}
              onClick={(event) => handleNavigation(event, href)}
            >
              {name}
              <ArrowUpRight size={16} />
            </a>
          ))}

          <a
            href="#contact"
            onClick={(event) => handleNavigation(event, "#contact")}
          >
            Let's talk <ArrowUpRight size={16} />
          </a>
        </div>
      )}
    </motion.nav>
  );
}

export default Navbar;
