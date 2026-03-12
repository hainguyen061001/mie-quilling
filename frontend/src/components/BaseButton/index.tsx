import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

export const BUTTON_VARIANTS = {
  DEFAULT: "default",
  PRIMARY: "primary",
} 

export const BUTTON_SIZES = {
  DEFAULT: "default",
  MOBILE: "mobile",
  TABLET: "tablet",
  DESKTOP: "desktop",
} 

type ButtonVariant = (typeof BUTTON_VARIANTS)[keyof typeof BUTTON_VARIANTS]
type ButtonSize = (typeof BUTTON_SIZES)[keyof typeof BUTTON_SIZES]

const buttonVariants = cva(
  "cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        [BUTTON_VARIANTS.DEFAULT]: "bg-primary text-primary-foreground hover:bg-primary/90",
      },
      size: {
        [BUTTON_SIZES.DEFAULT]: "h-9 px-4 py-2 has-[>svg]:px-3",
      },
    },
    defaultVariants: {
      variant: BUTTON_VARIANTS.DEFAULT,
      size: BUTTON_SIZES.DEFAULT,
    },
  }
)

function Button({
  className,
  variant = BUTTON_VARIANTS.DEFAULT,
  size = BUTTON_SIZES.DEFAULT,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  Omit<VariantProps<typeof buttonVariants>, "variant" | "size"> & {
    variant?: ButtonVariant
    size?: ButtonSize
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
