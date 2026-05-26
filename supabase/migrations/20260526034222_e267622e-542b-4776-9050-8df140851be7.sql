
-- Move citext to extensions schema
CREATE SCHEMA IF NOT EXISTS extensions;
ALTER EXTENSION citext SET SCHEMA extensions;

-- Revoke client access to security-definer helpers (called only via edge function with service role)
REVOKE EXECUTE ON FUNCTION public.username_available(text) FROM anon, authenticated, PUBLIC;
REVOKE EXECUTE ON FUNCTION public.email_for_username(text) FROM anon, authenticated, PUBLIC;
