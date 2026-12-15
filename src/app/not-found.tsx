import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-mono text-xs text-[var(--accent-cyan)]">404</p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[var(--text-primary)] sm:text-5xl">
        Page not found.
      </h1>
      <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--text-muted)]">
        The route you requested does not exist or has moved. Return to the main
        portfolio to explore projects and architecture.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-secondary)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-violet)]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to portfolio
      </Link>
    </section>
  );
}
