import { Suspense } from "react";
import { Link, Outlet } from "react-router";
import { LuMenu } from "react-icons/lu";
import { appName, sourceUrl } from "../brand";
import Logo from "../components/Logo";
import Menu from "../components/Menu";
import PageLoading from "../components/PageLoading";
import ScrollToTop from "../components/ScrollToTop";
import { getUser } from "../lib/session";

const links = [
  { to: "/#cards", label: "Cards" },
  { to: "/#plan", label: "Bills and goals" },
  { to: "/#import", label: "Bank import" },
  { to: "/about", label: "About" },
];

const footerLinks = [
  ...links,
  { to: "/privacy", label: "Privacy" },
  { to: "/terms", label: "Terms" },
];

export default function SiteLayout() {
  const signedIn = getUser() !== null;

  return (
    <div className="flex min-h-dvh flex-col">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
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
          <div className="flex items-center gap-1">
            {signedIn ? (
              <Link to="/overview" className="btn btn-brand">
                Open app
              </Link>
            ) : (
              <>
                <Link to="/login" className="btn hover:bg-soft">
                  Log in
                </Link>
                <Link to="/signup" className="btn btn-brand max-sm:hidden">
                  Sign up
                </Link>
              </>
            )}
            <div className="md:hidden">
              <Menu label="Menu" icon={<LuMenu size={22} aria-hidden />}>
                {(close) => (
                  <nav aria-label="Main">
                    {[...links, { to: "/signup", label: "Sign up" }].map(
                      (l) => (
                        <Link
                          key={l.to}
                          to={l.to}
                          onClick={close}
                          className="hover:bg-soft -mx-2 flex min-h-12 items-center rounded-xl px-3 text-lg font-semibold"
                        >
                          {l.label}
                        </Link>
                      ),
                    )}
                  </nav>
                )}
              </Menu>
            </div>
          </div>
        </div>
      </header>

      <main id="main" tabIndex={-1} className="flex flex-1 flex-col">
        <Suspense fallback={<PageLoading />}>
          <Outlet />
        </Suspense>
      </main>

      <footer className="bg-surface border-line border-t">
        <div className="wrap py-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <Logo />
            <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
              {footerLinks.map((l) => (
                <Link
                  key={l.to}
                  to={l.to}
                  className="text-muted hover:text-ink flex min-h-11 items-center"
                >
                  {l.label}
                </Link>
              ))}
              <a
                href={sourceUrl}
                className="text-muted hover:text-ink flex min-h-11 items-center"
              >
                Source code
              </a>
            </nav>
          </div>
          <p className="text-muted mt-6 text-sm">
            {appName} isn't a bank and doesn't give financial advice.
          </p>
        </div>
      </footer>
    </div>
  );
}
