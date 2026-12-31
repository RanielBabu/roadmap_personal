# Fieldwork · Engineering roadmap

## [Open Fieldwork on GitHub Pages](https://ranielbabu.github.io/roadmap_personal/)

[Connect Supabase](https://ranielbabu.github.io/roadmap_personal/#setup) for cross-device sync. Until you sign in, edits stay in this browser. The [original private site](https://fieldwork-study-2027-rb.cleverolm131072.chatgpt.site) uses a separate database.

### First-time setup

1. [Create a Supabase project](https://supabase.com/dashboard/new). Pick a free organization, choose a nearby region and save your generated database password in a password manager.
2. Open **SQL Editor → New query** and run [setup.sql](setup.sql). It creates one versioned JSON record per account with row-level security.
3. Under **Authentication → Users → Add user**, create an email and password user. Auto-confirm your own email. Disable new signups for personal use.
4. Open **Connect Supabase** in Fieldwork. Paste your project URL and publishable key from the project's Connect panel or API Keys settings. Use the app user email and password. Never use the database password, secret key or service role key.
5. Repeat step 4 on each device. The public connection settings stay in this browser. Sign-in lasts for the tab session. Wait for **Cloud synced** before switching devices. If sync fails, keep the tab open or export a backup.

## Daily routine

Fieldwork turns a 28-week engineering plan into a daily inbox. The plan runs from 4 January to 16 July 2027 and uses India Standard Time (IST).

1. Open **Inbox** to see today's tasks and unfinished work from earlier days. Expand **Upcoming** to plan ahead.
2. Use **Add task** for new work. Choose a due date and add an optional description.
3. Check a task to record its completion time. Use **Edit** to add notes or minutes spent. Reopening a task clears its completion timestamp.
4. Log study sessions in **Practice**. The **Overview** hours total comes from these sessions. Minutes entered on individual tasks stay with those tasks.

## Track the semester

| View | What to use it for |
| --- | --- |
| Overview | Review completed weeks, study hours, applications and upcoming follow-ups. |
| Weekly plan | Switch weeks, check off assignments and save evidence such as commits or demos. |
| Practice | Record DSA problems, project sessions, mock interviews and AI experiments. |
| Applications | Track roles, eligibility, deadlines, interview stages and next actions. |
| Resources | Find project repositories, technical references and internship portals. |

The projects progress from mobile UI and testing with **Media Setup Checklist** to networking with **ChurchCam** and **RelayCam**, then Linux, storage and recovery with a **home NAS**.

## Move existing progress to the synced dashboard

> [!WARNING]
> **Restore backup replaces the destination's progress.** It does not merge two histories. Export any progress you want to keep from the destination first.

1. Export from the original private site or the local Pages copy where you recorded progress.
2. Sign in to Supabase on GitHub Pages. Choose **Restore backup** once, select the JSON file and confirm replacement.
3. Wait for **Cloud synced**. Sign in on another device and check your progress there.

Keep backups private. They can contain application details and personal notes. Never commit them to this repository.

If two devices edit an older copy at the same time, Fieldwork blocks the stale save. Export the unsynced copy, choose **Reload cloud copy**, then reapply any missing edits manually.

## Run locally

From the repository root, run the following command and open [localhost:8000](http://localhost:8000).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

This serves the same client as Pages. It starts in local mode.

## Implementation

- [index.html](index.html) holds the curriculum, navigation and tracking forms. [inbox.js](inbox.js) schedules tasks and records completion.
- [sync.js](sync.js) uses Supabase Auth and Postgres through the bundled Supabase JS SDK 2.121.0. It checks for updates every 15 seconds in visible tabs and on focus. Writes match the saved revision to avoid overwriting newer edits.
- The original ChatGPT Site runs a separate Cloudflare Worker and D1 database. The backend directory is a snapshot of that private deployment. Keep its access gate in place.
