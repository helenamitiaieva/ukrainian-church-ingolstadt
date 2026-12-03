import Hero from "@/components/common/Hero/Hero";
import HistoryIntroduction from "@/components/history/HistoryIntroduction/HistoryIntroduction";
import { historyData } from "@/data/history/history";
import HistoryTextSection from "@/components/history/HistoryTextSection/HistoryTextSection";
import Quote from "@/components/common/Quote/Quote";
import HistoryMotherOfGod from "@/components/history/HistoryMotherOfGod/HistoryMotherOfGod";
import Priests from "@/components/history/Priests/Priests";
import { priestsData } from "@/data/history/priests";
import ChurchWardens from "@/components/history/ChurchWardens/ChurchWardens";
import { wardensData } from "@/data/history/wardens";
import Renovation from "@/components/history/Renovation/Renovation";
import Consecration from "@/components/history/Consecration/Consecration";
import HistorySignificance from "@/components/history/HistorySignificance/HistorySignificance";
import ThroughTheYears from "@/components/history/ThroughTheYears/ThroughTheYears";

export default function HistoryPage() {
  return (
    <main id="top">
      <Hero {...historyData.hero} />
      <HistoryIntroduction data={historyData.introduction} />
      <HistoryTextSection data={historyData.spiritualHome} />
      <Quote {...historyData.firstQuote} variant="history" />
      <HistoryMotherOfGod data={historyData.motherOfGod} />
      <Quote {...historyData.secondQuote} variant="history" />
      <Priests data={priestsData} />
      <Quote {...historyData.thirdQuote} variant="history" />
      <ChurchWardens data={wardensData} />
      <Renovation data={historyData.renovation} />
      <Consecration data={historyData.consecration} />
      <HistorySignificance data={historyData.significance} />
      <ThroughTheYears />
    </main>
  );
}
