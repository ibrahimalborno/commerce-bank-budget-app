import { Link } from "react-router";
import { useTitle } from "../lib/useTitle";

export default function NotFound() {
  useTitle("Page not found");
  return (
    <div className="wrap flex-1 pt-16 pb-28">
      <h1 className="text-5xl tracking-tight">We can't find that page</h1>
      <p className="text-muted mt-5 text-xl">
        The link may be old, or the address may have a typo.
      </p>
      <Link to="/" className="btn btn-brand mt-8">
        Go home
      </Link>
    </div>
  );
}
