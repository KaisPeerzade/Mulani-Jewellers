# Mulani Jewellers Catalogue

Production-ready React catalogue for a jewellery shop. It is not an e-commerce application.

## Local setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local`.
3. Add the Supabase project URL and anon key.
4. Add the WhatsApp number in international format (for example `919876543210`) and optional Instagram URL.
5. Run `npm run dev`.

Without Supabase variables, the app displays clearly labelled demo data. The admin route is disabled until Supabase is configured.

## Supabase setup

1. Create a Supabase project.
2. Run `supabase/migrations/202612210001_initial_schema.sql` in the SQL editor.
3. Optionally run `supabase/seed.sql` for demo records.
4. In Authentication > Users, create the owner account. Public registration is not available in the app.
5. Insert the owner UUID into `public.administrators` using the Supabase SQL editor:
   `insert into public.administrators (user_id) values ('OWNER_UUID');`
6. Configure the environment variables in Vercel.

The migration creates public catalogue reads, administrator-only writes, secure storage policies, database validation and indexes. The `administrators` table is intentionally not writable through the public API.

## Build and deployment

- `npm run build` validates TypeScript and creates the production bundle.
- `npm run lint` runs lint checks.
- Deploy the repository to Vercel.
- Set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_SITE_URL`, `VITE_WHATSAPP_NUMBER`, and `VITE_INSTAGRAM_URL` in Vercel.
- `vercel.json` provides SPA route rewrites.

The demo images use Unsplash placeholders and must not be presented as real inventory.
