import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/ConnectAuth";
import { toast } from "sonner";

const ConnectIndex = () => {
  const { user, role, loading, refreshRole } = useAuth();
  const [timedOut, setTimedOut] = useState(false);

  // If we have a user but no role yet, the handle_new_user trigger may still
  // be populating user_roles. Poll briefly before giving up.
  useEffect(() => {
    if (!user || role) return;
    let cancelled = false;
    let attempts = 0;
    const tick = async () => {
      if (cancelled) return;
      attempts += 1;
      await refreshRole(user.id);
      if (attempts >= 6) {
        setTimedOut(true);
        toast.error("No role assigned to this account. Please contact support.");
        return;
      }
      setTimeout(tick, 500);
    };
    const t = setTimeout(tick, 300);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [user, role, refreshRole]);

  if (loading) return <div className="min-h-screen grid place-items-center text-foreground/60">Loading…</div>;
  if (!user) return <Navigate to="/connect/auth" replace />;
  if (!user.email_confirmed_at) return <Navigate to="/connect/auth?needs_verification=1" replace />;
  if (role === "admin") return <Navigate to="/connect/admin" replace />;
  if (role === "brand") return <Navigate to="/connect/brand" replace />;
  if (role === "influencer") return <Navigate to="/connect/influencer" replace />;
  if (timedOut) return <Navigate to="/connect/auth" replace />;
  return <div className="min-h-screen grid place-items-center text-foreground/60">Setting up your account…</div>;

};
export default ConnectIndex;
