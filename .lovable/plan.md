The backend checks show two concrete issues:

1. **No signup trigger exists right now**
   - `information_schema.triggers` returns no trigger on `auth.users`.
   - So `public.handle_new_user()` exists, but nothing calls it when a user signs up.
   - This directly explains why brand/influencer signups are not creating rows in `user_roles`.

2. **Auth emails are not going through the branded email hook**
   - The custom domain is verified and ready.
   - But recent auth emails are not showing in the app’s email queue/logs, which means the auth email hook is not currently being used for signup confirmation.
   - That is why you are still seeing the default Supabase sender/template.

## Plan

1. **Repair the user role creation trigger**
   - Recreate `public.handle_new_user()` so it safely reads `raw_user_meta_data.role`.
   - Attach `on_auth_user_created` as an `AFTER INSERT` trigger on `auth.users`.
   - Keep roles restricted to `brand` and `influencer` for public signup, so users cannot self-register as `admin`.
   - Add lightweight database logging inside the trigger so future failures are visible instead of silent.

2. **Backfill missing roles for already-created users**
   - Insert missing `user_roles` rows for existing auth users whose metadata contains `role = brand` or `role = influencer`.
   - Keep your existing admin role intact.
   - If a user has no role metadata, do not guess their role automatically.

3. **Reconnect branded auth emails**
   - Re-scaffold or repair the auth email hook configuration using the verified project email domain.
   - Redeploy `auth-email-hook`.
   - Confirm the hook starts writing auth email events into `email_send_log`.

4. **Check for project/backend mismatch**
   - The app code/config currently shows signs of mismatched backend identifiers and nonstandard auth environment variable names.
   - I’ll verify the app is talking to the same active backend where `user_roles` exists.
   - If needed, I’ll restore the frontend Supabase client configuration to the standard Lovable Cloud variables instead of the old/custom `VITE_APP_*` variables.

5. **Validate with a real test path**
   - After changes, test that a new influencer/brand signup creates a matching `user_roles` row.
   - Check that confirmation emails are routed through the branded email system, not the default sender.

## Technical notes

- Roles stay in `user_roles`, not profiles or user metadata, which keeps admin access protected.
- Public signup remains limited to `brand` and `influencer`.
- Admin assignment remains manual/admin-only.