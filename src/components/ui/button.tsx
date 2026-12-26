import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * デジタル庁デザインシステムのボタンに合わせた見た目。
 * 枠線は見せない。透明な線は、ハイコントラストモードでだけ輪郭として表示される
 */
const buttonVariants = cva(
  "focus-ring inline-flex touch-manipulation items-center justify-center gap-2 border-2 border-transparent underline-offset-4 transition-colors hover:underline active:underline disabled:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-key-900 text-white hover:bg-key-1000 active:bg-key-1200",
        sos: "bg-sos-900 text-white hover:bg-sos-1000 active:bg-sos-1200",
        /** 主なボタンより目立たせたくない操作 */
        soft: "bg-key-50 text-key-900 hover:bg-key-100 active:bg-key-200",
        icon: "bg-white text-key-1000 hover:bg-key-50 active:bg-key-100 disabled:text-key-900/30",
      },
      size: {
        icon: "size-12 rounded-full [&_svg]:size-6",
        lg: "min-h-20 whitespace-nowrap rounded-12 px-3 text-std-26B-150 max-[359px]:text-std-22B-150 [&_svg]:size-8 max-[359px]:[&_svg]:size-6",
      },
    },
    defaultVariants: { variant: "default", size: "lg" },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, type = "button", ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        type={asChild ? undefined : type}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";
