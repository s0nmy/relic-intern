import { useState } from "react";
import { Volume2 } from "lucide-react";
import { ActionButton } from "@/components/common/ActionButton";
import { OmamoriMark } from "@/components/common/OmamoriMark";
import { a11y, copy } from "@/lib/copy";

/** onUnlock は、音を鳴らせる状態になったら true を返す */
export function AudioUnlockOverlay({ onUnlock }: { onUnlock: () => Promise<boolean> }) {
  const [hasFailed, setHasFailed] = useState(false);

  return (
    <main className="flex flex-1 flex-col items-center">
      <h1 className="sr-only">{a11y.senior.unlock}</h1>
      <div className="grid flex-1 place-items-center">
        <OmamoriMark className="size-52" />
      </div>
      <ActionButton
        icon={Volume2}
        label={hasFailed ? copy.senior.unlockFailed : copy.senior.unlock}
        onClick={async () => setHasFailed(!(await onUnlock()))}
      />
    </main>
  );
}
