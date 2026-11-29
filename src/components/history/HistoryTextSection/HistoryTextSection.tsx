import Image from "next/image";

import Section from "@/components/common/Section/Section";
import Container from "@/components/common/Container/Container";

import type { HistoryPageData } from "@/data/history/types";

import styles from "./HistoryTextSection.module.css";

type HistoryTextSectionProps = {
  data: HistoryPageData["spiritualHome"];
};

export default function HistoryTextSection({ data }: HistoryTextSectionProps) {
  return (
    <Section className={styles.section}>
      <Container>
        <div className={styles.content}>
          <h2 className={styles.title}>{data.title}</h2>

          <svg className={styles.ornament} aria-hidden="true">
            <use href={data.topOrnament} />
          </svg>

          <div className={styles.paragraphs}>
            {data.paragraphs.map((paragraph, index) => (
              <p key={index} className={styles.text}>
                {paragraph}
              </p>
            ))}
          </div>

          <svg className={styles.ornament} aria-hidden="true">
            <use href={data.bottomOrnament} />
          </svg>

          <div className={styles.imageWrapper}>
            <Image
              src={data.image}
              alt={data.alt}
              fill
              sizes="(max-width: 767px) 100vw, 800px"
              className={styles.image}
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
