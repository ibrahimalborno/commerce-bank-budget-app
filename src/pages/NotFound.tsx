import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="wrap flex-1 pt-20 pb-32">
      <h1 className="display">This room is empty.</h1>
      <p className="text-haze mt-6 text-xl">
        We can't find that page. The link may be old, or the address may have a
        typo.
      </p>
      <Link to="/" className="btn btn-signal mt-9">
        Go home
      </Link>
    </div>
  );
}
