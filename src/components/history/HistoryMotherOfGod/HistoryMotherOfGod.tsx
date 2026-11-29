import Image from "next/image";

import Section from "@/components/common/Section/Section";
import Container from "@/components/common/Container/Container";

import type { HistoryPageData } from "@/data/history/types";

import styles from "./HistoryMotherOfGod.module.css";

type HistoryMotherOfGodProps = {
  data: HistoryPageData["motherOfGod"];
};

export default function HistoryMotherOfGod({ data }: HistoryMotherOfGodProps) {
  return (
    <Section className={styles.section}>
      <Container>
        <div className={styles.content}>
          <svg className={styles.headingOrnament} aria-hidden="true">
            <use href={data.headingOrnament} />
          </svg>

          <div className={styles.heading}>
            <svg className={styles.date} aria-hidden="true">
              <use href={data.dateSvg} />
            </svg>

            <h2 className={styles.title}>{data.title}</h2>
          </div>

          <div className={styles.imageWrapper}>
            <Image
              src={data.image}
              alt={data.alt}
              fill
              sizes="(max-width: 767px) 220px, 360px"
              className={styles.image}
            />
          </div>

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
        </div>
      </Container>
    </Section>
  );
}
