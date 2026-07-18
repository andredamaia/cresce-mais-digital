import AnimatedSection from "./AnimatedSection";
import styles from "./HowWeWork.module.css";

interface ProcessStepProps {
  number: string;
  title: string;
  description: string;
  delay: number;
}

function ProcessStep({ number, title, description, delay }: ProcessStepProps) {
  return (
    <AnimatedSection direction="up" delay={delay} className={styles.stepCard}>
      <div className={styles.stepHeader}>
        <div className={styles.numberBadge}>{number}</div>
        {/* Visual connecting line indicator */}
        <div className={styles.connector}></div>
      </div>
      <h3 className={styles.stepTitle}>{title}</h3>
      <p className={styles.stepDescription}>{description}</p>
    </AnimatedSection>
  );
}

export default function HowWeWork() {
  const steps = [
    {
      number: "1",
      title: "Entendemos seu negócio",
      description: "Conhecemos profundamente seus objetivos comerciais, público-alvo e necessidades para construir bases sólidas."
    },
    {
      number: "2",
      title: "Criamos a estratégia",
      description: "Planejamos as melhores ações, canais e táticas digitais personalizadas para alcançar o máximo de resultados."
    },
    {
      number: "3",
      title: "Executamos com maestria",
      description: "Desenvolvemos seu site profissional, produzimos conteúdo premium e gerenciamos suas redes sociais ativamente."
    },
    {
      number: "4",
      title: "Acompanhamos e otimizamos",
      description: "Monitoramos métricas diariamente, ajustamos estratégias e buscamos melhorias contínuas para o seu crescimento."
    }
  ];

  return (
    <section className={`${styles.howWeWork} section-padding`} id="como-trabalhamos">
      <div className={`${styles.container} container`}>
        <AnimatedSection direction="up" className={styles.sectionHeader}>
          <span className={styles.sectionSubtitle}>Nosso Método</span>
          <h2 className={styles.sectionTitle}>Como Trabalhamos</h2>
          <div className={styles.divider}></div>
          <p className={styles.sectionTagline}>
            Seguimos uma metodologia ágil e transparente em quatro passos simples para guiar sua empresa rumo ao sucesso no ambiente digital.
          </p>
        </AnimatedSection>

        {/* Desktop timeline line */}
        <div className={styles.timelineWrapper}>
          <div className={styles.progressLine}>
            <div className={styles.progressLineActive}></div>
          </div>
          <div className={styles.stepsGrid}>
            {steps.map((step, index) => (
              <ProcessStep
                key={index}
                number={step.number}
                title={step.title}
                description={step.description}
                delay={index * 200}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
