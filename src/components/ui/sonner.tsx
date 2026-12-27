"use client"

import { Toaster as Sonner, type ToasterProps } from "sonner"

// Kleuren via classes in plaats van de standaard inline CSS-variabelen van shadcn.
const Toaster = (props: ToasterProps) => (
  <Sonner
    theme="light"
    toastOptions={{
      classNames: {
        toast:
          "border-border! bg-popover! text-popover-foreground! rounded-lg! font-sans!",
      },
    }}
    {...props}
  />
)

export { Toaster }
