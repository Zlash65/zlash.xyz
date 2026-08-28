import type { CSSProperties } from "react";
import {
  getTechColor,
  getTechDarkColor,
  getTechIcon,
  getTechSvgPath,
} from "../lib/techIcons";
import { cn } from "../lib/utils";

interface TechBadgeProps {
  name: string;
  compact?: boolean;
}

interface TechBadgeIconProps extends TechBadgeProps {
  color: string;
  darkColor: string;
  svgPath: string | null;
  Icon: ReturnType<typeof getTechIcon>;
}

const iconSizeClass = (compact: boolean) =>
  compact ? "h-3.5 w-3.5" : "h-4 w-4";

const TechBadgeIcon = ({
  name,
  compact = false,
  color,
  darkColor,
  svgPath,
  Icon,
}: TechBadgeIconProps) => {
  const sizeClass = iconSizeClass(compact);

  if (Icon) {
    return (
      <Icon
        className={cn(
          sizeClass,
          "text-[var(--tech-icon-color)] dark:text-[var(--tech-icon-dark-color)]",
        )}
        style={
          {
            "--tech-icon-color": color,
            "--tech-icon-dark-color": darkColor,
          } as CSSProperties
        }
      />
    );
  }

  if (svgPath) {
    return (
      <img src={svgPath} alt="" className={sizeClass} aria-hidden="true" />
    );
  }

  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center justify-center rounded-sm text-[9px] font-bold text-white",
        sizeClass,
      )}
      style={{ backgroundColor: color }}
      aria-hidden="true"
    >
      {name.slice(0, 1).toUpperCase()}
    </span>
  );
};

const TechBadge = ({ name, compact = false }: TechBadgeProps) => {
  const Icon = getTechIcon(name);
  const svgPath = getTechSvgPath(name);
  const color = getTechColor(name);
  const darkColor = getTechDarkColor(name);

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-border bg-background/70 font-medium text-foreground/85 shadow-sm backdrop-blur transition-colors duration-200 hover:border-primary/30 hover:bg-accent motion-reduce:transition-none",
        compact ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm",
      )}
    >
      <TechBadgeIcon
        name={name}
        compact={compact}
        color={color}
        darkColor={darkColor}
        svgPath={svgPath}
        Icon={Icon}
      />
      <span>{name}</span>
    </span>
  );
};

export default TechBadge;
