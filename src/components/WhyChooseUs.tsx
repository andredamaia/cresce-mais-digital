import AnimatedSection from "./AnimatedSection";
import styles from "./WhyChooseUs.module.css";

interface FeatureCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  delay: number;
}

function FeatureCard({ title, description, icon, delay }: FeatureCardProps) {
  return (
    <AnimatedSection direction="up" delay={delay} className={styles.card}>
      <div className={styles.iconContainer}>{icon}</div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDescription}>{description}</p>
    </AnimatedSection>
  );
}

export default function WhyChooseUs() {
  const features = [
    {
      title: "Atendimento personalizado",
      description: "Tratamos seu negócio de forma única, com atendimento próximo, consultivo e adaptado ao seu ritmo.",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.svgIcon}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      title: "Projetos exclusivos",
      description: "Sem templates prontos ou cópias. Desenvolvemos designs sob medida para refletir a essência da sua marca.",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.svgIcon}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 01-2 2h0a2 2 0 01-2-2v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      )
    },
    {
      title: "Sites rápidos e responsivos",
      description: "Otimizados para dispositivos móveis, com carregamento veloz para garantir a melhor experiência do usuário.",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.svgIcon}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Estratégias voltadas para resultados",
      description: "Foco absoluto no retorno sobre o investimento (ROI), gerando contatos qualificados e vendas reais.",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.svgIcon}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
        </svg>
      )
    },
    {
      title: "Design moderno",
      description: "Seguimos as últimas tendências visuais internacionais para posicionar sua empresa como líder e referência.",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.svgIcon}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Suporte contínuo",
      description: "Estamos sempre disponíveis para atualizações, dúvidas e suporte técnico para manter tudo rodando perfeitamente.",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.svgIcon}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
        </svg>
      )
    },
    {
      title: "Total transparência",
      description: "Relatórios mensais detalhados de tráfego, anúncios e acessos, explicando com clareza cada número alcançado.",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.svgIcon}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: "Compromisso com seu crescimento",
      description: "Seu crescimento é a nossa maior métrica de sucesso. Trabalhamos como parceiros estratégicos de verdade.",
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.svgIcon}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <section className={`${styles.whyChooseUs} section-padding`} id="por-que-escolher">
      <div className={`${styles.container} container`}>
        <AnimatedSection direction="up" className={styles.sectionHeader}>
          <span className={styles.sectionSubtitle}>Diferenciais</span>
          <h2 className={styles.sectionTitle}>Por Que Escolher a Cresce+</h2>
          <div className={styles.divider}></div>
          <p className={styles.sectionTagline}>
            Nosso compromisso é com a qualidade de entrega, clareza nos processos e soluções customizadas que impulsionam o seu negócio.
          </p>
        </AnimatedSection>

        <div className={styles.grid}>
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              title={feature.title}
              description={feature.description}
              icon={feature.icon}
              delay={(index % 4) * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
