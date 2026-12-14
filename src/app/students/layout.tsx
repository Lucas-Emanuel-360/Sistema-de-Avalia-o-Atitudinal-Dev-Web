import type { ReactNode } from "react";

export default function StudentsLayout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto w-full max-w-page px-4 py-8 sm:px-6 lg:py-12">
      <header className="mb-8 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border pb-4">
        <p className="font-display text-xl">Cadastro de estudantes</p>
        <p className="text-sm text-muted">Dados fictícios, somente leitura</p>
      </header>
      {children}
    </div>
  );
}
