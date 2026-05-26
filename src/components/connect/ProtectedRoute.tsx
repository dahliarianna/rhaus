import { Navigate, Outlet } from "react-router-dom";
import { useAuth, AppRole } from "@/contexts/ConnectAuth";
import { supabase } from "@/integrations/supabase/client";
import { useEffect } from "react";

export const ProtectedRoute = ({ allow }: { allow: AppRole[] }) => {
  const { user, role, loading } = useAuth();
  const adminOnly = allow.length === 1 && allow[0] === "admin";
  const loginPath = adminOnly ? "/connect/admin/login" : "/connect/auth";
  const needsVerifyPath = adminOnly
    ? "/connect/admin/login"
    : "/connect/auth?needs_verification=1";

  // If signed in but email never confirmed, sign out and redirect.
  useEffect(() => {
    if (user && !user.email_confirmed_at) {
      supabase.auth.signOut();
    }
  }, [user]);

  if (loading) return <div className="min-h-screen grid place-items-center text-foreground/60">Loading…</div>;
  if (!user) return <Navigate to={loginPath} replace />;
  if (!user.email_confirmed_at) return <Navigate to={needsVerifyPath} replace />;
  if (!role) return <Navigate to={loginPath} replace />;
  if (!allow.includes(role)) return <Navigate to={adminOnly ? "/connect/admin/login" : "/connect"} replace />;
  return <Outlet />;
};

