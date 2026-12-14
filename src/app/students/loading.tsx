export default function Loading() {
  return (
    <div role="status">
      <span className="sr-only">Carregando estudantes…</span>
      <div className="h-9 w-56 rounded-md bg-border motion-safe:animate-pulse" />
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <li key={i} className="h-28 rounded-lg border border-border bg-surface motion-safe:animate-pulse" />
        ))}
      </ul>
    </div>
  );
}
