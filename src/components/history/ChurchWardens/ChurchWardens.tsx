import Section from "@/components/common/Section/Section";
import Container from "@/components/common/Container/Container";

import PriestCard from "../Priests/PriestCard";

import type { ChurchWardensData } from "@/data/history/types";

import styles from "./ChurchWardens.module.css";

type ChurchWardensProps = {
  data: ChurchWardensData;
};

export default function ChurchWardens({ data }: ChurchWardensProps) {
  return (
    <Section id="wardens" className={styles.section}>
      <Container>
        <div className={styles.content}>
          <h2 className={styles.title}>{data.title}</h2>

          <p className={styles.subtitle}>{data.subtitle}</p>

          <div className={styles.grid}>
            {data.items.map((warden) => (
              <PriestCard key={warden.name} data={warden} />
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}
