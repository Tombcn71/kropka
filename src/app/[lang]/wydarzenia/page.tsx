import { EventsCalendar } from "@/components/site/events-calendar";
import { ButtonLink, container, PageHeading, WithSidebar } from "@/components/site/layout-parts";
import { Sidebar } from "@/components/site/promo";
import { getI18n, pageMetadata } from "@/i18n/server";

export const generateMetadata = () => pageMetadata("eventsTitle", "eventsSub");

export default async function EventsPage() {
  const { lang, t } = await getI18n();
  return (
    <div className={container}>
      <PageHeading
        title={t.eventsTitle}
        sub={t.eventsSub}
        action={<ButtonLink href={`/${lang}/dodaj`} variant="outline">{t.submitEvent}</ButtonLink>}
      />
      <WithSidebar sidebar={<Sidebar />}>
        <EventsCalendar />
      </WithSidebar>
    </div>
  );
}
