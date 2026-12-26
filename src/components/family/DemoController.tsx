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
    <div className="flex items-center gap-2 rounded-full border-2 border-dashed border-solid-gray-420 p-1 pl-4">
      <span className="whitespace-nowrap text-dns-14B-130 text-solid-gray-700">{copy.demo.badge}</span>
      <Button
        variant="icon"
        size="icon"
        className="text-family-900"
        aria-label={a11y.demo.approach}
        disabled={!canApproach}
        onClick={onApproach}
      >
        <Footprints aria-hidden="true" />
      </Button>
      <Button variant="icon" size="icon" aria-label={a11y.demo.reset} onClick={onReset}>
        <RotateCcw aria-hidden="true" />
      </Button>
    </div>
  );
}
