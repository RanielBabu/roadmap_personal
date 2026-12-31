# Fieldwork · Engineering roadmap

## [Open the synced dashboard ↗](https://fieldwork-study-2027-rb.cleverolm131072.chatgpt.site)

**Bookmark this link on your phone and laptop.** Sign in with the same ChatGPT account on both devices. Wait for **Cloud synced ✓** before switching devices.

The [GitHub Pages version](https://ranielbabu.github.io/roadmap_personal/) saves progress **only in the current browser**. Use it for local practice or to export earlier work.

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

1. In the browser where you used GitHub Pages, choose **Export backup**.
2. Open the [synced dashboard](https://fieldwork-study-2027-rb.cleverolm131072.chatgpt.site) and wait for the current cloud data to load.
3. Choose **Restore backup**, select the JSON file and confirm. Wait for **Cloud synced ✓**.
4. Open the synced dashboard on your other device to check the result.

Keep backups private. They can contain application details and personal notes. Never commit them to this repository.

If two devices edit an older copy at the same time, Fieldwork blocks the stale save. Export the unsynced copy, choose **Reload cloud copy**, then reapply any missing edits manually.

## Run locally

From the repository root, run the following command and open [localhost:8000](http://localhost:8000).

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

This serves the browser-only version. No build step is required.

## Architecture and deployment

- [index.html](index.html) contains the 28-week curriculum, navigation and tracking forms.
- [inbox.js](inbox.js) schedules daily tasks and handles carryover, descriptions and completion times.
- [sync.js](sync.js) manages browser storage and, in the private deployment, checks for updates every 12 seconds and on window focus.
- [backend/worker.js](backend/worker.js) and the [database migration](backend/drizzle/0000_progress.sql) document the hosted backend. A Cloudflare Worker reads and writes a versioned JSON document in D1 through `GET /api/state` and `PUT /api/state`.

GitHub Pages serves the static client. The private ChatGPT Site deploys separately and restricts access to the owner. Pushing changes here does not update the synced site. The Worker relies on that access control and should never be exposed as a public API.
