const dayOf=t=>new Date(t).toLocaleDateString('sv-SE',{timeZone:'Asia/Kolkata'})
const shift=(day,n)=>new Date(Date.parse(day)+n*86400000).toISOString().slice(0,10)
const closed=()=>allTasks().filter(t=>t.done)
const minutes=v=>Math.max(0,Number(v)||0)
const duration=n=>n<60?n+'m':Math.floor(n/60)+'h '+n%60+'m'
const milestones=['Publish a mobile checklist demo','Ship a tested checklist improvement','Document camera recovery and performance','Publish a safe NAS walkthrough','Prepare a technical interview story','Evaluate parallel agent workflows','Release a portfolio update']
const themes=['Browser fundamentals','React & delivery','Networked cameras','Linux & storage','Interview rehearsal','Agent workflows','Portfolio review']
const shortNames=['Stats','Plan','Practice','Jobs','Library','Inbox']
function draw(){
 document.querySelector('main').dataset.view=['stats','plan','practice','jobs','library','inbox'][page]
 $('nav').innerHTML=[5,0,1,2,3,4].map(i=>btn('<svg viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg><span class=fullLabel>'+pages[i]+'</span><span class=phoneLabel>'+shortNames[i]+'</span>' ,'go('+i+')',page===i?'on':'')).join('')
 $('nav .on').setAttribute('aria-current','page')
 const actions=[null,['+ Add task','taskForm(null,planDate())'],['+ Log practice','edit(0)'],['+ Add application','edit(1)'],null,['+ Add task','taskForm()']]
 $('#head').innerHTML='<h1><span class=fullLabel>'+pages[page]+'</span><span class=phoneLabel>'+shortNames[page]+'</span></h1>'+(actions[page]?btn(...actions[page],'primary'):'')
 $('#view').innerHTML=[overview,roadmap,practice,applications,links,inbox][page]()
}
function inbox(){
 const now=india(),open=allTasks().filter(t=>!t.done&&t.due<=now).sort((a,b)=>a.due.localeCompare(b.due))
 const done=closed().filter(t=>t.completed&&dayOf(t.completed)===now).sort((a,b)=>b.completed.localeCompare(a.completed))
 const group=(title,a)=>a.length?'<section class="tasks '+(title==='Carried over'?'late':'')+'"><h2>'+title+' <span class=pill>'+a.length+'</span></h2>'+a.map(taskRow).join('')+'</section>':''
 const next=allTasks().filter(t=>!t.done&&t.due>now).sort((a,b)=>a.due.localeCompare(b.due))[0]
 const empty=!open.length&&next?'<section><em>Up next · '+displayDay(next.due)+'</em><h2 style="margin-top:8px">'+esc(next.week==null?next.title:titles[next.week])+'</h2>'+btn('View plan →',"singleDate('"+next.due+"')")+'</section>':!open.length&&!done.length?'<section>All caught up</section>':''
 return dayBand(now,open.length,done.length)+'<em>'+displayDay(now)+' · IST</em>'+empty+group('Today',open.filter(t=>t.due===now))+group('Carried over',open.filter(t=>t.due<now))+group('Completed today',done)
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
 const stagesChart=stages.filter(s=>data.apps.some(a=>a.Stage===s)).map(s=>{const n=data.apps.filter(a=>a.Stage===s).length;return '<div class="chart"><span>'+s+'</span>'+bar(n,data.apps.length||1)+'<b>'+n+'</b></div>'}).join('')
 return `<section class=hero><em>Course progress</em><h2>${Math.round(100*course/total)}% complete</h2>${course} of ${total} assignments · ${weeks.filter((_,i)=>finished(i)).length} of 28 weeks${bar(course,total)}</section>
 <div class=grid>${stats.map(([title,value])=>'<article><small>'+title+'</small><strong>'+value+'</strong></article>').join('')}</div>
 <div class=cols><section><h2>Activity · 12 weeks</h2><small>${days.filter(d=>byDay[d]).length} active day${days.filter(d=>byDay[d]).length===1?'':'s'} · tasks and sessions</small><div class=heat>${cells}</div><div class=row><small>${displayDay(days[0])}</small><small>Today</small></div></section>${stagesChart?'<section><h2>Application stages</h2>'+stagesChart+'</section>':''}</div>
 <section><details><summary>Activity history (${events.length})</summary>${events.sort((a,b)=>b.date.localeCompare(a.date)).map(e=>'<div class=list><div>'+esc(e.title)+'<br><small>'+esc(e.task?.completed?stamp(e.task.completed)+' IST':e.date||'Earlier')+(e.time?' · '+duration(e.time):'')+'</small></div>'+(e.task?btn('Details',"taskForm('"+e.task.id+"')"):'')+'</div>').join('')}</details></section>`
}
let monthView=true
function adjacentMonth(day,step){
 const d=new Date(day+'T12:00Z'),n=d.getUTCDate()
 d.setUTCDate(1)
 d.setUTCMonth(d.getUTCMonth()+step)
 const last=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+1,0)).getUTCDate()
 d.setUTCDate(Math.min(n,last))
 return d.toISOString().slice(0,10)
}
function monthCalendar(day,all){
 const start=day.slice(0,7)+'-01'
 const first=shift(start,-((new Date(start).getUTCDay()+6)%7))
 const end=adjacentMonth(start,1)
 const size=7*Math.ceil((Date.parse(end)-Date.parse(first))/604800000)
 const today=india()
 return '<div class=monthgrid>'+['Mo','Tu','We','Th','Fr','Sa','Su'].map(x=>'<small>'+x+'</small>').join('')+
 Array.from({length:size},(_,j)=>{
  const d=shift(first,j),items=all.filter(t=>t.due===d),done=items.length&&items.every(t=>t.done)
  return `<button class="${d.slice(0,7)===day.slice(0,7)?'':'outside'} ${d===day?'chosen':''}" aria-pressed="${d===day}" ${d===today?'aria-current="date"':''} aria-label="${displayDay(d)}, ${items.length} tasks" onclick="singleDate('${d}')"><b>${Number(d.slice(-2))}</b><span>${done?'✓':items.length?'•':''}</span></button>`
 }).join('')+'</div>'
}
const firstDay='2027-01-04'
let selectedDate=null,showWeek=false
const weekIndex=day=>Math.floor((Date.parse(day)-Date.parse(firstDay))/604800000)
function openDate(day){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(day)||day<'1900-01-01'||day>'9999-12-24')return
 selectedDate=day
 go(1)
}
function singleDate(day){
 showWeek=false
 openDate(day)
}
function agendaGroup(day,items,all){
 const completed=items.filter(t=>t.done).length
 const next=all.find(t=>!t.done&&t.due>day)
 const heading=new Date(day+'T12:00Z').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short',timeZone:'UTC'})
 const empty=showWeek?'':`<section><h2>No tasks scheduled</h2>${next?btn('Next task · '+displayDay(next.due),"singleDate('"+next.due+"')"):''}</section>`
 if(!items.length&&showWeek)return ''
 return `<div class="agenda stack">
 <div class=row><h2>${heading}</h2>${items.length?'<span class=pill>'+completed+' / '+items.length+' done</span>':''}</div>
 ${items.length?'<section class=assignments>'+items.map(t=>`<div class=assignment>
 <button class=inspect onclick="taskForm('${t.id}')">
 <span class="mark ${t.done?'finished':''}">${t.done?'✓':''}</span>
 <span>${t.week==null?'<em>Personal</em><br>':''}${esc(t.title)}</span><span aria-hidden=true>›</span></button>
 ${guideHTML(t,true)}</div>`).join('')+'</section>':empty}</div>`
}
function planDate(){return $('.jump input')?.value||india()}
function roadmap(){
 const today=india(),all=allTasks().sort((a,b)=>a.due.localeCompare(b.due))
 const day=selectedDate||(today<firstDay?all.find(t=>!t.done&&t.due>=today)?.due:today)||today
 const index=weekIndex(day),inCourse=index>=0&&index<weeks.length
 const monday=shift(firstDay,index*7)
 const days=Array.from({length:7},(_,i)=>shift(monday,i))
 const on=d=>all.filter(t=>t.due===d)
 const month=new Date(day+'T12:00Z').toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:'UTC'})
 const strip=days.map((d,j)=>{
  const list=on(d),done=list.length&&list.every(t=>t.done)
  return `<button class="${d===day?'chosen':''}" aria-pressed="${d===day}" aria-label="${displayDay(d)}, ${list.length} tasks" ${d===today?'aria-current="date"':''} onclick="singleDate('${d}')"><small>${['Mo','Tu','We','Th','Fr','Sa','Su'][j]}</small><b>${Number(d.slice(-2))}</b><span>${done?'✓':list.length?'•':''}</span></button>`
 }).join('')
 const phase=Math.floor(index/4)
 const groups=(showWeek?days:[day]).map(d=>agendaGroup(d,on(d),all)).join('')
 return `<section class=calendar>
 <div class=row><label class=jump>${month} ▾<input aria-label="Jump to date" type=date value="${day}" min="1900-01-01" max="9999-12-24" onchange="singleDate(this.value)"></label>
 <div class=arrows><button aria-label="Previous ${monthView?'month':'week'}" onclick="openDate('${monthView?adjacentMonth(day,-1):shift(day,-7)}')">‹</button><button onclick="singleDate(india())">Today</button><button aria-label="Next ${monthView?'month':'week'}" onclick="openDate('${monthView?adjacentMonth(day,1):shift(day,7)}')">›</button></div></div>
 ${monthView?monthCalendar(day,all):'<div class=days>'+strip+'</div>'}
 <button class=fold onclick="monthView=!monthView;draw()" aria-expanded="${monthView}">${monthView?'Collapse calendar':'Show month'}</button></section>
 <div class=daypane><div class="row scope"><div>${inCourse?'<em>Week '+(index+1)+' · '+themes[phase]+'</em><h2>'+titles[index]+'</h2>':'<em>Personal plan · IST</em>'}</div>
 <button onclick="showWeek=!showWeek;draw()">${showWeek?'Day view':'Full week'}</button></div>
 ${groups||'<section>No tasks this week.</section>'}</div>
 ${inCourse?`<section class=weeknotes><details><summary>Week ${index+1} · ${count(index)}/${tasks(index).length} done · Notes</summary>
 ${bar(count(index),tasks(index).length)}<div class=mini><em>Week ${4*(phase+1)} milestone</em><b>${milestones[phase]}</b></div>
 <label>Week notes<textarea oninput="state(${index}).notes=this.value;save()">${esc(state(index).notes)}</textarea></label></details></section>`:''}
 <details><summary>Course schedule · 28 weeks</summary>${weeks.map((_,i)=>`<button class=courseweek onclick="openDate('${shift(firstDay,i*7)}')"><small>${date(i)}</small>${titles[i]}<span>${count(i)}/${tasks(i).length}</span></button>`).join('')}</details>
 <details><summary>Weekday routine · 15 hours</summary>${['Monday · Fundamentals, DSA and job alerts','Tuesday · Project work and applications','Wednesday · DSA, debugging and outreach','Thursday · Testing, releases and applications','Friday · Mock interview, review and follow-ups'].map(s=>'<div class=list>'+s+'</div>').join('')}</details>`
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
 return [['Projects',resources.slice(0,3)],['Courses and documentation',[...resources.slice(3,12),...resources.slice(17).filter(([s])=>!s.startsWith("Pro Git"))]],['Internship search',resources.slice(12,17)],['Books and videos',[['Shape Up · product planning','basecamp.com/shapeup'],['Pro Git · full book','git-scm.com/book/en/v2'],['Damian Galarza · parallel coding session','www.youtube.com/watch?v=CHEq6FHEpY0']]]].map(([name,items],i)=>'<section class=resources><h2>'+name+'</h2>'+(i===2?'<p>Target 3–5 applications per week. Check eligibility, dates and stipend.</p>':'')+items.map(([s,u])=>'<a class=list target=_blank rel=noopener href="https://'+u+'">'+resourceLabel(s)+'</a>').join('')+'</section>').join('')
}

function dayBand(day,open,done){
 const date=new Date(day+'T12:00Z').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'short',timeZone:'UTC'})
 const total=done+open
 const trees=Array.from({length:31},(_,i)=>{
  const x=166+i*6,y=104-Math.max(0,x-224)*0.21+5*Math.sin(x/28)
  const scale=(7+(i*13)%19+Math.max(x-274,0)*.28)/32
  return `<use href="#fir" transform="translate(${x} ${y}) scale(${scale})"/>`
 }).join('')
 return `<div class="dayband phone">
 <svg viewBox="0 0 340 110" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
 <defs>
 <linearGradient id="sky"><stop stop-color="#143f37"/><stop offset=".52" stop-color="#215646"/><stop offset="1" stop-color="#669883"/></linearGradient>
 <linearGradient id="mist"><stop stop-color="#143f37"/><stop offset=".39" stop-color="#143f37"/><stop offset=".73" stop-color="#143f37" stop-opacity="0"/></linearGradient>
 <path id="fir" d="M0 -32L-5 -18L-2 -20L-8 -9L-4 -11L-10 0H10L4 -11L8 -9L2 -20L5 -18Z"/>
 </defs>
 <path fill="url(#sky)" d="M0 0H340V110H0z"/>
 <circle cx="272" cy="43" r="31" fill="#e8fbbb" opacity=".16"/><circle cx="272" cy="43" r="24" fill="#f6f6b6"/>
 <path fill="#94baa0" d="M160 85L223 40L239 52L252 48L270 59L309 32L334 43L340 39V110H160Z"/>
 <path fill="#6a9e80" d="M150 53L188 41L219 55L235 54L281 74L340 45V110H150Z"/>
 <path fill="#437760" d="M143 77Q196 49 245 78L305 58L340 55V110H140Z"/>
 <path fill="#204f42" d="M145 75Q200 72 238 91L340 66V110H140Z"/>
 <g fill="#103b34">${trees}<path d="M141 100Q217 102 340 74V110H141Z"/></g>
 <path stroke="#e8fada" stroke-linecap="round" fill="none" d="M214 26q4 0 6 3q1-4 6-5M229 17q3 0 4 2q1-3 4-3"/>
 <path fill="url(#mist)" d="M0 0H340V110H0z"/>
 </svg>
 <em>${date}</em><h2>${total?done+' of '+total+' done':'No tasks due'}</h2>
 ${total?'<div class=track>'+Array.from({length:Math.min(total,12)},(_,i)=>'<b class="'+(i<Math.round(done/total*Math.min(total,12))?'lit':'')+'"></b>').join('')+'</div>':''}
 </div>`
}

function resourceLabel(s){
 const [title,...extra]=s.split(/\s+(?:·|\/)\s+/)
 return '<b>'+esc(title)+'</b> <small>'+esc(extra.join(' · '))+'</small>'
}
