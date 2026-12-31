# Fieldwork database and releases

GitHub Pages serves the static app. The native Supabase GitHub integration watches main from the repository root. Database migrations and Pages builds have separate deployment checks.

## What the first release does

[Initial migration](migrations/20261231085056_fieldwork.sql) creates one fieldwork_progress row per user when the app first saves. The primary key owner_id references auth.users. The JSON body holds tasks, completion records, practice and applications. Updates require the last known revision. Row Level Security restricts reads and writes to the signed-in owner. Anonymous access is revoked.

The migration adds the table to the Realtime publication and scopes evidence file operations to the authenticated user's folder. The client uses UUID-prefixed filenames. File content is separate from JSON backups. Production bucket provisioning and GitHub OAuth are separate from migration execution. [Phone setup](../SETUP.md) covers account creation and verification.

## Release checklist

1. Edit [schema sources](schemas/fieldwork.sql) and generate a new forward migration locally. Never rewrite an applied migration. The root setup.sql is a legacy standalone script. Do not run it against production.
2. Run npm test, review SQL and check that the migration preserves existing data. Review [local settings](config.jsonc) separately. There is no production remotes entry, so do not assume local auth, bucket or redirect settings are applied to production.
3. Obtain approval before merging to main. Check both Supabase and [Pages](https://github.com/RanielBabu/roadmap_personal/actions) on the new commit. Avoid applying the same release manually while the native integration is running.
4. Verify the signed-out client cannot read private data. Test the same account in two browsers and a separate account for isolation. A successful build alone cannot confirm user sign-in, file uploads or live delivery.

Keep provider secrets outside Git. The browser receives only the project URL and publishable key. See [local development](../LOCAL.md) for OAuth callback URLs.
