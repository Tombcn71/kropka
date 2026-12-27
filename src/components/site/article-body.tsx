import type { ReactNode } from "react";

/** Maakt webadressen in de tekst klikbaar. */
function withLinks(text: string): ReactNode[] {
  return text.split(/(https?:\/\/[^\s<>"]*[^\s<>".,;:!?)])/g).map((part, i) =>
    i % 2 === 1 ? (
      <a key={i} href={part} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline underline-offset-4">{part}</a>
    ) : part);
}

/** Eenvoudige opmaak: lege regel = nieuwe alinea, "## " = tussenkop, "- " = opsomming. */
export function ArticleBody({ text }: { text: string }) {
  const blocks: { type: "h2" | "ul" | "p"; lines: string[] }[] = [];
  let open = false;
  for (const line of text.replace(/\r\n/g, "\n").split("\n").map((value) => value.trimEnd())) {
    if (!line.trim()) { open = false; continue; }
    const type = line.startsWith("## ") ? "h2" : /^[-•] /.test(line) ? "ul" : "p";
    const content = type === "h2" ? line.slice(3) : type === "ul" ? line.slice(2) : line;
    const last = blocks.at(-1);
    if (open && last?.type === type && type !== "h2") last.lines.push(content);
    else blocks.push({ type, lines: [content] });
    open = true;
  }
  return (
    <div className="mt-6 max-w-2xl space-y-4 text-[17px] leading-relaxed wrap-anywhere">
      {blocks.map(({ type, lines }, i) => {
        if (type === "h2") return <h2 key={i} className="pt-4 text-2xl">{lines[0]}</h2>;
        if (type === "ul") {
          return <ul key={i} className="list-disc space-y-1 pl-6 marker:text-brand-orange">{lines.map((line, j) => <li key={j}>{withLinks(line)}</li>)}</ul>;
        }
        return <p key={i} className="whitespace-pre-line">{withLinks(lines.join("\n"))}</p>;
      })}
    </div>
  );
}
