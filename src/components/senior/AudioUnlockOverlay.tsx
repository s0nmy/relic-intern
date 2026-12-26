import { useState } from "react";
import { Volume2 } from "lucide-react";
import { OmamoriMark } from "@/components/common/OmamoriMark";
import { Button } from "@/components/ui/button";
import { copy } from "@/lib/copy";

/** onUnlock は、音を鳴らせる状態になったら true を返す */
export function AudioUnlockOverlay({ onUnlock }: { onUnlock: () => Promise<boolean> }) {
  const [hasFailed, setHasFailed] = useState(false);

  return (
    <div className="flex flex-1 flex-col items-center justify-between gap-8 pb-6 pt-4 text-center">
      <div className="flex flex-1 flex-col items-center justify-center gap-6">
        <OmamoriMark className="size-32" />
        <h1 className="text-[28px] font-bold leading-snug">{copy.senior.unlockTitle}</h1>
        <p className="text-xl leading-relaxed">{copy.senior.unlockNote}</p>
        {hasFailed && (
          <p role="alert" className="text-xl font-bold text-sos">
            {copy.senior.unlockFailed}
          </p>
        )}
      </div>
      <Button
        size="lg"
        className="min-h-24 w-full text-[28px]"
        onClick={async () => setHasFailed(!(await onUnlock()))}
      >
        <Volume2 className="!size-9" aria-hidden="true" />
        {copy.senior.unlockButton}
      </Button>
    </div>
  );
}
