"use client";

import { useState } from "react";
import Image from "next/image";

import Section from "@/components/common/Section/Section";
import Container from "@/components/common/Container/Container";

import type { HistoryPageData } from "@/data/history/types";

import styles from "./Renovation.module.css";

type RenovationProps = {
  data: HistoryPageData["renovation"];
};

export default function Renovation({ data }: RenovationProps) {
  const [position, setPosition] = useState(50);

  return (
    <Section id="renovation" className={styles.section}>
      <Container>
        <div className={styles.content}>
          <h2 className={styles.title}>{data.title}</h2>

          <p className={styles.subtitle}>{data.subtitle}</p>

          <h3 className={styles.heading}>{data.heading}</h3>

          <div className={styles.imageWrapper}>
            <Image
              src={data.afterImage}
              alt="Храм після оновлення"
              fill
              sizes="(max-width: 767px) 100vw, 800px"
              className={styles.image}
            />

            <Image
              src={data.beforeImage}
              alt="Храм до оновлення"
              fill
              sizes="(max-width: 767px) 100vw, 800px"
              className={styles.image}
              style={{
                clipPath: `inset(0 ${100 - position}% 0 0)`,
              }}
            />

            <div
              className={styles.divider}
              style={{ left: `${position}%` }}
              aria-hidden="true"
            >
              <span className={styles.handle}>↔</span>
            </div>

            <input
              type="range"
              min="0"
              max="100"
              value={position}
              onChange={(e) => setPosition(Number(e.target.value))}
              className={styles.slider}
              aria-label="Порівняння фотографій храму"
            />
          </div>

          <p className={styles.text}>{data.text}</p>
        </div>
      </Container>
    </Section>
  );
}
