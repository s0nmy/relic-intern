import type { LucideIcon } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type Props = Omit<ButtonProps, "size" | "asChild" | "children"> & {
  icon: LucideIcon;
  label: string;
  isLoading?: boolean;
};

/** 両方の画面で使う操作ボタン。大きさと「アイコン＋一言」の並びをそろえる */
export function ActionButton({ icon: Icon, label, isLoading = false, className, ...props }: Props) {
  return (
    <Button size="lg" className={cn("w-full", className)} {...props}>
      <Icon className={cn(isLoading && "animate-spin")} aria-hidden="true" />
      {label}
    </Button>
  );
}
