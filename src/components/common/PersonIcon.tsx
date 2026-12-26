import { UsersRound } from "lucide-react";
import { OmamoriMark } from "@/components/common/OmamoriMark";
import { cn } from "@/lib/utils";
import type { Role } from "@/types/search";

const SIZES = {
  sm: "size-12 border-[3px]",
  md: "size-20 border-4",
  lg: "size-[min(136px,16vh,calc(28vh-80px))] border-[6px]",
};

type Props = { person: Role; size?: keyof typeof SIZES; className?: string };

/** 本人はお守り、家族は黄色い人の形。どの画面でも同じ見た目にする */
export function PersonIcon({ person, size = "lg", className }: Props) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-full transition-colors",
        SIZES[size],
        person === "senior" ? "border-key-900 bg-white" : "border-family-400 bg-family-300 text-key-1200",
        className,
      )}
    >
      {person === "senior" ? <OmamoriMark className="size-[65%]" /> : <UsersRound className="size-[58%]" />}
    </span>
  );
}
