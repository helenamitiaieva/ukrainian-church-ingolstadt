import type { HistoryPageData } from "./types";

export const historyData: HistoryPageData = {
  hero: {
    title: "Історія, що триває понад вісімдесят років",
    subtitle: "Понад 80 років молитви, віри та служіння українській громаді.",
    image: "/images/history/history-hero.webp",
    alt: "Історія української православної парафії",
    buttonText: "Дізнатися більше",
    buttonHref: "#introduction",
  },

  introduction: {
    title: "1945 — Далеко від дому",
    text: "Після завершення Другої світової війни, у 1945 році, сотні тисяч українців, які, побоюючись переслідувань радянської влади, не могли повернутися на Батьківщину, опинилися на території окупованої Німеччини.",
    background: "/images/history/map-europe.png",
    dateSvg: "/icons/sprite.svg#icon-1945",
  },

  spiritualHome: {
    title: "1945 — Новий духовний дім",
    topOrnament: "/icons/sprite.svg#icon-ornament-top",
    paragraphs: [
      "У 1945 році колишній пороховий склад було передано українській православній громаді. Так розпочалася історія найстарішого українського православного храму в Німеччині.",
    ],
    bottomOrnament: "/icons/sprite.svg#icon-ornament-bottom",
    image: "/images/history/history-hero.webp",
    alt: "Історична фотографія храму",
  },

  firstQuote: {
    text: "Стійте у вірі, будьте мужні, будьте сильні.",
    source: "1 Кор. 16:13",
  },

  motherOfGod: {
    headingOrnament: "/icons/sprite.svg#icon-ornament",
    title: "Перша Божественна літургія",
    date: "14 жовтня 1945",
    dateSvg: "/icons/sprite.svg#icon-141045",
    image: "/images/history/mother-of-god.png",
    alt: "Покрова Пресвятої Богородиці",
    topOrnament: "/icons/sprite.svg#icon-ornament-top",
    paragraphs: [
      "Перше богослужіння відбулося у день свята Покрови Пресвятої Богородиці. Саме на честь цього великого свята новостворена парафія отримала свою назву.",
    ],
    bottomOrnament: "/icons/sprite.svg#icon-ornament-bottom",
  },

  secondQuote: {
    text: "Під покровом крил Твоїх знайду я захист.",
    source: "Пс. 16:8",
  },

  thirdQuote: {
    text: "Пасіть Боже стадо, що у вас, доглядаючи його не з примусу, а добровільно, як Бог бажає.",
    source: "1 Петра 5:2",
  },
  renovation: {
    title: "Відродження храму",
    subtitle: "Новий етап в історії парафії",
    heading: "Капітальне оновлення",
    beforeImage: "/images/history/renovation-before.webp",
    afterImage: "/images/history/renovation-after.webp",
    text: "У другій половині 2023 року храм пройшов масштабне оновлення, зберігши свою історичну спадщину.",
  },

  consecration: {
    title: "Велике освячення",
    dateSvg: "/icons/sprite.svg#icon-2024",
    text: "Велике освячення храму та престолу звершили митрополит Антоній і архієпископ Даниїл у співслужінні численного духовенства.",
  },

  significance: [
    {
      icon: "/icons/sprite.svg#icon-church-white",
      title: "Найстаріший храм",
      text: "Найстаріший український православний храм у Німеччині",
    },
    {
      value: "80+",
      title: "Понад вісім десятиліть",
      text: "Понад вісім десятиліть парафія є місцем молитви, духовної підтримки та єднання українців у Німеччині",
    },
    {
      icon: "/icons/sprite.svg#icon-traditions",
      title: "Збереження традицій",
      text: "Храм допомагає берегти українську культуру, рідну мову, православні традиції та пам’ять поколінь",
    },
  ],
};
