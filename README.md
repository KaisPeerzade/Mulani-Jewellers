# Mulani Jewellers Catalogue

Premium, mobile-first jewellery catalogue for Mulani Jewellers. This is a catalogue and WhatsApp enquiry website, not an online shop.

## Important behaviour

- Product prices are never displayed publicly or stored in the database.
- Customers use the product-specific WhatsApp button to ask for a price.
- The configured WhatsApp number is `917972278152`.
- Demo products are sample content only.

## Local setup

1. Run `npm install`.
2. Copy `.env.example` to `.env.local`.
3. Add the Supabase project URL and anon key.
4. Keep `VITE_WHATSAPP_NUMBER=917972278152` unless the business number changes.
5. Run `npm run dev`.

Without Supabase variables, the website displays clearly labelled demo content. The administrator dashboard is unavailable until Supabase is configured.

## Supabase setup

1. Create a Supabase project.
2. Run `supabase/migrations/202612210001_initial_schema.sql` in the SQL editor.
3. Optionally run `supabase/seed.sql` for demo records.
4. Create the owner account in Authentication > Users.
5. Add the owner UUID to `public.administrators` with:
   `insert into public.administrators (user_id) values ('OWNER_UUID');`
6. Configure the environment variables in Vercel.

The migration creates public catalogue reads, administrator-only writes, secure storage policies, database validation, image ordering and indexes.

## Website settings

The `/admin` dashboard includes a Website settings form for:

- Business name
- Business description
- Shop address
- WhatsApp number
- Instagram URL
- Logo URL

The supplied logo is available at `/mulani-logo.png`.

## Build and deployment

- `npm run build` creates the production bundle.
- `npm run lint` checks the source.
- Deploy to Vercel.
- Set `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_SITE_URL`, `VITE_WHATSAPP_NUMBER` and `VITE_INSTAGRAM_URL`.
- `vercel.json` provides SPA route rewrites.
- Replace the example Vercel domain in `public/sitemap.xml` and `public/robots.txt` with the final production domain.

Never commit `.env.local` or Supabase service-role keys.
