import { useEffect, useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { motion } from "framer-motion";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/ConnectAuth";
import { toast } from "sonner";
import { Lock, Mail, Loader2, Shield, Terminal } from "lucide-react";

const AdminAuth = () => {
  const { user, role, loading } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  if (!loading && user && role === "admin") return <Navigate to="/connect/admin" replace />;

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
      if (error) throw error;
      if (!data.user?.email_confirmed_at) {
        await supabase.auth.signOut();
        toast.error("Please confirm your email before signing in.");
        return;
      }
      // verify admin role
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", data.user!.id);
      const isAdmin = (roles ?? []).some((r: any) => r.role === "admin");
      if (!isAdmin) {
        await supabase.auth.signOut();
        toast.error("This account is not an admin");
        return;
      }
      toast.success("authenticated");
      nav("/connect/admin");

    } catch (err: any) {
      toast.error(err.message ?? "Sign in failed");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen grid place-items-center bg-[#05070a] text-emerald-200 font-mono p-6 relative overflow-hidden">
      {/* scanlines */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.08]"
        style={{
          background:
            "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(110,231,183,0.4) 2px, rgba(110,231,183,0.4) 3px)",
        }}
      />
      {/* glow */}
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-emerald-500/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-md border border-emerald-500/30 bg-black/60 backdrop-blur-sm rounded-md shadow-[0_0_60px_rgba(16,185,129,0.15)]"
      >
        {/* header bar */}
        <div className="flex items-center justify-between px-4 py-2 border-b border-emerald-500/20 text-[10px] uppercase tracking-[0.2em] text-emerald-400/70">
          <div className="flex items-center gap-2">
            <Terminal className="w-3 h-3" />
            ops-console
          </div>
          <div>{now.toISOString().slice(11, 19)} utc</div>
        </div>

        <div className="p-8">
          <div className="flex items-center gap-2 text-emerald-400 mb-1">
            <Shield className="w-4 h-4" />
            <span className="text-[10px] uppercase tracking-[0.3em]">restricted access</span>
          </div>
          <h1 className="text-2xl text-emerald-100">
            <span className="text-emerald-500">$</span> admin.login
            <span className="animate-pulse">_</span>
          </h1>
          <p className="text-xs text-emerald-300/50 mt-2">
            Authorized personnel only. All sessions are logged.
          </p>

          <form onSubmit={submit} className="mt-8 flex flex-col gap-4">
            <Field
              icon={Mail}
              label="email"
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="admin@revenhaus.co"
              autoComplete="email"
            />
            <Field
              icon={Lock}
              label="password"
              type="password"
              value={password}
              onChange={setPassword}
              placeholder="••••••••"
              autoComplete="current-password"
            />

            <button
              type="submit"
              disabled={busy || !email || !password}
              className="mt-3 inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-emerald-500 text-black text-xs uppercase tracking-[0.25em] hover:bg-emerald-400 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
              {busy ? "verifying…" : "authenticate"}
            </button>
          </form>

          <div className="mt-6 text-[10px] text-emerald-400/40 border-t border-emerald-500/10 pt-4 leading-relaxed">
            &gt; This portal is isolated from the public brand and creator login.<br />
            &gt; Unauthorized access attempts will be recorded.
          </div>
        </div>
      </motion.div>
    </div>
  );
};

const Field = ({
  icon: Icon,
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  autoComplete,
}: {
  icon: any;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
}) => (
  <div>
    <label className="text-[10px] uppercase tracking-[0.25em] text-emerald-400/60">
      &gt; {label}
    </label>
    <div className="mt-1.5 flex items-center gap-2 border border-emerald-500/30 bg-black/40 rounded px-3 py-2.5 focus-within:border-emerald-400 focus-within:shadow-[0_0_15px_rgba(16,185,129,0.25)] transition-all">
      <Icon className="w-4 h-4 text-emerald-500/60" />
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="flex-1 bg-transparent outline-none text-sm text-emerald-100 placeholder:text-emerald-700/60"
      />
    </div>
  </div>
);

export default AdminAuth;
