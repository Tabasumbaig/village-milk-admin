import { NavLink, Outlet, useNavigate } from "react-router-dom";
import Button from "../components/ui/Button.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const AdminLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen flex bg-slate-100">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-950 text-slate-100 flex flex-col border-r border-slate-800">
        {/* Brand */}
        <div className="h-16 flex items-center justify-between px-5 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-emerald-400/10 border border-emerald-400/40 flex items-center justify-center text-emerald-300 text-sm font-semibold">
              M
            </div>
            <div>
              <div className="text-sm font-semibold tracking-wide">
                Milk Admin
              </div>
              <div className="text-[11px] text-slate-400">
                Village Milk Panel
              </div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <div className="flex-1 flex flex-col px-3 py-4 gap-6 text-sm">
          {/* Section: Overview */}
          <div>
            <SectionLabel>Overview</SectionLabel>
            <div className="space-y-1 mt-1">
              <NavItem to="/dashboard" label="Dashboard" icon="🏠" />
            </div>
          </div>

          {/* Section: Management */}
          <div>
            <SectionLabel>Management</SectionLabel>
            <div className="space-y-1 mt-1">
              <NavItem to="/users" label="Users" icon="👤" />
              <NavItem to="/orders" label="Orders" icon="📦" />
              <NavItem to="/payments" label="Payments" icon="💳" />
            </div>
          </div>

          {/* Section: Subscriptions */}
          <div>
            <SectionLabel>Subscriptions</SectionLabel>
            <div className="space-y-1 mt-1">
              <NavItem to="/plans" label="Plans" icon="🧪" />
              <NavItem to="/subscriptions" label="Subscriptions" icon="🔁" />
            </div>
          </div>

          {/* Section: Security */}
          <div>
            <SectionLabel>Security</SectionLabel>
            <div className="space-y-1 mt-1">
              <NavItem to="/security/otp-logs" label="OTP Logs" icon="🔐" />
            </div>
          </div>

          {/* Footer info */}
          <div className="mt-auto pt-3 border-t border-slate-800 text-[11px] text-slate-500 px-1">
            <div className="flex items-center justify-between">
              <span>Environment</span>
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
                Dev
              </span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 flex flex-col">
        {/* Topbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6">
          <div>
            <h1 className="text-lg font-semibold text-slate-800">
              Admin Panel
            </h1>
            <p className="text-xs text-slate-500">
              Manage users, orders, subscriptions and more.
            </p>
          </div>

          <div className="flex items-center gap-3 text-sm text-slate-600">
            <div className="hidden sm:flex flex-col items-end">
              <span className="font-medium">
                {user?.email || "Admin"}
              </span>
              <span className="text-[11px] text-slate-400">
                Logged in
              </span>
            </div>

            <Button
              variant="outline"
              className="text-xs"
              onClick={handleLogout}
            >
              Logout
            </Button>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

const SectionLabel = ({ children }) => (
  <div className="text-[10px] uppercase tracking-[0.16em] text-slate-500 px-2">
    {children}
  </div>
);

const NavItem = ({ to, label, icon }) => {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        [
          "flex items-center gap-2 px-2.5 py-2 rounded-lg text-xs transition-colors border border-transparent",
          isActive
            ? "bg-slate-800 text-white border-slate-600"
            : "text-slate-300 hover:bg-slate-800/60 hover:text-white hover:border-slate-700",
        ].join(" ")
      }
    >
      <span className="text-base w-5 text-center">{icon}</span>
      <span className="truncate">{label}</span>
    </NavLink>
  );
};

export default AdminLayout;
