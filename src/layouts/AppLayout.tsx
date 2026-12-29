import { type FormEvent, Suspense, useState } from "react";
import {
  LuBell,
  LuChartColumn,
  LuCreditCard,
  LuLayoutDashboard,
  LuPlus,
  LuReceipt,
  LuSearch,
  LuSettings,
  LuTarget,
  LuX,
} from "react-icons/lu";
import { Link, NavLink, Outlet, useNavigate } from "react-router";
import { appName } from "../brand";
import PurchaseForm from "../components/PurchaseForm";
import Logo from "../components/Logo";
import Menu from "../components/Menu";
import PageLoading from "../components/PageLoading";
import ScrollToTop from "../components/ScrollToTop";
import ThemePicker from "../components/ThemePicker";
import { useBudget } from "../lib/budgetContext";
import { getUser, signOut } from "../lib/session";
import { useAlerts } from "../lib/useAlerts";

const links = [
  { to: "/overview", label: "Overview", Icon: LuLayoutDashboard },
  { to: "/spending", label: "Spending", Icon: LuReceipt },
  { to: "/cards", label: "Cards", Icon: LuCreditCard },
  { to: "/plan", label: "Plan", Icon: LuTarget },
  { to: "/trends", label: "Trends", Icon: LuChartColumn },
];

export default function AppLayout() {
  const navigate = useNavigate();
  const { prefs, notice, undo, dismissNotice, saveState, flush } = useBudget();
  const alerts = useAlerts();
  const [query, setQuery] = useState("");
  const [adding, setAdding] = useState(false);
  const user = getUser();
  const name = user?.full_name || prefs.name || "Guest";

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    navigate(`/spending?q=${encodeURIComponent(query.trim())}`);
    setQuery("");
  };

  const handleSignOut = async () => {
    const saved = await flush();
    if (!saved && !confirm("Sign out without saving your latest changes?")) {
      return;
    }
    signOut();
    navigate("/");
  };

  return (
    <div className="min-h-dvh lg:pl-60">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollToTop />
      {/* Down the side on wide screens, along the bottom on small ones. */}
      <aside className="bg-surface border-line fixed inset-x-0 bottom-0 z-20 border-t pb-[env(safe-area-inset-bottom)] lg:inset-y-0 lg:right-auto lg:w-60 lg:border-t-0 lg:border-r lg:p-4">
        <Link
          to="/overview"
          aria-label={`${appName} overview`}
          className="mb-6 hidden min-h-12 items-center px-2 lg:flex"
        >
          <Logo />
        </Link>
        <nav
          aria-label="App"
          className="grid grid-cols-5 lg:block lg:space-y-1"
        >
          {links.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className="text-muted hover:text-ink aria-[current=page]:text-ink lg:hover:bg-canvas lg:aria-[current=page]:bg-soft flex min-h-15 flex-col items-center justify-center gap-1 text-[0.6875rem] font-semibold lg:min-h-12 lg:flex-row lg:justify-start lg:gap-3 lg:rounded-xl lg:px-3 lg:text-base"
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`rounded-full px-3 py-0.5 lg:bg-transparent lg:p-0 ${isActive ? "bg-soft" : ""}`}
                  >
                    <Icon size={20} aria-hidden />
                  </span>
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </aside>

      <header className="bg-canvas sticky top-0 z-20">
        <div className="mx-auto flex h-18 max-w-7xl items-center gap-1.5 px-4 sm:px-6 lg:px-8">
          <Link
            to="/overview"
            aria-label={`${appName} overview`}
            className="mr-auto lg:hidden"
          >
            <Logo />
          </Link>
          <form
            role="search"
            onSubmit={handleSearch}
            className="relative mr-auto hidden w-full max-w-sm lg:block"
          >
            <LuSearch
              size={19}
              aria-hidden
              className="text-muted absolute top-3 left-4"
            />
            <input
              type="search"
              aria-label="Search purchases"
              placeholder="Search purchases"
              className="field min-h-11 rounded-full pl-11"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </form>
          <button
            type="button"
            className="btn btn-brand max-sm:size-11 max-sm:p-0"
            aria-label="Add purchase"
            onClick={() => setAdding(true)}
          >
            <LuPlus size={20} aria-hidden />
            <span className="max-sm:hidden">Add purchase</span>
          </button>
          <Menu
            label={`Alerts, ${alerts.length} new`}
            icon={
              <>
                <LuBell size={21} aria-hidden />
                {alerts.length > 0 && (
                  <span className="bg-alert text-surface absolute top-0.5 right-0.5 grid size-5 place-items-center rounded-full text-xs font-bold">
                    {alerts.length}
                  </span>
                )}
              </>
            }
          >
            {(close) => (
              <>
                <h2 className="mb-2 text-lg">Alerts</h2>
                {alerts.length === 0 && (
                  <p className="text-muted">Nothing needs your attention.</p>
                )}
                <ul className="divide-line divide-y">
                  {alerts.map((a) => (
                    <li key={a} className="py-2.5">
                      {a}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/plan"
                  onClick={close}
                  className="btn btn-soft mt-3 w-full"
                >
                  Open plan
                </Link>
              </>
            )}
          </Menu>
          <Menu label="Settings" icon={<LuSettings size={21} aria-hidden />}>
            {(close) => (
              <>
                <p className="text-lg font-bold">{name}</p>
                <p className="text-muted mb-4 truncate text-sm">
                  {user?.email ?? "Not signed in"}
                </p>
                <p className="field-label">Colors</p>
                <ThemePicker />
                <div className="border-line mt-4 border-t pt-2">
                  {[
                    { to: "/settings", label: "All settings" },
                    { to: "/cards", label: "Manage cards" },
                    { to: "/plan", label: "Change your budget" },
                  ].map((l) => (
                    <Link
                      key={l.to}
                      to={l.to}
                      onClick={close}
                      className="hover:bg-soft -mx-2 flex min-h-11 items-center rounded-xl px-2 font-semibold"
                    >
                      {l.label}
                    </Link>
                  ))}
                  <button
                    type="button"
                    onClick={handleSignOut}
                    className="hover:bg-soft -mx-2 flex min-h-11 w-[calc(100%+1rem)] items-center rounded-xl px-2 font-semibold"
                  >
                    {user ? "Sign out" : "Leave the app"}
                  </button>
                </div>
              </>
            )}
          </Menu>
        </div>
      </header>

      {saveState === "failed" && (
        <div
          role="alert"
          className="bg-alert text-surface mx-4 flex flex-wrap items-center justify-center gap-x-4 rounded-2xl px-5 py-1.5 sm:mx-6 lg:mx-8"
        >
          <span>Your latest changes aren't saved yet.</span>
          <button
            type="button"
            onClick={flush}
            className="min-h-11 font-bold underline underline-offset-4"
          >
            Try again
          </button>
        </div>
      )}
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto max-w-7xl px-4 pt-2 pb-28 sm:px-6 lg:px-8 lg:pb-12"
      >
        <Suspense fallback={<PageLoading />}>
          <Outlet />
        </Suspense>
      </main>

      {adding && <PurchaseForm onClose={() => setAdding(false)} />}
      <div
        role="status"
        className="fixed inset-x-4 bottom-20 z-30 flex justify-center lg:bottom-6 lg:left-64"
      >
        {notice && (
          <div className="bg-ink text-canvas flex min-h-13 items-center gap-2 rounded-full pr-2 pl-5 shadow-lg">
            <span className="font-medium">{notice.message}</span>
            {notice.canUndo && (
              <button
                type="button"
                onClick={undo}
                className="min-h-11 rounded-full px-3 font-bold underline underline-offset-4"
              >
                Undo
              </button>
            )}
            <button
              type="button"
              aria-label="Dismiss"
              onClick={dismissNotice}
              className="grid size-9 place-items-center rounded-full"
            >
              <LuX size={18} aria-hidden />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
