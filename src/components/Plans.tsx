"use client";

import AnimatedSection from "./AnimatedSection";
import styles from "./Plans.module.css";

interface PlanCardProps {
  name: string;
  tagline: string;
  features: string[];
  isPopular?: boolean;
  delay: number;
}

function PlanCard({ name, tagline, features, isPopular = false, delay }: PlanCardProps) {
  const handleScrollToCTA = () => {
    const targetElement = document.getElementById("cta");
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
    <AnimatedSection
      direction="up"
      delay={delay}
      className={`${styles.card} ${isPopular ? styles.popularCard : ""}`}
    >
      {isPopular && <div className={styles.popularBadge}>Mais Escolhido</div>}
      
      <div className={styles.cardHeader}>
        <h3 className={styles.planName}>{name}</h3>
        <p className={styles.planTagline}>{tagline}</p>
        <div className={styles.planDivider}></div>
      </div>

      <ul className={styles.featureList}>
        {features.map((feature, idx) => (
          <li key={idx} className={styles.featureItem}>
            <span className={styles.featureCheck}>
              <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.checkIcon}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 13l4 4L19 7" />
              </svg>
            </span>
            {feature}
          </li>
        ))}
      </ul>

      <button
        onClick={handleScrollToCTA}
        className={`${styles.planBtn} ${isPopular ? styles.popularBtn : styles.regularBtn}`}
      >
        Solicitar Orçamento
      </button>
    </AnimatedSection>
  );
}

export default function Plans() {
  const plansData = [
    {
      name: "Start",
      tagline: "Ideal para quem está começando a se posicionar.",
      features: [
        "Landing Page de Alta Conversão",
        "Configuração de Redes Sociais",
        "Calendário Editorial Mensal",
        "4 Artes / Posts por Mês",
        "Otimização de SEO Local (Google Meu Negócio)",
        "Suporte por E-mail em horário comercial"
      ]
    },
    {
      name: "Pro",
      tagline: "Mais conteúdo e crescimento digital constante.",
      features: [
        "Site Institucional Completo ou Landing Page",
        "Gestão de Redes Sociais Profissional",
        "12 Artes / Posts por Mês (Instagram/Facebook)",
        "4 Gravações de Reels / Stories Estruturados",
        "Configuração Básica de Tráfego Pago (Anúncios)",
        "Relatório Mensal de Desempenho",
        "Suporte prioritário via WhatsApp"
      ],
      isPopular: true
    },
    {
      name: "Premium",
      tagline: "Marketing completo para empresas que querem vender mais.",
      features: [
        "Site / E-commerce ou Sistema Web customizado",
        "Gestão Multi-canal Completa (Insta, Face, LinkedIn)",
        "20 Postagens Planejadas por Mês",
        "Produção de Conteúdo Presencial (Fotos e Vídeos)",
        "Gestão Avançada de Tráfego Pago (Google & Meta Ads)",
        "Design de Identidade Visual de Campanha",
        "Reuniões de Alinhamento Quinzenais",
        "Gerente de Conta Dedicado"
      ]
    }
  ];

  return (
    <section className={`${styles.plans} section-padding`} id="planos">
      <div className={`${styles.container} container`}>
        <AnimatedSection direction="up" className={styles.sectionHeader}>
          <span className={styles.sectionSubtitle}>Nossos Planos</span>
          <h2 className={styles.sectionTitle}>Planos Sob Medida Para Seu Negócio</h2>
          <div className={styles.divider}></div>
          <p className={styles.sectionTagline}>
            Escolha o pacote ideal para o momento atual da sua empresa. Todos os planos contam com a qualidade e compromisso de entrega Cresce+.
          </p>
        </AnimatedSection>

        <div className={styles.grid}>
          {plansData.map((plan, idx) => (
            <PlanCard
              key={idx}
              name={plan.name}
              tagline={plan.tagline}
              features={plan.features}
              isPopular={plan.isPopular}
              delay={idx * 150}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
