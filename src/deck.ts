export type Card = {
  id: string;
  answer: string;
  hints: [string, string, string];
};

export const DECK: Card[] = [
  {
    id: "1",
    answer: "Whiskey Sour",
    hints: ["Sert", "Tatli", "Aromatik"],
  },
  {
    id: "2",
    answer: "Old Fashioned",
    hints: ["Klasik", "Bitter", "Agir"],
  },
  {
    id: "3",
    answer: "Manhattan",
    hints: ["Tatli", "Guclu", "Sik"],
  },
  {
    id: "4",
    answer: "Sazerac",
    hints: ["Baharatli", "Gizemli", "Eski Usul"],
  },
  {
    id: "5",
    answer: "Boulevardier",
    hints: ["Aci-tatli", "Kirmizi", "Denge"],
  },
  {
    id: "6",
    answer: "Mojito",
    hints: ["Ferah", "Nane", "Hafif"],
  },
  {
    id: "7",
    answer: "Negroni",
    hints: ["Kisa", "Net", "Guclu"],
  },
  {
    id: "8",
    answer: "Smoky Margarita",
    hints: ["Dumanli", "Karizmatik", "Aci"],
  },
  {
    id: "9",
    answer: "Daiquiri",
    hints: ["Meyveli", "Ciddi", "Denge"],
  },
  {
    id: "10",
    answer: "Martini",
    hints: ["Zamansiz", "Gosterissiz", "Lider"],
  },
];
