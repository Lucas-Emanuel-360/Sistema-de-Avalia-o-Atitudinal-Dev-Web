import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StatusBadge } from "@/components/students/status-badge";
import { getStudent } from "@/lib/data";
import { formatDateTime } from "@/lib/utils/format";

export const metadata: Metadata = { title: "Detalhes do estudante" };

export default async function StudentDetailPage({ params }: { params: Promise<{ studentId: string }> }) {
  const { studentId } = await params;
  const student = await getStudent(studentId);
  if (!student) notFound();

  const rows: { label: string; value: React.ReactNode }[] = [
    { label: "Nome", value: student.name },
    { label: "Matrícula", value: student.registration },
    { label: "Estado da matrícula", value: <StatusBadge status={student.status} /> },
    { label: "E-mail", value: student.email ?? <span className="text-muted">Não informado</span> },
    { label: "Cadastrado em", value: formatDateTime(student.createdAt) },
    { label: "Atualizado em", value: formatDateTime(student.updatedAt) },
  ];

  return (
    <article>
      <h1 className="font-display text-3xl font-semibold wrap-anywhere">{student.name}</h1>
      <dl className="mt-6 divide-y divide-border rounded-lg border border-border bg-surface">
        {rows.map((row) => (
          <div key={row.label} className="p-4 sm:grid sm:grid-cols-3 sm:gap-4">
            <dt className="text-sm font-medium text-muted">{row.label}</dt>
            <dd className="mt-1 wrap-anywhere sm:col-span-2 sm:mt-0">{row.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
