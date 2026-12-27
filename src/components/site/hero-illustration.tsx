/** Kalender en advertentie: zwarte contouren met één oranje detail, volgens het brandboek. */
export function HeroIllustration() {
  return (
    <svg viewBox="0 0 390 285" aria-hidden className="h-auto w-full max-w-110">
      <g fill="none" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="stroke-foreground">
        <rect x="62" y="36" width="172" height="176" rx="14" className="fill-muted" />
        <path d="M62 78h172M104 24v24M192 24v24" />
        <path d="M88 104h12M88 134h12M88 164h12" />
        <rect x="128" y="98" width="196" height="142" rx="9" className="fill-background" />
        <path d="m150 152 28-23 28 23v32h-56z" />
        <path d="M171 184v-18h14v18" />
        <path d="M228 134h72M228 154h72M228 174h46M150 212h108" />
        <circle cx="320" cy="222" r="27" className="fill-background" />
        <path d="M82 264h128m29 0h35" />
      </g>
      <circle cx="320" cy="222" r="10" className="fill-brand-orange" />
    </svg>
  );
}
