import type { Item } from "../content";

import { text } from "./text";

/** Voorbeeldadvertenties: vaste inhoud, ze verlopen dus nooit. */
export const ads: Item[] = [
  {
    id: "ad-apartment", icon: "house", category: "property", city: "Den Haag", name: "Marta K.", highlighted: true,
    title: text("Mieszkanie do wynajęcia – Den Haag", "Appartement te huur – Den Haag"),
    desc: text(
      "Jasne mieszkanie z dwoma pokojami, 58 m², drugie piętro z balkonem od strony południowej. Tramwaj zatrzymuje się dwie minuty stąd, a do centrum dojedziesz w kwadrans.\n\nKuchnia jest w pełni wyposażona, a w piwnicy jest miejsce na rowery. Meldunek jest możliwy. Mieszkanie jest dostępne od 1 lutego, kaucja wynosi jeden miesięczny czynsz.",
      "Licht appartement met twee kamers, 58 m², op de tweede verdieping met een balkon op het zuiden. De tram stopt op twee minuten lopen en je bent in een kwartier in het centrum.\n\nDe keuken is compleet en in de kelder is plek voor fietsen. Inschrijven op het adres kan. Beschikbaar vanaf 1 februari, de borg is één maand huur.",
    ),
    price: text("€ 1 250 / mies.", "€ 1.250 / maand"),
  },
  {
    id: "ad-painter", icon: "paint", category: "jobs", city: "Rotterdam", name: "Schildersbedrijf De Kwast", isNew: true,
    title: text("Praca dla malarza – Rotterdam", "Werk voor een schilder – Rotterdam"),
    desc: text(
      "Poszukujemy doświadczonego malarza do prac wykończeniowych w domach i biurach w Rotterdamie i okolicach. Pracujesz w małym, zgranym zespole, w którym mówi się po polsku i po niderlandzku.\n\nOferujemy umowę na 40 godzin tygodniowo, odzież roboczą i miejsce w firmowym busie. Wymagamy co najmniej dwóch lat doświadczenia. Prawo jazdy kat. B będzie dodatkowym atutem.",
      "Wij zoeken een ervaren schilder voor de afwerking van woningen en kantoren in en rond Rotterdam. Je werkt in een klein, hecht team waar Pools en Nederlands wordt gesproken.\n\nJe krijgt een contract voor 40 uur per week, werkkleding en een plek in de bedrijfsbus. Je hebt minimaal twee jaar ervaring. Een rijbewijs B is een pluspunt.",
    ),
    price: text("€ 23 / godz.", "€ 23 / uur"),
  },
  {
    id: "ad-bike", icon: "bike", category: "sale", city: "Voorburg", name: "Piotr W.",
    title: text("Rower miejski Gazelle", "Stadsfiets Gazelle"),
    desc: text(
      "Sprzedam zadbany rower miejski Gazelle, siedem biegów, rama 54 cm. Opony i hamulce były wymienione jesienią, światła działają bez zarzutu.\n\nDorzucam solidną blokadę. Odbiór w Voorburgu, najlepiej wieczorem lub w weekend. Można się przejechać przed zakupem.",
      "Te koop: goed onderhouden stadsfiets van Gazelle, zeven versnellingen, framemaat 54 cm. Banden en remmen zijn dit najaar vervangen en de verlichting werkt prima.\n\nEen stevig slot krijg je erbij. Ophalen in Voorburg, het liefst 's avonds of in het weekend. Een proefrit kan natuurlijk.",
    ),
    price: text("€ 190", "€ 190"),
  },
  {
    id: "ad-dutch", icon: "book", category: "services", city: "Utrecht", name: "Agnieszka Nowak",
    title: text("Korepetycje z niderlandzkiego", "Bijles Nederlands"),
    desc: text(
      "Lekcje niderlandzkiego online i stacjonarnie dla początkujących i średnio zaawansowanych. Uczę od dziewięciu lat i tłumaczę gramatykę po polsku, prosto i na przykładach z codziennego życia.\n\nPrzygotowuję też do egzaminów na poziomie A2 i B1. Pierwsza lekcja próbna trwa 30 minut i jest bezpłatna.",
      "Lessen Nederlands, online en op locatie, voor beginners en halfgevorderden. Ik geef negen jaar les en leg de grammatica uit in het Pools, eenvoudig en met voorbeelden uit het dagelijks leven.\n\nIk bereid je ook voor op examens op niveau A2 en B1. De eerste proefles duurt 30 minuten en is gratis.",
    ),
    price: text("€ 25 / godz.", "€ 25 / uur"),
  },
  {
    id: "ad-warehouse", icon: "briefcase", category: "jobs", city: "Tilburg", name: "Magazijn Zuid", isNew: true,
    title: text("Pracownik magazynu – od zaraz", "Magazijnmedewerker – direct beginnen"),
    desc: text(
      "Do nowoczesnego magazynu w Tilburgu szukamy osób do kompletowania i pakowania zamówień. Praca na dwie zmiany, od poniedziałku do piątku. Doświadczenie nie jest potrzebne, wszystkiego nauczysz się na miejscu.\n\nZwracamy koszty dojazdu i pomagamy w uzyskaniu uprawnień na wózek widłowy. Na hali mówimy po polsku, niderlandzku i angielsku.",
      "Voor een modern magazijn in Tilburg zoeken we mensen die bestellingen verzamelen en inpakken. Je werkt in twee ploegen, van maandag tot en met vrijdag. Ervaring is niet nodig, je leert het op de werkvloer.\n\nWe vergoeden je reiskosten en helpen je aan een heftruckcertificaat. Op de vloer spreken we Pools, Nederlands en Engels.",
    ),
    price: text("€ 16,50 / godz.", "€ 16,50 / uur"),
  },
  {
    id: "ad-room", icon: "house", category: "property", city: "Rotterdam", name: "Ewa i Tomek",
    title: text("Pokój w spokojnym domu – Rotterdam", "Kamer in een rustig huis – Rotterdam"),
    desc: text(
      "Wynajmiemy umeblowany pokój 16 m² w domu z ogrodem. Kuchnię i łazienkę dzielisz z jedną osobą. Internet, prąd i ogrzewanie są wliczone w cenę.\n\nMetro jest pięć minut pieszo, a supermarket za rogiem. Szukamy osoby pracującej i niepalącej. Meldunek jest możliwy.",
      "Wij verhuren een gemeubileerde kamer van 16 m² in een huis met tuin. Keuken en badkamer deel je met één ander. Internet, stroom en verwarming zijn inbegrepen.\n\nDe metro is vijf minuten lopen en de supermarkt zit om de hoek. We zoeken iemand die werkt en niet rookt. Inschrijven op het adres kan.",
    ),
    price: text("€ 695 / mies.", "€ 695 / maand"),
  },
  {
    id: "ad-car", icon: "truck", category: "sale", city: "Eindhoven", name: "Krzysztof B.",
    title: text("Klasyczny samochód dla miłośnika", "Klassieke auto voor de liefhebber"),
    desc: text(
      "Z żalem sprzedaję mojego klasyka. Zawsze garażowany, używany tylko w słoneczne niedziele. Silnik pracuje równo, a wnętrze zachowało się w oryginale.\n\nMam pełną dokumentację i faktury z ostatnich dziesięciu lat. Zapraszam na jazdę próbną w Eindhoven, najlepiej po wcześniejszym umówieniu.",
      "Met pijn in het hart verkoop ik mijn klassieker. Altijd binnen gestaan en alleen op zonnige zondagen gebruikt. De motor loopt mooi rond en het interieur is nog origineel.\n\nAlle papieren en facturen van de laatste tien jaar zijn erbij. Kom gerust langs in Eindhoven voor een proefrit, het liefst op afspraak.",
    ),
    price: text("€ 11 500", "€ 11.500"),
  },
  {
    id: "ad-childcare", icon: "party", category: "services", city: "Amsterdam", name: "Kasia", isNew: true,
    title: text("Opiekunka do dzieci – Amsterdam", "Oppas voor kinderen – Amsterdam"),
    desc: text(
      "Jestem studentką pedagogiki i chętnie zaopiekuję się Twoimi dziećmi po szkole, wieczorami i w weekendy. Mam sześć lat doświadczenia z dziećmi od pierwszego roku życia.\n\nMówię po polsku i niderlandzku, więc mogę też pomóc w odrabianiu lekcji. Referencje od rodziców pokażę na pierwszym spotkaniu.",
      "Ik studeer pedagogiek en pas graag op je kinderen na school, 's avonds en in het weekend. Ik heb zes jaar ervaring met kinderen vanaf één jaar.\n\nIk spreek Pools en Nederlands en help dus ook met huiswerk. Referenties van andere ouders laat ik je zien bij de kennismaking.",
    ),
    price: text("€ 14 / godz.", "€ 14 / uur"),
  },
  {
    id: "ad-greenhouse", icon: "briefcase", category: "jobs", city: "Westland", name: "Kwekerij De Zon",
    title: text("Praca w szklarni – Westland", "Werken in de kas – Westland"),
    desc: text(
      "Rodzinna szklarnia w Westlandzie szuka pracowników do pielęgnacji i zbioru roślin. Zaczynamy o siódmej, kończymy o wpół do czwartej, więc popołudnia masz dla siebie.\n\nPraca jest na cały rok, nie tylko na sezon. Na miejscu jest polskojęzyczna brygadzistka, która wprowadzi Cię we wszystko. Pomagamy też w znalezieniu mieszkania.",
      "Een familiebedrijf in het Westland zoekt medewerkers voor de verzorging en de oogst van planten. We beginnen om zeven uur en stoppen om half vier, dus je middag is van jou.\n\nHet is werk voor het hele jaar, niet alleen voor het seizoen. Een Poolstalige teamleider maakt je wegwijs. We helpen ook bij het vinden van woonruimte.",
    ),
    price: text("€ 16 / godz.", "€ 16 / uur"),
  },
  {
    id: "ad-sofa", icon: "house", category: "sale", city: "Utrecht", name: "Joanna",
    title: text("Szary fotel z okrągłym stolikiem", "Grijze fauteuil met rond bijzettafeltje"),
    desc: text(
      "Przeprowadzamy się i fotel niestety nie zmieści się w nowym salonie. Ma dwa lata, jest bardzo wygodny i nie ma plam ani przetarć. Dom bez zwierząt i bez papierosów.\n\nMetalowy stolik dajemy gratis. Odbiór w Utrechcie z parteru, chętnie pomożemy przy wynoszeniu.",
      "We gaan verhuizen en de fauteuil past helaas niet in de nieuwe woonkamer. Hij is twee jaar oud, zit heerlijk en heeft geen vlekken of slijtage. Huis zonder dieren en rook.\n\nHet metalen tafeltje krijg je er gratis bij. Ophalen in Utrecht op de begane grond, we helpen graag met tillen.",
    ),
    price: text("€ 140", "€ 140"),
  },
  {
    id: "ad-cook", icon: "croissant", category: "jobs", city: "Utrecht", name: "Eetcafé De Linde",
    title: text("Kucharz do restauracji – Utrecht", "Kok gezocht – Utrecht"),
    desc: text(
      "Do naszej restauracji w centrum Utrechtu szukamy kucharza, który lubi gotować ze świeżych, sezonowych produktów. Pracujesz cztery dni w tygodniu, w tym dwa weekendy w miesiącu.\n\nKarta zmienia się co sezon i masz na nią realny wpływ. Oferujemy stałą umowę po okresie próbnym, posiłki i udział w napiwkach.",
      "Voor ons restaurant in het centrum van Utrecht zoeken we een kok die graag werkt met verse producten van het seizoen. Je werkt vier dagen per week, waaronder twee weekenden per maand.\n\nDe kaart wisselt elk seizoen en je denkt daar echt over mee. Na de proeftijd krijg je een vast contract, en je deelt mee in maaltijden en fooien.",
    ),
    price: text("€ 2 900 / mies.", "€ 2.900 / maand"),
  },
  {
    id: "ad-workspace", icon: "building", category: "business", city: "Den Haag", name: "Werkplaats 24",
    title: text("Biurko w biurze dla przedsiębiorców", "Werkplek in een kantoor voor ondernemers"),
    desc: text(
      "Pracujesz na własny rachunek i masz dość kuchennego stołu? W naszym jasnym biurze w Hadze zwolniły się dwa stałe miejsca. W cenie szybki internet, kawa i sala spotkań.\n\nMiejsce dzieli tu ośmioro przedsiębiorców, połowa z nich mówi po polsku. Umowę wypowiesz z miesięcznym wyprzedzeniem.",
      "Werk je voor jezelf en ben je de keukentafel zat? In ons lichte kantoor in Den Haag zijn twee vaste plekken vrijgekomen. Snel internet, koffie en een vergaderruimte zijn inbegrepen.\n\nEr werken hier acht ondernemers, van wie de helft Pools spreekt. Opzeggen kan per maand.",
    ),
    price: text("€ 185 / mies.", "€ 185 / maand"),
  },
  {
    id: "ad-course", icon: "school", category: "education", city: "Breda", name: "Opleidingspunt Breda",
    title: text("Kurs BHP dla budowlańców po polsku", "Veiligheidscursus bouw in het Pools"),
    desc: text(
      "Jednodniowy kurs bezpieczeństwa pracy na budowie, prowadzony w całości po polsku. Rano teoria, po południu ćwiczenia i próbny egzamin.\n\nGrupy liczą najwyżej dwanaście osób. Materiały i obiad są w cenie. Najbliższe terminy to dwie ostatnie soboty stycznia.",
      "Cursus van één dag over veilig werken in de bouw, helemaal in het Pools. 's Ochtends theorie, 's middags oefenen en een proefexamen.\n\nDe groepen zijn maximaal twaalf personen. Lesmateriaal en lunch zijn inbegrepen. De eerstvolgende data zijn de laatste twee zaterdagen van januari.",
    ),
    price: text("€ 165", "€ 165"),
  },
  {
    id: "ad-laptop", icon: "building", category: "business", city: "Amsterdam", name: "Studio Pixel",
    title: text("Strona internetowa dla Twojej firmy", "Een website voor jouw bedrijf"),
    desc: text(
      "Projektuję proste i szybkie strony dla małych firm: w dwóch językach, czytelne na telefonie i łatwe do znalezienia w Google. Od pierwszej rozmowy do gotowej strony mijają zwykle trzy tygodnie.\n\nZ góry podaję stałą cenę. Zdjęcia i teksty mogę przygotować razem z Tobą.",
      "Ik maak eenvoudige, snelle websites voor kleine bedrijven: tweetalig, goed leesbaar op de telefoon en makkelijk te vinden in Google. Van het eerste gesprek tot de site online staat duurt het meestal drie weken.\n\nJe krijgt vooraf een vaste prijs. Foto's en teksten maken we desgewenst samen.",
    ),
    price: text("od € 650", "vanaf € 650"),
  },
  {
    id: "ad-music", icon: "music", category: "events", city: "Den Haag", name: "Duo Wisła",
    title: text("Muzyka na żywo na wesele i przyjęcie", "Livemuziek voor bruiloft of feest"),
    desc: text(
      "Gramy na weselach, jubileuszach i imprezach firmowych w całej Holandii. W repertuarze polskie przeboje, światowe klasyki i spokojna muzyka do kolacji.\n\nPrzyjeżdżamy z własnym nagłośnieniem i oświetleniem. Napisz, kiedy i gdzie świętujesz, a wyślemy Ci nagrania i ofertę.",
      "Wij spelen op bruiloften, jubilea en bedrijfsfeesten in heel Nederland. Op ons repertoire staan Poolse hits, bekende klassiekers en rustige muziek voor bij het diner.\n\nGeluid en licht nemen we zelf mee. Laat weten waar en wanneer je feest is, dan sturen we opnames en een offerte.",
    ),
    price: text("od € 450", "vanaf € 450"),
  },
  {
    id: "ad-math", icon: "book", category: "education", city: "Rotterdam", name: "Paweł Zieliński",
    title: text("Matematyka dla uczniów szkoły średniej", "Bijles wiskunde voor de middelbare school"),
    desc: text(
      "Pomagam uczniom vmbo, havo i vwo zrozumieć matematykę, a nie tylko nauczyć się jej na pamięć. Tłumaczę po polsku lub niderlandzku, zależnie od tego, co jest wygodniejsze.\n\nLekcje odbywają się u ucznia w domu w Rotterdamie albo online. Przed egzaminami prowadzę dodatkowe powtórki.",
      "Ik help leerlingen van vmbo, havo en vwo om wiskunde echt te begrijpen in plaats van uit het hoofd te leren. Uitleg in het Pools of Nederlands, wat het prettigst is.\n\nDe lessen zijn bij de leerling thuis in Rotterdam of online. Voor de examens geef ik extra herhalingslessen.",
    ),
    price: text("€ 28 / godz.", "€ 28 / uur"),
  },
  {
    id: "ad-stand", icon: "party", category: "events", city: "Amsterdam", name: "Festyn Smaków",
    title: text("Wolne stoiska na festynie polskich smaków", "Kramen vrij op Pools streetfoodfestival"),
    desc: text(
      "Szukamy wystawców na wiosenny festyn polskich smaków w Amsterdamie: jedzenie, rękodzieło, książki i produkty regionalne. Spodziewamy się około dwóch tysięcy gości.\n\nStoisko 3 × 3 metry z prądem i stołem jest w cenie. Zgłoś się do końca lutego, liczba miejsc jest ograniczona.",
      "Voor ons Poolse streetfoodfestival in Amsterdam zoeken we standhouders: eten, handwerk, boeken en streekproducten. We verwachten dit voorjaar zo'n tweeduizend bezoekers.\n\nEen kraam van 3 × 3 meter met stroom en tafel is inbegrepen. Meld je aan voor eind februari, het aantal plekken is beperkt.",
    ),
    price: text("€ 95 / dzień", "€ 95 / dag"),
  },
];
