import { Check, ChevronRight, Footprints, Heart } from "lucide-react";
import { PersonIcon } from "@/components/common/PersonIcon";
import { cn } from "@/lib/utils";

type Props = { stage: "sending" | "delivered" | "searching" | "found" };

/** 本人（お守り）と家族の間で起きていることを、文字を使わずに表す絵 */
export function ReunionScene({ stage }: Props) {
  const isFound = stage === "found";

  return (
    <div aria-hidden="true" className="relative flex items-center justify-center">
      <PersonIcon
        person="senior"
        className={cn(
          (stage === "sending" || stage === "delivered") && "border-sos",
          isFound && "border-success",
        )}
      />

      {!isFound && (
        <span className="flex w-[72px] justify-center">
          {[0, 1, 2].map((i) =>
            stage === "searching" ? (
              // 家族（右）から本人（左）へ向かう足跡
              <Footprints
                key={i}
                className="size-6 -rotate-90 animate-flow text-family"
                style={{ animationDelay: `${(2 - i) * 0.4}s` }}
              />
            ) : (
              <ChevronRight
                key={i}
                strokeWidth={4}
                className={cn("-mx-0.5 size-6 text-sos", stage === "sending" && "animate-flow")}
                style={{ animationDelay: `${i * 0.4}s` }}
              />
            ),
          )}
        </span>
      )}

      <span className={cn("relative transition-opacity", stage === "sending" && "opacity-40", isFound && "-ml-4")}>
        <PersonIcon person="family" className={cn(isFound && "border-success")} />
        {stage === "delivered" && (
          <span className="absolute -right-1 -top-1 grid size-11 place-items-center rounded-full border-4 border-background bg-success text-white">
            <Check className="size-6" strokeWidth={4} />
          </span>
        )}
      </span>

      {isFound && (
        <Heart className="absolute -top-14 left-1/2 size-14 -translate-x-1/2 animate-breathe fill-approach text-approach" />
      )}
    </div>
  );
}
