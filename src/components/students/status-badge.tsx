import { cva } from "class-variance-authority";
import type { StudentStatus } from "@/types/domain";

export const STATUS_LABEL: Record<StudentStatus, string> = {
  active: "Ativa",
  inactive: "Inativa",
  transferred: "Transferida",
};

const badgeVariants = cva("inline-block rounded-sm px-2 py-1 text-sm font-medium", {
  variants: {
    status: {
      active: "bg-success-bg text-success-fg",
      inactive: "bg-neutral-bg text-neutral-fg",
      transferred: "bg-warning-bg text-warning-fg",
    },
  },
});

/** Estado da matrícula do estudante. */
export function StatusBadge({ status }: { status: StudentStatus }) {
  return <span className={badgeVariants({ status })}>{STATUS_LABEL[status]}</span>;
}
