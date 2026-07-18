"use client";

import { useState, useEffect, useRef } from "react";
import AnimatedSection from "./AnimatedSection";
import styles from "./Testimonials.module.css";

interface Testimonial {
  id: number;
  stars: number;
  text: string;
  name: string;
  role: string;
  company: string;
}

export default function Testimonials() {
  const [activeSlide, setActiveSlide] = useState(0);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      stars: 5,
      text: "Excelente atendimento e um site incrível. Nossa empresa recebeu muito mais contatos de clientes em potencial após o lançamento da nossa nova landing page.",
      name: "Dra. Mariana Costa",
      role: "Diretora Clínica",
      company: "OdontoLife"
    },
    {
      id: 2,
      stars: 5,
      text: "A gestão de redes sociais da Cresce+ mudou nosso posicionamento digital de patamar. Nossos conteúdos e Reels agora têm qualidade de cinema e geram engajamento de verdade.",
      name: "Felipe Melo",
      role: "Co-fundador",
      company: "ModaVibe"
    },
    {
      id: 3,
      stars: 5,
      text: "Investimento com retorno garantido. O tráfego pago triplicou a quantidade de leads qualificados que chegam no nosso time comercial todos os dias. Transparência nota 10 nos relatórios.",
      name: "Carlos Eduardo",
      role: "CEO",
      company: "Finanças+ App"
    }
  ];

  const resetTimeout = () => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }
  };

  useEffect(() => {
    resetTimeout();
    timeoutRef.current = setTimeout(
      () =>
        setActiveSlide((prevIndex) =>
          prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
        ),
      6000 // 6 seconds slide duration
    );

    return () => {
      resetTimeout();
    };
  }, [activeSlide, testimonials.length]);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className={`${styles.testimonials} section-padding`} id="depoimentos">
      <div className={`${styles.container} container`}>
        <AnimatedSection direction="up" className={styles.sectionHeader}>
          <span className={styles.sectionSubtitle}>Depoimentos</span>
          <h2 className={styles.sectionTitle}>O Que Dizem Nossos Clientes</h2>
          <div className={styles.divider}></div>
        </AnimatedSection>

        <div className={styles.sliderWrapper}>
          {/* Main Slide Panel */}
          <div className={styles.slider}>
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`${styles.slide} ${
                  index === activeSlide ? styles.slideActive : ""
                }`}
              >
                {/* 5 Stars */}
                <div className={styles.starsRow}>
                  {Array.from({ length: testimonial.stars }).map((_, idx) => (
                    <svg
                      key={idx}
                      className={styles.starIcon}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>

                <blockquote className={styles.quoteText}>
                  &ldquo;{testimonial.text}&rdquo;
                </blockquote>

                <div className={styles.clientMeta}>
                  <div className={styles.avatarPlaceholder}>
                    {testimonial.name.charAt(0)}
                  </div>
                  <div className={styles.clientDetails}>
                    <cite className={styles.clientName}>{testimonial.name}</cite>
                    <p className={styles.clientRole}>
                      {testimonial.role} &ndash;{" "}
                      <span className={styles.companyName}>
                        {testimonial.company}
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={handlePrev}
            className={`${styles.navBtn} ${styles.prevBtn}`}
            aria-label="Anterior"
          >
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              className={styles.navIcon}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={handleNext}
            className={`${styles.navBtn} ${styles.nextBtn}`}
            aria-label="Próximo"
          >
            <svg
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              className={styles.navIcon}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Slide Indicator Dots */}
          <div className={styles.dotsRow}>
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveSlide(index)}
                className={`${styles.dot} ${
                  index === activeSlide ? styles.dotActive : ""
                }`}
                aria-label={`Ir para slide ${index + 1}`}
              ></button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
