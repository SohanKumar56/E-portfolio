import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-6xl flex-col items-center justify-center px-6 py-24 text-center">
      <p className="font-mono text-xs font-medium tracking-[0.2em] text-blue-400 uppercase">
        404 · Not Found
      </p>
      <h1 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        This page could not be found.
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-zinc-400">
        The link may have moved or no longer exists. Return to the portfolio
        homepage to continue exploring.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-blue-500"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to Home
      </Link>
    </section>
  );
}
