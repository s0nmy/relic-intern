import { useState } from "react";
import { Volume2 } from "lucide-react";
import { ActionButton } from "@/components/common/ActionButton";
import { OmamoriMark } from "@/components/common/OmamoriMark";
import { a11y, copy } from "@/lib/copy";
import { StatusPanel } from "./StatusPanel";

/** onUnlock は、音を鳴らせる状態になったら true を返す */
export function AudioUnlockOverlay({ onUnlock }: { onUnlock: () => Promise<boolean> }) {
  const [hasFailed, setHasFailed] = useState(false);

  return (
    <>
      <StatusPanel
        tone="key"
        picture={<OmamoriMark className="size-[min(224px,32vh)]" />}
        spoken={a11y.senior.unlock}
      />
      <ActionButton
        icon={Volume2}
        label={hasFailed ? copy.senior.unlockFailed : copy.senior.unlock}
        onClick={async () => setHasFailed(!(await onUnlock()))}
      />
    </>
  );
}
