"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";
import styles from "./Portfolio.module.css";

interface Project {
  id: number;
  title: string;
  category: string;
  image: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  link: string;
}

export default function Portfolio() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      id: 1,
      title: "OdontoLife",
      category: "Desenvolvimento de Site / Landing Page",
      image: "/portfolio-odontolife.jpg",
      shortDescription: "Landing page profissional desenvolvida para clínica odontológica com foco em agendamentos online.",
      fullDescription: "A clínica OdontoLife precisava aumentar seu volume de contatos e facilitar o agendamento de consultas. Desenvolvemos uma Landing Page otimizada para SEO, ultra-rápida, com formulários integrados e botão direto para o WhatsApp, resultando em um aumento de 45% nos agendamentos mensais da clínica.",
      technologies: ["React", "Next.js", "CSS Modules", "SEO Otimizado", "API Google Maps"],
      link: "https://odontolife-mockup.com"
    },
    {
      id: 2,
      title: "ModaVibe E-commerce",
      category: "Loja Virtual / E-commerce",
      image: "/portfolio-modavibe.jpg",
      shortDescription: "Plataforma de e-commerce minimalista para uma marca de roupas de alta costura, integrada com pagamentos.",
      fullDescription: "A ModaVibe buscava um canal direto de vendas que passasse o aspecto premium da marca de roupas. Implementamos uma loja virtual com navegação fluida, filtros avançados de busca, checkout simplificado de um passo e integração completa com gateways de pagamento, alavancando as vendas online em 68% no primeiro trimestre pós-lançamento.",
      technologies: ["Next.js", "TypeScript", "Vanilla CSS", "Stripe API", "Node.js"],
      link: "https://modavibe-mockup.com"
    },
    {
      id: 3,
      title: "Finanças+ Dashboard",
      category: "Sistema Web / SaaS",
      image: "/portfolio-financas.jpg",
      shortDescription: "Painel administrativo de finanças pessoais com gráficos interativos e relatórios de fluxo de caixa.",
      fullDescription: "Desenvolvimento de um sistema SaaS completo para controle financeiro pessoal e empresarial. O painel exibe relatórios detalhados de despesas e receitas em tempo real, utilizando gráficos interativos de alta performance, e inclui ferramentas de conciliação bancária automática com criptografia ponta a ponta.",
      technologies: ["React", "TypeScript", "Recharts", "Node.js", "PostgreSQL"],
      link: "https://financasplus-mockup.com"
    }
  ];

  // Prevent scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedProject]);

  return (
    <section className={`${styles.portfolio} section-padding`} id="portfolio">
      <div className={`${styles.container} container`}>
        <AnimatedSection direction="up" className={styles.sectionHeader}>
          <span className={styles.sectionSubtitle}>Nossos Cases</span>
          <h2 className={styles.sectionTitle}>Projetos que Impulsionam Marcas</h2>
          <div className={styles.divider}></div>
          <p className={styles.sectionTagline}>
            Explore alguns dos trabalhos recentes que desenvolvemos para ajudar empresas a se destacarem e conquistarem mais espaço no mercado.
          </p>
        </AnimatedSection>

        <div className={styles.grid}>
          {projects.map((project, index) => (
            <AnimatedSection
              key={project.id}
              direction="up"
              delay={index * 150}
              className={styles.card}
            >
              <div 
                className={styles.imageWrapper}
                onClick={() => setSelectedProject(project)}
              >
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className={styles.projectImage}
                />
                <div className={styles.hoverOverlay}>
                  <span className={styles.viewDetailsBtn}>Visualizar Caso</span>
                </div>
              </div>
              <div className={styles.cardContent}>
                <span className={styles.projectCategory}>{project.category}</span>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <p className={styles.projectDescription}>{project.shortDescription}</p>
                <button
                  onClick={() => setSelectedProject(project)}
                  className={styles.learnMoreBtn}
                >
                  Ver Detalhes
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.arrowIcon}>
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>

      {/* Modal Overlay */}
      {selectedProject && (
        <div 
          className={styles.modalOverlay}
          onClick={() => setSelectedProject(null)}
        >
          <div 
            className={styles.modalContent}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button 
              className={styles.closeBtn}
              onClick={() => setSelectedProject(null)}
              aria-label="Fechar"
            >
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.closeIcon}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className={styles.modalGrid}>
              <div className={styles.modalVisual}>
                <div className={styles.modalImageContainer}>
                  <Image
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    fill
                    sizes="(max-width: 992px) 100vw, 50vw"
                    className={styles.modalImage}
                  />
                </div>
              </div>
              
              <div className={styles.modalText}>
                <span className={styles.modalCategory}>{selectedProject.category}</span>
                <h3 className={styles.modalTitle}>{selectedProject.title}</h3>
                <div className={styles.modalDivider}></div>
                
                <h4 className={styles.modalSubheading}>Sobre o Projeto</h4>
                <p className={styles.modalDescription}>{selectedProject.fullDescription}</p>
                
                <h4 className={styles.modalSubheading}>Tecnologias Utilizadas</h4>
                <div className={styles.techTags}>
                  {selectedProject.technologies.map((tech, idx) => (
                    <span key={idx} className={styles.techTag}>{tech}</span>
                  ))}
                </div>
                
                <a 
                  href={selectedProject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.modalCtaBtn}
                  onClick={(e) => {
                    e.preventDefault();
                    alert(`Direcionando para o projeto demonstrativo: ${selectedProject.title}`);
                  }}
                >
                  Conhecer Projeto Online
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
