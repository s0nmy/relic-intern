import { copy } from "@/lib/copy";

export function SOSButton({ onPress }: { onPress: () => void }) {
  return (
    <div className="relative size-[min(300px,76vw)]">
      {/* 押す対象が動かないよう、ボタンではなく周りの光だけを脈打たせる */}
      <span className="absolute -inset-4 animate-breathe rounded-full bg-sos/15" aria-hidden="true" />
      <button
        type="button"
        onClick={onPress}
        className="relative grid size-full place-items-center rounded-full bg-sos text-[88px] font-black leading-none text-white shadow-[0_18px_36px_-8px_rgb(var(--sos)/0.5)] focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-foreground active:bg-[#b91c1c]"
      >
        {copy.senior.sos}
      </button>
    </div>
  );
}
