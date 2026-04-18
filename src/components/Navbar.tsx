"use client";

import { useState } from "react";
import FlowingMenu from "./FlowingMenu";

const navItems = ["Pages", "Services", "Blog", "Support"];

const mobileMenuItems = [
  {
    link: "#",
    text: "Home",
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=420&q=80",
  },
  {
    link: "#",
    text: "Pages",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=720&q=80",
  },
  {
    link: "#",
    text: "Services",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=720&q=80",
  },
  {
    link: "#",
    text: "Blog",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=720&q=80",
  },
  {
    link: "#",
    text: "Support",
    image:
      "https://images.unsplash.com/photo-1516321497487-e288fb19713f?auto=format&fit=crop&w=720&q=80",
  },
];

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  return (
    <header className="nexora-navbar interactive-fade-in">
      <a href="#" className="nexora-logo interactive-lift">
        <span className="nexora-logo-dot" aria-hidden="true">
          <svg
            className="nexora-logo-icon"
            viewBox="0 0 24 24"
            fill="currentColor"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M13.6 2.5L5 13.3H11L9.8 21.5L19 10.4H13.1L13.6 2.5Z"
            />
          </svg>
        </span>
        <span className="nexora-logo-text">Nexora</span>
      </a>

      <button
        type="button"
        className={`nexora-menu-toggle ${isMenuOpen ? "open" : ""}`}
        onClick={toggleMenu}
        aria-expanded={isMenuOpen}
        aria-controls="primary-nav"
        aria-label="Toggle navigation menu"
      >
        <span />
        <span />
        <span />
      </button>

      <nav id="primary-nav" className="nexora-nav" aria-label="Primary">
        <a
          href="#"
          className="nexora-nav-link active interactive-lift"
        >
          Home <span className="ms-1">▼</span>
        </a>
        {navItems.map((item) => (
          <a key={item} href="#" className="nexora-nav-link interactive-lift">
            {item}
          </a>
        ))}
      </nav>

      <div className={`nexora-mobile-panel ${isMenuOpen ? "open" : ""}`}>
        <FlowingMenu
          items={mobileMenuItems}
          speed={15}
          textColor="#ffffff"
          bgColor="#120F17"
          marqueeBgColor="#ffffff"
          marqueeTextColor="#120F17"
          borderColor="rgba(255,255,255,0.28)"
          onItemClick={() => setIsMenuOpen(false)}
        />
      </div>

      <button type="button" className="nexora-contact-btn interactive-lift">
        Contact Us
      </button>
    </header>
  );
}
