import type { ReactNode } from "react";
import { ChevronLeft, LoaderCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { a11y } from "@/lib/copy";
import { cn } from "@/lib/utils";

type Props = {
  isOnline: boolean;
  onlineLabel: string;
  /** 右側に並べるボタン */
  children?: ReactNode;
  className?: string;
};

/** 両方の画面で使うヘッダー。つながっているのが普通なので、接続状態は途切れたときだけ見せる */
export function PageHeader({ isOnline, onlineLabel, children, className }: Props) {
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
          isOnline ? "sr-only" : "grid size-12 place-items-center rounded-full bg-white text-key-900",
        )}
      >
        {!isOnline && <LoaderCircle className="size-6 animate-spin" aria-hidden="true" />}
        <span className="sr-only">{isOnline ? onlineLabel : a11y.connecting}</span>
      </span>
    </header>
  );
}
