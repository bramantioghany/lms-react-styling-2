
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar({
  isOpen = false,
  onLogout,
  onClose,
}) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  // Logout handler
  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      logout();
      navigate("/login", { replace: true });
    }

    if (onClose) onClose();
  };

  // Active navigation style
  const navLinkClass = ({ isActive }) =>
    `block rounded-lg px-4 py-3 text-sm font-medium transition ${
      isActive
        ? "bg-brand-700 text-white"
        : "text-slate-300 hover:bg-brand-800 hover:text-white"
    }`;

  // Close sidebar after navigation
  const handleNavigation = () => {
    if (onClose) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 md:hidden"
          onClick={handleNavigation}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-40 w-64 shrink-0
          bg-brand-900 p-6 text-white
          transform transition-transform duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
          md:sticky md:top-0 md:h-screen md:translate-x-0
        `}
      >
        {/* Logo */}
        <Link
          to="/dashboard"
          onClick={handleNavigation}
          className="text-2xl font-extrabold"
        >
          SkillHub
        </Link>

        {/* Navigation */}
        <nav
          aria-label="Navigasi dashboard"
          className="mt-10 space-y-2"
        >
          <NavLink
            to="/dashboard"
            end
            onClick={handleNavigation}
            className={navLinkClass}
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/courses"
            onClick={handleNavigation}
            className={navLinkClass}
          >
            My Courses
          </NavLink>

          <a
            href="#assignments"
            onClick={handleNavigation}
            className="block rounded-lg px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-brand-800 hover:text-white"
          >
            Assignments
          </a>

          <a
            href="#progress"
            onClick={handleNavigation}
            className="block rounded-lg px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-brand-800 hover:text-white"
          >
            Progress
          </a>

          <a
            href="#profile"
            onClick={handleNavigation}
            className="block rounded-lg px-4 py-3 text-sm font-medium text-slate-300 transition hover:bg-brand-800 hover:text-white"
          >
            Profile
          </a>
        </nav>

        {/* Logout */}
        <button
          type="button"
          onClick={handleLogout}
          className="mt-12 block text-sm font-medium text-slate-300 transition hover:text-white"
        >
          Log Out
        </button>
      </aside>
    </>
  );
}