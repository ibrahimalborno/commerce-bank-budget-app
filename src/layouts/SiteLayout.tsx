import { useEffect, useState } from "react";
import { LuMenu, LuX } from "react-icons/lu";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import ScrollToTop from "../components/ScrollToTop";
import { getUser } from "../lib/session";

const links = [
  { to: "/ServiceBudget", label: "Visualization" },
  { to: "/servicesExpense", label: "Breakdown" },
  { to: "/servicesAI", label: "AI Teacher" },
  { to: "/about", label: "About" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-11 items-center font-semibold decoration-mint decoration-4 underline-offset-8 hover:underline ${isActive ? "underline" : ""}`;

export default function SiteLayout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const signedIn = getUser() !== null;

  useEffect(() => setOpen(false), [pathname]);

  const account = signedIn ? (
    <Link to="/dashboard" className="btn btn-ink">
      Open dashboard
    </Link>
  ) : (
    <>
      <Link to="/login" className="btn btn-quiet">
        Log in
      </Link>
      <Link to="/signup" className="btn btn-ink">
        Sign up
      </Link>
    </>
  );

  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollToTop />
      <header className="border-line sticky top-0 z-20 border-b bg-white">
        <div className="wrap flex h-18 items-center justify-between gap-6">
          <Link to="/" className="shrink-0">
            <img
              src="/MintConditionLogo.png"
              alt="Mint Condition home"
              className="h-12 w-auto"
            />
          </Link>
          <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
          </nav>
          <div className="hidden gap-2 lg:flex">{account}</div>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-lg lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <LuX size={24} /> : <LuMenu size={24} />}
          </button>
        </div>
        {open && (
          <nav
            id="mobile-menu"
            aria-label="Main"
            className="wrap border-line border-t pt-2 pb-5 lg:hidden"
          >
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
            <div className="mt-3 flex gap-2 *:flex-1">{account}</div>
          </nav>
        )}
      </header>

      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>

      <footer className="bg-ink text-white">
        <div className="wrap flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Mint Condition</p>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
            {[{ to: "/", label: "Home" }, ...links].map((l) => (
              <Link
                key={l.to}
                to={l.to}
                className="flex min-h-11 items-center hover:underline"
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
