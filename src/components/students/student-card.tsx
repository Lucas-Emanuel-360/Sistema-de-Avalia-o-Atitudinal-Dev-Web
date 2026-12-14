import Link from "next/link";
import type { Student } from "@/types/domain";
import { STATUS_LABEL, StatusBadge } from "./status-badge";

/** Item da listagem: matrícula, estado da matrícula e nome. Leva ao detalhe. */
export function StudentCard({ student }: { student: Student }) {
  return (
    <Link
      href={`/students/${student.id}`}
      aria-label={`${student.name}, matrícula ${student.registration}, ${STATUS_LABEL[student.status]}`}
      className="block h-full rounded-lg border border-border bg-surface p-4 transition-colors hover:border-primary"
    >
      <h2 className="font-display text-lg font-semibold wrap-anywhere">{student.name}</h2>
      <dl className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm">
        <div>
          <dt className="text-muted">Matrícula</dt>
          <dd className="font-medium">{student.registration}</dd>
        </div>
        <div>
          <dt className="sr-only">Estado da matrícula</dt>
          <dd>
            <StatusBadge status={student.status} />
          </dd>
        </div>
      </dl>
    </Link>
  );
}
