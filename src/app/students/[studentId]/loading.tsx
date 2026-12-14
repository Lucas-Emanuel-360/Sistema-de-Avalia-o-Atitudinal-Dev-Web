export default function Loading() {
  return (
    <div role="status">
      <span className="sr-only">Carregando dados do estudante…</span>
      <div aria-hidden="true" className="space-y-4">
        <div className="h-9 w-72 max-w-full rounded-md bg-border motion-safe:animate-pulse" />
        <div className="h-64 rounded-lg border border-border bg-surface motion-safe:animate-pulse" />
      </div>
    </div>
  );
}
