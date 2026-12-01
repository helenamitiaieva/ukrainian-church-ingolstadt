import { HeroProps } from "@/types/hero";

export type HistoryQuote = {
  text: string;
  source: string;
};

export type HistoryTextSectionData = {
  title: string;
  date?: string;
  paragraphs: string[];
  image: string;
  alt: string;
  dateSvg?: string;
  topOrnament?: string;
  bottomOrnament?: string;
  headingOrnament?: string;
};

export type HistoryPageData = {
  hero: HeroProps;

  introduction: {
    title: string;
    text: string;
    background: string;
    dateSvg: string;
  };

  spiritualHome: HistoryTextSectionData;

  firstQuote: HistoryQuote;

  motherOfGod: HistoryTextSectionData;

  secondQuote: HistoryQuote;

  thirdQuote: HistoryQuote;
};

export type PriestData = {
  name: string;
  years: string;
  text: string;
  image?: string;
};

export type PriestsSectionData = {
  title: string;
  ornament: string;
  items: PriestData[];
};

export type ChurchWardensData = {
  title: string;
  subtitle: string;
  ornament: string;
  items: PriestData[];
};
