import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";

type State = "loading" | "ready" | "already" | "invalid" | "submitting" | "success" | "error";

const Unsubscribe = () => {
  const [params] = useSearchParams();
  const token = params.get("token");
  const [state, setState] = useState<State>("loading");
  const [errorMsg, setErrorMsg] = useState<string>("");

  useEffect(() => {
    const validate = async () => {
      if (!token) {
        setState("invalid");
        return;
      }
      try {
        const url = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/handle-email-unsubscribe?token=${encodeURIComponent(token)}`;
        const res = await fetch(url, {
          headers: { apikey: import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY },
        });
        const data = await res.json();
        if (!res.ok) {
          setState("invalid");
          return;
        }
        if (data.valid === true) setState("ready");
        else if (data.reason === "already_unsubscribed") setState("already");
        else setState("invalid");
      } catch {
        setState("invalid");
      }
    };
    validate();
  }, [token]);

  const onConfirm = async () => {
    if (!token) return;
    setState("submitting");
    const { data, error } = await supabase.functions.invoke("handle-email-unsubscribe", {
      body: { token },
    });
    if (error) {
      setErrorMsg(error.message);
      setState("error");
      return;
    }
    if (data?.success || data?.reason === "already_unsubscribed") setState("success");
    else setState("error");
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="font-mono-display text-xs lowercase tracking-spaced text-foreground/60">
          [ email preferences ]
        </div>
        <h1 className="font-display text-5xl lowercase text-foreground">unsubscribe</h1>

        {state === "loading" && <p className="text-foreground/60 lowercase">checking your link...</p>}

        {state === "ready" && (
          <>
            <p className="text-foreground/70 lowercase">
              click below to stop receiving emails from revenhaus.
            </p>
            <button
              onClick={onConfirm}
              className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-full lowercase hover:bg-foreground hover:text-background transition-colors"
            >
              confirm unsubscribe
            </button>
          </>
        )}

        {state === "submitting" && <p className="text-foreground/60 lowercase">processing...</p>}

        {state === "success" && (
          <p className="text-foreground lowercase">you've been unsubscribed. sorry to see you go.</p>
        )}

        {state === "already" && (
          <p className="text-foreground/70 lowercase">this email is already unsubscribed.</p>
        )}

        {state === "invalid" && (
          <p className="text-foreground/70 lowercase">this unsubscribe link is invalid or expired.</p>
        )}

        {state === "error" && (
          <p className="text-destructive lowercase">{errorMsg || "something went wrong. please try again."}</p>
        )}

        <div className="pt-6">
          <Link to="/" className="font-mono-display text-xs lowercase tracking-spaced text-foreground/50 hover:text-foreground">
            ← back to home
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Unsubscribe;
