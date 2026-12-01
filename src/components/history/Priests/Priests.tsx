import Section from "@/components/common/Section/Section";
import Container from "@/components/common/Container/Container";

import PriestCard from "./PriestCard";

import type { PriestsSectionData } from "@/data/history/types";

import styles from "./Priests.module.css";

type PriestsProps = {
  data: PriestsSectionData;
};

export default function Priests({ data }: PriestsProps) {
  return (
    <Section id="priests" className={styles.section}>
      <Container>
        <div className={styles.content}>
          <svg className={styles.ornament} aria-hidden="true">
            <use href={data.ornament} />
          </svg>

          <h2 className={styles.title}>{data.title}</h2>

          <div className={styles.grid}>
            {data.items.map((priest) => (
              <PriestCard key={priest.name} data={priest} />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
