import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium tracking-wide transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:pointer-events-none disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-volcanic-700 focus-visible:ring-offset-2 focus-visible:ring-offset-cream-50",
  {
    variants: {
      variant: {
        solid:
          "bg-volcanic-700 text-cream-50 hover:bg-volcanic-900 hover:shadow-[0_20px_50px_-20px_rgba(15,26,11,0.5)]",
        outline:
          "border border-volcanic-700/30 text-volcanic-900 hover:bg-volcanic-700 hover:text-cream-50 hover:border-volcanic-700",
        ghost:
          "text-volcanic-900 hover:bg-volcanic-700/5",
        ochre:
          "bg-ochre-500 text-volcanic-900 hover:bg-ochre-700 hover:text-cream-50",
      },
      size: {
        default: "h-12 px-7",
        lg: "h-14 px-10 text-sm",
        sm: "h-10 px-5 text-xs",
        icon: "h-11 w-11",
      },
    },
    defaultVariants: {
      variant: "solid",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
