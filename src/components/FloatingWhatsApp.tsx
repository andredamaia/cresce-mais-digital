"use client";

import styles from "./FloatingWhatsApp.module.css";

export default function FloatingWhatsApp() {
  return (
    <div className={styles.widgetContainer}>
      {/* Floating Popup Drawer */}
      <div className={styles.popup}>
        <div className={styles.popupTitle}>WhatsApp Cresce+</div>
        <div className={styles.linksContainer}>
          <a
            href="https://wa.me/5511999999999?text=Ol%C3%A1%2C%20gostaria%20de%20solicitar%20um%20or%C3%A7amento%20com%20o%20setor%20comercial."
            target="_blank"
            rel="noopener noreferrer"
            className={styles.channelLink}
          >
            <span className={styles.dotIndicator}></span>
            <span>Comercial: (11) 99999-9999</span>
          </a>

          <a
            href="https://wa.me/5511988888888?text=Ol%C3%A1%2C%20preciso%20de%20suporte%20t%C3%A9cnico%20referente%20aos%20servi%C3%A7os."
            target="_blank"
            rel="noopener noreferrer"
            className={styles.channelLink}
          >
            <span className={styles.dotIndicator}></span>
            <span>Suporte: (11) 98888-8888</span>
          </a>
        </div>
      </div>

      {/* Floating Button itself */}
      <button className={styles.floatingButton} aria-label="Fale conosco no WhatsApp">
        <svg className={styles.whatsappIcon} fill="currentColor" viewBox="0 0 24 24">
          <path d="M12.004 2C6.48 2 2 6.48 2 12c0 1.76.46 3.42 1.34 4.89L2 22l5.3-1.39c1.42.77 3.03 1.2 4.7 1.2 5.52 0 10-4.48 10-10S17.52 2 12.004 2zm5.72 13.51c-.24.68-1.39 1.25-1.91 1.33-.45.07-.9-.02-2.89-.81-2.54-1.01-4.17-3.58-4.3-3.75-.13-.17-1.06-1.41-1.06-2.69 0-1.28.67-1.91.91-2.16.24-.25.53-.31.7-.31h.5c.17 0 .39.01.59.48.22.52.74 1.8.8 1.92.06.12.1.27.02.43-.08.16-.12.26-.24.4-.12.14-.26.31-.37.42-.12.13-.25.27-.11.51.14.24.63 1.03 1.35 1.67.93.83 1.71 1.09 1.95 1.21.24.12.38.1.52-.06.14-.16.59-.69.75-.93.16-.24.32-.2.55-.11.23.09 1.45.68 1.7.81.25.13.41.19.47.3.06.11.06.65-.18 1.33z" />
        </svg>
        <span className={styles.pulse}></span>
      </button>
    </div>
  );
}
