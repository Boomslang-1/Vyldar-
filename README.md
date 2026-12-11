# VYLDAR
1. Create a Supabase project, run `supabase/schema.sql`, add a public storage bucket `products`.
2. Admin lives at /admin (set ADMIN_* vars). Copy `.env.example` to `.env.local` and fill it in (secret keys stay server-side).
3. `npm i && npm run dev`. Deploy on Vercel with the same env vars.
Note: brand colours given were #0A5C36 (twice) and #4A1C17; I used green + maroon-brown.
4. In Paystack Dashboard > Settings > API Keys & Webhooks, set Webhook URL to https://YOUR-DOMAIN/api/paystack/webhook
5. Email: create a Resend account, verify your sending domain, set RESEND_API_KEY and EMAIL_FROM. Without a key, emails are skipped.
6. Run supabase/schema.sql again for the new login_attempts table if your project already existed. Test plan: TESTING.md
