export function Stats({ items }: { items: [label: string, value: string | number][] }) {
  return (
    <dl className="mb-12 grid grid-cols-[repeat(auto-fit,minmax(min(100%,10.5rem),1fr))] gap-3">
      {items.map(([label, value]) => (
        <div key={label} className="rounded-xl bg-muted p-6">
          <dt className="text-sm text-muted-foreground">{label}</dt>
          <dd className="mt-1 text-[28px] leading-tight font-extrabold tracking-tight text-navy tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
