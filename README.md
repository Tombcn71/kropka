# Kropka

Next.js (App Router), Tailwind CSS, shadcn/ui, Drizzle ORM en Neon Postgres. Hosting op Vercel.

## Starten

```bash
pnpm install
vercel link
vercel env pull .env.local
pnpm dev
```

## Database

Tabellen staan in `src/db/schema.ts`.

```bash
pnpm db:generate   # migratie maken
pnpm db:migrate    # migratie uitvoeren
pnpm db:studio     # data bekijken
```

Nieuwe advertenties hebben de status `pending` en zijn pas voor iedereen zichtbaar na `approved`.
Zolang er geen beheerpagina is, zet je dat om in `pnpm db:studio`.

## Styling

Alleen Tailwind-classes en de variabelen in `src/app/globals.css`. Inline `style` geeft een lintfout.
Componenten toevoegen: `pnpm dlx shadcn@latest add <naam>`.
