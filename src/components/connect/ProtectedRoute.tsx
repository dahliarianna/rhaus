import { Navigate, Outlet } from "react-router-dom";
import { useAuth, AppRole } from "@/contexts/ConnectAuth";

export const ProtectedRoute = ({ allow }: { allow: AppRole[] }) => {
  const { user, role, loading } = useAuth();
  if (loading) return <div className="min-h-screen grid place-items-center text-foreground/60">Loading…</div>;
  if (!user) return <Navigate to="/connect/auth" replace />;
  if (!role) return <Navigate to="/connect/auth" replace />;
  if (!allow.includes(role)) return <Navigate to="/connect" replace />;
  return <Outlet />;
};
