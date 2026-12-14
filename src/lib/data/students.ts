import { createClient } from "@/lib/supabase/server";
import type { Database } from "@/types/database.types";
import type { Student, StudentStatus, Uuid } from "@/types/domain";

type StudentRow = Database["public"]["Tables"]["students"]["Row"];

const COLUMNS = "id, name, email, registration, status, created_at, updated_at";
const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function isStudentStatus(value: string): value is StudentStatus {
  return value === "active" || value === "inactive" || value === "transferred";
}

function toStudent(row: StudentRow): Student {
  // O CHECK do banco garante o valor; a guarda só estreita o tipo de string.
  if (!isStudentStatus(row.status)) {
    throw new Error(`Status inesperado para o estudante ${row.id}: ${row.status}`);
  }
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    registration: row.registration,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

/** Retorna todos os estudantes, em ordem alfabética. */
export async function listStudents(): Promise<Student[]> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("students").select(COLUMNS).order("name");

  if (error) throw new Error(`Falha ao listar estudantes: ${error.message}`);
  return data.map(toStudent);
}

/** Retorna o estudante com o id informado, ou `null` se não existir. */
export async function getStudent(id: Uuid): Promise<Student | null> {
  // Um id malformado faria o Postgres devolver erro em vez de "não encontrado".
  if (!UUID_PATTERN.test(id)) return null;

  const supabase = await createClient();
  const { data, error } = await supabase.from("students").select(COLUMNS).eq("id", id).maybeSingle();

  if (error) throw new Error(`Falha ao buscar o estudante: ${error.message}`);
  return data ? toStudent(data) : null;
}
