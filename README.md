# Fieldwork · Engineering roadmap

## [Open Fieldwork on GitHub Pages](https://ranielbabu.github.io/roadmap_personal/)

**[Sign in to sync progress](https://ranielbabu.github.io/roadmap_personal/#setup)** · [Phone setup and troubleshooting](SETUP.md) · [Database and deployment](supabase/README.md) · [Local development](LOCAL.md)

Fieldwork is a daily planner for a 28-week engineering course and Bengaluru internship search. Use the GitHub Pages link on every device. The production Supabase project is already configured. No terminal, project key or SQL is needed to sign in.

### First visit on a phone

1. If you have existing progress, export it from the browser or [original private dashboard](https://fieldwork-study-2027-rb.cleverolm131072.chatgpt.site) where you entered it.
2. Tap **Connect Supabase** and enter your Fieldwork app email and password. [Create an app user](SETUP.md) first if you only have a Supabase dashboard account.
3. Check for **Supabase · this tab**. Sign in again in a new tab or on another device. Signed-out edits stay in that browser and never upload automatically.
4. Complete a task and wait for **Cloud synced ✓**. Check it on another device with the same account.

**Deployment check:** GitHub Pages and the Supabase migration passed on [1714751](https://github.com/RanielBabu/roadmap_personal/commit/1714751). Anonymous reads were denied as intended. Email login is enabled. GitHub OAuth was disabled at verification. Private uploads require the evidence bucket. See [setup](SETUP.md) for both.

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

Follow [LOCAL.md](LOCAL.md) for Docker, CLI configuration and the local server.

## Implementation

- [index.html](index.html) holds the curriculum, navigation and tracking forms. [inbox.js](inbox.js) schedules tasks and records completion.
- [sync.js](sync.js) uses Supabase Auth and Postgres through the bundled Supabase JS SDK 2.121.0. [accounts.js](accounts.js) subscribes to Realtime changes. As a fallback the client checks every 15 seconds in visible tabs and on focus. Writes match the saved revision to avoid overwriting newer edits.
- The original ChatGPT Site runs a separate Cloudflare Worker and D1 database. The backend directory is a snapshot of that private deployment. Keep its access gate in place.
