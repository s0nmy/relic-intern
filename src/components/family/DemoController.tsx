import { Footprints, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { a11y, copy } from "@/lib/copy";

type Props = {
  canApproach: boolean;
  onApproach: () => void;
  onReset: () => void;
};

/** 本来の機能ではないことが分かるよう、破線で囲んで「デモ」と示す */
export function DemoController({ canApproach, onApproach, onReset }: Props) {
  return (
    <div className="flex items-center gap-2 rounded-full border-2 border-dashed border-slate-300 p-1 pl-4">
      <span className="text-xs font-bold text-muted-foreground">{copy.demo.badge}</span>
      <Button
        variant="floating"
        size="icon"
        className="text-family"
        aria-label={a11y.demo.approach}
        disabled={!canApproach}
        onClick={onApproach}
      >
        <Footprints aria-hidden="true" />
      </Button>
      <Button variant="floating" size="icon" aria-label={a11y.demo.reset} onClick={onReset}>
        <RotateCcw aria-hidden="true" />
      </Button>
    </div>
  );
}
