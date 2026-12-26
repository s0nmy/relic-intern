import { Footprints } from "lucide-react";
import { PersonIcon } from "@/components/common/PersonIcon";
import { DEMO_STEPS } from "@/lib/demoLocations";
import { cn } from "@/lib/utils";

const MAX_DISTANCE = DEMO_STEPS[0].distance;

/** 残りの距離を、絵の中での近さに直す。近距離の変化も見えるよう、対数で縮める */
function toProgress(distance: number) {
  const ratio = Math.log(Math.max(distance, 5) / 5) / Math.log(MAX_DISTANCE / 5);
  return 1 - Math.min(ratio, 1);
}

type Props = { distance: number | null; isOnline: boolean };

/** 家族（上）が、残りの距離に合わせて本人（下）へ実際に近づいてくる絵 */
export function ApproachScene({ distance, isOnline }: Props) {
  const progress = distance === null ? 0 : toProgress(distance);
  const top = `calc((100% - var(--person) * 2) * ${progress})`;
  // 近づくほど、残りの足跡を減らす
  const footprints = Math.ceil((1 - progress) * 3);

  return (
    <div
      aria-hidden="true"
      className="relative h-[min(420px,47vh)] w-[--person] [--person:min(116px,14vh)]"
    >
      <span className="absolute left-0 transition-[top] duration-1000" style={{ top }}>
        <PersonIcon
          person="family"
          className={cn("size-[--person]", !isOnline && "border-solid-gray-420 text-solid-gray-420")}
        />
      </span>
      <span
        className="absolute inset-x-0 bottom-[--person] flex flex-col items-center justify-evenly overflow-hidden transition-[top] duration-1000"
        style={{ top: `calc(${top} + var(--person))` }}
      >
        {Array.from({ length: footprints }, (_, i) => (
          <Footprints
            key={i}
            className={cn(
              "size-7 shrink-0 rotate-180",
              isOnline ? "animate-flow text-solid-gray-800" : "text-solid-gray-300",
            )}
            style={{ animationDelay: `${i * 0.4}s` }}
          />
        ))}
      </span>
      <PersonIcon person="senior" className="absolute bottom-0 left-0 size-[--person]" />
    </div>
  );
}
