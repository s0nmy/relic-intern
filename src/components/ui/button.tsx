import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

/**
 * デジタル庁デザインシステムのボタンに合わせた見た目。
 * 塗りのボタンの透明な二重線は、ハイコントラストモードで輪郭として表示される
 */
const buttonVariants = cva(
  "focus-ring inline-flex touch-manipulation items-center justify-center gap-2 underline-offset-4 transition-colors hover:underline active:underline disabled:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "border-4 border-double border-transparent bg-key-900 text-white hover:bg-key-1000 active:bg-key-1200",
        sos: "border-4 border-double border-white bg-sos-900 text-white hover:bg-sos-1000 active:bg-sos-1200",
        approach:
          "border-4 border-double border-transparent bg-approach-800 text-white hover:bg-approach-900 active:bg-approach-1100",
        outline:
          "border-2 border-current bg-white text-key-900 hover:bg-key-50 hover:text-key-1000 active:bg-key-100 active:text-key-1200",
        icon: "border border-solid-gray-420 bg-white text-solid-gray-800 hover:bg-solid-gray-50 active:bg-solid-gray-100 disabled:border-solid-gray-200 disabled:text-solid-gray-300",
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
