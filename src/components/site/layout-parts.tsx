import type { VariantProps } from "class-variance-authority";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const container = "mx-auto w-full max-w-page px-5 md:px-9";

type ButtonLinkProps = ComponentProps<typeof Link> &
  VariantProps<typeof buttonVariants>;

export function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
  return <Link className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-xs font-extrabold tracking-[0.12em] text-navy uppercase">
      <span aria-hidden className="size-2 rounded-full bg-brand-orange" />
      {children}
    </p>
  );
}

/** De oranje punt achter een paginatitel. */
export function Accent() {
  return <span aria-hidden className="text-brand-orange">.</span>;
}

/** Oranje pijltje achter knoppen en links. */
export function Arrow() {
  return <ArrowRight aria-hidden className="ml-1.5 inline size-4 shrink-0 text-brand-orange" />;
}

type HeadingProps = { title: string; sub?: string; action?: ReactNode };

export function PageHeading({ title, sub, action }: HeadingProps) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4 pt-10 md:pt-14">
      <div>
        <h1 className="wrap-anywhere">{title}<Accent /></h1>
        {sub && <p className="mt-3 text-[17px] text-muted-foreground">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function SectionHeading({ title, sub, action }: HeadingProps) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h2>{title}</h2>
        {sub && <p className="mt-2 text-muted-foreground">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="rounded-lg bg-muted p-5">{children}</p>;
}

export function WithSidebar({ children, sidebar }: { children: ReactNode; sidebar: ReactNode }) {
  return (
    <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_18rem]">
      <div className="min-w-0">{children}</div>
      <aside>{sidebar}</aside>
    </div>
  );
}
