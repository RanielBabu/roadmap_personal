# roadmap_personal-

# Fieldwork
A 28-week engineering study dashboard for January through July 2027. No build step or remote data service required.

Use the week selector to move between weekly checklists. Log practice time in minutes and update applications through Edit. The overview counts a week after all tasks are checked. Future and overdue follow-ups appear in date order.

Progress uses localStorage. Use Export backup before changing device, browser, file path or site address. Restore replaces existing local data. Keep backup files private. GitHub Pages sites under the same hostname share browser storage. Do not enter confidential information or credentials.

For local use open index.html or serve this folder with python3 -m http.server 8000 --bind 127.0.0.1 and open http://localhost:8000.

To publish manually, upload index.html to the root of a public repository and select Settings > Pages > Deploy from a branch > main > / (root) > Save. Never upload a progress backup.

## Daily inbox and private sync
[Launch private Fieldwork](https://fieldwork-study-2027-rb.cleverolm131072.chatgpt.site) on every device using the same ChatGPT account. The GitHub Pages copy is local only. To migrate, export once on the original device and restore in the private site. Restoring replaces the cloud copy. Wait for Cloud synced before switching devices.

The hosted version is a separate owner-only deployment with a D1 database and revision checks. The server relies on the private hosting access gate. Do not deploy it publicly. The backend folder is a source snapshot, not a live Pages API. Changes to this repository alone do not update the private deployment.

Daily tasks use India time. Marking done records a timestamp. Editing a task lets you record minutes and notes. Reopening clears the current completion timestamp. Overview hours come from practice sessions only.
