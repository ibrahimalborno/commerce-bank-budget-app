import {
  LuBox,
  LuChartColumn,
  LuLogOut,
  LuMessageCircle,
  LuReceipt,
} from "react-icons/lu";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { appName } from "../brand";
import Logo from "../components/Logo";
import ScrollToTop from "../components/ScrollToTop";
import { getUser, signOut } from "../lib/session";

const links = [
  { to: "/overview", label: "Overview", Icon: LuBox },
  { to: "/spending", label: "Spending", Icon: LuReceipt },
  { to: "/trends", label: "Trends", Icon: LuChartColumn },
  { to: "/coach", label: "Coach", Icon: LuMessageCircle },
];

export default function AppLayout() {
  const navigate = useNavigate();
  const user = getUser();
  const name = user?.full_name || user?.username || "Guest";
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const handleSignOut = () => {
    signOut();
    navigate("/");
  };

  return (
    <div className="flex min-h-dvh flex-col">
      <ScrollToTop />
      <header className="wrap flex h-20 items-center justify-between gap-4">
        <Link
          to="/overview"
          aria-label={`${appName} overview`}
          className="md:flex-1"
        >
          <Logo />
        </Link>
        {/* A floating pill: at the top on wide screens, at the bottom on phones. */}
        <nav
          aria-label="App"
          className="border-ink-line bg-ink fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-20 grid grid-cols-4 gap-1 rounded-full border p-1.5 md:static md:flex"
        >
          {links.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              className="hover:bg-ink-2 aria-[current=page]:bg-signal aria-[current=page]:text-ink flex min-h-12 flex-col items-center justify-center rounded-full text-xs font-bold md:min-h-11 md:px-5 md:text-base"
            >
              <Icon size={20} aria-hidden className="md:hidden" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="flex items-center justify-end gap-1 md:flex-1">
          <NavLink
            to="/settings"
            aria-label={`Settings for ${name}`}
            title="Settings"
            className="bg-ink-2 border-ink-line aria-[current=page]:bg-signal aria-[current=page]:text-ink grid size-11 place-items-center rounded-full border font-bold hover:border-white"
          >
            {initials}
          </NavLink>
          <button
            type="button"
            onClick={handleSignOut}
            aria-label="Sign out"
            title="Sign out"
            className="hover:bg-ink-2 grid size-11 place-items-center rounded-full"
          >
            <LuLogOut size={20} aria-hidden />
          </button>
        </div>
      </header>
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  );
}
