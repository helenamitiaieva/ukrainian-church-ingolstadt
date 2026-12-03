import Section from "@/components/common/Section/Section";
import Container from "@/components/common/Container/Container";

import type { HistoryPageData } from "@/data/history/types";

import styles from "./HistorySignificance.module.css";

type HistorySignificanceProps = {
  data: HistoryPageData["significance"];
};

export default function HistorySignificance({
  data,
}: HistorySignificanceProps) {
  return (
    <Section className={styles.section}>
      <Container>
        <div className={styles.grid}>
          {data.map((item) => (
            <article key={item.title} className={styles.card}>
              {item.icon && (
                <svg className={styles.icon} aria-hidden="true">
                  <use href={item.icon} />
                </svg>
              )}

              {item.value && <span className={styles.value}>{item.value}</span>}

              <h3 className={styles.title}>{item.title}</h3>

              <p className={styles.text}>{item.text}</p>
            </article>
          ))}
        </div>
      </Container>
    </Section>
  );
}
