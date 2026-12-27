"use client";

import { Check } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";

import { saveArticle } from "@/app/article-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { articleCategories } from "@/data/article-options";
import { useI18n } from "@/i18n/client";
import { languageNames, languages, type Lang } from "@/i18n/config";
import { articleLimits, emptyTexts, firstProblem, isComplete, type ArticleInput, type ArticleText } from "@/lib/article-form";
import type { AdminArticle } from "@/lib/articles";

import { ImageField } from "./image-field";
import { OptionSelect } from "./option-select";

export function ArticleForm({ article, today }: { article?: AdminArticle; today: string }) {
  const { lang, t } = useI18n();
  const router = useRouter();
  const [form, setForm] = useState<ArticleInput>(() => article
    ? { slug: article.slug, texts: article.texts, category: article.category, date: article.date, image: article.image ?? undefined, published: article.published }
    : { texts: emptyTexts, category: "taxes", date: today, published: false });
  const [tab, setTab] = useState<Lang>(() =>
    article && !isComplete(article.texts[lang]) ? languages.find((id) => isComplete(article.texts[id])) ?? lang : lang);
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [pending, startTransition] = useTransition();
  const current = form.texts[tab];

  const change = (field: Partial<ArticleInput>) => setForm((old) => ({ ...old, ...field }));
  const changeText = (field: Partial<ArticleText>) =>
    setForm((old) => ({ ...old, texts: { ...old.texts, [tab]: { ...old.texts[tab], ...field } } }));

  function save(published: boolean) {
    const problem = firstProblem(form.texts, tab);
    if (problem || !form.date) {
      if (problem) setTab(problem);
      setError(problem ? `${t.articleIncomplete} (${languageNames[problem]})` : t.required);
      return;
    }
    setError("");
    startTransition(async () => {
      const result = await saveArticle({ ...form, published }).catch(() => null);
      if (!result?.ok) {
        setError(result?.reason === "image" ? t.imageError : t.actionError);
        return;
      }
      toast.success(published ? t.articlePublished : t.articleSaved);
      router.push(`/${lang}/beheer/blog`);
      router.refresh();
    });
  }

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        save(true);
      }}
      className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_18rem]"
    >
      <div className="grid min-w-0 gap-5 rounded-xl border p-5 md:p-6">
        <div>
          <div role="group" aria-label={t.language} className="flex flex-wrap gap-2">
            {languages.map((id) => (
              <Button key={id} type="button" size="sm" variant={id === tab ? "default" : "outline"} aria-pressed={id === tab} onClick={() => setTab(id)}>
                {languageNames[id]}{isComplete(form.texts[id]) && <Check aria-hidden />}
              </Button>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted-foreground">{t.articleLanguages}</p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="article-title">{t.fieldTitle} *</Label>
          <Input id="article-title" lang={tab} value={current.title} maxLength={articleLimits.title} onChange={(event) => changeText({ title: event.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="article-intro">{t.articleIntro} *</Label>
          <Textarea id="article-intro" lang={tab} rows={3} value={current.intro} maxLength={articleLimits.intro} onChange={(event) => changeText({ intro: event.target.value })} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="article-body">{t.articleText}</Label>
          <Textarea id="article-body" lang={tab} rows={16} className="min-h-80" value={current.body} maxLength={articleLimits.body} aria-describedby="article-hint" onChange={(event) => changeText({ body: event.target.value })} />
          <p id="article-hint" className="text-sm text-muted-foreground">{t.articleHint}</p>
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-5 rounded-xl border p-5">
        <div className="space-y-2">
          <Label htmlFor="article-category">{t.category}</Label>
          <OptionSelect
            id="article-category"
            value={form.category}
            onChange={(category) => change({ category })}
            className="w-full"
            options={articleCategories.map((id) => ({ value: id, label: t.categories[id] }))}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="article-date">{t.articleDate}</Label>
          <Input id="article-date" type="date" value={form.date} onChange={(event) => change({ date: event.target.value })} />
        </div>
        <ImageField image={form.image} onChange={(image) => change({ image })} onBusyChange={setUploading} />
        {error && <p role="alert" className="text-sm font-semibold text-destructive">{error}</p>}
        <div className="grid gap-2">
          <Button type="submit" disabled={pending || uploading}>{t.publish}</Button>
          <Button type="button" variant="outline" disabled={pending || uploading} onClick={() => save(false)}>{t.saveDraft}</Button>
        </div>
      </div>
    </form>
  );
}
