CREATE TABLE "articles" (
	"slug" text PRIMARY KEY NOT NULL,
	"texts" jsonb NOT NULL,
	"category" text NOT NULL,
	"date" date NOT NULL,
	"image_url" text,
	"published" boolean DEFAULT false NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL
);--> statement-breakpoint
-- De voorbeeldartikelen die eerst vast in de code stonden.
INSERT INTO "articles" ("slug", "texts", "category", "date", "published") VALUES
('article-tax', '{"pl":{"title":"Co warto wiedzieć o rozliczeniach podatkowych w Holandii?","intro":"Praktyczny przewodnik po najważniejszych terminach i dokumentach.","body":""},"nl":{"title":"Wat moet je weten over belastingaangifte in Nederland?","intro":"Praktische gids met de belangrijkste termijnen en documenten.","body":""},"en":{"title":"What should you know about tax returns in the Netherlands?","intro":"A practical guide to the key deadlines and documents.","body":""}}'::jsonb, 'taxes', '2026-11-21', true),
('article-company', '{"pl":{"title":"Zakładasz firmę w NL? Od czego zacząć","intro":"Najważniejsze kroki przed rozpoczęciem działalności.","body":""},"nl":{"title":"Een bedrijf starten in Nederland? Zo begin je","intro":"De belangrijkste stappen voordat je begint.","body":""},"en":{"title":"Starting a business in the Netherlands? Where to begin","intro":"The key steps before you start trading.","body":""}}'::jsonb, 'company', '2026-11-20', true),
('article-weekend', '{"pl":{"title":"Weekend w Holandii: pomysły na rodzinny wyjazd","intro":"Inspiracje na aktywny weekend i lokalne atrakcje.","body":""},"nl":{"title":"Weekend in Nederland: ideeën voor een gezinsuitje","intro":"Inspiratie voor een actief weekend en lokale attracties.","body":""},"en":{"title":"Weekend in the Netherlands: family trip ideas","intro":"Inspiration for an active weekend and local attractions.","body":""}}'::jsonb, 'events', '2026-11-19', true),
('article-insurance', '{"pl":{"title":"Jak wybrać ubezpieczenie zdrowotne?","intro":"Na co zwracać uwagę przy porównywaniu ofert.","body":""},"nl":{"title":"Hoe kies je een zorgverzekering?","intro":"Waar je op let bij het vergelijken van aanbiedingen.","body":""},"en":{"title":"How do you choose health insurance?","intro":"What to look for when comparing offers.","body":""}}'::jsonb, 'insurance', '2026-11-18', true)
ON CONFLICT DO NOTHING;
