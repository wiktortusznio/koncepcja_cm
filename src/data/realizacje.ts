// Realizacje – prawdziwe tytuły z castellum.pl. Opis tylko wtedy, gdy wynika z faktów.

export type Realizacja = {
  nazwa: string;
  miejsce: string;
  opis?: string;
  foto: string; // nazwa pliku w public/zdjecia/ (bez rozszerzenia)
  kategoria: 'zabytkowe' | 'nowe';
  unesco?: boolean;
};

// Slider w hero – pokazują się tylko slajdy, których zdjęcie jest w public/zdjecia/.
// Pałac Wojanów: właściwe zdjęcie to hero-wojanow1 (hero-wojanow.webp przedstawia kościół – nieużywane).
export const hero: Realizacja[] = [
  { nazwa: 'Dworzec Główny PKP', miejsce: 'Wrocław', foto: 'hero-dworzec', kategoria: 'zabytkowe' },
  { nazwa: 'Bazylika Wniebowzięcia NMP', miejsce: 'Krzeszów', foto: 'hero-krzeszow', kategoria: 'zabytkowe' },
  { nazwa: 'Pałac Wojanów', miejsce: 'Kotlina Jeleniogórska', foto: 'hero-wojanow1', kategoria: 'zabytkowe' },
  { nazwa: 'Termy Cieplickie', miejsce: 'Cieplice – Jelenia Góra', foto: 'hero-termy', kategoria: 'zabytkowe' },
  { nazwa: 'Muzeum Warszawy', miejsce: 'Warszawa', foto: 'hero-muzeum-warszawy', kategoria: 'zabytkowe' },
  { nazwa: 'Kamienica Jatki', miejsce: 'ul. Malarska, Wrocław', foto: 'hero-jatki', kategoria: 'zabytkowe' },
];

// Sekcja „Realizacje”: obiekty zabytkowe pokazują się tylko ze zdjęciem;
// obiekty nowo wznoszone – ze zdjęciem albo jako karta tekstowa.
export const realizacje: Realizacja[] = [
  {
    nazwa: 'Dworzec Główny PKP',
    miejsce: 'Wrocław',
    opis: 'Neogotyk w redakcji angielskiej, wzniesiony w latach 1855–1857 według projektu Wilhelma Grapowa.',
    foto: 'hero-dworzec',
    kategoria: 'zabytkowe',
  },
  {
    nazwa: 'Dzwonnica przy Kościele Pokoju',
    miejsce: 'Świdnica',
    opis: 'Zespół Kościoła Pokoju jest wpisany na Listę Światowego Dziedzictwa UNESCO.',
    foto: 'swidnica-dzwonnica',
    kategoria: 'zabytkowe',
    unesco: true,
  },
  {
    nazwa: 'Kościół Wniebowzięcia NMP',
    miejsce: 'Lubiąż',
    opis: 'Dawne opactwo cysterskie, nazywane „perłą baroku”.',
    foto: 'lubiaz',
    kategoria: 'zabytkowe',
  },
  {
    nazwa: 'Bastion Sakwowy',
    miejsce: 'Wrocław',
    opis: 'Rewitalizacja w latach 2022–2024.',
    foto: 'bastion-sakwowy',
    kategoria: 'zabytkowe',
  },
  {
    nazwa: 'Gmach Główny A-1 Politechniki Wrocławskiej',
    miejsce: 'Wrocław',
    foto: 'politechnika-a1',
    kategoria: 'zabytkowe',
  },
  {
    nazwa: 'Bazylika Wniebowzięcia NMP',
    miejsce: 'Krzeszów',
    foto: 'hero-krzeszow',
    kategoria: 'zabytkowe',
  },
  {
    nazwa: 'Wieża Piastowska',
    miejsce: 'Opole',
    foto: 'wieza-piastowska',
    kategoria: 'zabytkowe',
  },
  {
    nazwa: 'Kamienica Jatki',
    miejsce: 'ul. Malarska, Wrocław',
    foto: 'hero-jatki',
    kategoria: 'zabytkowe',
  },
  {
    nazwa: 'Kamienica Rynek 6 / Kiełbaśnicza 3/4',
    miejsce: 'Wrocław',
    foto: 'rynek6',
    kategoria: 'zabytkowe',
  },
  {
    nazwa: 'Dom Kultury w Karpaczu',
    miejsce: 'Karpacz',
    opis: 'Przebudowa i nadbudowa na Miejski Dom Kultury.',
    foto: 'karpacz-dom-kultury',
    kategoria: 'nowe',
  },
  {
    nazwa: 'Apartamenty Jodłowa',
    miejsce: 'Wrocław',
    opis: '7 pięter, 35 mieszkań, parking podziemny.',
    foto: 'jodlowa',
    kategoria: 'nowe',
  },
  {
    nazwa: 'Akademik LAS',
    miejsce: 'ul. Prusa, Wrocław',
    foto: 'akademik-las',
    kategoria: 'nowe',
  },
];
