import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-orange-500/20 text-orange-300 border-orange-500/30",
        secondary:
          "border-transparent bg-white/5 text-orange-100/70 border-white/10",
        destructive:
          "border-transparent bg-destructive text-destructive-foreground",
        outline: "border-orange-500/30 text-orange-300",
        skill:
          "border-orange-500/20 bg-orange-500/10 text-orange-200 hover:bg-orange-500/20 cursor-default transition-all duration-200",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
