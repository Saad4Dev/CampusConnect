import type { ReactNode } from "react";
import { cn } from "../lib/cn";
interface MetricCardProps {
  label: string;
  value: string | number;
  helper: string;
  icon: ReactNode;
  className?: string;
}
export function MetricCard({
  label,
  value,
  helper,
  icon,
  className,
}: MetricCardProps) {
  return (
    <article className={cn("module-metric", className)}>
      <span className="stat-icon green">{icon}</span>
      <strong>{value}</strong>
      <h3>{label}</h3>
      <p>{helper}</p>
    </article>
  );
}
