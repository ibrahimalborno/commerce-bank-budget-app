import { Link, Outlet } from "react-router-dom";
import { appName } from "../brand";
import Logo from "../components/Logo";
import ScrollToTop from "../components/ScrollToTop";
import { getUser } from "../lib/session";

const links = [
  { to: "/#spending", label: "Spending" },
  { to: "/#trends", label: "Trends" },
  { to: "/#coach", label: "Coach" },
  { to: "/about", label: "About" },
];

export default function SiteLayout() {
  const signedIn = getUser() !== null;

  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollToTop />
      <header className="sticky top-3 z-20 mx-auto w-[calc(100%-1.5rem)] max-w-6xl sm:top-4">
        <div className="border-ink-line bg-ink flex h-16 items-center justify-between gap-4 rounded-full border pr-2 pl-5">
          <Link to="/" aria-label={`${appName} home`}>
            <Logo />
          </Link>
          <nav aria-label="Main" className="hidden gap-1 md:flex">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="hover:bg-ink-2 flex min-h-11 items-center rounded-full px-4 font-semibold"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          {signedIn ? (
            <Link to="/overview" className="btn btn-signal">
              Open app
            </Link>
          ) : (
            <div className="flex">
              <Link
                to="/login"
                className="hover:bg-ink-2 flex min-h-12 items-center rounded-full px-4 font-bold"
              >
                Log in
              </Link>
              <Link
                to="/signup"
                className="btn btn-signal hidden sm:inline-flex"
              >
                Sign up
              </Link>
            </div>
          )}
        </div>
      </header>

      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>

      <footer className="slab bg-ink">
        <div className="wrap flex flex-col gap-6 py-12 sm:flex-row sm:items-center sm:justify-between">
          <Logo />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-haze flex min-h-11 items-center hover:text-white"
              >
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </footer>
    </div>
  );
}
