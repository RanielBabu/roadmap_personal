// Local progress stays separate from each authenticated account.
const configKey=key+':supabase'
const message=s=>$('#status').textContent=s
let db,uid,revision=0,dirty=false,busy=false,conflict=false
function client(url,publishable){
 if(!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(url)||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(publishable))throw Error('Use your Supabase project URL and sb_publishable_ key.')
 return FieldworkSDK.createClient(url,publishable,{auth:{storage:sessionStorage,storageKey:'fieldwork-'+new URL(url).hostname,detectSessionInUrl:false}})
}
async function setupDB(){
 if(uid){
  if(dirty||busy)return alert('Finish syncing or export a backup before signing out.')
  await db.auth.signOut({scope:'local'})
  sessionStorage.removeItem(configKey)
  location.reload();return
 }
 const config=JSON.parse(localStorage.getItem(configKey)||'{}')
 dialog.innerHTML=`<form class=stack id=account><div class=row><h2>Connect Supabase</h2><button type=button onclick="modal.close()">Cancel</button></div>
 <details ${config.url?'':'open'}><summary>First-time setup</summary>
 <p>1. <a href="https://supabase.com/dashboard/new" target=_blank rel=noopener>Create a free project</a> named fieldwork. Save the database password privately.</p>
 <p>2. In SQL Editor, open a new query, paste <a href="./setup.sql" target=_blank>setup.sql</a> and run it.</p><button type=button id=copySQL>Copy setup SQL</button>
 <p>3. In Authentication → Users → Add user → Create new user, enter your email and a separate app password. Select Auto Confirm User. Disable public signups in Auth settings for a personal project.</p>
 <p>4. Use Connect for the project URL and Settings → API Keys for the publishable key. Never enter a secret key or database password here.</p></details>
 <label>Project URL<input name=url type=url required value="${esc(config.url)}" placeholder="https://PROJECT.supabase.co"></label>
 <label>Publishable key<input name=pub required value="${esc(config.pub)}" placeholder="sb_publishable_…"></label>
 <label>App email<input type=email name=email required autocomplete=username></label>
 <label>App password<input type=password name=password required autocomplete=current-password></label>
 <small>Local progress stays separate. Use Export backup before connecting and Restore backup after signing in to migrate. Restore replaces cloud data.</small>
 <div role=alert id=error></div><button class=primary>Sign in and sync</button></form>`
 $('#copySQL').onclick=async()=>{
  try{const r=await fetch('./setup.sql');if(!r.ok)throw Error();await navigator.clipboard.writeText(await r.text());$('#copySQL').textContent='SQL copied ✓'}
  catch{$('#error').textContent='Open setup.sql and copy the contents manually.'}
 }
 $('#account').onsubmit=async e=>{
  e.preventDefault()
  const form=e.target,f=Object.fromEntries(new FormData(form))
  const url=f.url.trim().replace(/\/$/,''),pub=f.pub.trim()
  const button=form.querySelector('.primary')
  button.disabled=true
  try{
   const c=client(url,pub)
   const {data:auth,error}=await c.auth.signInWithPassword({email:f.email.trim(),password:f.password})
   if(error)throw error
   const row=await read(c,auth.user.id)
   if(!dialog.open||!form.isConnected)return
   localStorage.setItem(configKey,JSON.stringify({url,pub}))
   sessionStorage.setItem(configKey,url)
   form.reset();dialog.close();dialog.innerHTML=''
   activate(c,auth.user.id,row)
  }catch(err){form.querySelector('#error').textContent=err.message;button.disabled=false}
 }
 dialog.showModal()
}
async function read(c,id){
 const {data:row,error}=await c.from('fieldwork_progress').select('rev,body').eq('owner_id',id).maybeSingle()
 if(error)throw Error('Cannot read progress. Check the project and run setup.sql. '+error.message)
 return row
}
function activate(c,id,row){
 db=c;uid=id;revision=row?.rev||0
 data=row?.body||{weeks:{},apps:[],log:[]}
 $('#mode').textContent='Supabase · this tab'
 $('#connect').textContent='Sign out'
 message(row?'Cloud synced ✓':'Connected · ready for first task')
 draw()
}
async function startDB(){
 const config=JSON.parse(localStorage.getItem(configKey)||'{}')
 if(config.url&&sessionStorage.getItem(configKey)===config.url){
  try{
   const c=client(config.url,config.pub)
   const {data:{user}}=await c.auth.getUser()
   if(user)return activate(c,user.id,await read(c,user.id))
  }catch{}
  message('Could not reconnect. Local mode.')
 }
 draw()
 if(location.hash==='#setup')setupDB()
}
function save(){
 if(!uid){
  try{localStorage.setItem(key,JSON.stringify(data));message('Saved locally ✓')}catch{message('Storage full. Export now.')}
  return
 }
 dirty=true
 if(!conflict)message('Saving…')
 sync()
}
async function sync(){
 if(!uid||busy||conflict)return
 busy=true
 try{
  if(dirty){
   const body=structuredClone(data)
   const table=db.from('fieldwork_progress')
   const query=revision?table.update({body,rev:revision+1}).eq('owner_id',uid).eq('rev',revision):table.insert({owner_id:uid,body,rev:1})
   const {data:updated,error}=await query.select('rev').maybeSingle()
   if(error&&error.code!=='23505')throw error
   if(!updated){conflict=true;$('#resolve').hidden=false;message('Newer cloud copy. Export your edits before reloading.');return}
   revision=updated.rev
   dirty=JSON.stringify(body)!==JSON.stringify(data)
  }else{
   const row=await read(db,uid)
   if(!dirty&&row&&row.rev!==revision&&!dialog.open&&!document.activeElement?.matches('input,textarea')){
    data=row.body;revision=row.rev;draw()
   }
  }
  message(dirty?'Saving…':'Cloud synced ✓')
  if(dirty)setTimeout(sync,150)
 }catch{message('Sync failed · keep this tab open or export. Retrying…')}
 finally{busy=false}
}
function resolveConflict(){
 if(confirm('Discard unsynced changes and load Supabase?')){dirty=false;location.reload()}
}
window.addEventListener('beforeunload',e=>{if(dirty){e.preventDefault();e.returnValue=''}})
setInterval(()=>{if(!document.hidden)sync()},15000)
window.addEventListener('focus',sync)
window.addEventListener('online',sync)
