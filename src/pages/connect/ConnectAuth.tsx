import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/ConnectAuth";
import { toast } from "sonner";

const schema = z.object({
  email: z.string().email().max(255),
  password: z.string().min(8).max(72),
  role: z.enum(["brand", "influencer"]),
});

const ConnectAuth = () => {
  const [params] = useSearchParams();
  const initialRole = (params.get("role") === "influencer" ? "influencer" : "brand") as "brand" | "influencer";
  const [mode, setMode] = useState<"signin" | "signup">(params.get("mode") === "signin" ? "signin" : "signup");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<"brand" | "influencer">(initialRole);
  const [busy, setBusy] = useState(false);
  const nav = useNavigate();
  const { refreshRole } = useAuth();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (mode === "signup") {
        const parsed = schema.safeParse({ email, password, role });
        if (!parsed.success) {
          toast.error(parsed.error.issues[0].message);
          return;
        }
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { role }, emailRedirectTo: `${window.location.origin}/connect` },
        });
        if (error) throw error;
        if (!data.session) {
          toast.success("Check your email to confirm your account");
          return;
        }
        // brief wait for handle_new_user trigger to populate user_roles
        await new Promise((r) => setTimeout(r, 250));
        await refreshRole(data.user!.id);
        toast.success("Account created");
        nav("/connect/route");
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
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
    <div className="min-h-screen grid place-items-center bg-background text-foreground px-6">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-2 mb-8 justify-center">
          <span className="w-2.5 h-2.5 rounded-full bg-primary" />
          <span className="font-display text-2xl lowercase">revenhaus connect</span>
        </div>
        <div className="border border-foreground/10 rounded-2xl p-8">
          <div className="flex gap-2 mb-6 text-sm">
            <button
              onClick={() => setMode("signup")}
              className={`flex-1 py-2 rounded-md lowercase ${mode === "signup" ? "bg-foreground text-background" : "text-foreground/60"}`}
            >sign up</button>
            <button
              onClick={() => setMode("signin")}
              className={`flex-1 py-2 rounded-md lowercase ${mode === "signin" ? "bg-foreground text-background" : "text-foreground/60"}`}
            >sign in</button>
          </div>

          <form onSubmit={submit} className="flex flex-col gap-4">
            {mode === "signup" && (
              <div>
                <label className="text-xs lowercase text-foreground/60">I am a</label>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {(["brand", "influencer"] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRole(r)}
                      className={`py-3 rounded-md border text-sm lowercase ${
                        role === r ? "border-primary bg-primary/10 text-foreground" : "border-foreground/15 text-foreground/60"
                      }`}
                    >{r === "brand" ? "brand / business" : "influencer"}</button>
                  ))}
                </div>
              </div>
            )}
            <div>
              <label className="text-xs lowercase text-foreground/60">email</label>
              <input
                value={email} onChange={(e) => setEmail(e.target.value)}
                type="email" required maxLength={255}
                className="w-full mt-1 px-3 py-2 rounded-md bg-background border border-foreground/15 outline-none focus:border-primary"
              />
            </div>
            <div>
              <label className="text-xs lowercase text-foreground/60">password</label>
              <input
                value={password} onChange={(e) => setPassword(e.target.value)}
                type="password" required minLength={8} maxLength={72}
                className="w-full mt-1 px-3 py-2 rounded-md bg-background border border-foreground/15 outline-none focus:border-primary"
              />
            </div>
            <button
              type="submit" disabled={busy}
              className="mt-2 bg-foreground text-background py-3 rounded-md lowercase disabled:opacity-50"
            >{busy ? "…" : mode === "signup" ? "create account" : "sign in"}</button>
          </form>
        </div>
        <button onClick={() => nav("/")} className="block mx-auto mt-6 text-xs text-foreground/50 lowercase hover:text-foreground">← back to revenhaus.co</button>
      </div>
    </div>
  );
};

export default ConnectAuth;
