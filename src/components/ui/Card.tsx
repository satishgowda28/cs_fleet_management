import { type HTMLAttributes } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../lib/utils";

const cardVariants = cva("rounded-lg border border-gray-200 bg-white", {
  variants: {
    padding: {
      none: "",
      sm: "p-3",
      md: "p-4",
    },
    shadow: {
      none: "",
      sm: "shadow-sm",
    },
  },
  defaultVariants: {
    padding: "md",
    shadow: "none",
  },
});

interface CardProps
  extends HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {}

export function Card({ className, padding, shadow, ...props }: CardProps) {
  return <div className={cn(cardVariants({ padding, shadow, className }))} {...props} />;
}
