import { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import ThemeToggle from "@/components/ThemeToggle";
import { lovable } from "@/integrations/lovable";
import { useAuth } from "@/contexts/ConnectAuth";
import { toast } from "sonner";
import {
  Mail,
  Lock,
  AtSign,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  Building2,
  Users,
  CheckCircle2,
  XCircle,
  Loader2,
} from "lucide-react";

const USERNAME_RX = /^[a-z0-9_]{3,24}$/;
const EMAIL_RX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const signupSchema = z.object({
  username: z.string().regex(USERNAME_RX, "3–24 lowercase letters, numbers, or _"),
  email: z.string().email().max(255),
  password: z.string().min(8, "min 8 characters").max(72),
  role: z.enum(["brand", "influencer"]),
});

const passStrength = (p: string) => {
  let s = 0;
  if (p.length >= 8) s++;
  if (p.length >= 12) s++;
  if (/[A-Z]/.test(p) && /[a-z]/.test(p)) s++;
  if (/\d/.test(p)) s++;
  if (/[^A-Za-z0-9]/.test(p)) s++;
  return s; // 0..5
};

const ConnectAuth = () => {
  const [params] = useSearchParams();
  const initialRole = (params.get("role") === "influencer" ? "influencer" : "brand") as "brand" | "influencer";
  const [mode, setMode] = useState<"signin" | "signup">(params.get("mode") === "signin" ? "signin" : "signup");
  const [identifier, setIdentifier] = useState(""); // email OR username (signin)
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [role, setRole] = useState<"brand" | "influencer">(initialRole);
  const [busy, setBusy] = useState(false);
  const [usernameStatus, setUsernameStatus] = useState<"idle" | "checking" | "ok" | "taken" | "invalid">("idle");
  const [pendingEmail, setPendingEmail] = useState<string | null>(null);
  const [resending, setResending] = useState(false);
  const nav = useNavigate();
  const { refreshRole } = useAuth();

  // One-shot banners from query string
  useEffect(() => {
    if (params.get("verified") === "1") {
      toast.success("Email confirmed — you can sign in now.");
      setMode("signin");
    }
    if (params.get("needs_verification") === "1") {
      toast.error("Please confirm your email before signing in.");
      setMode("signin");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const resendVerification = async () => {
    if (!pendingEmail) return;
    setResending(true);
    try {
      const { error } = await supabase.auth.resend({
        type: "signup",
        email: pendingEmail,
        options: { emailRedirectTo: `${window.location.origin}/connect/auth?verified=1` },
      });
      if (error) throw error;
      toast.success("Confirmation email re-sent.");
    } catch (err: any) {
      toast.error(err.message ?? "Could not resend email");
    } finally {
      setResending(false);
    }
  };


  // Debounced username availability check
  useEffect(() => {
    if (mode !== "signup") return;
    if (!username) return setUsernameStatus("idle");
    if (!USERNAME_RX.test(username)) return setUsernameStatus("invalid");
    setUsernameStatus("checking");
    const t = setTimeout(async () => {
      const { data, error } = await supabase.functions.invoke("auth-helper", {
        body: { action: "check", username },
      });
      if (error) return setUsernameStatus("idle");
      setUsernameStatus(data?.available ? "ok" : "taken");
    }, 400);
    return () => clearTimeout(t);
  }, [username, mode]);

  const strength = useMemo(() => passStrength(password), [password]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signup") {
        const parsed = signupSchema.safeParse({ username: username.toLowerCase(), email, password, role });
        if (!parsed.success) {
          toast.error(parsed.error.issues[0].message);
          return;
        }
        if (usernameStatus === "taken") {
          toast.error("Username is taken");
          return;
        }
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { role, username: username.toLowerCase() },
            emailRedirectTo: `${window.location.origin}/connect/auth?verified=1`,
          },
        });
        if (error) throw error;
        // With email confirmation enabled, signUp returns no session.
        // If a session is returned (auto-confirm somehow on), still require confirmation by signing out.
        if (data.session && !data.user?.email_confirmed_at) {
          await supabase.auth.signOut();
        }
        setPendingEmail(email);
        toast.success("Check your inbox to confirm your email.");
        return;
      } else {
        // sign in: identifier = email OR username
        let signinEmail = identifier.trim();
        if (!EMAIL_RX.test(signinEmail)) {
          // resolve username -> email
          const lookup = signinEmail.toLowerCase();
          if (!USERNAME_RX.test(lookup)) {
            toast.error("Enter your email or username");
            return;
          }
          const { data: r, error: rErr } = await supabase.functions.invoke("auth-helper", {
            body: { action: "resolve", username: lookup },
          });
          if (rErr || !r?.email) {
            toast.error("No account matches that username");
            return;
          }
          signinEmail = r.email;
        }
        const { data, error } = await supabase.auth.signInWithPassword({ email: signinEmail, password });
        if (error) throw error;
        if (!data.user?.email_confirmed_at) {
          await supabase.auth.signOut();
          setPendingEmail(signinEmail);
          toast.error("Please confirm your email before signing in.");
          return;
        }
        await refreshRole(data.user!.id);
        nav("/connect/route");
      }

    } catch (err: any) {
      toast.error(err.message ?? "Auth error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-background text-foreground overflow-hidden">
      {/* LEFT — Panel */}
      <div className="relative hidden md:flex flex-col justify-start gap-20 p-4 overflow-hidden bg-muted/30">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,hsl(var(--primary)/0.04)_1px,transparent_0)] [background-size:24px_24px]" />

        <div className="relative">
          <Link to="/connect" className="inline-flex items-center gap-2 group">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="font-display text-2xl lowercase inline-flex items-baseline gap-1.5">
              revenhaus
              <span className="text-primary text-[0.5rem] font-semibold tracking-wider uppercase relative -top-2">
                connect
              </span>
            </span>
          </Link>
        </div>

        <div className="relative mt-20">
          <h2 className="font-display text-5xl leading-[0.95] max-w-md ">
            Briefs in.
            <br />
            <span className="text-primary italic">Campaigns out.</span>
          </h2>
          <p className="mt-5 text-muted-foreground text-sm max-w-sm">
            The operating layer for brand-creator partnerships that actually convert.
          </p>
        </div>
      </div>

      {/* RIGHT — Form */}
      <div className="relative flex items-center justify-center px-6 py-12">
        {/* Theme toggle */}
        <div className="absolute top-4 right-4 z-10">
          <ThemeToggle />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative w-full max-w-md"
        >
          {/* mobile logo */}
          <Link to="/connect" className="md:hidden flex items-center gap-2 mb-8 justify-center">
            <span className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="font-display text-xl lowercase">revenhaus connect</span>
          </Link>

          {/* Tabs */}
          <div className="relative flex p-1 mb-8 rounded-full border border-border/50 bg-muted text-sm">
            <motion.div
              layout
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full bg-primary"
              style={{ left: mode === "signup" ? 4 : "calc(50% + 0px)" }}
            />
            <button
              type="button"
              onClick={() => setMode("signup")}
              className={`relative flex-1 py-2.5 font-medium transition-colors ${mode === "signup" ? "text-primary-foreground" : "text-muted-foreground"}`}
            >
              Sign up
            </button>
            <button
              type="button"
              onClick={() => setMode("signin")}
              className={`relative flex-1 py-2.5 font-medium transition-colors ${mode === "signin" ? "text-primary-foreground" : "text-muted-foreground"}`}
            >
              Sign in
            </button>
          </div>

          <div>
            <h1 className="font-display text-4xl">
              {mode === "signup" ? (
                <>Let's get you <span className="italic text-primary">connected</span></>
              ) : (
                <>Welcome <span className="italic text-primary">back</span></>
              )}
            </h1>
            <p className="text-sm text-muted-foreground mt-2">
              {mode === "signup" ? "Pick a side. Build your profile. Get matched." : "Use your email or username."}
            </p>
          </div>

          {pendingEmail && (
            <div className="mt-5 rounded-lg border border-primary/40 bg-primary/5 p-4 text-sm">
              <div className="font-medium">Confirm your email</div>
              <p className="mt-1 text-muted-foreground">
                We sent a confirmation link to <span className="text-primary">{pendingEmail}</span>. Click it to activate your account, then sign in.
              </p>
              <button
                type="button"
                onClick={resendVerification}
                disabled={resending}
                className="mt-3 text-xs uppercase tracking-wider text-primary hover:text-primary/80 disabled:opacity-50"
              >
                {resending ? "resending…" : "resend confirmation email →"}
              </button>
            </div>
          )}


          <form onSubmit={submit} className="flex flex-col gap-4 mt-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="flex flex-col gap-4"
              >
                {mode === "signup" && (
                  <>
                    <div>
                      <label className="text-[11px] font-mono uppercase tracking-spaced text-muted-foreground">I am a</label>
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        {[
                          { v: "brand", l: "brand", icon: Building2 },
                          { v: "influencer", l: "creator", icon: Users },
                        ].map((r) => (
                          <button
                            key={r.v}
                            type="button"
                            onClick={() => setRole(r.v as any)}
                            className={`group flex items-center gap-2 py-3 px-3 rounded-lg border text-sm transition-all ${
                              role === r.v
                                ? "border-primary bg-primary/10 text-primary"
                                : "border-border/50 text-muted-foreground hover:border-border"
                            }`}
                          >
                            <r.icon className="w-4 h-4" />
                            {r.l}
                          </button>
                        ))}
                      </div>
                    </div>

                    <NeonField
                      icon={AtSign}
                      label="username"
                      value={username}
                      onChange={(v) => setUsername(v.toLowerCase().replace(/[^a-z0-9_]/g, ""))}
                      placeholder="yourhandle"
                      maxLength={24}
                      right={
                        usernameStatus === "checking" ? <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" /> :
                        usernameStatus === "ok" ? <CheckCircle2 className="w-4 h-4 text-primary" /> :
                        usernameStatus === "taken" ? <XCircle className="w-4 h-4 text-red-400" /> :
                        usernameStatus === "invalid" ? <span className="text-[10px] text-muted-foreground">3–24 a-z, 0-9, _</span> :
                        null
                      }
                    />
                  </>
                )}

                {mode === "signin" ? (
                  <NeonField
                    icon={AtSign}
                    label="email or username"
                    value={identifier}
                    onChange={setIdentifier}
                    placeholder="you@brand.com or yourhandle"
                    autoComplete="username"
                  />
                ) : (
                  <NeonField
                    icon={Mail}
                    label="email"
                    type="email"
                    value={email}
                    onChange={setEmail}
                    placeholder="you@brand.com"
                    autoComplete="email"
                  />
                )}

                <div>
                  <NeonField
                    icon={Lock}
                    label="password"
                    type={showPw ? "text" : "password"}
                    value={password}
                    onChange={setPassword}
                    placeholder="••••••••"
                    autoComplete={mode === "signup" ? "new-password" : "current-password"}
                    right={
                      <button type="button" onClick={() => setShowPw((s) => !s)} className="text-muted-foreground hover:text-foreground">
                        {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    }
                  />
                  {mode === "signup" && password && (
                    <div className="flex gap-1 mt-2">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div
                          key={i}
                          className={`h-1 flex-1 rounded-full transition-colors ${
                            i <= strength
                              ? strength <= 2 ? "bg-red-400" : strength <= 3 ? "bg-yellow-400" : "bg-primary"
                              : "bg-muted"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              type="submit"
              disabled={busy}
              className="group mt-3 relative inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-primary text-primary-foreground font-medium text-sm overflow-hidden disabled:opacity-50 transition-shadow"
            >
              {busy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              {busy ? "working…" : mode === "signup" ? "create account" : "sign in"}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </form>

          <div className="flex items-center gap-3 my-5">
            <div className="flex-1 h-px bg-border/50" />
            <span className="text-[10px] font-mono uppercase tracking-spaced text-muted-foreground">or</span>
            <div className="flex-1 h-px bg-border/50" />
          </div>

          <button
            type="button"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              try {
                const result = await lovable.auth.signInWithOAuth("google", {
                  redirect_uri: `${window.location.origin}/connect/route`,
                });
                if (result.error) {
                  toast.error(result.error.message ?? "Google sign-in failed");
                  setBusy(false);
                  return;
                }
                if (result.redirected) return;
              } catch (err: any) {
                toast.error(err?.message ?? "Google sign-in failed");
                setBusy(false);
              }
            }}
            className="w-full inline-flex items-center justify-center gap-3 px-5 py-3 rounded-full border border-border/60 bg-card text-foreground text-sm transition-all disabled:opacity-50 hover:border-border"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            Continue with Google
          </button>


          <Link to="/" className="block text-center mt-8 text-xs text-muted-foreground hover:text-foreground">
            ← back to revenhaus.co
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

const NeonField = ({
  icon: Icon,
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  maxLength,
  right,
  autoComplete,
}: {
  icon: any;
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  placeholder?: string;
  maxLength?: number;
  right?: React.ReactNode;
  autoComplete?: string;
}) => (
  <div>
    <label className="text-[11px] font-mono uppercase tracking-spaced text-muted-foreground">{label}</label>
    <div className="mt-1.5 flex items-center rounded-lg bg-card border border-border/50 focus-within:border-primary transition-all px-3 py-2.5">
      <Icon className="w-4 h-4 text-muted-foreground shrink-0" />
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        maxLength={maxLength}
        autoComplete={autoComplete}
        required
        className="flex-1 ml-3 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground/50"
      />
      {right && <div className="ml-2 shrink-0">{right}</div>}
    </div>
  </div>
);

export default ConnectAuth;
