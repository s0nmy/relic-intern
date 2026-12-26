import { copy } from "@/lib/copy";

export function SOSButton({ onPress }: { onPress: () => void }) {
  return (
    <div className="relative size-[248px]">
      {/* 押す対象が動かないよう、ボタンではなく周りの光だけを脈打たせる */}
      <span className="absolute -inset-3.5 animate-breathe rounded-full bg-sos/15" aria-hidden="true" />
      <button
        type="button"
        onClick={onPress}
        className="relative flex size-full flex-col items-center justify-center rounded-full bg-sos text-white shadow-[0_18px_36px_-8px_rgb(var(--sos)/0.5)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-foreground active:bg-[#b91c1c]"
      >
        <span className="text-[68px] font-black leading-none">{copy.senior.sosButton}</span>
        <span className="mt-3 text-4xl font-bold">{copy.senior.sosButtonNote}</span>
      </button>
    </div>
  );
}
