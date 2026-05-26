## Goal
Reset the password for `dahliarianna@gmail.com` quickly, without depending on the Cloud → Users UI (which doesn't expose a reset action in your view).

## Approach
Re-create the same one-shot pattern used previously:

1. **Add a secret** `ADMIN_TEMP_PASSWORD` — you enter the new password in the secure form (never typed in chat).
2. **Deploy a temporary edge function** `admin-reset-password` that:
   - Reads `ADMIN_TEMP_PASSWORD` and a hardcoded target email (`dahliarianna@gmail.com`).
   - Uses the service role key to call `auth.admin.updateUserById(...)` and set the new password.
   - Refuses to run if the secret is missing.
3. **Invoke it once** via `curl_edge_functions` and confirm success.
4. **Delete the function** immediately after so it can't be reused.
5. Tell you to delete the `ADMIN_TEMP_PASSWORD` secret in Project Settings → Secrets.

## Result
You sign in at `/connect/admin/login` with `dahliarianna@gmail.com` and the password you just set. Total time ~1 minute after you enter the secret.

## Notes
- No schema changes, no UI changes.
- Function is auth-less but gated by the secret existing — safe for a one-shot reset, removed right after.
- If you'd prefer a permanent "Send recovery email" button in the admin portal instead, say so and I'll plan that as a follow-up.