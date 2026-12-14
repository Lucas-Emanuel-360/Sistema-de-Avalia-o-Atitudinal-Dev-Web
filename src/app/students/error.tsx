"use client";

import { useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div role="alert" className="rounded-lg border border-danger-fg bg-danger-bg p-6 text-danger-fg">
      <h1 className="font-display text-2xl font-semibold">Não foi possível carregar os dados</h1>
      <p className="mt-2 max-w-prose">
        A consulta ao banco falhou. Verifique a conexão e tente de novo; se continuar, avise a equipe.
      </p>
      {error.digest && <p className="mt-2 text-sm">Código do erro: {error.digest}</p>}
      <Button onClick={reset} className="mt-4">
        Tentar de novo
      </Button>
    </div>
  );
}
