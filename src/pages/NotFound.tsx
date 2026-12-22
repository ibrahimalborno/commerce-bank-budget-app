import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="bg-mint grid flex-1 place-items-center px-5 py-24 text-center">
      <div>
        <h1 className="text-5xl font-extrabold">We can't find that page</h1>
        <p className="mt-4 text-lg">
          The link may be old, or the address may have a typo.
        </p>
        <Link to="/" className="btn btn-ink mt-7">
          Go to the home page
        </Link>
      </div>
    </div>
  );
}
