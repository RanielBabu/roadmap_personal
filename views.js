const dayOf=t=>new Date(t).toLocaleDateString('sv-SE',{timeZone:'Asia/Kolkata'})
const shift=(day,n)=>new Date(Date.parse(day)+n*86400000).toISOString().slice(0,10)
const closed=()=>allTasks().filter(t=>t.done)
const minutes=v=>Math.max(0,Number(v)||0)
const duration=n=>n<60?n+'m':Math.floor(n/60)+'h '+n%60+'m'
const milestones=['Publish a mobile checklist demo','Ship a tested checklist improvement','Document camera recovery and performance','Publish a safe NAS walkthrough','Prepare a technical interview story','Evaluate parallel agent workflows','Release a portfolio update']
const themes=['Browser fundamentals','React & delivery','Networked cameras','Linux & storage','Interview rehearsal','Agent workflows','Portfolio review']
function draw(){
 $('nav').innerHTML=[5,0,1,2,3,4].map(i=>btn('<svg viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>'+pages[i],'go('+i+')',page===i?'on':'')).join('')
 const actions=[null,['Week '+(w+1)+' · '+date(w)+' ▾','picker()'],['+ Log practice','edit(0)'],['+ Add application','edit(1)'],null,['+ Add task','taskForm()']]
 $('#head').innerHTML='<h1>'+pages[page]+'</h1>'+(actions[page]?btn(...actions[page],'primary'):'')
 $('#view').innerHTML=[overview,roadmap,practice,applications,links,inbox][page]()
}
function inbox(){
 const now=india(),open=allTasks().filter(t=>!t.done&&t.due<=now).sort((a,b)=>a.due.localeCompare(b.due))
 const done=closed().filter(t=>t.completed&&dayOf(t.completed)===now).sort((a,b)=>b.completed.localeCompare(a.completed))
 const group=(title,a)=>a.length?'<section><h2>'+title+' <span class=pill>'+a.length+'</span></h2>'+a.map(taskRow).join('')+'</section>':''
 const empty=!open.length?'<section><h2>All caught up</h2>'+btn('View roadmap →','go(1)')+'</section>':''
 return '<em>'+displayDay(now)+' · IST</em>'+empty+group('Today',open.filter(t=>t.due===now))+group('Carried over',open.filter(t=>t.due<now))+group('Completed today',done)
}
function overview(){
 const done=closed(),course=done.filter(t=>t.week!=null).length,total=weeks.reduce((s,_,i)=>s+tasks(i).length,0)
 const solved=new Set(data.log.filter(l=>l.Category==='DSA'&&l.Result==='Solved').map(l=>l.Activity.trim().toLowerCase()))
 const events=done.map(t=>({date:t.completed?dayOf(t.completed):'',title:t.title,time:minutes(t.minutes),task:t}))
 data.log.forEach(l=>events.push({date:l.Date,title:l.Activity,time:l.Counted==='Already in task'?0:minutes(l.Minutes)}))
 const byDay={},sum=events.reduce((n,e)=>{byDay[e.date]=(byDay[e.date]||0)+1;return n+e.time},0)
 const days=Array.from({length:84},(_,i)=>shift(india(),i-83))
 const stats=[['Study time',duration(sum)],['DSA solved',solved.size],['Applications sent',data.apps.filter(a=>a.Stage!=='Saved').length]]
 const cells=days.map(day=>{const n=byDay[day]||0;return '<span title="'+day+' · '+n+' activities" style="background:'+['#edf1ea','#bbdc9d','#79b181','#366f55','#153e33'][Math.min(n,4)]+'"></span>'}).join('')
 const stagesChart=stages.map(s=>{const n=data.apps.filter(a=>a.Stage===s).length;return '<div class="chart"><span>'+s+'</span>'+bar(n,data.apps.length||1)+'<b>'+n+'</b></div>'}).join('')
 return `<section class=hero><em>Course progress</em><h2>${Math.round(100*course/total)}% complete</h2>${course} of ${total} assignments · ${weeks.filter((_,i)=>finished(i)).length} of 28 weeks${bar(course,total)}</section>
 <div class=grid>${stats.map(([title,value])=>'<article><small>'+title+'</small><strong>'+value+'</strong></article>').join('')}</div>
 <div class=cols><section><h2>Activity · 12 weeks</h2><small>${days.filter(d=>byDay[d]).length} active days · tasks and sessions</small><div class=heat>${cells}</div><div class=row><small>${displayDay(days[0])}</small><small>Today</small></div></section><section><h2>Application stages</h2>${stagesChart}</section></div>
 <section><details><summary>Activity history (${events.length})</summary>${events.sort((a,b)=>b.date.localeCompare(a.date)).map(e=>'<div class=list><div>'+esc(e.title)+'<br><small>'+esc(e.task?.completed?stamp(e.task.completed)+' IST':e.date||'Earlier')+(e.time?' · '+duration(e.time):'')+'</small></div>'+(e.task?btn('Details',"taskForm('"+e.task.id+"')"):'')+'</div>').join('')}</details></section>`
}
function roadmap(){
 const phase=Math.floor(w/4),selected=allTasks().filter(t=>t.week===w)
 const future=allTasks().filter(t=>t.week==null&&!t.done&&t.due>india()).sort((a,b)=>a.due.localeCompare(b.due))
 return `<section class=hero><em>${themes[phase]}</em><h2>${titles[w]}</h2>${count(w)} of ${selected.length} assignments complete${bar(count(w),selected.length)}</section>
 <div class=row>${w?btn('← Previous','go(1,w-1)'):'<span></span>'}${w<27?btn('Next →','go(1,w+1)'):''}</div>
 <section><h2>Learning plan</h2>${selected.map(t=>'<div class=list><span class=pill>'+displayDay(t.due)+'</span><div>'+(t.done?'✓ ':'')+esc(t.title)+'</div></div>').join('')}
 <div class=mini><em>Week ${4*(phase+1)} milestone</em><b>${milestones[phase]}</b></div><br>
 <label>Week notes<textarea oninput="state(w).notes=this.value;save()">${esc(state(w).notes)}</textarea></label></section>
 ${future.length?'<section><h2>Scheduled personal tasks</h2>'+future.map(t=>'<div class=list><div>'+esc(t.title)+'<br><small>'+displayDay(t.due)+'</small></div>'+btn('Edit',"taskForm('"+t.id+"')")+'</div>').join('')+'</section>':''}
 <section><details><summary>Weekday routine · 15 hours</summary>${['Monday · Fundamentals, DSA and job alerts','Tuesday · Project work and applications','Wednesday · DSA, debugging and outreach','Thursday · Testing, releases and applications','Friday · Mock interview, review and follow-ups'].map(s=>'<div class=list>'+s+'</div>').join('')}</details></section>`
}
function records(items,empty){
 return '<section>'+(items.join('')||'<small>'+empty+'</small>')+'</section>'
}
function practice(){
 const log=data.log.map((l,i)=>({l,i})).reverse()
 const problems=log.filter(({l})=>l.Category==='DSA').sort((a,b)=>(a.l.Revision||'9999').localeCompare(b.l.Revision||'9999'))
 const row=({l,i})=>'<div class=list><div><b>'+esc(l.Activity)+'</b><br><small>'+esc([l.Date,l.Difficulty,l.Topic,l.Result,l.Minutes&&l.Minutes+' min',l.Revision&&'Review '+l.Revision].filter(Boolean).join(' · '))+'</small>'+(l.Solution?'<details><summary>Solution</summary><div class=desc>'+esc(l.Solution)+'</div></details>':'')+'</div>'+btn('Edit','edit(0,'+i+')')+'</div>'
 const other=log.filter(({l})=>l.Category!=='DSA')
 return '<h2>DSA problems</h2>'+records(problems.map(row),'No problems logged.')+(other.length?'<details><summary>Other sessions ('+other.length+')</summary>'+records(other.map(row))+'</details>':'')
}
function applications(){
 const rows=data.apps.map((a,i)=>'<div class=list><span class=pill>'+esc(a.Stage)+'</span><div><b>'+esc(a.Company)+'</b><br>'+esc(a.Role)+'<br><small>'+esc([a.Location,a['Next action']].filter(Boolean).join(' · '))+'</small></div>'+btn('Edit','edit(1,'+i+')')+'</div>').reverse()
 return records(rows,'No applications yet.')+'<section><h2>Deadlines and follow-ups</h2>'+upcoming()+'</section>'
}
function links(){
 return [['Projects',resources.slice(0,3)],['Courses and documentation',[...resources.slice(3,12),...resources.slice(17).filter(([s])=>!s.startsWith("Pro Git"))]],['Internship search',resources.slice(12,17)],['Books and videos',[['Shape Up · product planning','basecamp.com/shapeup'],['Pro Git · full book','git-scm.com/book/en/v2'],['Damian Galarza · parallel coding session','www.youtube.com/watch?v=CHEq6FHEpY0']]]].map(([name,items],i)=>'<section><h2>'+name+'</h2>'+(i===2?'<p>Target 3–5 applications per week. Check eligibility, dates and stipend.</p>':'')+items.map(([s,u])=>'<a class=list target=_blank rel=noopener href="https://'+u+'">'+s+' ↗</a>').join('')+'</section>').join('')
}
