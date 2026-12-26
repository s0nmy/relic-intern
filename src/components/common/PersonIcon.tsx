import { UsersRound } from "lucide-react";
import { OmamoriMark } from "@/components/common/OmamoriMark";
import { cn } from "@/lib/utils";
import type { Role } from "@/types/search";

const SIZES = {
  sm: "size-11 border-[3px]",
  lg: "size-[104px] border-4",
};

type Props = { person: Role; size?: keyof typeof SIZES; className?: string };

/** 本人はお守り、家族は青い人の形。どの画面でも同じ見た目にする */
export function PersonIcon({ person, size = "lg", className }: Props) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-full transition-colors",
        SIZES[size],
        person === "senior" ? "border-primary bg-card" : "border-family bg-family text-white",
        className,
      )}
    >
      {person === "senior" ? <OmamoriMark className="size-[65%]" /> : <UsersRound className="size-[58%]" />}
    </span>
  );
}
