import Image from "next/image";

import type { PriestData } from "@/data/history/types";

import styles from "./Priests.module.css";

type PriestCardProps = {
  data: PriestData;
};

export default function PriestCard({ data }: PriestCardProps) {
  return (
    <article className={styles.card}>
      {data.image && (
        <div className={styles.imageWrapper}>
          <Image
            src={data.image}
            alt={data.name}
            fill
            sizes="(max-width: 767px) 280px, 350px"
            className={styles.image}
          />
        </div>
      )}

      <h3 className={styles.name}>{data.name}</h3>

      <p className={styles.years}>{data.years}</p>

      <p className={styles.text}>{data.text}</p>
    </article>
  );
}
