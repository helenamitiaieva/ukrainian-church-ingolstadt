import Section from "@/components/common/Section/Section";
import Container from "@/components/common/Container/Container";

import styles from "../sacrament.module.css";

type SacramentTextSectionProps = {
  title: string;
  text?: string;
  cards?: {
    title?: string;

    text: string;
  }[];
  id?: string;
};

export default function SacramentTextSection({
  title,
  text,
  cards,
  id,
}: SacramentTextSectionProps) {
  return (
    <Section id={id}>
      <Container>
        <div className={styles.sectionWrapper}>
          <h2 className={styles.sectionTitle}>{title}</h2>

          {text && (
            <div className={styles.card}>
              <p className={styles.text}>{text}</p>
            </div>
          )}

          {cards?.map((card, index) => (
            <div className={styles.card} key={index}>
              {card.title && <h3>{card.title}</h3>}

              <p className={styles.text}>{card.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}
