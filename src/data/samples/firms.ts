import type { Item } from "../content";

import { text } from "./text";

export const firms: Item[] = [
  {
    id: "firm-kurek", icon: "receipt", category: "accounting", city: "Voorburg", title: "KUREK Administratieve Diensten", highlighted: true,
    desc: text(
      "Księgowość i doradztwo dla przedsiębiorców w Holandii. Prowadzimy administrację, składamy deklaracje VAT i rozliczenia roczne, a w razie pytań rozmawiamy z Tobą po polsku.\n\nPracujemy dla jednoosobowych firm i spółek z o.o. (bv). Stała miesięczna cena, bez niespodzianek na fakturze.",
      "Boekhouding en advies voor ondernemers in Nederland. We verzorgen je administratie, de btw-aangifte en de jaarcijfers, en beantwoorden je vragen in het Pools of Nederlands.\n\nWe werken voor zzp'ers en bv's. Je betaalt een vast bedrag per maand, zonder verrassingen op de factuur.",
    ),
  },
  {
    id: "firm-polbouw", icon: "hammer", category: "construction", city: "Rotterdam", title: "Pol-Bouw Renovatie",
    desc: text(
      "Remonty mieszkań i prace wykończeniowe: łazienki, kuchnie, ścianki działowe, podłogi i tynki. Jedna ekipa i jeden numer kontaktowy od początku do końca.\n\nPrzed startem dostajesz szczegółowy kosztorys i harmonogram. Na wykonane prace dajemy pięć lat gwarancji.",
      "Woningrenovatie en afwerking: badkamers, keukens, scheidingswanden, vloeren en stucwerk. Eén ploeg en één aanspreekpunt van begin tot eind.\n\nVooraf krijg je een duidelijke offerte en planning. Op ons werk geven we vijf jaar garantie.",
    ),
  },
  {
    id: "firm-fresh", icon: "sparkles", category: "cleaning", city: "Den Haag", title: "Fresh Home NL",
    desc: text(
      "Sprzątanie biur i mieszkań, jednorazowo lub co tydzień. Przyjeżdżamy z własnym sprzętem i ekologicznymi środkami, a sprząta u Ciebie zawsze ta sama osoba.\n\nMyjemy też okna i sprzątamy po remoncie oraz przed oddaniem kluczy.",
      "Schoonmaak van kantoren en woningen, eenmalig of elke week. We nemen eigen spullen en milieuvriendelijke middelen mee, en je krijgt steeds dezelfde schoonmaker.\n\nWe lappen ook ramen en maken schoon na een verbouwing of voor de sleuteloverdracht.",
    ),
  },
  {
    id: "firm-oranje", icon: "truck", category: "transport", city: "Amsterdam", title: "Oranje Transport", highlighted: true, image: "/demo/verhuiswagen-dozen.jpg",
    credits: [
      { name: "Stratoswift (banner)", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:VW_LT45_II_semitrailer_1.jpg" },
      { name: "brownpau", license: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:An_Overview_of_Moving_Companies_and_Their_Use_of_Moving_Boxes.jpg" },
    ],
    desc: text(
      "Przeprowadzki i transport krajowy, a dwa razy w tygodniu także kursy do Polski. Pakujemy, rozkręcamy i skręcamy meble, a rzeczy są ubezpieczone na czas przewozu.\n\nPotrzebujesz tylko busa z kierowcą? To też możliwe, już od dwóch godzin.",
      "Verhuizingen en binnenlands transport, en twee keer per week ook ritten naar Polen. We pakken in, halen meubels uit elkaar en zetten ze weer op. Je spullen zijn onderweg verzekerd.\n\nAlleen een bus met chauffeur nodig? Dat kan al vanaf twee uur.",
    ),
  },
  {
    id: "firm-bakery", icon: "croissant", category: "food", city: "Utrecht", title: "Polska Piekarnia",
    desc: text(
      "Wypieki i tradycyjne produkty: chleb na zakwasie, drożdżówki, sernik i makowiec według rodzinnych przepisów. Piekarnia otwiera się codziennie o siódmej, a chleb jest wtedy jeszcze ciepły.\n\nTorty na urodziny i komunie zamówisz z trzydniowym wyprzedzeniem.",
      "Gebak en traditionele producten: zuurdesembrood, zoete broodjes, Poolse kwarktaart en maanzaadrol naar familierecept. We gaan elke dag om zeven uur open en dan is het brood nog warm.\n\nTaarten voor verjaardag of communie bestel je drie dagen van tevoren.",
    ),
  },
  {
    id: "firm-health", icon: "health", category: "health", city: "Eindhoven", title: "Centrum Zdrowia Plus",
    desc: text(
      "Usługi zdrowotne i konsultacje w języku polskim: medycyna rodzinna, fizjoterapia, psycholog i dietetyk pod jednym dachem.\n\nPomagamy też zrozumieć list od szpitala lub skierowanie. Przyjmujemy od poniedziałku do soboty, na termin czeka się zwykle kilka dni.",
      "Gezondheidszorg en consulten in het Pools: huisartsgeneeskunde, fysiotherapie, een psycholoog en een diëtist onder één dak.\n\nWe helpen je ook om een brief van het ziekenhuis of een verwijzing te begrijpen. Open van maandag tot en met zaterdag, meestal kun je binnen een paar dagen terecht.",
    ),
  },
  {
    id: "firm-restaurant", icon: "croissant", category: "food", city: "Den Haag", title: "Restauracja Pod Wiatrakiem", isNew: true,
    desc: text(
      "Polska kuchnia z nowoczesnym akcentem. Pierogi lepimy codziennie rano, a żurek gotujemy na własnym zakwasie. W niedziele podajemy rodzinny obiad z trzech dań.\n\nNa piętrze mamy salę na chrzciny, urodziny i spotkania firmowe do czterdziestu osób.",
      "Poolse keuken met een moderne draai. De pierogi maken we elke ochtend vers en onze żurek trekt op eigen zuurdesem. Op zondag serveren we een familiediner van drie gangen.\n\nBoven hebben we een zaal voor doopfeesten, verjaardagen en zakelijke bijeenkomsten tot veertig personen.",
    ),
  },
  {
    id: "firm-garage", icon: "truck", category: "transport", city: "Tilburg", title: "Auto Serwis Kowalski",
    desc: text(
      "Warsztat samochodowy dla wszystkich marek: przeglądy, hamulce, opony, klimatyzacja i przygotowanie do badania APK. Zanim zaczniemy naprawę, dzwonimy z ceną.\n\nNa czas naprawy możesz dostać auto zastępcze. Mówimy po polsku, niderlandzku i angielsku.",
      "Garage voor alle merken: onderhoud, remmen, banden, airco en voorbereiding op de apk. We bellen je altijd met de prijs voordat we aan een reparatie beginnen.\n\nTijdens de reparatie kun je een leenauto krijgen. We spreken Pools, Nederlands en Engels.",
    ),
  },
  {
    id: "firm-hair", icon: "sparkles", category: "services", city: "Rotterdam", title: "Salon Anna",
    desc: text(
      "Salon fryzjerski dla kobiet, mężczyzn i dzieci. Strzyżenie, koloryzacja, upięcia ślubne i pielęgnacja brody w przyjaznej atmosferze, przy dobrej kawie.\n\nPracujemy od wtorku do soboty, w czwartki do dwudziestej pierwszej. Możesz przyjść bez zapisu, ale z terminem nie czekasz.",
      "Kapsalon voor dames, heren en kinderen. Knippen, kleuren, bruidskapsels en baardverzorging in een gezellige sfeer, met goede koffie.\n\nOpen van dinsdag tot en met zaterdag, op donderdag tot negen uur 's avonds. Binnenlopen mag, met een afspraak hoef je niet te wachten.",
    ),
  },
  {
    id: "firm-electric", icon: "hammer", category: "construction", city: "Breda", title: "ElektroPol Instalaties",
    desc: text(
      "Instalacje elektryczne w domach i firmach: nowe rozdzielnice, gniazdka, oświetlenie, punkty ładowania samochodów i panele słoneczne.\n\nPracujemy według holenderskich norm i po zakończeniu przekazujemy protokół pomiarów. W razie awarii jesteśmy na miejscu tego samego dnia.",
      "Elektra in woningen en bedrijven: groepenkasten, stopcontacten, verlichting, laadpalen en zonnepanelen.\n\nWe werken volgens de Nederlandse normen en leveren na afloop een meetrapport. Bij een storing zijn we nog dezelfde dag bij je.",
    ),
  },
  {
    id: "firm-dentist", icon: "health", category: "health", city: "Amsterdam", title: "Dental Studio Uśmiech",
    desc: text(
      "Gabinet stomatologiczny z polskojęzycznym zespołem. Kontrole, leczenie, higienizacja, implanty i ortodoncja dla dzieci i dorosłych.\n\nPrzed leczeniem dostajesz plan z cenami, który możesz wysłać do ubezpieczyciela. Przyjmujemy nowych pacjentów.",
      "Tandartspraktijk met een Poolstalig team. Controles, behandelingen, mondhygiëne, implantaten en beugels voor kinderen en volwassenen.\n\nVoor elke behandeling krijg je een plan met prijzen, dat je naar je verzekeraar kunt sturen. We nemen nieuwe patiënten aan.",
    ),
  },
  {
    id: "firm-estate", icon: "house", category: "property", city: "Utrecht", title: "Dom & Klucz Makelaardij", isNew: true,
    desc: text(
      "Pomagamy kupić i sprzedać dom w Holandii. Towarzyszymy Ci od pierwszego oglądania, przez licytację, aż po podpis u notariusza, i tłumaczymy każdy krok po polsku.\n\nPierwsza rozmowa jest bezpłatna. Współpracujemy z niezależnym doradcą kredytowym.",
      "Wij helpen bij het kopen en verkopen van een huis in Nederland. We begeleiden je van de eerste bezichtiging en het bieden tot de handtekening bij de notaris, en leggen elke stap uit in het Pools.\n\nHet eerste gesprek is gratis. We werken samen met een onafhankelijke hypotheekadviseur.",
    ),
  },
  {
    id: "firm-translate", icon: "book", category: "services", city: "Den Haag", title: "Biuro Tłumaczeń Most",
    desc: text(
      "Tłumaczenia przysięgłe i zwykłe: polski, niderlandzki, angielski i niemiecki. Akty urodzenia, umowy, dyplomy, dokumenty sądowe i strony internetowe.\n\nWyślij skan, a wycenę otrzymasz jeszcze tego samego dnia. Tłumaczymy również ustnie u notariusza i w urzędzie.",
      "Beëdigde en gewone vertalingen: Pools, Nederlands, Engels en Duits. Geboorteakten, contracten, diploma's, stukken voor de rechtbank en websites.\n\nStuur een scan en je hebt dezelfde dag nog een prijsopgave. We tolken ook bij de notaris en op het gemeentehuis.",
    ),
  },
  {
    id: "firm-garden", icon: "tree", category: "services", city: "Eindhoven", title: "Zielony Ogród Hoveniers",
    desc: text(
      "Zakładanie i pielęgnacja ogrodów: projekt, brukowanie, trawniki, żywopłoty i tarasy drewniane. Małe ogrody miejskie to nasza specjalność.\n\nOferujemy też stałą opiekę przez cały rok. Zimą przycinamy drzewa, a wiosną sadzimy.",
      "Aanleg en onderhoud van tuinen: ontwerp, bestrating, gazons, hagen en houten terrassen. Kleine stadstuinen zijn onze specialiteit.\n\nWe verzorgen je tuin ook het hele jaar door. In de winter snoeien we, in het voorjaar planten we.",
    ),
  },
];
