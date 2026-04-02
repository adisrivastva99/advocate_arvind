"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const toggleMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      const scrollY = window.scrollY;

      let current = "";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (scrollY >= sectionTop - 150) {
          current = section.getAttribute("id") || "";
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="navbar">
      <div className="container nav-container">
        <Link href="/#home" className="logo">
          <i className="ph-fill ph-scales"></i>
          <div>
            <h2>Advocate Arvind Kumar</h2>
            <span>Civil Court of Motihari</span>
          </div>
        </Link>

        <nav className={`nav-links ${isMobileMenuOpen ? "active" : ""}`}>
          <Link href="#home" style={{ color: activeSection === "home" ? "var(--text-primary)" : "var(--text-secondary)" }}>Home</Link>
          <Link href="#practice-areas" style={{ color: activeSection === "practice-areas" ? "var(--text-primary)" : "var(--text-secondary)" }}>Practice Areas</Link>
          <Link href="#experience" style={{ color: activeSection === "experience" ? "var(--text-primary)" : "var(--text-secondary)" }}>Experience</Link>
          <Link href="#testimonials" style={{ color: activeSection === "testimonials" ? "var(--text-primary)" : "var(--text-secondary)" }}>Testimonials</Link>
        </nav>

        <div className="nav-actions">
          <Link href="/consultation" className="btn btn-primary">Book Consultation</Link>
          <button className="mobile-menu-btn" aria-label="Toggle menu" onClick={toggleMenu}>
            <i className={`ph ${isMobileMenuOpen ? "ph-x" : "ph-list"}`}></i>
          </button>
        </div>
      </div>
    </header>
  );
}
