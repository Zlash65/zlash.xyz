import { cn } from "../lib/utils";

interface SectionHeaderProps {
  title: string;
  align?: "left" | "center";
}

const SectionHeader = ({ title, align = "left" }: SectionHeaderProps) => {
  return (
    <div
      className={cn(
        "mb-10",
        align === "center" && "mx-auto max-w-3xl text-center",
      )}
    >
      <h2 className="section-title">{title}</h2>
    </div>
  );
};

export default SectionHeader;
