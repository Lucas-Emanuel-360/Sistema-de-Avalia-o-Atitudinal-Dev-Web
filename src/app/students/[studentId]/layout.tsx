import Link from "next/link";
import type { ReactNode } from "react";
import { buttonVariants } from "@/components/ui/button";

export default function StudentDetailLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Link href="/students" className={buttonVariants({ variant: "secondary", size: "sm", className: "mb-6" })}>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="size-4">
          <path d="m15 18-6-6 6-6" />
        </svg>
        Voltar para a lista
      </Link>
      {children}
    </>
  );
}
