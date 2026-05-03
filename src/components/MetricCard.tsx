import { Card } from "./ui/card";
import { cn } from "../lib/utils";

interface MetricCardProps {
  value: string;
  label: string;
  className?: string;
}

const MetricCard = ({ value, label, className }: MetricCardProps) => {
  return (
    <Card
      className={cn(
        "glass-card p-4 transition-colors duration-200 hover:border-primary/40 motion-reduce:transition-none",
        className,
      )}
    >
      <div className="metric-value font-display text-2xl font-bold tracking-normal text-primary sm:text-3xl">
        {value}
      </div>
      <p className="mt-2 text-xs font-medium leading-5 text-muted-foreground sm:text-sm">
        {label}
      </p>
    </Card>
  );
};

export default MetricCard;
