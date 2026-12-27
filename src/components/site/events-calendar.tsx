"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { events } from "@/data/content";
import { useI18n } from "@/i18n/client";
import { formatDate, formatMonth } from "@/i18n/format";
import { useToday } from "@/lib/use-today";
import { cn } from "@/lib/utils";

import { EventRow } from "./item-card";
import { Empty, SectionHeading } from "./layout-parts";

function shiftMonth(month: string, step: number) {
  const [year, number] = month.split("-").map(Number);
  return new Date(Date.UTC(year, number - 1 + step, 1)).toISOString().slice(0, 7);
}

function monthGrid(month: string) {
  const [year, number] = month.split("-").map(Number);
  const offset = (new Date(Date.UTC(year, number - 1, 1)).getUTCDay() + 6) % 7;
  const count = new Date(Date.UTC(year, number, 0)).getUTCDate();
  const days = Array.from({ length: count }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`);
  return { offset, days };
}

export function EventsCalendar() {
  const { lang, t } = useI18n();
  const today = useToday();
  const [chosenMonth, setChosenMonth] = useState<string>();
  const [day, setDay] = useState<string>();

  // Begin bij de maand met het eerstvolgende evenement.
  const nextEvent = events.find((event) => event.date >= today);
  const month = chosenMonth ?? (nextEvent?.date ?? (today || events[0].date)).slice(0, 7);
  const { offset, days } = monthGrid(month);
  const shown = events.filter((event) => (day ? event.date === day : event.date.startsWith(month)));

  function changeMonth(step: number) {
    setChosenMonth(shiftMonth(month, step));
    setDay(undefined);
  }

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h2 aria-live="polite">{formatMonth(month, lang)}</h2>
        <div className="flex gap-1">
          <Button variant="outline" size="icon" aria-label={t.prevMonth} onClick={() => changeMonth(-1)}><ChevronLeft /></Button>
          <Button variant="outline" size="icon" aria-label={t.nextMonth} onClick={() => changeMonth(1)}><ChevronRight /></Button>
        </div>
      </div>
      <div className="mb-12 grid grid-cols-7 gap-1 rounded-xl border p-2 sm:p-4">
        {t.weekdays.map((name) => (
          <div key={name} className="py-2 text-center text-[13px] font-semibold text-muted-foreground">{name}</div>
        ))}
        {Array.from({ length: offset }, (_, i) => <div key={i} />)}
        {days.map((date) => {
          const count = events.filter((event) => event.date === date).length;
          const selected = date === day;
          return (
            <button
              key={date}
              type="button"
              aria-pressed={selected}
              aria-label={`${formatDate(date, lang)}${count ? `, ${t.eventCount}: ${count}` : ""}`}
              onClick={() => setDay(selected ? undefined : date)}
              className={cn(
                "flex h-14 flex-col items-center justify-center gap-1 rounded-lg border border-transparent text-sm hover:bg-muted",
                count > 0 && "bg-muted font-bold",
                date === today && "border-input",
                selected && "bg-navy text-white hover:bg-navy",
              )}
            >
              {Number(date.slice(8))}
              <span aria-hidden className={cn("size-1.5 rounded-full", count > 0 && "bg-brand-orange")} />
            </button>
          );
        })}
      </div>
      <SectionHeading
        title={day ? formatDate(day, lang) : t.monthEvents}
        sub={t.clickEvent}
        action={day && <Button variant="outline" size="sm" onClick={() => setDay(undefined)}>{t.wholeMonth}</Button>}
      />
      {shown.length > 0 ? (
        <ul className="grid gap-3">{shown.map((event) => <EventRow key={event.id} event={event} />)}</ul>
      ) : (
        <Empty>{t.noEvents}</Empty>
      )}
    </>
  );
}
