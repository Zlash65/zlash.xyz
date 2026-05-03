import { type LucideIcon } from "lucide-react";
import { cn } from "../lib/utils";

interface IconTileProps {
  icon: LucideIcon;
  className?: string;
  iconClassName?: string;
}

const IconTile = ({ icon: Icon, className, iconClassName }: IconTileProps) => (
  <span
    className={cn(
      "flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary",
      className,
    )}
  >
    <Icon className={cn("h-5 w-5", iconClassName)} />
  </span>
);

export default IconTile;
