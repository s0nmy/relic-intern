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

/** 本人はお守り、家族は人の形。白地に線でそろえ、どの画面でも同じ見た目にする */
export function PersonIcon({ person, size = "lg", className }: Props) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-full bg-white transition-colors",
        SIZES[size],
        person === "senior" ? "border-key-900" : "border-solid-gray-800 text-solid-gray-800",
        className,
      )}
    >
      {person === "senior" ? <OmamoriMark className="size-[65%]" /> : <UsersRound className="size-[58%]" />}
    </span>
  );
}
