import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { ThemeProvider } from "@/components/theme/theme-provider";
import { themeScript } from "@/components/theme/theme-script";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Avaliação Atitudinal", template: "%s · Avaliação Atitudinal" },
  description: "Acompanhamento da avaliação atitudinal de estudantes.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // suppressHydrationWarning: o script do <head> define data-theme antes da hidratação.
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>
          <a
            href="#conteudo"
            className="sr-only rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:absolute focus:left-4 focus:top-4"
          >
            Ir para o conteúdo
          </a>
          <header className="border-b border-border bg-surface">
            <div className="mx-auto flex w-full max-w-page items-center justify-between gap-4 px-4 py-2 sm:px-6">
              <Link href="/" className="font-display text-lg font-semibold">
                Avaliação Atitudinal
              </Link>
              <ThemeToggle />
            </div>
          </header>
          <main id="conteudo">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  );
}
