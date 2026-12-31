# Fieldwork on your phone

## Sign in with email

Use an existing Fieldwork app account if you have one. Your Supabase dashboard login manages infrastructure. It does not automatically create an app account.

1. As project owner, open [Authentication → Users](https://supabase.com/dashboard/project/vmpxlwwcuiwhvwropric/auth/users). Check whether your email is listed before creating a user.
2. If needed, choose **Add user → Create new user**, enter your own email and a unique app password, and auto-confirm only your own verified address. Do not use the database password. For personal use, review whether new signups should be disabled.
3. Open [Fieldwork sign-in](https://ranielbabu.github.io/roadmap_personal/#setup). Tap **Sign in and sync**. A blank account starts with the default plan. Use the backup procedure below for existing work.
4. Add a test task, check it off and wait for **Cloud synced ✓**. On a second device, sign in to the same account and check **Inbox → Completed** for its timestamp. Reopen or delete your test task afterwards.

## Move progress once

Export from the original browser or [private site](https://fieldwork-study-2027-rb.cleverolm131072.chatgpt.site). Sign in on GitHub Pages and export the destination too if it already contains work. Tap **Restore backup**, choose the source JSON and confirm. Restore replaces the destination. It does not merge histories or copy evidence files. Keep backups private.

## Troubleshooting

- **Local only** means this tab is signed out. Sign in before editing synced work.
- **Sync failed** means changes may exist only in memory. Keep the tab open, check connectivity and export before reloading.
- **Newer cloud copy** means another session saved first. Export your pending edits, reload the cloud copy and reapply missing edits manually.
- **Permission denied** while signed out is expected. Never grant anonymous access to the progress table.
- **GitHub login** requires separate OAuth setup. Connecting the Git repository only enables deployment. Use email until the provider is configured.
- **Bucket not found** means the owner should check [Storage](https://supabase.com/dashboard/project/vmpxlwwcuiwhvwropric/storage/buckets). The required bucket is named `evidence`, private, 10 MiB per file, PNG/JPEG/WebP/PDF only. The migration adds access policies, not the bucket itself. Never make it public to fix an upload error.

[Back to the dashboard](https://ranielbabu.github.io/roadmap_personal/)
