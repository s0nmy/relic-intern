import { PhoneOff } from "lucide-react";
import { Distance } from "@/components/common/Distance";
import { copy } from "@/lib/copy";

type Props = { meters: number; hasNoResponse: boolean };

export function DistanceDisplay({ meters, hasNoResponse }: Props) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h1 aria-live="polite">
        <Distance meters={meters} />
      </h1>
      {hasNoResponse && (
        <p
          role="alert"
          className="flex items-center gap-2 whitespace-nowrap text-std-20B-150 text-sos-900 max-[359px]:gap-1 max-[359px]:text-std-18B-160"
        >
          <PhoneOff className="size-7 shrink-0 max-[359px]:size-5" aria-hidden="true" />
          {copy.family.buzzerTimeout}
        </p>
      )}
    </div>
  );
}
