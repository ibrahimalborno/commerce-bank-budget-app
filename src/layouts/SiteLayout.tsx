import { Link, Outlet } from "react-router-dom";
import { appName } from "../brand";
import Logo from "../components/Logo";
import ScrollToTop from "../components/ScrollToTop";
import { getUser } from "../lib/session";

const links = [
  { to: "/#cards", label: "Cards" },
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
      <header className="bg-canvas sticky top-0 z-20">
        <div className="wrap flex h-18 items-center justify-between gap-4">
          <Link to="/" aria-label={`${appName} home`}>
            <Logo />
          </Link>
          <nav aria-label="Main" className="hidden md:flex">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="hover:bg-soft flex min-h-11 items-center rounded-full px-4 font-semibold"
              >
                {l.label}
              </Link>
            ))}
          </nav>
          {signedIn ? (
            <Link to="/overview" className="btn btn-brand">
              Open app
            </Link>
          ) : (
            <div className="flex gap-1">
              <Link to="/login" className="btn hover:bg-soft">
                Log in
              </Link>
              <Link to="/signup" className="btn btn-brand max-sm:hidden">
                Sign up
              </Link>
            </div>
          )}
        </div>
      </header>

      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>

      <footer className="bg-surface border-line border-t">
        <div className="wrap flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
          <Logo />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
            {links.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="text-muted hover:text-ink flex min-h-11 items-center"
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
