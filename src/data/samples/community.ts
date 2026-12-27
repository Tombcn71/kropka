import type { Item } from "../content";

import { text } from "./text";

export const schools: Item[] = [
  {
    id: "school-hague", icon: "school", city: "Den Haag", title: "Polska Szkoła Sobotnia – Haga",
    desc: text(
      "Język polski, historia i kultura dla dzieci od 4 do 16 lat. Lekcje odbywają się w każdą sobotę od 9:30 do 13:00, w małych grupach według wieku.\n\nRazem obchodzimy polskie święta, przygotowujemy jasełka i wydajemy szkolną gazetkę. Zapisy na nowy semestr trwają do końca stycznia.",
      "Poolse taal, geschiedenis en cultuur voor kinderen van 4 tot 16 jaar. De lessen zijn elke zaterdag van 9.30 tot 13.00 uur, in kleine groepen op leeftijd.\n\nSamen vieren we de Poolse feestdagen, spelen we het kerstspel en maken we een schoolkrant. Inschrijven voor het nieuwe semester kan tot eind januari.",
    ),
  },
  {
    id: "school-rotterdam", icon: "backpack", city: "Rotterdam", title: "Polska Szkoła – Rotterdam",
    desc: text(
      "Zajęcia weekendowe dla dzieci i młodzieży. Oprócz języka polskiego uczymy geografii i historii Polski, a starszych uczniów przygotowujemy do egzaminów certyfikatowych.\n\nMamy własną bibliotekę z ponad tysiącem polskich książek. Możesz przyjść na bezpłatną lekcję próbną.",
      "Weekendlessen voor kinderen en jongeren. Naast Pools geven we aardrijkskunde en geschiedenis van Polen, en oudere leerlingen bereiden we voor op het taalcertificaat.\n\nWe hebben een eigen bibliotheek met meer dan duizend Poolse boeken. Een proefles is gratis.",
    ),
  },
  {
    id: "school-academy", icon: "book", city: "Amsterdam", title: "Akademia Języka Polskiego",
    desc: text(
      "Zajęcia językowe i warsztaty dla dorosłych, którzy chcą nauczyć się polskiego: dla partnera, rodziny lub pracy. Kursy na poziomach od A1 do B2, wieczorami i online.\n\nCo miesiąc organizujemy wieczór konwersacyjny przy kawie i cieście.",
      "Taallessen en workshops voor volwassenen die Pools willen leren: voor hun partner, familie of werk. Cursussen van niveau A1 tot en met B2, 's avonds en online.\n\nElke maand is er een gespreksavond met koffie en taart.",
    ),
  },
  {
    id: "school-eindhoven", icon: "school", city: "Eindhoven", title: "Szkoła Polska Bajka",
    desc: text(
      "Sobotnia szkoła dla najmłodszych, od przedszkola do klasy szóstej. Uczymy przez zabawę: teatrzyk, piosenki, gry i dużo czytania na głos.\n\nW czasie lekcji rodzice spotykają się w szkolnej kawiarence. Kilka miejsc w grupie przedszkolnej jest jeszcze wolnych.",
      "Zaterdagschool voor de jongsten, van kleuters tot en met groep acht. We leren spelenderwijs: met toneel, liedjes, spelletjes en veel voorlezen.\n\nTijdens de lessen drinken ouders samen koffie in de schoolkantine. In de kleutergroep zijn nog een paar plekken vrij.",
    ),
  },
  {
    id: "school-dutch", icon: "book", city: "Breda", title: "Centrum Językowe Wiatrak", isNew: true,
    desc: text(
      "Kursy niderlandzkiego dla Polaków: intensywne w ciągu dnia i spokojniejsze wieczorem po pracy. Lektorzy mówią po polsku i ćwiczą z Tobą rozmowy, których naprawdę potrzebujesz: u lekarza, w szkole i w pracy.\n\nNowe grupy startują co sześć tygodni.",
      "Cursussen Nederlands voor Polen: intensief overdag of rustiger 's avonds na het werk. De docenten spreken Pools en oefenen gesprekken die je echt nodig hebt: bij de dokter, op school en op je werk.\n\nElke zes weken beginnen er nieuwe groepen.",
    ),
  },
  {
    id: "school-art", icon: "paint", city: "Utrecht", title: "Pracownia Kolorowa",
    desc: text(
      "Zajęcia plastyczne po polsku dla dzieci i dorosłych. Malarstwo, ceramika i rękodzieło w jasnej pracowni niedaleko centrum Utrechtu.\n\nMateriały są na miejscu. W ferie zapraszamy na trzydniowe warsztaty zakończone małą wystawą dla rodziny.",
      "Creatieve lessen in het Pools voor kinderen en volwassenen. Schilderen, keramiek en handwerk in een licht atelier vlak bij het centrum van Utrecht.\n\nMateriaal is aanwezig. In de vakanties zijn er workshops van drie dagen, met een kleine expositie voor de familie als afsluiting.",
    ),
  },
];

export const organisations: Item[] = [
  {
    id: "org-polonia", icon: "handshake", city: "Den Haag", title: "Stowarzyszenie Polonia NL",
    desc: text(
      "Spotkania integracyjne i inicjatywy społeczne dla Polaków w Hadze i okolicy. W każdy pierwszy piątek miesiąca zapraszamy na otwarty wieczór: przyjdź, poznaj ludzi i zadaj pytania.\n\nOrganizujemy też wycieczki, zbiórki i pomoc sąsiedzką. Członkostwo kosztuje 20 euro rocznie.",
      "Ontmoetingen en maatschappelijke initiatieven voor Polen in Den Haag en omgeving. Elke eerste vrijdag van de maand is er een open avond: kom langs, leer mensen kennen en stel je vragen.\n\nWe organiseren ook uitstapjes, inzamelingen en burenhulp. Lidmaatschap kost 20 euro per jaar.",
    ),
  },
  {
    id: "org-mosty", icon: "landmark", city: "Rotterdam", title: "Fundacja Mosty Kultury",
    desc: text(
      "Projekty kulturalne i edukacyjne, które łączą Polaków i Holendrów. Organizujemy wystawy, pokazy filmowe, koncerty i spotkania z autorami w dwóch językach.\n\nSzukamy wolontariuszy do pomocy przy festiwalu wiosennym. Masz pomysł na projekt? Chętnie pomożemy go rozwinąć.",
      "Culturele en educatieve projecten die Polen en Nederlanders verbinden. We organiseren tentoonstellingen, filmavonden, concerten en gesprekken met schrijvers, altijd in twee talen.\n\nWe zoeken vrijwilligers voor het voorjaarsfestival. Heb je zelf een idee? We helpen je graag om het uit te werken.",
    ),
  },
  {
    id: "org-info", icon: "info", city: "Amsterdam", title: "Polskie Centrum Informacyjne",
    desc: text(
      "Informacje i wsparcie dla społeczności polskiej. Wolontariusze pomagają zrozumieć list z urzędu, wypełnić formularz lub znaleźć właściwą instytucję.\n\nDyżury odbywają się we wtorki i czwartki od 17:00 do 20:00. Pomoc jest bezpłatna i nie trzeba się umawiać.",
      "Informatie en ondersteuning voor de Poolse gemeenschap. Vrijwilligers helpen je om een officiële brief te begrijpen, een formulier in te vullen of de juiste instantie te vinden.\n\nHet spreekuur is op dinsdag en donderdag van 17.00 tot 20.00 uur. De hulp is gratis en een afspraak is niet nodig.",
    ),
  },
  {
    id: "org-choir", icon: "music", city: "Utrecht", title: "Chór Polonijny Echo",
    desc: text(
      "Śpiewamy polskie pieśni ludowe, kolędy i współczesne utwory na cztery głosy. Próby odbywają się w środy o 19:30, a kilka razy w roku dajemy koncerty.\n\nNie musisz czytać nut, wystarczy, że lubisz śpiewać. Szczególnie serdecznie zapraszamy tenory i basy.",
      "Wij zingen Poolse volksliederen, kerstliederen en modern werk, vierstemmig. We repeteren op woensdag om 19.30 uur en geven een paar keer per jaar een concert.\n\nNoten lezen hoeft niet, plezier in zingen is genoeg. Vooral tenoren en bassen zijn van harte welkom.",
    ),
  },
  {
    id: "org-sport", icon: "ferris", city: "Eindhoven", title: "Klub Sportowy Orzeł",
    desc: text(
      "Piłka nożna dla dzieci, młodzieży i dorosłych. Trenujemy dwa razy w tygodniu, a w soboty gramy mecze. Na boisku słychać polski i niderlandzki, a liczy się przede wszystkim dobra zabawa.\n\nPierwsze trzy treningi są bezpłatne, a buty na start możesz pożyczyć od klubu.",
      "Voetbal voor kinderen, jongeren en volwassenen. We trainen twee keer per week en spelen op zaterdag wedstrijden. Op het veld hoor je Pools en Nederlands, en plezier staat voorop.\n\nDe eerste drie trainingen zijn gratis en voetbalschoenen kun je in het begin van de club lenen.",
    ),
  },
  {
    id: "org-help", icon: "handshake", city: "Tilburg", title: "Fundacja Pomocna Dłoń", isNew: true,
    desc: text(
      "Wolontariusze, którzy pomagają rodakom w trudnym momencie: po utracie pracy lub mieszkania, w chorobie albo przy długach. Słuchamy, szukamy rozwiązań i idziemy razem do właściwej instytucji.\n\nZbieramy też ubrania, zabawki i żywność. Każda para rąk się przyda.",
      "Vrijwilligers die landgenoten helpen op een moeilijk moment: bij verlies van werk of woning, bij ziekte of schulden. We luisteren, zoeken een oplossing en gaan mee naar de juiste instantie.\n\nWe zamelen ook kleding, speelgoed en eten in. Extra handen zijn altijd welkom.",
    ),
  },
];
