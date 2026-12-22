import {
  LuChartColumn,
  LuGauge,
  LuLogOut,
  LuMessageCircle,
  LuReceipt,
  LuSettings,
} from "react-icons/lu";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import ScrollToTop from "../components/ScrollToTop";
import { getUser, signOut } from "../lib/session";

const links = [
  { to: "/dashboard", label: "Dashboard", Icon: LuGauge },
  { to: "/expensetable", label: "Expenses", Icon: LuReceipt },
  { to: "/spending-breakdown", label: "Reports", Icon: LuChartColumn },
  { to: "/ai-teacher", label: "AI Teacher", Icon: LuMessageCircle },
  { to: "/settings", label: "Settings", Icon: LuSettings },
];

export default function AppLayout() {
  const navigate = useNavigate();
  const user = getUser();
  const name = user?.full_name || user?.username || "Guest";

  const handleSignOut = () => {
    signOut();
    navigate("/");
  };

  return (
    <div className="bg-ground min-h-dvh lg:grid lg:grid-cols-[15rem_minmax(0,1fr)]">
      <ScrollToTop />

      <aside className="border-line sticky top-0 hidden h-dvh flex-col border-r bg-white p-4 lg:flex">
        <Link to="/dashboard" className="mb-8 px-2 pt-2">
          <img
            src="/MintConditionLogo.png"
            alt="Mint Condition dashboard"
            className="h-16 w-auto"
          />
        </Link>
        <nav aria-label="App" className="space-y-1">
          {links.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className={({ isActive }) =>
                `flex min-h-11 items-center gap-3 rounded-lg px-3 font-semibold ${isActive ? "bg-mint" : "hover:bg-ground"}`
              }
            >
              <Icon size={20} aria-hidden />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="border-line mt-auto border-t pt-4">
          <p className="truncate px-3 font-semibold">{name}</p>
          {user?.email && (
            <p className="text-body truncate px-3 text-sm">{user.email}</p>
          )}
          <button
            type="button"
            onClick={handleSignOut}
            className="hover:bg-ground mt-2 flex min-h-11 w-full items-center gap-3 rounded-lg px-3 font-semibold"
          >
            <LuLogOut size={20} aria-hidden />
            Sign out
          </button>
        </div>
      </aside>

      <header className="border-line flex h-16 items-center justify-between border-b bg-white px-5 lg:hidden">
        <Link to="/dashboard">
          <img
            src="/MintConditionLogo.png"
            alt="Mint Condition dashboard"
            className="h-11 w-auto"
          />
        </Link>
        <button
          type="button"
          onClick={handleSignOut}
          className="flex min-h-11 items-center gap-2 font-semibold"
        >
          <LuLogOut size={20} aria-hidden />
          Sign out
        </button>
      </header>

      <main className="mx-auto w-full max-w-6xl px-5 pt-7 pb-28 sm:px-8 lg:py-10">
        <Outlet />
      </main>

      <nav
        aria-label="App"
        className="border-line fixed inset-x-0 bottom-0 z-20 grid grid-cols-5 border-t bg-white pb-[env(safe-area-inset-bottom)] lg:hidden"
      >
        {links.map(({ to, label, Icon }) => (
          <NavLink
            key={to}
            to={to}
            className="group flex min-h-16 flex-col items-center justify-center gap-0.5 text-xs font-semibold"
          >
            <span className="group-aria-[current=page]:bg-mint rounded-full px-3.5 py-1">
              <Icon size={20} aria-hidden />
            </span>
            {label}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
