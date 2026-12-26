import { Check, ChevronUp, Heart } from "lucide-react";
import { PersonIcon } from "@/components/common/PersonIcon";
import { cn } from "@/lib/utils";

type Props = { stage: "sending" | "delivered" | "found" };

/**
 * 本人（お守り）と家族の間で起きていることを、文字を使わずに表す絵。
 * 手前（下）が本人で、SOSは上の家族へ届く
 */
export function ReunionScene({ stage }: Props) {
  if (stage === "found") {
    return (
      <div aria-hidden="true" className="relative flex pt-16">
        <Heart className="absolute left-1/2 top-0 size-16 -translate-x-1/2 animate-breathe fill-key-900 text-key-900" />
        <PersonIcon person="family" />
        <PersonIcon person="senior" className="-ml-5" />
      </div>
    );
  }

  return (
    <div aria-hidden="true" className="flex flex-col items-center gap-3">
      <span className="relative">
        <PersonIcon
          person="family"
          className={cn(stage === "sending" && "border-key-900/30 bg-white text-key-900/30")}
        />
        {stage === "delivered" && (
          <span className="absolute -right-2 -top-2 grid size-14 place-items-center rounded-full border-4 border-sos-50 bg-key-900 text-white">
            <Check className="size-8" strokeWidth={4} />
          </span>
        )}
      </span>

      <span className="flex flex-col items-center">
        {[0, 1, 2].map((i) => (
          <ChevronUp
            key={i}
            strokeWidth={4}
            className={cn("-my-0.5 size-8 text-sos-900", stage === "sending" && "animate-flow")}
            style={{ animationDelay: `${(2 - i) * 0.4}s` }}
          />
        ))}
      </span>

      <PersonIcon person="senior" className="border-sos-900" />
    </div>
  );
}
