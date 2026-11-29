import Hero from "@/components/common/Hero/Hero";
import HistoryIntroduction from "@/components/history/HistoryIntroduction/HistoryIntroduction";
import { historyData } from "@/data/history/history";
import HistoryTextSection from "@/components/history/HistoryTextSection/HistoryTextSection";
import Quote from "@/components/common/Quote/Quote";
import HistoryMotherOfGod from "@/components/history/HistoryMotherOfGod/HistoryMotherOfGod";

export default function HistoryPage() {
  return (
    <main id="top">
      <Hero {...historyData.hero} />
      <HistoryIntroduction data={historyData.introduction} />
      <HistoryTextSection data={historyData.spiritualHome} />
      <Quote {...historyData.firstQuote} variant="history" />
      <HistoryMotherOfGod data={historyData.motherOfGod} />
      <Quote {...historyData.secondQuote} variant="history" />
    </main>
  );
}
