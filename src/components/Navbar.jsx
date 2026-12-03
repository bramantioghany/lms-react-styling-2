import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const links = [
  { to: "/", label: "Home" },
  { to: "/courses", label: "Courses" },
  { to: "/about", label: "About" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Memanggil useAuth di dalam Function Component
  const { isAuthenticated, user, logout } = useAuth();

  const linkClass = ({ isActive }) =>
    `px-2 py-1 ${
      isActive
        ? "font-semibold text-brand-600"
        : "text-slate-600 hover:text-brand-600"
    }`;

  return (
    <header className="border-b bg-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">

        <span className="text-xl font-bold">SkillHub</span>

        <div className="hidden items-center gap-6 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={linkClass}
            >
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {isAuthenticated ? (
            <>
              <span className="text-sm">
                Hi, {user?.firstName}
              </span>

              <button
                onClick={logout}
                className="rounded-lg border px-4 py-2 text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="rounded-lg bg-brand-600 px-4 py-2 text-white"
            >
              Sign In
            </Link>
          )}
        </div>

        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open && (
        <div className="flex flex-col gap-2 border-t px-4 py-3 md:hidden">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={linkClass}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </NavLink>
          ))}

          {isAuthenticated ? (
            <>
              <span className="text-sm">
                Hi, {user?.firstName}
              </span>

              <button
                onClick={() => {
                  logout();
                  setOpen(false);
                }}
                className="rounded-lg border px-4 py-2 text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="rounded-lg bg-brand-600 px-4 py-2 text-white"
            >
              Sign In
            </Link>
          )}
        </div>
      )}
    </header>
  );
}
