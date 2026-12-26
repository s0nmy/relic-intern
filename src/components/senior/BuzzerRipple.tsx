import { Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { copy } from "@/lib/copy";

/** 鳴動中の表示。波紋を3重に広げ、音を止める操作だけを置く */
export function BuzzerRipple({ onStop }: { onStop: () => void }) {
  return (
    <>
      <div className="flex flex-1 flex-col items-center justify-center gap-24 pt-20">
        <div className="relative grid size-44 place-items-center">
          {[0, 0.5, 1].map((delay) => (
            <span
              key={delay}
              className="absolute inset-0 animate-ripple rounded-full border-[10px] border-approach"
              style={{ animationDelay: `${delay}s` }}
            />
          ))}
          <span className="relative grid size-32 place-items-center rounded-full bg-approach">
            <Volume2 className="size-16" aria-hidden="true" />
          </span>
        </div>
        <h1 role="status" className="text-[28px] font-bold leading-snug">
          {copy.senior.buzzing}
        </h1>
      </div>
      <Button variant="outline" size="lg" className="min-h-24 w-full text-[28px]" onClick={onStop}>
        <VolumeX className="!size-9" aria-hidden="true" />
        {copy.senior.buzzerStop}
      </Button>
    </>
  );
}
