import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto w-full max-w-page px-4 py-16 sm:px-6">
      <h1 className="font-display text-3xl font-semibold">Página não encontrada</h1>
      <p className="mt-3 max-w-prose text-muted">
        O endereço não existe ou o estudante procurado não está cadastrado.
      </p>
      <Link href="/students" className={buttonVariants({ className: "mt-6" })}>
        Ver lista de estudantes
      </Link>
    </div>
  );
}
