1. `npm install`, then `npm run dev`. Admin page: `/admin`.
2. Create a project at supabase.com.
3. Run `supabase.sql` in the SQL Editor.
4. Sign in at `/admin` with `admin` / `ChangeMe123!` and change the password at once.
5. Create `.env` with `VITE_SUPABASE_URL=...` and `VITE_SUPABASE_ANON_KEY=...` (project API settings). Add the same two on your host.
6. The shop starts with sample prices; edit them in `/admin`.
7. If refreshing `/shop` gives a 404 online, set your host to serve `index.html` for all paths.
8. Send one test partner form, then click the activation link FormSubmit emails to satelitefarms@gmail.com.
