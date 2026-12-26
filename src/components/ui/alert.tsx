import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const alertVariants = cva("flex items-center gap-3 rounded-2xl p-4 [&_svg]:shrink-0", {
  variants: {
    variant: {
      sos: "bg-sos text-white",
      success: "border-2 border-success bg-success/10 text-foreground [&_svg]:text-success",
      warning: "border-2 border-approach bg-approach/10 text-foreground",
    },
  },
  defaultVariants: { variant: "warning" },
});

export const Alert = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & VariantProps<typeof alertVariants>
>(({ className, variant, ...props }, ref) => (
  <div ref={ref} role="alert" className={cn(alertVariants({ variant }), className)} {...props} />
));
Alert.displayName = "Alert";
