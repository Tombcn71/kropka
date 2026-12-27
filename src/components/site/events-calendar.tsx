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
        <h2 aria-live="polite" className="text-xl font-semibold tracking-tight">{formatMonth(month, lang)}</h2>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" aria-label={t.prevMonth} onClick={() => changeMonth(-1)}><ChevronLeft /></Button>
          <Button variant="ghost" size="icon" aria-label={t.nextMonth} onClick={() => changeMonth(1)}><ChevronRight /></Button>
        </div>
      </div>
      <div className="mb-12 grid grid-cols-7 gap-1">
        {t.weekdays.map((name) => (
          <div key={name} className="pb-2 text-center text-xs text-muted-foreground">{name}</div>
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
                "flex h-14 flex-col items-center justify-center gap-1 rounded-lg border border-transparent text-sm outline-none hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50",
                count > 0 && "font-medium",
                date === today && "text-brand",
                selected && "border-ring bg-accent hover:bg-accent",
              )}
            >
              {Number(date.slice(8))}
              <span aria-hidden className={cn("size-1.5 rounded-full", count > 0 && "bg-brand")} />
            </button>
          );
        })}
      </div>
      <SectionHeading
        title={day ? formatDate(day, lang) : t.monthEvents}
        action={day && <Button variant="outline" size="sm" onClick={() => setDay(undefined)}>{t.wholeMonth}</Button>}
      />
      {shown.length > 0 ? (
        <ul className="divide-y border-y">{shown.map((event) => <EventRow key={event.id} event={event} />)}</ul>
      ) : (
        <Empty>{t.noEvents}</Empty>
      )}
    </>
  );
}
