import type { ChurchWardensData } from "./types";

export const wardensData: ChurchWardensData = {
  ornament: "/icons/sprite.svg#icon-ornament-heading",

  title: "Церковні старости",

  subtitle:
    "Люди, які протягом десятиліть дбали про храм, його традиції та історичну спадщину.",

  items: [
    {
      name: "Федір Бондаренкo",
      years: "Понад 50 років",
      text: "Дбав про храм, зберігав архівні матеріали, реставрував церковне начиння та підтримував богослужбові традиції.",
      image: "/images/history/wardens/bondarenko.webp",
    },
    {
      name: "Олег Кратт",
      years: "2002–2012",
      text: "Разом із дружиною Наталією багато років працював на благо парафії.",
    },
    {
      name: "Петро Поляниця",
      years: "2012–2017",
      text: "За його ініціативи було проведено ремонтні роботи для збереження історичної будівлі храму.",
    },
  ],
};
