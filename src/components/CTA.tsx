"use client";

import AnimatedSection from "./AnimatedSection";
import styles from "./CTA.module.css";

export default function CTA() {
  const handleWhatsAppContact = () => {
    // Open standard whatsapp message template
    window.open("https://wa.me/5500999999999?text=Olá,%20gostaria%20de%20solicitar%20um%20orçamento%20com%20a%20Cresce+", "_blank");
  };

  return (
    <section className={styles.cta} id="cta">
      {/* Abstract Grid and Shapes */}
      <div className={styles.glowBacklight}></div>
      <div className={styles.circle1}></div>
      <div className={styles.circle2}></div>
      
      <div className={`${styles.container} container`}>
        <div className={styles.wrapper}>
          <AnimatedSection direction="up" className={styles.content}>
            <span className={styles.badge}>Dê o Próximo Passo</span>
            <h2 className={styles.title}>Sua empresa merece crescer no digital.</h2>
            <p className={styles.text}>
              Vamos conversar sobre como podemos ajudar sua marca a conquistar mais clientes, se posicionar de forma profissional e multiplicar seus resultados.
            </p>
            <button 
              onClick={handleWhatsAppContact}
              className={styles.ctaBtn}
            >
              Solicitar Orçamento
              <svg fill="currentColor" viewBox="0 0 24 24" className={styles.btnIcon}>
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.455L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.625 1.451 5.403.002 9.799-4.382 9.802-9.77.001-2.61-1.01-5.063-2.846-6.899-1.837-1.836-4.29-2.845-6.901-2.845-5.409 0-9.804 4.382-9.807 9.771-.001 1.557.41 3.078 1.192 4.413l-.978 3.57 3.661-.96-.048.027zm10.742-7.447c-.292-.146-1.73-.853-1.997-.951-.267-.098-.461-.146-.655.146-.194.291-.75.951-.918 1.146-.168.194-.337.219-.63.073-.292-.146-1.233-.454-2.35-1.45-8.67-.77-1.451-1.354-1.636-1.5-.188-.145-.188-.291-.073-.437.104-.131.292-.34.439-.51.146-.17.194-.291.292-.485.097-.194.048-.364-.024-.51-.073-.146-.655-1.579-.899-2.162-.237-.569-.478-.49-.655-.499-.17-.008-.364-.01-.559-.01-.194 0-.51.073-.777.364-.267.291-1.02.995-1.02 2.428 0 1.433 1.044 2.816 1.19 3.01.146.194 2.055 3.138 4.977 4.399.695.3 1.237.479 1.662.613.698.222 1.332.19 1.834.115.56-.084 1.73-.706 1.973-1.385.243-.679.243-1.262.17-1.385-.073-.122-.267-.194-.559-.34z"/>
              </svg>
            </button>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
