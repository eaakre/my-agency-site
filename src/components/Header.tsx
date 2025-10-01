import React, { useState } from "react";
import Link from "./Link.tsx";
import Drawer from "./Drawer.tsx";

const Header: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-background-primary">
      <div className="max-w-6xl mx-auto flex justify-between items-center py-2 px-4 md:px-0">
        <a href="/" className="font-bold text-xl">
          <img
            src="/images/logo-light.png"
            className="logo w-[200px] h-[100px] dark:hidden"
            alt="Logo"
          />
          <img
            src="/images/logo-dark.png"
            className="logo w-[200px] h-[100px] hidden dark:block"
            alt="Logo"
          />
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex space-x-6">
          <Link href="/services" variant="nav">
            Services
          </Link>
          <Link href="/portfolio" variant="nav">
            Portfolio
          </Link>
          <Link href="/about" variant="nav">
            About
          </Link>
          <Link href="/contact" variant="nav">
            Contact
          </Link>
        </nav>

        {/* Hamburger button */}
        <button
          className="md:hidden p-2 rounded hover:bg-background-secondary"
          onClick={() => setMenuOpen(true)}
          aria-label="Toggle Menu"
        >
          <svg
            className="w-12 h-12"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Drawer Menu */}
      <Drawer
        isOpen={menuOpen}
        onClose={() => setMenuOpen(false)}
        position="right"
      >
        <nav className="flex flex-col space-y-4">
          <Link
            href="/services"
            variant="nav"
            onClick={() => setMenuOpen(false)}
          >
            Services
          </Link>
          <Link
            href="/portfolio"
            variant="nav"
            onClick={() => setMenuOpen(false)}
          >
            Portfolio
          </Link>
          <Link href="/about" variant="nav" onClick={() => setMenuOpen(false)}>
            About
          </Link>
          <Link
            href="/contact"
            variant="nav"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>
        </nav>
      </Drawer>
    </header>
  );
};

export default Header;
