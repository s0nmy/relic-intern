import { PersonIcon } from "@/components/common/PersonIcon";
import { a11y } from "@/lib/copy";
import { DEMO_STEPS } from "@/lib/demoLocations";
import { cn } from "@/lib/utils";

type Props = { stepIndex: number; isNear: boolean };

/** 推定距離と、家族が本人に近づいていく様子を表す線 */
export function DistanceDisplay({ stepIndex, isNear }: Props) {
  const progress = stepIndex / (DEMO_STEPS.length - 1);

  return (
    <div className="flex items-center gap-5">
      <h1 aria-live="polite" className="shrink-0 font-bold leading-none">
        <span className="sr-only">{a11y.family.distance}</span>
        <span className="text-lg">約</span>
        <span className="mx-0.5 text-[56px] tabular-nums tracking-tight">{DEMO_STEPS[stepIndex].distance}</span>
        <span className="text-2xl">m</span>
      </h1>
      <div aria-hidden="true" className="relative h-11 flex-1">
        <span className="absolute inset-x-5 top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-border" />
        <PersonIcon person="senior" size="sm" className={cn("absolute right-0", isNear && "border-approach")} />
        {/* 最後まで進んでも、本人のアイコンに重ならず隣に並ぶ */}
        <span
          className="absolute transition-[left] duration-1000"
          style={{ left: `calc((100% - 5.5rem) * ${progress})` }}
        >
          <PersonIcon person="family" size="sm" />
        </span>
      </div>
    </div>
  );
}
