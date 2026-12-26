import { copy } from "@/lib/copy";

export function SOSButton({ onPress }: { onPress: () => void }) {
  return (
    <div className="relative size-[min(304px,76vw,52vh)]">
      {/* 押す対象が動かないよう、ボタンではなく周りの光だけを脈打たせる */}
      <span className="absolute -inset-5 animate-breathe rounded-full bg-sos-100" aria-hidden="true" />
      <button
        type="button"
        onClick={onPress}
        className="focus-ring relative grid size-full touch-manipulation place-items-center rounded-full bg-sos-900 text-white shadow-3 transition-colors after:absolute after:inset-2.5 after:rounded-full after:border-4 after:border-white hover:bg-sos-1000 active:bg-sos-1200"
      >
        <span className="text-[5.25rem] font-bold leading-none tracking-wide">{copy.senior.sos}</span>
      </button>
    </div>
  );
}
