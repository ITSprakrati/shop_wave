import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="page-enter min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      <p className="text-8xl font-heading font-bold text-stone-200 mb-4">404</p>
      <h2 className="font-heading text-3xl font-semibold text-stone-800 mb-3">
        Page not found
      </h2>
      <p className="text-stone-400 mb-8 max-w-sm">
        We couldn't find what you were looking for. It might have moved or never existed.
      </p>
      <Link to="/" className="btn-primary">
        Go Home
      </Link>
    </div>
  );
}
