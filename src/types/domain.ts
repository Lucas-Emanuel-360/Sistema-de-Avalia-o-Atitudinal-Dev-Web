/**
 * Fonte da verdade dos tipos do domínio — derivado do diagrama de classes (public/uml.png).
 *
 * Convenções:
 * - `type` é o padrão. `interface ... extends` só onde o UML tem generalização
 *   com subclasses que acrescentam campos (Pessoa → Estudante/Responsável, AvaliaçãoBase → Avaliações).
 * - Enumerações são uniões de literais (sem `enum`, sem código em runtime).
 * - Timestamps e datas viajam como string ISO 8601 (nunca `Date`).
 * - Nomes do UML (pt-BR) → código (en): ver tabela no README.
 * - Toda classe do UML herda EntidadeBase (id, criadoEm, atualizadoEm) → `BaseEntity`.
 */

// ---------- Primitivos de transporte ----------

/** UUID válido em texto (independente da versão). */
export type Uuid = string;
/** Instante ISO 8601 com sufixo Z, ex.: "2026-03-02T13:00:00.000Z". */
export type IsoDateTime = string;
/** Data civil ISO 8601, ex.: "2026-03-02". */
export type IsoDate = string;

// ---------- Enumerações (uniões de literais) ----------

export type StudentStatus = "active" | "inactive" | "transferred";
/** Escala atitudinal 1–5 (coluna INTEGER com CHECK no banco). */
export type AttitudeScore = 1 | 2 | 3 | 4 | 5;
export type InterventionStatus = "planned" | "inProgress" | "completed" | "cancelled";
export type DialogueRequestType = "dialogue" | "contestation";
export type DialogueRequestStatus = "underReview" | "answered" | "closed";

// ---------- Contrato das Server Actions ----------

/**
 * Resultado de toda Server Action: o cliente é obrigado a tratar os dois casos
 * antes de acessar o dado. (Conferir os nomes de campo com o Cap. 3, seção 3.4.12.)
 */
export type ActionResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: string; fieldErrors?: Record<string, string[]> };

// ---------- Generalizações do UML ----------

/** UML: EntidadeBase (abstrata). */
export type BaseEntity = {
  id: Uuid;
  createdAt: IsoDateTime;
  updatedAt: IsoDateTime;
};

/** UML: Pessoa (abstrata). `email` é opcional no UML ([0..1]) → `string | null`. */
export interface Person extends BaseEntity {
  name: string;
  email: string | null;
}

/** UML: AvaliaçãoBase (abstrata). Chaves estrangeiras seguem as associações do UML. */
export interface AssessmentBase extends BaseEntity {
  score: AttitudeScore;
  notes: string | null;
  assessedAt: IsoDateTime;
  enrollmentId: Uuid;
  academicPeriodId: Uuid;
  categoryId: Uuid;
}

// ---------- Entidade central ----------

/** UML: Estudante. */
export interface Student extends Person {
  registration: string;
  status: StudentStatus;
}

// ---------- Pessoas ----------

/** UML: Professor (sem atributos próprios). */
export type Teacher = Person;
/** UML: Coordenador (sem atributos próprios). */
export type Coordinator = Person;
/** UML: Responsável. */
export interface Guardian extends Person {
  phone: string;
}
/** UML: ResponsávelEstudante (classe de associação N:N). */
export type GuardianStudent = BaseEntity & {
  guardianId: Uuid;
  studentId: Uuid;
  relationship: string;
};

// ---------- Domínio acadêmico ----------

/** UML: Ano Letivo. */
export type AcademicYear = BaseEntity & {
  year: number;
  startDate: IsoDate;
  endDate: IsoDate;
};
/** UML: Período Letivo. */
export type AcademicPeriod = BaseEntity & {
  name: string;
  startDate: IsoDate;
  endDate: IsoDate;
  academicYearId: Uuid;
};
/** UML: Turma. */
export type SchoolClass = BaseEntity & {
  name: string;
  academicYearId: Uuid;
};
/** UML: Disciplina. */
export type Subject = BaseEntity & {
  name: string;
  description: string | null;
  active: boolean;
};
/** UML: Atribuição Docente (turma × professor × disciplina). */
export type TeachingAssignment = BaseEntity & {
  schoolClassId: Uuid;
  teacherId: Uuid;
  subjectId: Uuid;
};
/** UML: Vínculo Escolar (estudante × turma, com histórico). */
export type Enrollment = BaseEntity & {
  studentId: Uuid;
  schoolClassId: Uuid;
  startDate: IsoDate;
  endDate: IsoDate | null;
};

// ---------- Domínio avaliativo ----------

/** UML: Categoria Atitudinal. */
export type AttitudeCategory = BaseEntity & {
  name: string;
  description: string;
  active: boolean;
};
/** UML: Peso da Categoria (período × categoria). `weight` é decimal → `number` (NUMERIC no banco). */
export type CategoryWeight = BaseEntity & {
  academicPeriodId: Uuid;
  categoryId: Uuid;
  weight: number;
};
/** UML: Avaliação Atitudinal. `teachingAssignmentId` é [0..1] no UML. */
export interface AttitudeAssessment extends AssessmentBase {
  teacherId: Uuid;
  teachingAssignmentId: Uuid | null;
}
/** UML: Autoavaliação (sem campos além de AvaliaçãoBase). */
export type SelfAssessment = AssessmentBase;

// ---------- Acompanhamento pedagógico ----------

/** UML: Devolutiva. */
export type Feedback = BaseEntity & {
  description: string;
  enrollmentId: Uuid;
  academicPeriodId: Uuid;
  teacherId: Uuid;
  teachingAssignmentId: Uuid | null;
};
/** UML: Intervenção Pedagógica. Exatamente um entre `studentId` e `schoolClassId` ({xor}). */
export type PedagogicalIntervention = BaseEntity & {
  title: string;
  description: string;
  status: InterventionStatus;
  coordinatorId: Uuid;
} & (
    | { studentId: Uuid; schoolClassId: null }
    | { studentId: null; schoolClassId: Uuid }
  );
/** UML: Solicitação de Diálogo. */
export type DialogueRequest = BaseEntity & {
  message: string;
  response: string | null;
  status: DialogueRequestStatus;
  studentId: Uuid;
  guardianId: Uuid | null;
  coordinatorId: Uuid | null;
} & (
  | { type: "dialogue"; attitudeAssessmentId: Uuid | null }
  | { type: "contestation"; attitudeAssessmentId: Uuid }
);
