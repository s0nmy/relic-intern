import { Check, ChevronUp, Footprints, Heart } from "lucide-react";
import { PersonIcon } from "@/components/common/PersonIcon";
import { cn } from "@/lib/utils";

type Props = { stage: "sending" | "delivered" | "searching" | "found" };

/**
 * 本人（お守り）と家族の間で起きていることを、文字を使わずに表す絵。
 * 手前（下）が本人で、SOSは上へ届き、家族は上から近づいてくる
 */
export function ReunionScene({ stage }: Props) {
  if (stage === "found") {
    return (
      <div aria-hidden="true" className="relative flex pt-16">
        <Heart className="absolute left-1/2 top-0 size-16 -translate-x-1/2 animate-breathe fill-approach-500 text-approach-500" />
        <PersonIcon person="family" className="border-success-600" />
        <PersonIcon person="senior" className="-ml-5 border-success-600" />
      </div>
    );
  }

  const isComing = stage === "searching";

  return (
    <div aria-hidden="true" className="flex flex-col items-center gap-3">
      <span className="relative">
        <PersonIcon
          person="family"
          className={cn(stage === "sending" && "border-solid-gray-420 bg-white text-solid-gray-420")}
        />
        {stage === "delivered" && (
          <span className="absolute -right-2 -top-2 grid size-14 place-items-center rounded-full border-4 border-sos-50 bg-success-800 text-white">
            <Check className="size-8" strokeWidth={4} />
          </span>
        )}
      </span>

      <span className="flex flex-col items-center">
        {[0, 1, 2].map((i) =>
          isComing ? (
            <Footprints
              key={i}
              className="size-8 rotate-180 animate-flow text-family-900"
              style={{ animationDelay: `${i * 0.4}s` }}
            />
          ) : (
            <ChevronUp
              key={i}
              strokeWidth={4}
              className={cn("-my-0.5 size-8 text-sos-900", stage === "sending" && "animate-flow")}
              style={{ animationDelay: `${(2 - i) * 0.4}s` }}
            />
          ),
        )}
      </span>

      <PersonIcon person="senior" className={cn(!isComing && "border-sos-900")} />
    </div>
  );
}
