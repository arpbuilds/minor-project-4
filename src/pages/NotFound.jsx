import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="page-wrap flex min-h-[55vh] flex-col items-center justify-center py-16 text-center">
      <p className="text-sm font-semibold text-brand-700">
        404 · Page not found
      </p>
      <h1 className="not-found-title mt-2 text-3xl text-slate-900">
        We couldn’t find that page
      </h1>
      <p className="mt-3 text-slate-500">
        The link may be incorrect or the page may have moved.
      </p>
      <Link to="/" className="button-primary mt-6">
        Go to home
      </Link>
    </main>
  );
}
