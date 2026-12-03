import Section from "@/components/common/Section/Section";
import Gallery from "@/components/common/Gallery/Gallery";

import { throughTheYearsImages } from "@/data/history/throughTheYearsImages";

import styles from "./ThroughTheYears.module.css";

export default function ThroughTheYears() {
  return (
    <Section className={styles.section}>
      <h2 className={styles.title}>Крізь роки</h2>

      <Gallery images={throughTheYearsImages} showDescription />
    </Section>
  );
}
