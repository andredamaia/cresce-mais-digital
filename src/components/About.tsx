import AnimatedSection from "./AnimatedSection";
import styles from "./About.module.css";

export default function About() {
  return (
    <section className={`${styles.about} section-padding`} id="sobre">
      <div className={`${styles.container} container`}>
        <div className={styles.grid}>
          {/* Left Column: Text & Metrics */}
          <AnimatedSection direction="right" className={styles.textSide}>
            <span className={styles.subtitle}>Sobre a Cresce+</span>
            <h2 className={styles.title}>
              Marketing que faz sua empresa crescer.
            </h2>
            <div className={styles.divider}></div>
            <p className={styles.paragraph}>
              Na <strong>Cresce+ Marketing Digital</strong>, acreditamos que toda empresa merece uma presença digital forte e profissional. Unimos criatividade, tecnologia e estratégia para desenvolver soluções que geram visibilidade, autoridade e resultados.
            </p>
            <p className={styles.paragraph}>
              Nosso objetivo é transformar ideias em experiências digitais, criando sites modernos e administrando redes sociais que realmente conectam marcas ao seu público de forma autêntica.
            </p>

            {/* Metrics */}
            <div className={styles.metrics}>
              <div className={styles.metricItem}>
                <h3 className={styles.metricNumber}>100%</h3>
                <p className={styles.metricLabel}>Exclusivo</p>
              </div>
              <div className={styles.metricItem}>
                <h3 className={styles.metricNumber}>+200</h3>
                <p className={styles.metricLabel}>Projetos Criados</p>
              </div>
              <div className={styles.metricItem}>
                <h3 className={styles.metricNumber}>24/7</h3>
                <p className={styles.metricLabel}>Suporte Ativo</p>
              </div>
            </div>
          </AnimatedSection>

          {/* Right Column: Creative Visual Grid representing values */}
          <AnimatedSection direction="left" className={styles.visualSide}>
            <div className={styles.cardsGrid}>
              <div className={`${styles.card} ${styles.cardStrategy}`}>
                <div className={styles.cardIcon}>
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.svgIcon}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                </div>
                <h4>Estratégia</h4>
                <p>Planejamento focado em alcançar os objetivos comerciais da sua empresa.</p>
              </div>

              <div className={`${styles.card} ${styles.cardDesign}`}>
                <div className={styles.cardIcon}>
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.svgIcon}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                  </svg>
                </div>
                <h4>Design</h4>
                <p>Interfaces modernas, limpas e que valorizam a identidade visual da sua marca.</p>
              </div>

              <div className={`${styles.card} ${styles.cardTech}`}>
                <div className={styles.cardIcon}>
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.svgIcon}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <h4>Tecnologia</h4>
                <p>Código limpo, sites responsivos e performance otimizada para buscadores.</p>
              </div>

              <div className={`${styles.card} ${styles.cardGrowth}`}>
                <div className={styles.cardIcon}>
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.svgIcon}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
                <h4>Crescimento</h4>
                <p>Resultados mensuráveis, aumento de conversões e geração de autoridade digital.</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
