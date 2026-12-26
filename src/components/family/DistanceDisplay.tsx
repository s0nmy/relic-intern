import { PhoneOff } from "lucide-react";
import { PersonIcon } from "@/components/common/PersonIcon";
import { a11y, copy } from "@/lib/copy";
import { DEMO_STEPS } from "@/lib/demoLocations";
import { cn } from "@/lib/utils";

type Props = { stepIndex: number; isNear: boolean; hasNoResponse: boolean };

/** 推定距離と、家族が本人に近づいていく様子を表す線 */
export function DistanceDisplay({ stepIndex, isNear, hasNoResponse }: Props) {
  const progress = stepIndex / (DEMO_STEPS.length - 1);

  return (
    <div className="flex items-center gap-5">
      <h1
        aria-live="polite"
        className={cn("shrink-0 font-bold leading-none", isNear && "text-approach-900")}
      >
        <span className="sr-only">{a11y.family.distance}</span>
        <span className="text-std-20B-150">約</span>
        <span className="mx-1 text-[4rem] tabular-nums leading-none tracking-tight">
          {DEMO_STEPS[stepIndex].distance}
        </span>
        <span className="text-std-28B-150">m</span>
      </h1>
      {hasNoResponse ? (
        <p role="alert" className="flex flex-1 items-center justify-end gap-2 whitespace-nowrap text-std-20B-150 text-sos-900 max-[359px]:gap-1 max-[359px]:text-std-18B-160">
          <PhoneOff className="size-7 shrink-0 max-[359px]:size-5" aria-hidden="true" />
          {copy.family.buzzerTimeout}
        </p>
      ) : (
        <div aria-hidden="true" className="relative h-12 flex-1">
          <span className="absolute inset-x-6 top-1/2 h-2 -translate-y-1/2 rounded-full bg-solid-gray-200" />
          <PersonIcon
            person="senior"
            size="sm"
            className={cn("absolute right-0", isNear && "border-approach-800")}
          />
          {/* 最後まで進んでも、本人のアイコンに重ならず隣に並ぶ */}
          <span
            className="absolute transition-[left] duration-1000"
            style={{ left: `calc((100% - 6rem) * ${progress})` }}
          >
            <PersonIcon person="family" size="sm" />
          </span>
        </div>
      )}
    </div>
  );
}
