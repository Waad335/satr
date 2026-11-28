# Supabase

M1 only scaffolds this folder. Schema and RLS policies arrive with M8 (accounts) and M10 (reports).

- `migrations/` — SQL migrations, applied in order. Every new table ships with RLS enabled and policies in the same migration.
- No service-role key is ever used in browser code.
