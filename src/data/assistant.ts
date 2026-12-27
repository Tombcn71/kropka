import type { Localized } from "@/i18n/config";

const text = (pl: string, nl: string, en: string): Localized => ({ pl, nl, en });

/** Teksten van de assistent zelf. */
export const assistantText = {
  button: text("Zapytaj Kropkę", "Vraag het Kropka", "Ask Kropka"),
  title: text("Asystent Kropka", "Kropka-assistent", "Kropka assistant"),
  subtitle: text("Wersja demo • gotowe odpowiedzi", "Demoversie • vaste antwoorden", "Demo version • preset answers"),
  greeting: text(
    "Cześć, miło Cię widzieć! 👋 Jestem Kropka, Twój przewodnik po Holandii. Pytaj śmiało, chętnie pomogę.",
    "Hoi, leuk dat je er bent! 👋 Ik ben Kropka, jouw gids voor Nederland. Vraag gerust, ik help je graag.",
    "Hi, nice to see you! 👋 I'm Kropka, your guide to the Netherlands. Feel free to ask, I'm happy to help.",
  ),
  fallback: text(
    "Dobre pytanie! Tego jeszcze nie wiem, bo to wersja demo i dopiero się uczę. Może pomoże Ci jeden z tych tematów?",
    "Goede vraag! Dat weet ik nog niet, want dit is een demo en ik leer nog. Misschien helpt een van deze onderwerpen?",
    "Good question! I don't know that yet, as this is a demo and I'm still learning. Maybe one of these topics helps?",
  ),
  placeholder: text("Napisz lub użyj mikrofonu…", "Typ of tik op de microfoon…", "Type or tap the microphone…"),
  placeholderNoMic: text("Napisz pytanie…", "Typ je vraag…", "Type your question…"),
  listening: text("Słucham…", "Ik luister…", "Listening…"),
  mic: text("Mów do asystenta", "Praat tegen de assistent", "Talk to the assistant"),
  micError: text("Mikrofon jest niedostępny", "De microfoon is niet beschikbaar", "The microphone is not available"),
  send: text("Wyślij", "Versturen", "Send"),
  other: text("Coś innego…", "Iets anders…", "Something else…"),
  thinking: text("Asystent pisze", "De assistent typt", "The assistant is typing"),
  hide: text("Ukryj pytania", "Vragen verbergen", "Hide questions"),
};

export type Topic = {
  question: Localized;
  answer: Localized;
  /** Pagina die bij het antwoord hoort. */
  link?: { path: string; label: Localized };
  /** Vervolgvragen. */
  next: TopicId[];
  /** Woordbegin in de drie talen, zonder accenten, om getypte vragen te herkennen. */
  keywords: string[];
};

export type TopicId =
  | "jobs" | "housing" | "firms" | "accountant" | "schools" | "events" | "organisations"
  | "post" | "prices" | "free" | "banner" | "manage" | "tax" | "insurance" | "company"
  | "bsn" | "dutch" | "about" | "find" | "newcomer";

const pages = {
  ads: { path: "/ogloszenia", label: text("Zobacz ogłoszenia", "Bekijk advertenties", "View classifieds") },
  firms: { path: "/firmy", label: text("Otwórz bazę firm", "Open de bedrijvengids", "Open business directory") },
  schools: { path: "/szkoly", label: text("Zobacz szkoły", "Bekijk scholen", "View schools") },
  events: { path: "/wydarzenia", label: text("Otwórz kalendarz", "Open kalender", "Open calendar") },
  organisations: { path: "/organizacje", label: text("Zobacz organizacje", "Bekijk organisaties", "View organisations") },
  post: { path: "/dodaj", label: text("Dodaj ogłoszenie", "Plaats een advertentie", "Post an ad") },
  prices: { path: "/cennik", label: text("Zobacz cennik", "Bekijk tarieven", "View pricing") },
  blog: { path: "/blog", label: text("Czytaj blog", "Lees de blog", "Read the blog") },
  account: { path: "/panel", label: text("Otwórz mój panel", "Open mijn account", "Open my account") },
};

// Demo-antwoorden. Later komt hier de echte AI voor in de plaats.
export const topics: Record<TopicId, Topic> = {
  jobs: {
    question: text("Szukam pracy", "Ik zoek werk", "I'm looking for a job"),
    answer: text(
      "Oferty pracy znajdziesz w ogłoszeniach. Wybierz kategorię „Praca” i swoje miasto. Teraz jest tam na przykład praca dla malarza w Rotterdamie.",
      "Vacatures vind je bij de advertenties. Kies de categorie ‘Werk’ en je plaats. Nu staat er bijvoorbeeld werk voor een schilder in Rotterdam.",
      "You'll find vacancies in the classifieds. Choose the ‘Jobs’ category and your city. Right now there is a painter job in Rotterdam, for example.",
    ),
    link: pages.ads, next: ["bsn", "dutch", "insurance"],
    keywords: ["prac", "robot", "werk", "baan", "vacature", "job", "work", "vacanc"],
  },
  housing: {
    question: text("Szukam mieszkania", "Ik zoek een woning", "I'm looking for housing"),
    answer: text(
      "Mieszkania i pokoje są w ogłoszeniach, w kategorii „Nieruchomości”. Nie płać z góry, zanim nie zobaczysz mieszkania i umowy.",
      "Woningen en kamers staan bij de advertenties, in de categorie ‘Vastgoed’. Betaal nooit vooruit voordat je de woning en het contract hebt gezien.",
      "Homes and rooms are in the classifieds, under ‘Property’. Never pay in advance before you have seen the home and the contract.",
    ),
    link: pages.ads, next: ["bsn", "post", "firms"],
    keywords: ["mieszk", "pokoj", "wynaj", "dom", "woning", "huur", "huis", "kamer", "appartement", "hous", "rent", "apartment", "room", "flat"],
  },
  firms: {
    question: text("Szukam polskiej firmy", "Ik zoek een Pools bedrijf", "I'm looking for a Polish business"),
    answer: text(
      "W bazie firm możesz szukać według branży i miasta: budownictwo, księgowość, transport, sprzątanie, gastronomia i zdrowie.",
      "In de bedrijvengids zoek je op sector en plaats: bouw, boekhouding, transport, schoonmaak, horeca en gezondheid.",
      "In the business directory you can search by sector and city: construction, accounting, transport, cleaning, food and health.",
    ),
    link: pages.firms, next: ["accountant", "company", "banner"],
    keywords: ["firm", "remont", "budow", "sprzata", "transport", "przeprowadz", "bedrijf", "bedrijven", "bouw", "schoonmaak", "verhuiz", "business", "clean", "construction"],
  },
  accountant: {
    question: text("Kto pomoże z księgowością?", "Wie helpt met mijn boekhouding?", "Who can help with accounting?"),
    answer: text(
      "W bazie firm wybierz branżę „Księgowość”. Znajdziesz tam na przykład KUREK Administratieve Diensten w Voorburgu.",
      "Kies in de bedrijvengids de sector ‘Boekhouding’. Daar vind je bijvoorbeeld KUREK Administratieve Diensten in Voorburg.",
      "Choose ‘Accounting’ in the business directory. There you'll find KUREK Administratieve Diensten in Voorburg, for example.",
    ),
    link: pages.firms, next: ["tax", "company"],
    keywords: ["ksiegow", "boekhoud", "administrati", "accountant", "accounting", "bookkeep"],
  },
  schools: {
    question: text("Gdzie jest polska szkoła?", "Waar is een Poolse school?", "Where is a Polish school?"),
    answer: text(
      "W bazie szkół są placówki w Den Haag, Rotterdamie i Amsterdamie, z zajęciami weekendowymi i lekcjami języka polskiego dla dzieci i młodzieży.",
      "In de scholengids staan scholen in Den Haag, Rotterdam en Amsterdam, met weekendlessen en Poolse les voor kinderen en jongeren.",
      "The school directory lists schools in The Hague, Rotterdam and Amsterdam, with weekend classes and Polish lessons for children and teenagers.",
    ),
    link: pages.schools, next: ["dutch", "events", "organisations"],
    keywords: ["szkol", "dziec", "school", "scholen", "kind", "child", "kids"],
  },
  events: {
    question: text("Jakie są wydarzenia?", "Welke evenementen zijn er?", "What events are coming up?"),
    answer: text(
      "W kalendarzu znajdziesz festiwale, warsztaty, koncerty i spotkania dla przedsiębiorców. Wybierz dzień, aby zobaczyć szczegóły.",
      "In de kalender vind je festivals, workshops, concerten en ondernemersbijeenkomsten. Kies een dag om de details te zien.",
      "The calendar lists festivals, workshops, concerts and meet-ups for entrepreneurs. Choose a day to see the details.",
    ),
    link: pages.events, next: ["organisations", "schools", "post"],
    keywords: ["wydarz", "koncert", "festiwal", "impre", "kalend", "evenement", "concert", "festival", "event", "calendar", "uitje"],
  },
  organisations: {
    question: text("Jakie są polskie organizacje?", "Welke Poolse organisaties zijn er?", "Which Polish organisations are there?"),
    answer: text(
      "W bazie organizacji są stowarzyszenia i fundacje dla Polonii: spotkania, kultura, edukacja i wsparcie.",
      "In de organisatiegids staan verenigingen en stichtingen voor de Poolse gemeenschap: ontmoeting, cultuur, onderwijs en ondersteuning.",
      "The organisation directory lists associations and foundations for the Polish community: meetings, culture, education and support.",
    ),
    link: pages.organisations, next: ["events", "schools"],
    keywords: ["organiz", "organis", "stowarzysz", "fundacj", "vereniging", "stichting", "association", "foundation"],
  },
  post: {
    question: text("Jak dodać ogłoszenie?", "Hoe plaats ik een advertentie?", "How do I post an ad?"),
    answer: text(
      "W trzech krokach: wybierz pakiet, wprowadź treść i sprawdź podsumowanie. W wersji demo ogłoszenie zapisuje się tylko w Twojej przeglądarce.",
      "In drie stappen: kies een pakket, voer de inhoud in en controleer het overzicht. In de demo wordt je advertentie alleen in je eigen browser opgeslagen.",
      "In three steps: choose a package, enter your content and check the summary. In the demo your ad is only saved in your own browser.",
    ),
    link: pages.post, next: ["prices", "free", "manage"],
    keywords: ["ogloszen", "dodac", "adverten", "plaats", "post", "advert", "classified"],
  },
  prices: {
    question: text("Ile kosztuje ogłoszenie?", "Wat kost een advertentie?", "How much does an ad cost?"),
    answer: text(
      "Ogłoszenie standard jest bezpłatne na 14 dni. Wyróżnione kosztuje € 9,90, a premium € 24,90 za 30 dni. To ceny przykładowe.",
      "Een standaardadvertentie is 14 dagen gratis. Uitgelicht kost € 9,90 en premium € 24,90 voor 30 dagen. Dit zijn voorbeeldprijzen.",
      "A standard listing is free for 14 days. Featured costs € 9.90 and premium € 24.90 for 30 days. These are sample prices.",
    ),
    link: pages.prices, next: ["free", "banner", "post"],
    keywords: ["koszt", "cen", "ile", "kost", "prijs", "prijzen", "tarie", "price", "pricing", "cost"],
  },
  free: {
    question: text("Czy mogę dodać coś bezpłatnie?", "Kan ik gratis plaatsen?", "Can I post for free?"),
    answer: text(
      "Tak. Ogłoszenie standard jest bezpłatne i widoczne przez 14 dni.",
      "Ja. De standaardadvertentie is gratis en 14 dagen zichtbaar.",
      "Yes. The standard listing is free and visible for 14 days.",
    ),
    link: pages.post, next: ["prices", "manage"],
    keywords: ["bezplat", "darmow", "gratis", "free"],
  },
  banner: {
    question: text("Jak reklamować moją firmę?", "Hoe adverteer ik voor mijn bedrijf?", "How do I advertise my business?"),
    answer: text(
      "Możesz wybrać baner boczny (€ 49), baner główny (€ 129) lub wizytówkę firmy premium na cały rok (€ 79). To ceny przykładowe.",
      "Je kunt kiezen uit een zijbanner (€ 49), een hoofdbanner (€ 129) of een premium bedrijfsvermelding voor een heel jaar (€ 79). Dit zijn voorbeeldprijzen.",
      "You can choose a sidebar banner (€ 49), a main banner (€ 129) or a premium business listing for a full year (€ 79). These are sample prices.",
    ),
    link: pages.prices, next: ["post", "firms"],
    keywords: ["reklam", "baner", "promow", "banner", "reclame", "adverteer", "adverteren", "promot", "advertis"],
  },
  manage: {
    question: text("Gdzie są moje ogłoszenia?", "Waar vind ik mijn advertenties?", "Where are my ads?"),
    answer: text(
      "W zakładce „Mój panel” widzisz swoje publikacje i możesz je usunąć.",
      "Bij ‘Mijn account’ zie je je publicaties en kun je ze verwijderen.",
      "Under ‘My account’ you can see your publications and delete them.",
    ),
    link: pages.account, next: ["post", "prices"],
    keywords: ["panel", "usun", "moje", "konto", "account", "verwijder", "mijn", "delete", "remove"],
  },
  tax: {
    question: text("Jak rozliczyć podatek?", "Hoe doe ik belastingaangifte?", "How do I file my taxes?"),
    answer: text(
      "Roczne zeznanie składasz zwykle od 1 marca do końca kwietnia, przez Mijn Belastingdienst i DigiD. Przygotuj jaaropgaaf od pracodawcy. Aktualne terminy sprawdź na belastingdienst.nl.",
      "Je jaarlijkse aangifte doe je meestal van 1 maart tot en met eind april, via Mijn Belastingdienst met DigiD. Houd je jaaropgaaf klaar. Controleer de actuele termijnen op belastingdienst.nl.",
      "You usually file your annual return from 1 March to the end of April, through Mijn Belastingdienst with DigiD. Have your jaaropgaaf ready. Check the current deadlines at belastingdienst.nl.",
    ),
    link: pages.blog, next: ["accountant", "company"],
    keywords: ["podat", "rozlicz", "zeznan", "belasting", "aangifte", "tax", "digid"],
  },
  insurance: {
    question: text("Czy potrzebuję ubezpieczenia zdrowotnego?", "Heb ik een zorgverzekering nodig?", "Do I need health insurance?"),
    answer: text(
      "Jeśli mieszkasz lub pracujesz w Holandii, zwykle musisz wykupić holenderskie ubezpieczenie podstawowe w ciągu 4 miesięcy. Są wyjątki, na przykład przy oddelegowaniu.",
      "Woon of werk je in Nederland, dan moet je meestal binnen 4 maanden een Nederlandse basisverzekering afsluiten. Er zijn uitzonderingen, bijvoorbeeld bij detachering.",
      "If you live or work in the Netherlands, you usually have to take out Dutch basic health insurance within 4 months. There are exceptions, such as for posted workers.",
    ),
    link: pages.blog, next: ["bsn", "tax"],
    keywords: ["ubezpiecz", "zdrow", "lekarz", "verzeker", "zorg", "huisarts", "insur", "health", "doctor"],
  },
  company: {
    question: text("Jak założyć firmę w Holandii?", "Hoe start ik een bedrijf in Nederland?", "How do I start a business in the Netherlands?"),
    answer: text(
      "Najpierw wybierz formę prawną, na przykład eenmanszaak, i zarejestruj firmę w KVK. Holenderski urząd skarbowy otrzyma Twoje dane od KVK.",
      "Kies eerst een rechtsvorm, bijvoorbeeld een eenmanszaak, en schrijf je bedrijf in bij de KVK. De KVK geeft je gegevens door aan de Belastingdienst.",
      "First choose a legal form, such as an eenmanszaak, and register your business with the KVK. The KVK passes your details on to the tax authority.",
    ),
    link: pages.blog, next: ["accountant", "banner", "events"],
    keywords: ["zaloz", "kvk", "dzialaln", "zzp", "eenmanszaak", "start", "ondernem", "starting", "entrepreneur"],
  },
  bsn: {
    question: text("Jak dostać numer BSN?", "Hoe krijg ik een BSN?", "How do I get a BSN number?"),
    answer: text(
      "Zostajesz dłużej niż 4 miesiące? Zamelduj się w gminie, w której mieszkasz, i tam otrzymasz BSN. Na krótszy pobyt rejestrujesz się w jednej z gmin z okienkiem RNI.",
      "Blijf je langer dan 4 maanden? Schrijf je in bij de gemeente waar je woont, dan krijg je daar een BSN. Voor een korter verblijf ga je naar een gemeente met een RNI-loket.",
      "Staying longer than 4 months? Register with the municipality where you live and you'll receive a BSN there. For a shorter stay, go to a municipality with an RNI desk.",
    ),
    next: ["insurance", "jobs", "housing"],
    keywords: ["bsn", "meldun", "zameld", "gmin", "urzad", "gemeente", "inschrijv", "regist", "municipal"],
  },
  dutch: {
    question: text("Gdzie nauczę się niderlandzkiego?", "Waar kan ik Nederlands leren?", "Where can I learn Dutch?"),
    answer: text(
      "W ogłoszeniach są korepetycje w Utrechcie, także online. W kalendarzu znajdziesz też warsztaty języka niderlandzkiego.",
      "Bij de advertenties staan bijlessen in Utrecht, ook online. In de kalender vind je ook een workshop Nederlandse taal.",
      "The classifieds include tutoring in Utrecht, also online. You'll find a Dutch language workshop in the calendar too.",
    ),
    link: pages.ads, next: ["events", "schools", "jobs"],
    keywords: ["niderlandz", "holendersk", "jezyk", "kurs", "nederlands", "taal", "cursus", "dutch", "language", "course"],
  },
  about: {
    question: text("Co to jest Kropka?", "Wat is Kropka?", "What is Kropka?"),
    answer: text(
      "Kropka to miejsce spotkań Polaków w Holandii. Znajdziesz tu wiadomości, wydarzenia, polskie firmy, szkoły, organizacje i ogłoszenia. Wszystko, co ważne, w jednym miejscu. Rozejrzyj się spokojnie!",
      "Kropka is dé plek voor Polen in Nederland. Je vindt hier nieuws, evenementen, Poolse bedrijven, scholen, organisaties en advertenties. Alles wat belangrijk is, op één plek. Kijk gerust rond!",
      "Kropka is the place for Polish people in the Netherlands. You'll find news, events, Polish businesses, schools, organisations and classifieds here. Everything that matters, in one place. Have a look around!",
    ),
    next: ["find", "newcomer", "events"],
    keywords: ["kropk"],
  },
  find: {
    question: text("Co tu znajdę?", "Wat kan ik hier vinden?", "What can I find here?"),
    answer: text(
      "Całkiem sporo! Możesz poczytać o życiu w Holandii, zobaczyć, co się dzieje w okolicy, znaleźć polską szkołę albo firmę i przejrzeć ogłoszenia. Od czego zaczniemy?",
      "Best veel! Je kunt lezen over het leven in Nederland, zien wat er in de buurt te doen is, een Poolse school of een Pools bedrijf vinden en advertenties bekijken. Waar zullen we beginnen?",
      "Quite a lot! You can read about life in the Netherlands, see what's on nearby, find a Polish school or business and browse the classifieds. Where shall we start?",
    ),
    next: ["events", "schools", "firms", "jobs", "housing"],
    keywords: ["znajd", "vinden", "find"],
  },
  newcomer: {
    question: text("Jestem tu od niedawna", "Ik ben nieuw in Nederland", "I'm new in the Netherlands"),
    answer: text(
      "Witaj w Holandii! Na początku najważniejsze są numer BSN, ubezpieczenie zdrowotne i miejsce do mieszkania. Opowiem Ci o tym krok po kroku. Co chcesz wiedzieć najpierw?",
      "Welkom in Nederland! In het begin zijn een BSN, een zorgverzekering en een plek om te wonen het belangrijkst. Ik neem het graag stap voor stap met je door. Wat wil je eerst weten?",
      "Welcome to the Netherlands! To begin with, a BSN number, health insurance and a place to live matter most. I'll gladly take you through it step by step. What would you like to know first?",
    ),
    next: ["bsn", "insurance", "housing", "dutch", "organisations"],
    keywords: ["niedawna", "nowy", "nowa", "przyjecha", "nieuw", "aangekomen", "new", "newcomer", "arrived"],
  },
};

/** Losse vragen boven de knop. */
export const bubbleTopics: TopicId[] = ["about", "find", "newcomer", "events"];

/** Vragen bij de begroeting in de chat. */
export const starterTopics: TopicId[] = [
  "about", "find", "newcomer", "events", "schools", "dutch", "organisations", "jobs", "housing", "bsn", "insurance", "tax", "firms", "post",
];

const normalize = (value: string) =>
  value.toLowerCase().replaceAll("ł", "l").normalize("NFD").replace(/\p{M}/gu, "");

/** Zoekt het onderwerp dat het best bij een getypte vraag past. */
export function findTopic(question: string): TopicId | undefined {
  const words = normalize(question).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
  let best: TopicId | undefined;
  let bestScore = 0;
  for (const id of Object.keys(topics) as TopicId[]) {
    const { keywords, question: preset } = topics[id];
    if (Object.values(preset).some((value) => normalize(value) === normalize(question.trim()))) return id;
    const score = words.filter((word) => keywords.some((keyword) => word.startsWith(keyword))).length;
    if (score > bestScore) [best, bestScore] = [id, score];
  }
  return best;
}
