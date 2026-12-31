const india=()=>new Date().toLocaleDateString('sv-SE',{timeZone:'Asia/Kolkata'})
const stamp=t=>new Date(t).toLocaleString('en-IN',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Kolkata'})
const displayDay=s=>new Date(s+'T12:00Z').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',timeZone:'UTC'})
function due(i,j){
 const n=tasks(i).length-3
 const day=j<n?Math.floor(j*4/n):[0,1,4][j-n]
 return new Date(Date.UTC(2027,0,4+i*7+day)).toISOString().slice(0,10)
}
function allTasks(){
 return weeks.flatMap((_,i)=>tasks(i).map((title,j)=>{
 const id=i+'-'+j
 return {...data.details?.[id],id,title,due:due(i,j),done:!!state(i).done[j],week:i}
 })).concat(Object.entries(data.extra||{}).map(([id,t])=>({...t,id})))
}
function findTask(id){return allTasks().find(t=>t.id===id)}
function writeTask(t){
 const {id,done,week,title,due, ...rest}=t
 if(week==null)(data.extra??={})[id]={...rest,title,due,done}
 else {state(week).done[Number(id.split('-')[1])]=done;(data.details??={})[id]=rest}
 save(); draw()
}
function toggleTask(id){
 const t=findTask(id)
 t.done=!t.done
 t.completed=t.done?new Date().toISOString():null
 writeTask(t)
}
function taskRow(t){
 const id=t.id
 return `<div class="taskrow"><input aria-label="${t.done?'Reopen':'Complete'} task" type=checkbox ${t.done?'checked':''} onchange="toggleTask('${id}')"><button class="tasktext" onclick="taskForm('${id}')"><span style="${t.done?'text-decoration:line-through':''}">${esc(t.title)}</span>
 ${t.description?'<div class="desc">'+esc(t.description)+'</div>':''}
 <small>${t.week==null?'Personal':'W'+(t.week+1)+' · '+titles[t.week]} · ${t.done?(t.completed?'Finished '+stamp(t.completed)+' IST':'Previously completed'):'Due '+displayDay(t.due)}${t.minutes?' · '+esc(t.minutes)+' min':''}</small></button><button aria-label="Edit task" onclick="taskForm('${id}')">Edit</button></div>`
}
function taskForm(id){
 const t=id?findTask(id):{title:'',due:india(),done:false}
 dialog.innerHTML=`<form class=stack><div class=row><h2>${id?'Task details':'New task'}</h2><button type=button onclick="modal.close()">Cancel</button></div>
 <label>Task<textarea name=title required ${t.week!=null?'readonly':''}>${esc(t.title)}</textarea></label>
 <label>Due date<input required name=due type=date value="${esc(t.due)}" ${t.week!=null?'readonly':''}></label>
 <label>Description or completion notes<textarea name=description placeholder="What did you work on?">${esc(t.description)}</textarea></label>
 <label>Time spent in minutes (optional)<input type=number min=1 name=minutes value="${esc(t.minutes)}"></label>
 <label class=check><input type=checkbox name=done ${t.done?'checked':''}>Completed</label>
 ${t.completed?'<small>Completed '+stamp(t.completed)+' IST</small>':''}
 <div class=row><button class=primary>Save task</button>${id&&t.week==null?'<button type=button class=danger id=remove>Delete</button>':''}</div></form>`
 dialog.querySelector('form').onsubmit=e=>{
 e.preventDefault()
 const f=Object.fromEntries(new FormData(e.target))
 if(!f.title.trim())return
 const done=!!f.done
 dialog.close()
 writeTask({...t,...f,id:id||crypto.randomUUID(),done,completed:done?(t.done?t.completed:new Date().toISOString()):null})
 }
 if($('#remove'))$('#remove').onclick=()=>{if(confirm('Delete task?')){delete data.extra[id];dialog.close();save();draw()}}
 dialog.showModal();dialog.scrollTop=0
}
function inbox(){
 const now=india(),all=allTasks().sort((a,b)=>a.due.localeCompare(b.due))
 const open=all.filter(t=>!t.done),today=open.filter(t=>t.due===now),late=open.filter(t=>t.due<now),next=open.filter(t=>t.due>now)
 const done=all.filter(t=>t.done).sort((a,b)=>(b.completed||'').localeCompare(a.completed||''))
 const rows=a=>a.map(taskRow).join('')
 const group=(name,a)=>`<section><div class=row><h2>${name}</h2><span class=pill>${a.length}</span></div>${rows(a)||'<small>Nothing pending here.</small>'}</section>`
 return `<section class=hero><em>${displayDay(now)} · India time</em><h2>${today.length} new today · ${late.length} carried over</h2><p>Unfinished work stays here until you check it off.</p>${btn('+ Add task','taskForm()','lime')}</section>
 ${group('Today',today)}${late.length?group('Carried over',late):''}
 <section><details><summary>Upcoming · ${next.length}${next.length?' · Next '+displayDay(next[0].due):''}</summary>${rows(next)}</details>
 <details><summary>Completed · ${done.length}</summary>${rows(done)}</details></section>`
}
let lastDay=india()
setInterval(()=>{if(lastDay!==india()&&!dialog.open){lastDay=india();if(page===5)draw()}},15000)
