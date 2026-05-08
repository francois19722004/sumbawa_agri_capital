import * as React from "react";
import { cn } from "@/lib/utils";

const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, type, ...props }, ref) => {
    return (
      <input
        type={type}
        ref={ref}
        className={cn(
          "flex h-9 w-full bg-cream-50 px-3 py-1 text-sm text-volcanic-900 transition-colors",
          "border border-volcanic-900/15 placeholder:text-volcanic-900/40",
          "focus-visible:outline-none focus-visible:border-volcanic-900",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className,
        )}
        {...props}
      />
    );
  },
);
Input.displayName = "Input";

export { Input };
