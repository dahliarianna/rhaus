import { Navigate, Outlet } from "react-router-dom";
import { useAuth, AppRole } from "@/contexts/ConnectAuth";

export const ProtectedRoute = ({ allow }: { allow: AppRole[] }) => {
  const { user, role, loading } = useAuth();
  const adminOnly = allow.length === 1 && allow[0] === "admin";
  const loginPath = adminOnly ? "/connect/admin/login" : "/connect/auth";
  if (loading) return <div className="min-h-screen grid place-items-center text-foreground/60">Loading…</div>;
  if (!user) return <Navigate to={loginPath} replace />;
  if (!role) return <Navigate to={loginPath} replace />;
  if (!allow.includes(role)) return <Navigate to={adminOnly ? "/connect/admin/login" : "/connect"} replace />;
  return <Outlet />;
};
