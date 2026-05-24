import { Navigate } from "react-router-dom";
import { useAuth } from "@/contexts/ConnectAuth";

const ConnectIndex = () => {
  const { user, role, loading } = useAuth();
  if (loading) return <div className="min-h-screen grid place-items-center text-foreground/60">Loading…</div>;
  if (!user) return <Navigate to="/connect/auth" replace />;
  if (role === "admin") return <Navigate to="/connect/admin" replace />;
  if (role === "brand") return <Navigate to="/connect/brand" replace />;
  if (role === "influencer") return <Navigate to="/connect/influencer" replace />;
  return <Navigate to="/connect/auth" replace />;
};
export default ConnectIndex;
