import type { ReactNode } from "react";
import { ChevronLeft, Link2, LoaderCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { a11y } from "@/lib/copy";
import { cn } from "@/lib/utils";

type Props = {
  isOnline: boolean;
  onlineLabel: string;
  /** 接続状態の左に並べるボタン */
  children?: ReactNode;
  className?: string;
};

/** 両方の画面で使うヘッダー。左に戻る、右に接続状態（鎖：接続中、回転する輪：確認中）を置く */
export function PageHeader({ isOnline, onlineLabel, children, className }: Props) {
  const ConnectionIcon = isOnline ? Link2 : LoaderCircle;
  return (
    <header className={cn("flex items-center gap-2", className)}>
      <Button asChild variant="icon" size="icon" className="mr-auto">
        <Link to="/" aria-label={a11y.back}>
          <ChevronLeft aria-hidden="true" />
        </Link>
      </Button>
      {children}
      <span
        role="status"
        className={cn(
          "grid size-12 place-items-center rounded-full",
          isOnline ? "bg-success-50 text-success-900" : "bg-solid-gray-50 text-solid-gray-700",
        )}
      >
        <ConnectionIcon className={cn("size-6", !isOnline && "animate-spin")} aria-hidden="true" />
        <span className="sr-only">{isOnline ? onlineLabel : a11y.connecting}</span>
      </span>
    </header>
  );
}
