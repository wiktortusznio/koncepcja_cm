// Wszystkie dane firmy w jednym miejscu. Tylko fakty z obecnej strony castellum.pl.
// Braki: '' (puste) – komponenty pokażą wtedy wyróżnione [DO UZUPEŁNIENIA].

export const site = {
  // Koncepcja Witrynowni – nie oficjalna strona firmy
  koncepcja: {
    tekst: 'Wstępna koncepcja nowej strony przygotowana przez Witrynownię. To nie jest oficjalna strona CASTELLUM.',
    link: 'https://witrynownia.com',
  },

  nazwa: 'CASTELLUM',
  pelnaNazwa: 'Przedsiębiorstwo Budowlano-Konserwatorskie CASTELLUM Sp. z o.o.',
  podtytul: 'Przedsiębiorstwo Budowlano-Konserwatorskie',
  haslo: 'Przywracamy dawny blask najważniejszym zabytkom w Polsce',
  rokZalozenia: 2007,

  seo: {
    title: 'CASTELLUM – konserwacja zabytków i generalne wykonawstwo | Wrocław',
    description:
      'Przedsiębiorstwo Budowlano-Konserwatorskie CASTELLUM – kompleksowe konserwacje zabytków, generalne wykonawstwo, obiekty nowo wznoszone. Wrocław, Warszawa, Jelenia Góra.',
  },

  telefon: '+48 71 782 22 32',
  telefonHref: 'tel:+48717822232',
  faks: '+48 71 782 22 52',
  email: 'biuro@castellum.pl',
  facebook: '', // adres profilu – [DO UZUPEŁNIENIA]

  // Formularz: pusty klucz = tryb demo (nic nie wysyła)
  web3formsKey: '',

  oddzialy: [
    {
      id: 'wroclaw',
      nazwa: 'Wrocław',
      rola: 'Centrala',
      adres: '', // [DO UZUPEŁNIENIA]
      telefon: '+48 71 782 22 32',
      telefonHref: 'tel:+48717822232',
      telEtykieta: 'tel.',
      faks: '+48 71 782 22 52',
      email: 'biuro@castellum.pl',
      opis: 'Siedziba w zabytkowym skrzydle dawnego gotyckiego klasztoru augustianów-eremitów na Starym Mieście.',
    },
    {
      id: 'warszawa',
      nazwa: 'Warszawa',
      rola: 'Oddział',
      adres: 'ul. Wiejska 17/18, 00-480 Warszawa',
      telefon: '+48 22 622 20 37',
      telefonHref: 'tel:+48226222037',
      telEtykieta: 'tel.',
      faks: '',
      email: 'biuro@warszawa.castellum.pl',
      opis: '',
    },
    {
      id: 'jelenia-gora',
      nazwa: 'Jelenia Góra',
      rola: 'Oddział',
      adres: 'Aleja Wojska Polskiego 32/7 (II piętro), 58-500 Jelenia Góra',
      telefon: '+48 75 712 39 39',
      telefonHref: 'tel:+48757123939',
      faks: '',
      telEtykieta: 'tel./faks',
      email: 'biuro@jeleniagora.castellum.pl',
      opis: '',
    },
  ],

  nawigacja: [
    { etykieta: 'O firmie', href: '#o-firmie' },
    { etykieta: 'Zakres', href: '#zakres' },
    { etykieta: 'Realizacje', href: '#realizacje' },
    { etykieta: 'Kadra', href: '#kadra' },
    { etykieta: 'Kontakt', href: '#kontakt' },
  ],

  // Hero – karty atutów
  atutyHero: [
    { ikona: 'arch', tytul: 'Zabytki UNESCO i Pomniki Historii', tekst: 'Kompleksowe konserwacje najważniejszych zabytków w Polsce' },
    { ikona: 'people', tytul: 'Ponad 40 inżynierów i specjalistów', tekst: 'Architekci, konserwatorzy, historycy sztuki, technicy' },
    { ikona: 'key', tytul: 'Zaprojektuj i wybuduj – pod klucz', tekst: 'Od badań i ekspertyz po gotowy obiekt' },
  ],

  statystyki: [
    { liczba: 2007, przed: 'od ', po: '', od: 1990, opis: 'budujemy markę CASTELLUM' },
    { liczba: 40, przed: '', po: '+', od: 0, opis: 'osób kadry inżynieryjno-technicznej' },
    { liczba: 100, przed: '', po: '+', od: 0, opis: 'kompleksowo zrealizowanych inwestycji' },
  ],

  kadra: {
    sklad: [
      'architekci',
      'inżynierowie i technicy budownictwa',
      'historycy sztuki',
      'konserwatorzy dzieł sztuki i detalu architektonicznego',
      'liczna grupa robotników wszystkich branż budowlanych i konserwatorskich',
    ],
    zarzad: [
      { imie: 'Wiesław Kleszcz', funkcja: 'Prezes Zarządu' },
      { imie: 'Andrzej Chowner', funkcja: 'Członek Zarządu' },
      { imie: 'Dariusz Marek Hałon', funkcja: 'Członek Zarządu' },
      { imie: 'Krzysztof Terka', funkcja: 'Prokurent' },
    ],
  },

  zakres: [
    {
      ikona: 'arch',
      tytul: 'Konserwacja zabytków',
      tekst: 'Kompleksowe konserwacje obiektów i zespołów zabytkowych – także z Listy Pomników Historii i Listy UNESCO.',
      tag: 'Zabytki',
      foto: 'lubiaz',
      alt: 'Kościół Wniebowzięcia NMP w Lubiążu',
    },
    {
      ikona: 'detail',
      tytul: 'Konserwacja detali i dzieł sztuki',
      tekst: 'Konserwatorzy dzieł sztuki i detalu architektonicznego – z naciskiem na maksymalne zachowanie oryginału.',
      tag: 'Zabytki',
      foto: 'hero-krzeszow',
      alt: 'Bazylika Wniebowzięcia NMP w Krzeszowie',
    },
    {
      ikona: 'key',
      tytul: 'Zaprojektuj i wybuduj – pod klucz',
      tekst: 'Od badań i ekspertyz, przez projekty budowlane i wykonawcze, po realizację pod klucz.',
      tag: 'Zabytki · Nowe obiekty',
      foto: 'hero-muzeum-warszawy',
      alt: 'Muzeum Warszawy',
    },
    {
      ikona: 'building',
      tytul: 'Obiekty nowo wznoszone',
      tekst: 'Budynki użyteczności publicznej, mieszkaniowe i przemysłowe – także jako generalny wykonawca.',
      tag: 'Nowe obiekty',
      foto: 'karpacz-dom-kultury',
      alt: 'Dom Kultury w Karpaczu',
    },
    {
      ikona: 'compass',
      tytul: 'Projekty, badania i programy konserwatorskie',
      tekst: 'Projektowanie, badania i programy konserwatorskie oraz doradztwo techniczne.',
      tag: 'Zabytki',
      foto: 'politechnika-a1',
      alt: 'Gmach Główny A-1 Politechniki Wrocławskiej',
    },
    {
      ikona: 'crane',
      tytul: 'Działalność deweloperska',
      tekst: 'Obok wykonawstwa dla inwestorów prowadzimy także działalność deweloperską.',
      tag: 'Nowe obiekty',
      foto: 'jodlowa',
      alt: 'Apartamenty Jodłowa we Wrocławiu',
    },
  ],

  atuty: [
    { ikona: 'shield', tekst: 'Wszyscy kierownicy budów i robót mają uprawnienia budowlane i konserwatorskie' },
    { ikona: 'globe', tekst: 'Doświadczenie kadry zdobyte także w Anglii, Niemczech, Czechach i Austrii' },
    { ikona: 'layers', tekst: 'Tradycyjne techniki konserwatorskie i nowoczesne technologie' },
    { ikona: 'column', tekst: 'Maksymalne zachowanie oryginału, nowoczesne standardy w strukturze zabytku' },
  ],

  proBono: [
    { tytul: 'Stowarzyszenie Konserwatorów Zabytków', tekst: 'Wspieramy działalność stowarzyszenia na rzecz ochrony dziedzictwa.' },
    { tytul: 'Fundacja Doliny Pałaców i Ogrodów Kotliny Jeleniogórskiej', tekst: 'Wspieramy działalność fundacji na rzecz ochrony dziedzictwa.' },
    { tytul: 'Szkolenia w tradycyjnych zawodach', tekst: 'Organizujemy szkolenia w tradycyjnych zawodach konserwatorskich.' },
    { tytul: 'Park w Bukowcu', tekst: 'W parku o powierzchni ponad 160 ha przeprowadziliśmy renowację pawilonu starej Herbaciarni i wieży widokowej.' },
  ],

  aktualnosci: [
    { tytul: 'Bastion Sakwowy we Wrocławiu po rewitalizacji 2022–2024', data: '2024-09-09', foto: 'bastion-sakwowy', wyrozniony: true },
    { tytul: 'Wędrowcy', data: '2026-09-15' },
    { tytul: 'Zgłaszanie nieprawidłowości', data: '2025-09-24' },
  ],

  faq: [
    {
      pytanie: 'Czy realizujecie inwestycje w systemie „zaprojektuj i wybuduj”?',
      odpowiedz:
        'Tak – coraz częściej. Obejmujemy cały proces: od badań i ekspertyz, przez projekty budowlane i wykonawcze oraz programy konserwatorskie, po realizację „pod klucz”. W ten sposób powstają m.in. muzea i galerie, hotele i centra konferencyjne, obiekty handlowe, sportowe i mieszkalne.',
    },
    {
      pytanie: 'Czy prowadzicie też obiekty nowo wznoszone?',
      odpowiedz:
        'Tak. Realizujemy obiekty użyteczności publicznej, mieszkaniowe i przemysłowe, działamy jako generalny wykonawca i prowadzimy działalność deweloperską. Przykłady to Dom Kultury w Karpaczu, Apartamenty Jodłowa i Akademik LAS we Wrocławiu.',
    },
    {
      pytanie: 'Czy wasi kierownicy mają uprawnienia konserwatorskie?',
      odpowiedz:
        'Tak. Wszyscy kierownicy budów i robót mają uprawnienia budowlane i konserwatorskie, a wielu z nich także uprawnienia projektowe oraz specjalistyczne – technologiczne i menedżerskie.',
    },
    {
      pytanie: 'Czy pracowaliście przy obiektach z Listy UNESCO?',
      odpowiedz:
        'Tak. W naszym dorobku są kompleksowe konserwacje obiektów wpisanych na Listę Pomników Historii i Listę Światowego Dziedzictwa UNESCO – m.in. Dzwonnica przy Kościele Pokoju w Świdnicy.',
    },
    {
      pytanie: 'Gdzie macie oddziały?',
      odpowiedz:
        'Centrala mieści się we Wrocławiu, a oddziały w Warszawie i Jeleniej Górze. Dane kontaktowe wszystkich trzech biur znajdziesz poniżej.',
    },
  ],

  // Zaślepki – w koncepcji prowadzą donikąd (#)
  zaslepki: {
    wszystkieRealizacje: '#realizacje',
    kariera: '#kadra',
    nieprawidlowosci: '#aktualnosci',
  },
};

export type Site = typeof site;
