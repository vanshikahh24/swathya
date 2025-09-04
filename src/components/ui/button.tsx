import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-medium ring-offset-background transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)]",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)]",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        
        // Medical Variants
        medical: "bg-gradient-to-r from-primary to-primary-light text-primary-foreground shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-glow)] hover:scale-105 transition-all duration-300",
        healing: "bg-gradient-to-r from-secondary to-secondary-light text-secondary-foreground shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] hover:scale-105 transition-all duration-300",
        emergency: "bg-gradient-to-r from-emergency via-emergency to-[hsl(0_85%_65%)] text-emergency-foreground shadow-[var(--shadow-medium)] hover:shadow-[0_0_30px_hsl(var(--emergency)_/_0.5)] hover:scale-110 transition-all duration-400 animate-pulse font-bold",
        success: "bg-gradient-to-r from-success to-[hsl(140_70%_55%)] text-success-foreground shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] hover:scale-105 transition-all duration-300",
        trusted: "bg-white/90 backdrop-blur-sm text-foreground border border-primary/20 shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] hover:bg-white hover:scale-105 transition-all duration-300"
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",
        lg: "h-11 rounded-md px-8",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button"
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button, buttonVariants }
