import AnimatedSection from "./AnimatedSection";
import styles from "./Services.module.css";

interface ServiceCardProps {
  title: string;
  description: string;
  items: string[];
  icon: React.ReactNode;
  delay: number;
}

function ServiceCard({ title, description, items, icon, delay }: ServiceCardProps) {
  return (
    <AnimatedSection direction="up" delay={delay} className={styles.card}>
      <div className={styles.cardHeader}>
        <div className={styles.iconContainer}>{icon}</div>
        <h3 className={styles.cardTitle}>{title}</h3>
      </div>
      <p className={styles.cardDescription}>{description}</p>
      <div className={styles.itemsListContainer}>
        <h4 className={styles.listTitle}>O que está incluso:</h4>
        <ul className={styles.itemsList}>
          {items.map((item, index) => (
            <li key={index} className={styles.listItem}>
              <span className={styles.checkmark}>
                <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.checkIcon}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                </svg>
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </AnimatedSection>
  );
}

export default function Services() {
  const servicesData = [
    {
      title: "Desenvolvimento de Sites",
      description: "Criamos sites rápidos, modernos, responsivos e preparados para converter visitantes em clientes.",
      items: [
        "Sites Institucionais",
        "Landing Pages de Alta Conversão",
        "Lojas Virtuais (E-commerce)",
        "Sistemas Web sob Medida",
        "Otimização SEO Local e Global",
        "Hospedagem Gerenciada",
        "Suporte e Manutenção Contínua"
      ],
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.svgIcon}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      )
    },
    {
      title: "Gestão de Redes Sociais",
      description: "Planejamos e produzimos conteúdo estratégico para fortalecer sua marca e aumentar seu alcance.",
      items: [
        "Instagram, Facebook & LinkedIn",
        "Planejamento Estratégico Mensal",
        "Criação de Artes Exclusivas",
        "Roteirização e Edição de Reels",
        "Produção de Stories Diários",
        "Calendário Editorial Estruturado",
        "Análise de Métricas e Relatórios"
      ],
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.svgIcon}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
        </svg>
      )
    },
    {
      title: "Produção de Conteúdo",
      description: "Conteúdo profissional que gera confiança e aproxima sua empresa dos clientes.",
      items: [
        "Fotografia Profissional de Produtos/Time",
        "Filmagem de Alta Qualidade (4K)",
        "Gravação de Vídeos / Reels / Shorts",
        "Vídeos Institucionais Corporativos",
        "Edição de Vídeo Cinematográfica",
        "Copywriting / Textos Persuasivos",
        "Direção Criativa e Direção de Arte"
      ],
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.svgIcon}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
        </svg>
      )
    },
    {
      title: "Tráfego Pago (Anúncios)",
      description: "Campanhas inteligentes para gerar mais vendas e aumentar sua presença digital rapidamente.",
      items: [
        "Google Ads (Pesquisa, Display, YouTube)",
        "Meta Ads (Instagram & Facebook)",
        "Estratégia de Remarketing Avançada",
        "Configuração de Pixel e API de Conversão",
        "A/B Testing de Anúncios e Copys",
        "Relatórios de ROI em Tempo Real",
        "Otimização Diária de Orçamentos"
      ],
      icon: (
        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24" className={styles.svgIcon}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2" />
        </svg>
      )
    }
  ];

  return (
    <section className={`${styles.services} section-padding`} id="servicos">
      <div className={`${styles.container} container`}>
        <AnimatedSection direction="up" className={styles.header}>
          <span className={styles.subtitle}>Soluções Cresce+</span>
          <h2 className={styles.title}>Nossos Serviços</h2>
          <div className={styles.divider}></div>
          <p className={styles.tagline}>
            Oferecemos uma gama completa de serviços de marketing digital para destacar sua marca, gerar conexões profundas e impulsionar suas vendas.
          </p>
        </AnimatedSection>

        <div className={styles.grid}>
          {servicesData.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              items={service.items}
              icon={service.icon}
              delay={index * 150}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
