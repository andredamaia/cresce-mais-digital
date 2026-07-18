"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import styles from "./Header.module.css";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const headerOffset = 80;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={`${styles.container} container`}>
        <a href="#" className={styles.logoContainer} onClick={(e) => handleNavClick(e, "hero")}>
          <Image
            src="/logo.jpg"
            alt="Cresce+ Logo"
            width={80}
            height={40}
            className={styles.logo}
            priority
          />
        </a>

        {/* Desktop Navigation */}
        <nav className={styles.nav}>
          <a href="#sobre" onClick={(e) => handleNavClick(e, "sobre")} className={styles.navLink}>Sobre</a>
          <a href="#servicos" onClick={(e) => handleNavClick(e, "servicos")} className={styles.navLink}>Serviços</a>
          <a href="#como-trabalhamos" onClick={(e) => handleNavClick(e, "como-trabalhamos")} className={styles.navLink}>Como Trabalhamos</a>
          <a href="#portfolio" onClick={(e) => handleNavClick(e, "portfolio")} className={styles.navLink}>Portfólio</a>
          <a href="#depoimentos" onClick={(e) => handleNavClick(e, "depoimentos")} className={styles.navLink}>Depoimentos</a>
          <a href="#planos" onClick={(e) => handleNavClick(e, "planos")} className={styles.navLink}>Planos</a>
          <a href="#faq" onClick={(e) => handleNavClick(e, "faq")} className={styles.navLink}>FAQ</a>
        </nav>

        <div className={styles.actions}>
          <a
            href="#cta"
            onClick={(e) => handleNavClick(e, "cta")}
            className={styles.ctaButton}
          >
            Solicitar Orçamento
          </a>
        </div>

        {/* Hamburguer Button */}
        <button
          className={`${styles.hamburger} ${isMobileMenuOpen ? styles.hamburgerActive : ""}`}
          onClick={toggleMobileMenu}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* Mobile Navigation Menu */}
      <div className={`${styles.mobileMenu} ${isMobileMenuOpen ? styles.mobileMenuOpen : ""}`}>
        <nav className={styles.mobileNav}>
          <a href="#sobre" onClick={(e) => handleNavClick(e, "sobre")} className={styles.mobileNavLink}>Sobre</a>
          <a href="#servicos" onClick={(e) => handleNavClick(e, "servicos")} className={styles.mobileNavLink}>Serviços</a>
          <a href="#como-trabalhamos" onClick={(e) => handleNavClick(e, "como-trabalhamos")} className={styles.mobileNavLink}>Como Trabalhamos</a>
          <a href="#portfolio" onClick={(e) => handleNavClick(e, "portfolio")} className={styles.mobileNavLink}>Portfólio</a>
          <a href="#depoimentos" onClick={(e) => handleNavClick(e, "depoimentos")} className={styles.mobileNavLink}>Depoimentos</a>
          <a href="#planos" onClick={(e) => handleNavClick(e, "planos")} className={styles.mobileNavLink}>Planos</a>
          <a href="#faq" onClick={(e) => handleNavClick(e, "faq")} className={styles.mobileNavLink}>FAQ</a>
          <a
            href="#cta"
            onClick={(e) => handleNavClick(e, "cta")}
            className={styles.mobileCtaButton}
          >
            Solicitar Orçamento
          </a>
        </nav>
      </div>
    </header>
  );
}
