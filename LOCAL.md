# Fieldwork local development

Use Node 22+, npm and Docker Desktop with enough free storage for the Supabase images. Run commands from the folder containing package.json. This checkout uses the local CLI. No cloud credentials are needed for offline policy tests.

1. Run `npm ci` and `npm test`. The tests use embedded PostgreSQL with stand-ins for the managed auth and storage schemas.
2. Run `npx supabase login` and complete the browser prompt. Run `npx supabase link --project-ref vmpxlwwcuiwhvwropric` on the same computer. Do not paste credentials in chat.
3. Check Table Editor in the hosted project. If it has user tables, stop before applying the draft schema. Baseline only after separate approval because db pull records migration history. Preserve the draft separately while generating the remote schema.
4. For a fresh project, run `npx supabase start`, then `npx supabase db schema declarative sync -f fieldwork --apply`. This targets local Docker only. Review the generated migration for the storage policies, Realtime publication and authenticated grants. Do not push it until reviewed.
5. Run `npm run local:env` once. It writes the public URL and key from CLI status without overwriting an existing .env.local. Then run `npm run dev` and open http://127.0.0.1:3000/#setup. Use Create local test account with a test email and unique password. Sign into a second browser with that account. Mark a task complete, verify it appears, then upload a test PNG in Private evidence. Test another user cannot see it.
6. The development server requires the local configuration. Avoid generic static file servers here. They can expose dotenv files.

## GitHub sign-in

Email login works independently. Create a separate local OAuth app at https://github.com/settings/applications/new with homepage http://127.0.0.1:3000/ and callback http://127.0.0.1:54321/auth/v1/callback. Copy .env.example to .env only if missing. Fill in the two GitHub values privately in .env. Enable auth.external.github.enabled in supabase/config.jsonc locally and restart the local stack. For production, use a separate OAuth app with callback https://vmpxlwwcuiwhvwropric.supabase.co/auth/v1/callback. Review hosted Site URL and signup restrictions before applying configuration.

## Release boundary

The hosted project has not been inspected with admin access. Never infer an empty database from a publishable-key response. If confirmed empty, the proposed anonymous test requires separate approval. Only synthetic sample data belongs there. Never allow anonymous reads on fieldwork_progress or evidence. Do not publish .env files, user exports or database credentials. No Edge Functions are required.
