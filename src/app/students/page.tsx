import type { Metadata } from "next";
import Link from "next/link";
import { StudentCard } from "@/components/students/student-card";
import { Button, buttonVariants } from "@/components/ui/button";
import { TextField } from "@/components/ui/text-field";
import { listStudents } from "@/lib/data";

export const metadata: Metadata = { title: "Estudantes" };

/** Minúsculas e sem acento, para "joao" achar "João". */
function normalize(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
}

export default async function StudentsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { q } = await searchParams;
  const query = (Array.isArray(q) ? q[0] : q)?.trim() ?? "";

  const students = await listStudents();
  const visible = query
    ? students.filter((s) => normalize(`${s.name} ${s.registration}`).includes(normalize(query)))
    : students;

  return (
    <>
      <h1 className="font-display text-3xl font-semibold">Estudantes</h1>
      <p className="mt-2 text-muted">
        {query
          ? `${visible.length} de ${students.length} estudantes para “${query}”.`
          : `${students.length} estudantes cadastrados.`}
      </p>

      <form action="/students" className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-end">
        <TextField
          label="Buscar por nome ou matrícula"
          name="q"
          type="search"
          defaultValue={query}
          className="sm:w-full sm:max-w-sm"
        />
        <div className="flex gap-3">
          <Button type="submit">Buscar</Button>
          {query && (
            <Link href="/students" className={buttonVariants({ variant: "secondary" })}>
              Limpar
            </Link>
          )}
        </div>
      </form>

      {visible.length === 0 ? (
        <p role="status" className="mt-8 rounded-lg border border-border bg-surface p-4">
          {query ? "Nenhum estudante encontrado. Confira a grafia ou busque pela matrícula." : "Nenhum estudante cadastrado."}
        </p>
      ) : (
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((student) => (
            <li key={student.id}>
              <StudentCard student={student} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
