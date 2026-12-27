import { firms, type Item } from "./content";
import { text } from "./samples/text";

const banner = (firm: string, image: string, title: Item["title"], desc: Item["desc"]): Item => ({
  ...firms.find(({ id }) => id === firm)!, image: `/demo/${image}.jpg`, title, desc,
});

/** Voorbeeldbanners, zichtbaar zolang niemand de plek heeft geboekt. Ze verwijzen naar een bedrijf in de gids. */
export const demoBanners = {
  main: banner(
    "firm-oranje", "verhuiswagen",
    text("Przeprowadzka? My wszystko przewieziemy", "Verhuizen? Wij brengen alles over"),
    text(
      "Oranje Transport pakuje, przewozi i ustawia. W całej Holandii i dwa razy w tygodniu do Polski. Poproś o bezpłatną wycenę.",
      "Oranje Transport pakt in, vervoert en zet alles neer. In heel Nederland en twee keer per week naar Polen. Vraag een gratis offerte aan.",
    ),
  ),
  side: banner(
    "firm-restaurant", "banner-side",
    text("Niedzielny obiad jak w domu", "Zondags eten zoals thuis"),
    text("Trzy dania, polska kuchnia i miejsce dla całej rodziny. Zarezerwuj stolik w Restauracji Pod Wiatrakiem.", "Drie gangen, Poolse keuken en plek voor het hele gezin. Reserveer een tafel bij Restauracja Pod Wiatrakiem."),
  ),
};
