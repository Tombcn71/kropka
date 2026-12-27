import type { EventItem } from "../content";

import { text } from "./text";

/** Oplopend op datum. */
export const events: EventItem[] = [
  {
    id: "event-family", icon: "party", category: "family", city: "Den Haag", date: "2027-01-16", name: "Stowarzyszenie Polonia NL",
    title: text("Polski festiwal rodzinny", "Pools familiefestival"),
    desc: text(
      "Dzień pełen zabawy dla całej rodziny: warsztaty, malowanie twarzy, gry podwórkowe i polska muzyka na żywo. W kąciku kulinarnym czekają pierogi, zapiekanki i domowe ciasta.\n\nZaczynamy o 11:00 i bawimy się do 17:00. Dzieci do 12 lat wchodzą za darmo, bilet dla dorosłych kosztuje 5 euro.",
      "Een dag vol plezier voor het hele gezin: workshops, schminken, spelletjes en Poolse livemuziek. In de eethoek vind je pierogi, zapiekanki en zelfgebakken taart.\n\nWe beginnen om 11.00 uur en gaan door tot 17.00 uur. Kinderen tot 12 jaar gratis, volwassenen betalen 5 euro.",
    ),
  },
  {
    id: "event-business", icon: "briefcase", category: "business", city: "Rotterdam", date: "2027-01-21", name: "Klub Przedsiębiorców",
    title: text("Spotkanie przedsiębiorców", "Ondernemersbijeenkomst"),
    desc: text(
      "Wieczór dla przedsiębiorców i osób, które myślą o własnej firmie. Trzy krótkie prezentacje o podatkach, reklamie i pierwszym pracowniku, a potem czas na rozmowy.\n\nPoczątek o 18:30, wstęp wolny. Zabierz wizytówki.",
      "Een avond voor ondernemers en iedereen die een eigen bedrijf overweegt. Drie korte presentaties over belasting, reclame en je eerste medewerker, daarna volop tijd om te praten.\n\nWe beginnen om 18.30 uur, de toegang is gratis. Neem je visitekaartjes mee.",
    ),
  },
  {
    id: "event-dutch", icon: "book", category: "education", city: "Utrecht", date: "2027-01-28", name: "Agnieszka Nowak",
    title: text("Warsztaty języka niderlandzkiego", "Workshop Nederlandse taal"),
    desc: text(
      "Dwie godziny praktycznego niderlandzkiego: rozmowa telefoniczna z urzędem, wizyta u lekarza i zebranie w szkole. Ćwiczymy w parach, bez stresu i bez ocen.\n\nPoziom od A1 do A2, początek o 19:00. Udział kosztuje 10 euro, razem z materiałami i herbatą.",
      "Twee uur praktisch Nederlands: bellen met de gemeente, een bezoek aan de dokter en een ouderavond op school. We oefenen in tweetallen, zonder stress en zonder cijfers.\n\nNiveau A1 tot A2, we beginnen om 19.00 uur. Deelname kost 10 euro, inclusief lesmateriaal en thee.",
    ),
  },
  {
    id: "event-cooking", icon: "croissant", category: "culture", city: "Den Haag", date: "2027-02-06", name: "Restauracja Pod Wiatrakiem",
    title: text("Warsztaty lepienia pierogów", "Workshop pierogi maken"),
    desc: text(
      "Naucz się lepić pierogi pod okiem naszej szefowej kuchni. Zagniatasz ciasto, przygotowujesz trzy farsze, a na koniec wszyscy razem siadamy do stołu.\n\nPoczątek o 14:00, najwyżej szesnaście osób. Cena 35 euro obejmuje składniki, napoje i pudełko pierogów do domu.",
      "Leer pierogi maken van onze chef-kok. Je kneedt het deeg, maakt drie vullingen en na afloop schuiven we samen aan tafel.\n\nWe beginnen om 14.00 uur, met maximaal zestien mensen. De prijs van 35 euro is inclusief ingrediënten, drankjes en een doosje pierogi voor thuis.",
    ),
  },
  {
    id: "event-concert", icon: "music", category: "entertainment", city: "Eindhoven", date: "2027-02-13", name: "Fundacja Mosty Kultury",
    title: text("Koncert polskiej muzyki", "Concert met Poolse muziek"),
    desc: text(
      "Od przebojów lat osiemdziesiątych po współczesny pop: pięcioosobowy zespół zagra polskie piosenki, które wszyscy znamy. Tańczenie i śpiewanie jest bardzo mile widziane.\n\nDrzwi otwieramy o 19:30, koncert zaczyna się o 20:30. Bilety po 18 euro.",
      "Van hits uit de jaren tachtig tot hedendaagse pop: een vijfkoppige band speelt de Poolse liedjes die iedereen kent. Meezingen en dansen mag, graag zelfs.\n\nDe deuren gaan open om 19.30 uur, het concert begint om 20.30 uur. Kaarten kosten 18 euro.",
    ),
  },
  {
    id: "event-football", icon: "ferris", category: "family", city: "Eindhoven", date: "2027-03-13", name: "Klub Sportowy Orzeł",
    title: text("Rodzinny turniej piłkarski", "Voetbaltoernooi voor families"),
    desc: text(
      "Zbierz drużynę z rodziny, znajomych lub kolegów z pracy i zagraj w naszym wiosennym turnieju. Grają zespoły sześcioosobowe, a dla dzieci jest osobne małe boisko.\n\nPierwszy gwizdek o 10:00, finał około 16:00. Wpisowe wynosi 30 euro za drużynę.",
      "Maak een team met familie, vrienden of collega's en doe mee aan ons voorjaarstoernooi. Je speelt met zes spelers, en voor kinderen is er een apart klein veld.\n\nDe aftrap is om 10.00 uur, de finale rond 16.00 uur. Meedoen kost 30 euro per team.",
    ),
  },
  {
    id: "event-easter", icon: "tree", category: "culture", city: "Rotterdam", date: "2027-03-21", name: "Polska Szkoła – Rotterdam",
    title: text("Kiermasz wielkanocny", "Poolse paasmarkt"),
    desc: text(
      "Tydzień przed Wielkanocą zapraszamy na kiermasz z pisankami, palmami, żurkiem i świątecznymi babkami. Dzieci mogą same ozdobić pisankę i przygotować koszyczek.\n\nOd 11:00 do 16:00, wstęp wolny. Dochód ze stoiska z ciastem przeznaczymy na nowe książki do biblioteki.",
      "Een week voor Pasen houden we een markt met versierde eieren, palmtakken, żurek en paasgebak. Kinderen kunnen zelf een ei beschilderen en een paasmandje maken.\n\nVan 11.00 tot 16.00 uur, de toegang is gratis. Van de opbrengst van de taartkraam kopen we nieuwe bibliotheekboeken.",
    ),
  },
  {
    id: "event-theatre", icon: "party", category: "entertainment", city: "Amsterdam", date: "2027-04-10", name: "Teatr Za Rogiem",
    title: text("Teatr po polsku: komedia na wiosnę", "Pools theater: een komedie voor de lente"),
    desc: text(
      "Amatorska grupa Teatr Za Rogiem pokazuje nową komedię o rodzinie, która próbuje kupić dom w Holandii. Dużo śmiechu i kilka bardzo znajomych sytuacji.\n\nSpektakl po polsku z niderlandzkimi napisami. Początek o 19:30, bilety po 15 euro.",
      "Amateurgezelschap Teatr Za Rogiem speelt een nieuwe komedie over een familie die een huis probeert te kopen in Nederland. Veel om te lachen en een paar heel herkenbare situaties.\n\nDe voorstelling is in het Pools met Nederlandse boventiteling. Aanvang 19.30 uur, kaarten kosten 15 euro.",
    ),
  },
  {
    id: "event-christmas", icon: "tree", category: "culture", city: "Amsterdam", date: "2027-12-04", name: "Polskie Centrum Informacyjne",
    title: text("Jarmark świąteczny Polonii", "Poolse kerstmarkt"),
    desc: text(
      "Ponad czterdzieści stoisk z ozdobami, rękodziełem, piernikami i ciepłym barszczem. O 15:00 chór zaśpiewa kolędy, a dzieci odwiedzi Święty Mikołaj.\n\nJarmark jest otwarty od 11:00 do 19:00, wstęp wolny.",
      "Meer dan veertig kramen met versiering, handwerk, peperkoek en warme barszcz. Om 15.00 uur zingt het koor kerstliederen en de kinderen krijgen bezoek van Święty Mikołaj.\n\nDe markt is open van 11.00 tot 19.00 uur, de toegang is gratis.",
    ),
  },
];
