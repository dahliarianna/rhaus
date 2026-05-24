import { ReactNode } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "@/contexts/ConnectAuth";

interface NavItem { to: string; label: string; }

export const PortalLayout = ({ title, nav, children }: { title: string; nav: NavItem[]; children: ReactNode }) => {
  const { signOut, user, role } = useAuth();
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <aside className="w-64 border-r border-foreground/10 p-6 flex flex-col gap-6 sticky top-0 h-screen">
        <Link to="/connect" className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-primary" />
          <span className="font-display text-xl lowercase">revenhaus connect</span>
        </Link>
        <div className="text-xs font-mono uppercase tracking-spaced text-foreground/40">{title}</div>
        <nav className="flex flex-col gap-1">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end
              className={({ isActive }) =>
                `px-3 py-2 rounded-md text-sm lowercase transition-colors ${
                  isActive ? "bg-foreground text-background" : "text-foreground/70 hover:bg-foreground/5"
                }`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-auto pt-4 border-t border-foreground/10 text-xs text-foreground/50 flex flex-col gap-2">
          <div className="truncate">{user?.email}</div>
          <div className="lowercase">{role}</div>
          <button
            onClick={async () => { await signOut(); navigate("/connect/auth"); }}
            className="flex items-center gap-2 text-foreground/70 hover:text-foreground"
          >
            <LogOut className="w-3.5 h-3.5" /> sign out
          </button>
        </div>
      </aside>
      <main className="flex-1 p-10 max-w-6xl">{children}</main>
    </div>
  );
};
