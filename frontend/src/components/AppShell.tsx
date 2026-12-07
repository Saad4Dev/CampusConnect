import { useEffect, useState, type ReactNode } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  UserRound,
  ChartColumnBig,
  CalendarDays,
  Bell,
  LibraryBig,
  BriefcaseBusiness,
  Layers3,
  Sparkles,
  LogOut,
  Menu,
  X,
  GraduationCap,
  Search,
  ArrowUpRight,
} from "lucide-react";
import { demoAccounts } from "../lib/demoAuth";
import { DEMO_MODE } from "../lib/demoService";
import { useAuth } from "../context/AuthContext";
import { usePersistentState } from "../lib/storage";
const navigation = [
  { path: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { path: "/attendance", label: "Attendance", icon: ChartColumnBig },
  { path: "/timetable", label: "Timetable", icon: CalendarDays },
  { path: "/notices", label: "Announcements", icon: Bell },
  { path: "/resources", label: "Resource library", icon: LibraryBig },
  {
    path: "/opportunities",
    label: "Career opportunities",
    icon: BriefcaseBusiness,
  },
  { path: "/hub", label: "Campus community", icon: Layers3 },
  { path: "/ai-assistant", label: "Study companion", icon: Sparkles },
  { path: "/profile", label: "My profile", icon: UserRound },
];
export function AppShell({ children }: { children: ReactNode }) {
  const { user, logout, login } = useAuth(),
    location = useLocation();
  const [open, setOpen] = useState(false),
    [query, setQuery] = useState("");
  const [theme, setTheme] = usePersistentState("campusconnect_theme", "dark");
  useEffect(() => {
    document.title = `${navigation.find((n) => n.path === location.pathname)?.label || "Campus"} · CampusConnect`;
  }, [location.pathname]);
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  const results = query.trim()
    ? navigation.filter((n) =>
        n.label.toLowerCase().includes(query.toLowerCase()),
      )
    : [];
  return (
    <div className="workspace">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      {open && (
        <button
          className="nav-scrim"
          aria-label="Close menu"
          onClick={() => setOpen(false)}
        />
      )}
      <aside className={`workspace-sidebar ${open ? "is-open" : ""}`}>
        <Link
          className="workspace-brand"
          to="/dashboard"
          onClick={() => setOpen(false)}
        >
          <span className="brand-icon">
            <GraduationCap size={25} />
          </span>
          <span>
            Campus<span className="brand-light">Connect</span>
            <small>YOUR CAMPUS. CONNECTED.</small>
          </span>
        </Link>
        <button
          className="mobile-close icon-button"
          onClick={() => setOpen(false)}
          aria-label="Close navigation"
        >
          <X size={20} />
        </button>
        <div className="campus-selector">
          <span className="campus-initial">N</span>
          <div>
            <strong>Northbridge University</strong>
            <small>Academic year 2026–27</small>
          </div>
          <span className="online-dot" />
        </div>
        <p className="nav-label">WORKSPACE</p>
        <nav aria-label="Main navigation">
          {navigation.map(({ path, label, icon: Icon }, i) => (
            <Link
              key={path}
              to={path}
              onClick={() => setOpen(false)}
              aria-current={location.pathname === path ? "page" : undefined}
              className={`workspace-nav ${location.pathname === path ? "active" : ""}`}
            >
              <Icon size={19} />
              <span>{label}</span>
              {i === 3 && <span className="nav-count">New</span>}
            </Link>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card">
            <Sparkles size={20} />
            <strong>A little help goes a long way.</strong>
            <p>Plan your studies and find your next step.</p>
            <Link to="/ai-assistant" onClick={() => setOpen(false)}>
              Meet your study companion <ArrowUpRight size={14} />
            </Link>
          </div>
          <div className="sidebar-user">
            <span className="user-avatar">
              {user?.fullName
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")}
            </span>
            <div>
              <strong>{user?.fullName}</strong>
              <small>
                {user?.role === "HOD"
                  ? "Department head"
                  : user?.role.toLowerCase()}{" "}
                · Computer Science
              </small>
            </div>
            <button
              className="icon-button"
              onClick={logout}
              aria-label="Sign out"
            >
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </aside>
      <div className="workspace-body">
        <header className="workspace-header">
          <button
            className="mobile-menu icon-button"
            aria-label="Open navigation"
            onClick={() => setOpen(true)}
          >
            <Menu size={22} />
          </button>
          <div className="breadcrumbs">
            Workspace <span>/</span>{" "}
            <strong>
              {navigation.find((n) => n.path === location.pathname)?.label}
            </strong>
          </div>
          <div className="header-actions">
            <div className="global-search">
              <Search size={16} />
              <input
                aria-label="Search campus pages"
                placeholder="Find your way around…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {query && (
                <div className="search-results">
                  {results.length ? (
                    results.map((r) => (
                      <Link
                        key={r.path}
                        to={r.path}
                        onClick={() => setQuery("")}
                      >
                        {r.label}
                        <ArrowUpRight size={15} />
                      </Link>
                    ))
                  ) : (
                    <p>No pages found. Try “attendance”.</p>
                  )}
                </div>
              )}
            </div>
            <button
              className="icon-button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label="Toggle color theme"
            >
              {theme === "dark" ? "☀" : "☾"}
            </button>
            <Link
              className="notification-button icon-button"
              to="/notices"
              aria-label="View announcements"
            >
              <Bell size={20} />
              <i />
            </Link>
          </div>
        </header>
        {DEMO_MODE && (
          <div className="demo-strip">
            <span>
              <span className="online-dot" /> Interactive demo{" "}
              <span className="demo-detail">
                · Sample campus records, saved on this device
              </span>
            </span>
            <label>
              Explore as{" "}
              <select
                aria-label="Demo role"
                value={user?.role}
                onChange={async (e) => {
                  const a = demoAccounts.find(
                    (a) => a.user.role === e.target.value,
                  );
                  if (a) await login(a.email, a.password);
                }}
              >
                {demoAccounts.map((a) => (
                  <option key={a.role} value={a.user.role}>
                    {a.role}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}
        <main
          id="main-content"
          className="workspace-content"
          key={`${location.pathname}:${user?.id}`}
        >
          {children}
        </main>
        <footer className="workspace-footer">
          <span>
            CampusConnect <span>·</span> A better campus experience.
          </span>
          <span>
            {DEMO_MODE
              ? "Illustrative institution · Demo workspace"
              : "Institution workspace"}
          </span>
        </footer>
      </div>
    </div>
  );
}
