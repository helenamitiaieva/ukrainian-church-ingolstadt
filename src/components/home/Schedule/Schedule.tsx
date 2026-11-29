"use client";
import { useState } from "react";
import Image from "next/image";

import Container from "@/components/common/Container/Container";
import Section from "@/components/common/Section/Section";
import Button from "@/components/common/Button/Button";

import styles from "./Schedule.module.css";

function getNextWeekday(currentDate: Date, targetDay: number) {
  const date = new Date(currentDate);

  const currentDay = date.getDay();

  let difference = targetDay - currentDay;

  if (difference < 0) {
    difference += 7;
  }

  date.setDate(date.getDate() + difference);

  return date;
}

function getCurrentMonth() {
  return new Intl.DateTimeFormat("uk-UA", {
    month: "long",
  }).format(new Date());
}

const currentMonth = getCurrentMonth();

export default function Schedule() {
  return (
    <>
      <Section id="schedule" className={styles.schedule}>
        <Image
          src="/images/home/schedule-church.webp"
          alt=""
          width={220}
          height={340}
          className={styles.churchDecor}
          aria-hidden="true"
        />

        <Container>
          <div className={styles.content}>
            <svg
              className={styles.decor}
              viewBox="0 0 146 32"
              aria-hidden="true"
            >
              <use href="/icons/sprite.svg#icon-decor" />
            </svg>

            <h2 className={styles.title}>Розклад богослужінь</h2>

            <p className={styles.subtitle}>
              Щиросердечно запрошуємо Bac на Богослужіння в нашому Храмі
            </p>

            <Button
              onClick={() =>
                window.open(
                  "/documents/schedule.pdf",
                  "_blank",
                  "noopener,noreferrer",
                )
              }
            >
              Переглянути розклад на {currentMonth}
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
