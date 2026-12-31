// Indexed by week and existing task position. No guide data is written to user notes.
const guideCatalog={
 checklist:['Media Setup Checklist','github.com/RanielBabu/Media-Setup-Checklist'],
 camera:['ChurchCam','github.com/chintaraphaelbabu/churchcamera'],
 relay:['RelayCam','github.com/RanielBabu/relaycam'],
 checkbox:['MDN · Checkbox inputs','developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/input/checkbox'],
 access:['W3C · Accessibility checks','www.w3.org/WAI/test-evaluate/easy-checks/'],
 mobile:['Chrome · Device mode','developer.chrome.com/docs/devtools/device-mode'],
 firebase:['Firebase · Read and write data','firebase.google.com/docs/database/web/read-and-write'],
 diagram:['Mermaid · Sequence diagrams','mermaid.js.org/syntax/sequenceDiagram.html'],
 forms:['W3C · Form labels','www.w3.org/WAI/tutorials/forms/labels/'],
 css:['MDN · Flexbox','developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox'],
 filter:['MDN · Array.filter','developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter'],
 test:['Node.js · Test runner','nodejs.org/api/test.html'],
 state:['React · Choosing state structure','react.dev/learn/choosing-the-state-structure'],
 async:['MDN · Using promises','developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises'],
 offline:['Firebase · Offline behaviour','firebase.google.com/docs/database/web/offline-capabilities'],
 ts:['TypeScript · Object types','www.typescriptlang.org/docs/handbook/2/objects.html'],
 narrow:['TypeScript · Narrowing','www.typescriptlang.org/docs/handbook/2/narrowing.html'],
 zod:['Zod · Parsing data','zod.dev/basics'],
 react:['React · Controlled inputs','react.dev/reference/react-dom/components/input'],
 pw:['Playwright · Writing tests','playwright.dev/docs/writing-tests'],
 ci:['Playwright · CI','playwright.dev/docs/ci'],
 emu:['Firebase · Database emulator','firebase.google.com/docs/emulator-suite/connect_rtdb'],
 pr:['GitHub · Creating a pull request','docs.github.com/en/pull-requests/collaborating-with-pull-requests/proposing-changes-to-your-work-with-pull-requests/creating-a-pull-request'],
 cv:['MIT · Résumé checklist','capd.mit.edu/resources/resume-checklist/'],
 http:['MDN · HTTP overview','developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview'],
 loop:['Node.js · Event loop','nodejs.org/en/learn/asynchronous-work/event-loop-timers-and-nexttick'],
 obs:['ChurchCam · OBS batching PR','github.com/chintaraphaelbabu/churchcamera/pull/66'],
 webrtc:['WebRTC · Peer connections','webrtc.org/getting-started/peer-connections'],
 debug:['MIT · Debugging and profiling','missing.csail.mit.edu/2026/debugging-profiling/'],
 disks:['Linux · lsblk','man7.org/linux/man-pages/man8/lsblk.8.html'],
 draw:['diagrams.net · Diagram editor','app.diagrams.net/'],
 backup:['Restic · Backup','restic.readthedocs.io/en/stable/040_backup.html'],
 restore:['Restic · Restore','restic.readthedocs.io/en/stable/050_restore.html'],
 system:['Linux · systemctl','man7.org/linux/man-pages/man1/systemctl.1.html'],
 docker:['Docker · Compose basics','docs.docker.com/compose/gettingstarted/'],
 readme:['GitHub · README guide','docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes'],
 secret:['GitHub · Sensitive data','docs.github.com/en/code-security/getting-started/best-practices-for-preventing-data-leaks-in-your-organization'],
 mock:['Tech Interview Handbook · Coding interviews','www.techinterviewhandbook.org/coding-interview-cheatsheet/'],
 sql:['SQLite · SELECT and joins','www.sqlite.org/lang_select.html'],
 count:['SQLite · Aggregate functions','www.sqlite.org/lang_aggfunc.html'],
 db:['Firebase · Structure data','firebase.google.com/docs/database/web/structure-data'],
 jobs:['IIIT Sri City · Placement team','iiits.ac.in/contact-us/placement-team/'],
 startup:['Wellfound · Bengaluru jobs','wellfound.com/location/bangalore'],
 use:['T3 Code · Usage','t3.codes/docs/usage'],
 context:['T3 Code · Context','t3.codes/docs/composer'],
 agents:['AGENTS.md · Repository instructions','agents.md/'],
 tree:['Git · Worktrees','git-scm.com/docs/git-worktree'],
 delegate:['T3 Code · Delegation','t3.codes/docs/subagents'],
 review:['Google · Code review','google.github.io/eng-practices/review/reviewer/looking-for.html'],
 shell:['MIT · Shell scripting','missing.csail.mit.edu/2020/shell-tools/'],
 pin:['GitHub · Pin repositories','docs.github.com/en/account-and-profile/how-tos/profile-customization/pinning-items-to-your-profile'],
 map:['MDN · Map','developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Map'],
 set:['MDN · Set performance','developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Set'],
 algo:['MIT 6.006 · Algorithm lectures','ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/video_galleries/lecture-videos/'],
 bfs:['CP-Algorithms · Breadth-first search','cp-algorithms.com/graph/breadth-first-search.html'],
 dfs:['CP-Algorithms · Depth-first search','cp-algorithms.com/graph/depth-first-search.html'],
 binary:['CP-Algorithms · Binary search','cp-algorithms.com/num_methods/binary_search.html'],
 git:['Git · Viewing history','git-scm.com/book/en/v2/Git-Basics-Viewing-the-Commit-History']
}
const projectGuides=[
 ['checkbox:Read about checked versus value. Build your first version before opening the project code.','access mobile:Try Tab and Space, then repeat at 360px.','checklist firebase:Follow the change event to the write and the listener that redraws the UI.','diagram:Use three participants — user, browser and database.','checklist'],
 ['forms css','mobile access','mobile:Use Capture screenshot at the same viewport for both versions.'],
 ['filter map','test:Write one assertion per completion state.','state:Read “Avoid redundant state”.'],
 ['async firebase','emu offline:Use the emulator and two tabs with fictional tasks.','offline:Look for connection state and queued writes.','emu'],
 ['ts','zod:Parse to an unknown value, then validate its shape with safeParse.','narrow:Compare static types with runtime checks.'],
 ['react:Find the checkbox example with checked and onChange.','checklist','state'],
 ['pw:Use getByRole and assertions against visible progress.','ci emu','emu:Use a demo project ID to avoid contacting live services.'],
 ['checklist','pr','cv'],
 ['camera:Sketch first, then compare your drawing with the README.','camera http','camera:Search for tally in the relay code.'],
 ['http loop','obs','test obs:Compare the number of requests for each input size.','obs'],
 ['relay webrtc:Identify which messages go through signalling.','diagram','webrtc relay:Count peer connections as you add receivers.'],
 ['relay debug','debug','test','readme'],
 ['disks:Inspect devices and mount points. Omit identifiers from public notes.','draw','draw','backup:Compare an independent snapshot with a mirrored disk.'],
 ['system:For systemd, start with status and cat for your service.','system','docker'],
 ['backup:Use a disposable sample directory and a separate test repository.','restore:Choose a new target directory and compare the restored files.','shell','restore:Check the target before restoring.'],
 ['readme','readme diagram','secret git:Review the entire history, including files already removed.'],
 ['mock','camera obs','git:Use commit history to identify your own contribution.'],
 ['sql:Find the section on join processing.','sql count:Compare COUNT(*) with COUNT(device_id) after a LEFT JOIN.','db'],
 ['mock debug','diagram restore','mock'],
 ['jobs','jobs startup'],
 ['checklist','context','use:Note the token count before and after the task.'],
 ['use','context','use','agents'],
 ['tree delegate','delegate','review'],
 ['review','debug','review use'],
 ['shell','shell:Check the script exit code when a command fails.','ci'],
 ['','', 'access'],
 ['readme restore','readme','camera'],
 ['pin','camera git','cv mock']
]
const drillsByWeek=[
 'map','map','map','set','algo','algo','binary','algo','algo','algo','bfs','dfs','dfs','sql count','debug','bfs dfs','algo','sql count','algo','map','algo','set','algo','bfs dfs','algo','','mock',''
]
const exercises={
 2:'first-unique-character-in-a-string',3:'two-sum',5:'valid-parentheses',6:'implement-queue-using-stacks',
 7:'find-first-and-last-position-of-element-in-sorted-array',9:'binary-tree-inorder-traversal',
 11:'shortest-path-in-binary-matrix',13:'course-schedule',17:'best-time-to-buy-and-sell-stock',
 20:'valid-anagram',22:'contains-duplicate-ii',23:'merge-two-sorted-lists',25:'min-stack'
}
function guideFor(task){
 if(task.week==null)return null
 const i=task.week,j=Number(task.id.split('-')[1]),core=projectGuides[i],k=j-core.length
 const spec=k<0?core[j]:[drillsByWeek[i],['jobs','startup','','cv'][i%4],['review','debug','review','mock'][i%4]][k]
 const [keys,hint]=spec.split(':')
 const links=keys?keys.split(' ').map(key=>guideCatalog[key]):[]
 if(k===0&&exercises[i+1])links.unshift(['LeetCode · '+exercises[i+1].replaceAll('-',' '),'leetcode.com/problems/'+exercises[i+1]+'/'])
 if(!links.length)return null
 return {hint,links}
}
function guideHTML(task,compact=false){
 const guide=guideFor(task)
 if(!guide)return ''
 const body=(guide.hint?'<p>'+esc(guide.hint)+'</p>':'')+guide.links.map(([title,url])=>
 '<a href="https://'+url+'" target="_blank" rel="noopener noreferrer">'+esc(title)+'<svg aria-hidden="true" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 13L13 3M4 3H13V12"/></svg></a>').join('')
 return compact?'<details class="guide"><summary>Resources</summary>'+body+'</details>':'<div class="guide"><b>Resources</b>'+body+'</div>'
}
