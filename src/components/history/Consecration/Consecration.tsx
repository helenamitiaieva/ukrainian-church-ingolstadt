import Section from "@/components/common/Section/Section";
import Container from "@/components/common/Container/Container";
import Gallery from "@/components/common/Gallery/Gallery";
import { consecrationGalleryImages } from "@/data/history/consecrationGalleryImages";
import type { HistoryPageData } from "@/data/history/types";

import styles from "./Consecration.module.css";

type ConsecrationProps = {
  data: HistoryPageData["consecration"];
};

export default function Consecration({ data }: ConsecrationProps) {
  return (
    <Section id="consecration" className={styles.section}>
      <Container>
        <div className={styles.content}>
          <svg className={styles.date} aria-hidden="true">
            <use href={data.dateSvg} />
          </svg>

          <h2 className={styles.title}>{data.title}</h2>

          <p className={styles.text}>{data.text}</p>
        </div>
      </Container>

      <Gallery images={consecrationGalleryImages} />
    </Section>
  );
}
