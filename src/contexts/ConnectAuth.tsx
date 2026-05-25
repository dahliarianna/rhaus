import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Session, User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

export type AppRole = "brand" | "influencer" | "admin";

interface Ctx {
  user: User | null;
  session: Session | null;
  role: AppRole | null;
  loading: boolean;
  signOut: () => Promise<void>;
  refreshRole: (uid?: string) => Promise<void>;
}

const AuthCtx = createContext<Ctx>({} as Ctx);
export const useAuth = () => useContext(AuthCtx);

export const ConnectAuthProvider = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<AppRole | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchRole = async (uid: string) => {
    const { data } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", uid)
      .order("role", { ascending: true });
    // priority: admin > brand > influencer
    const roles = (data ?? []).map((r: any) => r.role as AppRole);
    if (roles.includes("admin")) return setRole("admin");
    if (roles.includes("brand")) return setRole("brand");
    if (roles.includes("influencer")) return setRole("influencer");
    setRole(null);
  };

  useEffect(() => {
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
      setUser(s?.user ?? null);
      if (s?.user) setTimeout(() => fetchRole(s.user.id), 0);
      else setRole(null);
    });
    supabase.auth.getSession().then(({ data: { session: s } }) => {
      setSession(s);
      setUser(s?.user ?? null);
      if (s?.user) fetchRole(s.user.id).finally(() => setLoading(false));
      else setLoading(false);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  return (
    <AuthCtx.Provider
      value={{
        user,
        session,
        role,
        loading,
        signOut: async () => {
          await supabase.auth.signOut();
        },
        refreshRole: async (uid?: string) => {
          const id = uid ?? user?.id;
          if (id) await fetchRole(id);
        },
      }}
    >
      {children}
    </AuthCtx.Provider>
  );
};
