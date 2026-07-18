"use client";

import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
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
    <footer className={styles.footer} id="contato">
      <div className={`${styles.container} container`}>
        <div className={styles.topRow}>
          {/* Brand Logo */}
          <div className={styles.logoContainer}>
            <Image
              src="/logo.jpg"
              alt="Cresce+ Logo"
              width={130}
              height={37}
              className={styles.logo}
            />
          </div>

          {/* Minimalist Navigation */}
          <nav className={styles.navLinks}>
            <a href="#sobre" onClick={(e) => handleNavClick(e, "sobre")} className={styles.navLink}>Sobre</a>
            <a href="#servicos" onClick={(e) => handleNavClick(e, "servicos")} className={styles.navLink}>Serviços</a>
            <a href="#como-trabalhamos" onClick={(e) => handleNavClick(e, "como-trabalhamos")} className={styles.navLink}>Processo</a>
            <a href="#portfolio" onClick={(e) => handleNavClick(e, "portfolio")} className={styles.navLink}>Portfólio</a>
            <a href="#planos" onClick={(e) => handleNavClick(e, "planos")} className={styles.navLink}>Planos</a>
            <a href="#faq" onClick={(e) => handleNavClick(e, "faq")} className={styles.navLink}>FAQ</a>
          </nav>

          {/* Social Icons */}
          <div className={styles.socials}>
            <a href="https://wa.me/5511999999999" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className={styles.socialLink}>
              <svg className={styles.socialIcon} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.004 2C6.48 2 2 6.48 2 12c0 1.76.46 3.42 1.34 4.89L2 22l5.3-1.39c1.42.77 3.03 1.2 4.7 1.2 5.52 0 10-4.48 10-10S17.52 2 12.004 2zm5.72 13.51c-.24.68-1.39 1.25-1.91 1.33-.45.07-.9-.02-2.89-.81-2.54-1.01-4.17-3.58-4.3-3.75-.13-.17-1.06-1.41-1.06-2.69 0-1.28.67-1.91.91-2.16.24-.25.53-.31.7-.31h.5c.17 0 .39.01.59.48.22.52.74 1.8.8 1.92.06.12.1.27.02.43-.08.16-.12.26-.24.4-.12.14-.26.31-.37.42-.12.13-.25.27-.11.51.14.24.63 1.03 1.35 1.67.93.83 1.71 1.09 1.95 1.21.24.12.38.1.52-.06.14-.16.59-.69.75-.93.16-.24.32-.2.55-.11.23.09 1.45.68 1.7.81.25.13.41.19.47.3.06.11.06.65-.18 1.33z"/>
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram" className={styles.socialLink}>
              <svg className={styles.socialIcon} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className={styles.socialLink}>
              <svg className={styles.socialIcon} fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"/>
              </svg>
            </a>
          </div>
        </div>

        <div className={styles.dividerLine}></div>

        <div className={styles.bottomRow}>
          <div className={styles.copyright}>
            <p>&copy; {currentYear} Cresce+ Digital. Todos os direitos reservados.</p>
            <p className={styles.cnpj}>CNPJ: 00.000.000/0001-00</p>
          </div>
          <div className={styles.contactMinimal}>
            <span>contato@crescemais.com</span>
            <span className={styles.dot}>•</span>
            <span>(11) 99999-9999</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
