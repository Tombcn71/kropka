"use client";

import Image from "next/image";
import Link from "next/link";
import { useTransition } from "react";
import { toast } from "sonner";

import { deleteArticle } from "@/app/article-actions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { useI18n } from "@/i18n/client";
import { languages } from "@/i18n/config";
import { formatDate } from "@/i18n/format";
import { isComplete } from "@/lib/article-form";
import type { AdminArticle } from "@/lib/articles";

import { ButtonLink, Empty } from "./layout-parts";

function ArticleRow({ article }: { article: AdminArticle }) {
  const { lang, t } = useI18n();
  const [pending, startTransition] = useTransition();
  const filled = languages.filter((id) => isComplete(article.texts[id]));
  const title = article.texts[filled.includes(lang) ? lang : filled[0]].title;

  const remove = () =>
    startTransition(async () => {
      const result = await deleteArticle(article.slug).catch(() => null);
      if (result?.ok) toast.success(t.articleRemoved);
      else toast.error(t.actionError);
    });

  return (
    <li className="flex flex-wrap items-center justify-between gap-4 rounded-xl border p-5">
      {article.image && <Image src={article.image} alt="" width={160} height={120} className="h-24 w-32 rounded-lg bg-muted object-cover" />}
      <div className="min-w-0 flex-1 basis-72">
        <div className="mb-2 flex flex-wrap gap-1">
          <Badge variant={article.published ? "default" : "secondary"}>{article.published ? t.statusApproved : t.draft}</Badge>
          {filled.map((id) => <Badge key={id} variant="outline">{id.toUpperCase()}</Badge>)}
        </div>
        <h2 className="text-lg wrap-anywhere">
          {article.published ? <Link href={`/${lang}/blog/${article.slug}`} className="hover:text-navy hover:underline">{title}</Link> : title}
        </h2>
        <p className="mt-0.5 text-[13px] font-medium text-muted-foreground">{t.categories[article.category]} · {formatDate(article.date, lang)}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <ButtonLink href={`/${lang}/beheer/blog/artikel?id=${article.slug}`} size="sm" aria-label={`${t.editArticle}: ${title}`}>{t.editArticle}</ButtonLink>
        <Dialog>
          <DialogTrigger render={<Button variant="outline" size="sm" aria-label={`${t.remove}: ${title}`} />}>{t.remove}</DialogTrigger>
          <DialogContent showCloseButton={false} className="p-6">
            <DialogTitle className="text-[22px] font-bold">{t.articleRemoveTitle}</DialogTitle>
            <DialogDescription className="wrap-anywhere">{title}. {t.removeText}</DialogDescription>
            <div className="flex gap-2">
              <DialogClose render={<Button variant="outline" />}>{t.cancel}</DialogClose>
              <Button variant="destructive" disabled={pending} onClick={remove}>{t.remove}</Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </li>
  );
}

export function ArticleList({ articles }: { articles: AdminArticle[] }) {
  const { t } = useI18n();
  if (articles.length === 0) return <Empty>{t.noArticles}</Empty>;
  return <ul className="grid gap-3">{articles.map((article) => <ArticleRow key={article.slug} article={article} />)}</ul>;
}
