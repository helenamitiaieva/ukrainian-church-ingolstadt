import Section from "@/components/common/Section/Section";
import Container from "@/components/common/Container/Container";

import styles from "./HistoryIntroduction.module.css";

import type { HistoryPageData } from "@/data/history/types";

type HistoryIntroductionProps = {
  data: HistoryPageData["introduction"];
};

export default function HistoryIntroduction({
  data,
}: HistoryIntroductionProps) {
  return (
    <Section id="introduction" className={styles.section}>
      <div
        className={styles.background}
        style={{
          backgroundImage: `url(${data.background})`,
        }}
      />

      <Container>
        <div className={styles.content}>
          <h2 className={styles.title}>{data.title}</h2>

          <p className={styles.text}>{data.text}</p>

          <svg className={styles.date} aria-hidden="true">
            <use href={data.dateSvg} />
          </svg>
        </div>
      </Container>
    </Section>
  );
}
