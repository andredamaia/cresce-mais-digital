"use client";

import { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import styles from "./FAQ.module.css";

interface FAQItem {
  question: string;
  answer: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "Quanto tempo leva para fazer um site?",
      answer: "O tempo médio de desenvolvimento é de 15 a 30 dias úteis, variando conforme a complexidade do projeto e o tempo de resposta no envio de informações pela empresa. Projetos mais simples, como Landing Pages, podem ser entregues em até 7 a 10 dias úteis."
    },
    {
      question: "Vocês fazem somente Instagram?",
      answer: "Não! Realizamos a gestão profissional de diversas redes sociais, incluindo Facebook, LinkedIn e TikTok. Planejamos estratégias adequadas para cada canal para garantir que sua marca alcance o público certo na plataforma mais relevante."
    },
    {
      question: "Vocês trabalham com tráfego pago?",
      answer: "Sim! Criamos, gerenciamos e otimizamos campanhas no Google Ads (rede de pesquisa, display e YouTube) e Meta Ads (Instagram e Facebook), com foco na captação de leads qualificados, aumento de vendas e visibilidade de marca."
    },
    {
      question: "O site aparece no Google?",
      answer: "Sim. Todos os sites desenvolvidos pela Cresce+ são construídos seguindo rigorosamente as melhores práticas de SEO (Search Engine Optimization). Eles são indexados e estruturados para que os mecanismos de busca encontrem e posicionem sua empresa de forma otimizada."
    },
    {
      question: "Posso contratar apenas um serviço?",
      answer: "Com certeza! Nossas soluções são modulares. Você pode contratar apenas a criação de um site institucional, apenas a gestão de anúncios de tráfego pago, ou integrar todas as nossas frentes para ter uma assessoria de marketing digital completa."
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className={`${styles.faq} section-padding`} id="faq">
      <div className={`${styles.container} container`}>
        <AnimatedSection direction="up" className={styles.sectionHeader}>
          <span className={styles.sectionSubtitle}>Dúvidas Comuns</span>
          <h2 className={styles.sectionTitle}>Perguntas Frequentes</h2>
          <div className={styles.divider}></div>
        </AnimatedSection>

        <div className={styles.faqList}>
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <AnimatedSection
                key={index}
                direction="up"
                delay={index * 100}
                className={`${styles.faqItem} ${isOpen ? styles.faqItemOpen : ""}`}
              >
                <button
                  className={styles.questionButton}
                  onClick={() => toggleFAQ(index)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.questionText}>{faq.question}</span>
                  <span className={styles.iconWrapper}>
                    <svg
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      className={`${styles.arrowIcon} ${isOpen ? styles.arrowIconRotated : ""}`}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </span>
                </button>

                {/* Smooth Height Expansion Container using CSS Grid auto height transition */}
                <div className={styles.answerWrapper}>
                  <div className={styles.answerContent}>
                    <p className={styles.answerText}>{faq.answer}</p>
                  </div>
                </div>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}
