"use client";

import styles from "./Hero.module.css";

export default function Hero() {
  const handleScrollTo = (targetId: string) => {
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
    <section className={styles.hero} id="hero">
      {/* Background Decorative Elements */}
      <div className={styles.glowBacklight}></div>
      <div className={`${styles.floatingSphere} ${styles.sphere1}`}></div>
      <div className={`${styles.floatingSphere} ${styles.sphere2}`}></div>
      <div className={`${styles.floatingSphere} ${styles.sphere3}`}></div>
      <div className={styles.gridOverlay}></div>

      <div className={`${styles.container} container`}>
        <div className={styles.content}>
          {/* <div className={styles.badge}>Agência de Marketing Digital</div> */}
          <h1 className={styles.title}>
            Transformamos sua presença digital em <span className={styles.highlight}>resultados reais</span>.
          </h1>
          <p className={styles.subtitle}>
            Criamos sites profissionais, gerenciamos redes sociais e desenvolvemos estratégias digitais para ajudar sua empresa a conquistar mais clientes, fortalecer sua marca e crescer no mercado.
          </p>
          <div className={styles.buttonGroup}>
            <button 
              onClick={() => handleScrollTo("cta")} 
              className={styles.primaryButton}
            >
              Solicitar Orçamento
            </button>
            <button 
              onClick={() => handleScrollTo("servicos")} 
              className={styles.secondaryButton}
            >
              Conhecer Serviços
            </button>
          </div>
        </div>

        {/* Right side: 3D-like Interactive SVG Mockup */}
        <div className={styles.visualContainer}>
          <div className={styles.visualWrapper}>
            <svg 
              className={styles.scene} 
              viewBox="0 0 500 450" 
              fill="none" 
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Abstract Orbit Lines */}
              <circle cx="250" cy="225" r="180" stroke="rgba(30, 62, 98, 0.2)" strokeWidth="1" strokeDasharray="5 5" />
              <circle cx="250" cy="225" r="120" stroke="rgba(241, 196, 15, 0.15)" strokeWidth="1" />

              {/* Glowing Background Mesh / Grid Lines */}
              <path d="M50 120 L450 120" stroke="rgba(30, 62, 98, 0.1)" strokeWidth="1" />
              <path d="M50 200 L450 200" stroke="rgba(30, 62, 98, 0.1)" strokeWidth="1" />
              <path d="M50 280 L450 280" stroke="rgba(30, 62, 98, 0.1)" strokeWidth="1" />
              <path d="M120 50 L120 380" stroke="rgba(30, 62, 98, 0.1)" strokeWidth="1" />
              <path d="M250 50 L250 380" stroke="rgba(30, 62, 98, 0.1)" strokeWidth="1" />
              <path d="M380 50 L380 380" stroke="rgba(30, 62, 98, 0.1)" strokeWidth="1" />

              {/* Background Glows */}
              <circle cx="250" cy="200" r="80" fill="url(#heroGlow)" opacity="0.4" />

              {/* Notebook Mockup (Isometric 3D) */}
              <g className={styles.laptop}>
                {/* Laptop Screen Back */}
                <path d="M110 250 L290 150 L290 270 L110 370 Z" fill="#0E1E38" stroke="#1E3E62" strokeWidth="2" />
                {/* Laptop Screen Content Area */}
                <path d="M120 255 L280 166 L280 260 L120 350 Z" fill="#FFFFFF" />
                {/* Screen Content details */}
                <path d="M130 268 L170 245" stroke="#0B192C" strokeWidth="4" strokeLinecap="round" />
                <path d="M130 280 L230 224" stroke="#506275" strokeWidth="2" strokeLinecap="round" />
                <path d="M130 290 L200 250" stroke="#506275" strokeWidth="2" strokeLinecap="round" />
                <path d="M130 300 L250 233" stroke="#506275" strokeWidth="2" strokeLinecap="round" />
                {/* Inner Laptop chart dashboard */}
                <rect x="0" y="0" width="40" height="40" transform="matrix(0.866 -0.5 0 1 140 315)" fill="#F8F9FC" rx="4" />
                <path d="M145 320 L160 305 L170 312 L180 295" stroke="#F1C40F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                
                {/* Laptop Keyboard Base */}
                <path d="M90 350 L110 250 L290 150 L310 230 Z" fill="#1E3E62" opacity="0.3" /> {/* shadow */}
                <path d="M110 370 L280 275 L360 320 L190 415 Z" fill="#0B192C" stroke="#1E3E62" strokeWidth="2" />
                {/* Laptop Keyboard trackpad */}
                <path d="M185 385 L225 363 L245 373 L205 395 Z" fill="#1E3E62" />
                {/* Screen reflection highlight */}
                <path d="M230 194 L280 166 L280 220 Z" fill="rgba(255, 255, 255, 0.15)" />
              </g>

              {/* Smartphone Mockup */}
              <g className={styles.phone}>
                {/* Phone Body */}
                <rect x="330" y="180" width="70" height="130" rx="10" fill="#0B192C" stroke="#1E3E62" strokeWidth="3" transform="rotate(-5 365 245)" />
                {/* Phone Screen */}
                <rect x="334" y="186" width="62" height="118" rx="6" fill="#FFFFFF" transform="rotate(-5 365 245)" />
                {/* Phone Screen details (Social feed mock) */}
                <circle cx="350" cy="205" r="8" fill="#F1C40F" transform="rotate(-5 365 245)" />
                <rect x="364" y="198" width="24" height="6" rx="2" fill="#0B192C" transform="rotate(-5 365 245)" />
                <rect x="364" y="206" width="16" height="4" rx="2" fill="#506275" transform="rotate(-5 365 245)" />
                
                <rect x="342" y="222" width="46" height="46" rx="4" fill="#F8F9FC" transform="rotate(-5 365 245)" />
                <circle cx="365" cy="245" r="10" fill="rgba(241, 196, 15, 0.2)" transform="rotate(-5 365 245)" />
                <path d="M360 248 L365 240 L370 248" stroke="#F1C40F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" transform="rotate(-5 365 245)" />
                
                <rect x="342" y="276" width="46" height="4" rx="2" fill="#506275" transform="rotate(-5 365 245)" />
                <rect x="342" y="284" width="30" height="4" rx="2" fill="#8E9EA5" transform="rotate(-5 365 245)" />
                {/* Speaker */}
                <line x1="360" y1="184" x2="370" y2="183" stroke="#1E3E62" strokeWidth="2" strokeLinecap="round" />
              </g>

              {/* Growth Chart (Floating 3D graph board) */}
              <g className={styles.chartBoard}>
                {/* Board Back */}
                <path d="M220 80 L350 40 L390 120 L260 160 Z" fill="rgba(255, 255, 255, 0.9)" stroke="#1E3E62" strokeWidth="1.5" />
                {/* Grid lines on board */}
                <path d="M242 73 L372 33" stroke="rgba(30, 62, 98, 0.1)" strokeWidth="1" />
                <path d="M253 95 L383 55" stroke="rgba(30, 62, 98, 0.1)" strokeWidth="1" />
                <path d="M264 117 L394 77" stroke="rgba(30, 62, 98, 0.1)" strokeWidth="1" />
                {/* Gold chart lines rising */}
                <path 
                  className={styles.chartLine}
                  d="M235 120 L275 90 L315 105 L355 60" 
                  stroke="#F1C40F" 
                  strokeWidth="3.5" 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  fill="none" 
                />
                {/* Chart Nodes */}
                <circle cx="235" cy="120" r="4" fill="#0B192C" stroke="#F1C40F" strokeWidth="1.5" />
                <circle cx="275" cy="90" r="4" fill="#0B192C" stroke="#F1C40F" strokeWidth="1.5" />
                <circle cx="315" cy="105" r="4" fill="#0B192C" stroke="#F1C40F" strokeWidth="1.5" />
                <circle cx="355" cy="60" r="6" fill="#F1C40F" />
                {/* Glowing shadow on chart node */}
                <circle cx="355" cy="60" r="10" fill="rgba(241, 196, 15, 0.3)" />
              </g>

              {/* Floating Orbiting Spheres (3D shaded) */}
              <g className={styles.orbitingElement1}>
                <circle cx="90" cy="140" r="12" fill="url(#goldSphere)" />
                <circle cx="90" cy="140" r="12" fill="rgba(255, 255, 255, 0.1)" />
              </g>
              <g className={styles.orbitingElement2}>
                <circle cx="280" cy="330" r="8" fill="url(#blueSphere)" />
              </g>
              <g className={styles.orbitingElement3}>
                <circle cx="410" cy="130" r="15" fill="url(#goldSphere)" />
              </g>
              <g className={styles.orbitingElement4}>
                <circle cx="160" cy="70" r="7" fill="url(#blueSphere)" />
              </g>

              {/* Definitions for Gradients */}
              <defs>
                <radialGradient id="heroGlow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#F1C40F" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#F1C40F" stopOpacity="0" />
                </radialGradient>
                
                <radialGradient id="goldSphere" cx="30%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#FFE066" />
                  <stop offset="70%" stopColor="#F1C40F" />
                  <stop offset="100%" stopColor="#B7950B" />
                </radialGradient>

                <radialGradient id="blueSphere" cx="30%" cy="30%" r="70%">
                  <stop offset="0%" stopColor="#5DADE2" />
                  <stop offset="70%" stopColor="#1E3E62" />
                  <stop offset="100%" stopColor="#0B192C" />
                </radialGradient>
              </defs>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
