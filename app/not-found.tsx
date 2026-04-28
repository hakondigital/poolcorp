import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-white px-6 py-32">
      <div className="text-center">
        <div className="text-sm font-semibold uppercase tracking-wide text-brand">
          404
        </div>
        <h1 className="mt-2 text-3xl font-bold text-slate-900 md:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-slate-600">
          The page you&apos;re looking for has moved or doesn&apos;t exist.
        </p>
        <Link href="/" className="btn-primary mt-8">
          Back to home
        </Link>
      </div>
    </section>
  );
}
