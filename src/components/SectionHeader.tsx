import { cn } from "../lib/utils";

interface SectionHeaderProps {
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
  titleClassName?: string;
}

const SectionHeader = ({
  title,
  description,
  align = "left",
  className,
  titleClassName,
}: SectionHeaderProps) => {
  return (
    <div
      className={cn(
        "mb-10",
        align === "center" && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      <h2 className={cn("section-title", titleClassName)}>{title}</h2>
      {description && (
        <p className={cn("section-copy", align === "center" && "mx-auto")}>
          {description}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
