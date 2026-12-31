// Local progress stays separate from each authenticated account.
const configKey=key+':supabase'
function message(s){
 const el=$('#status')
 el.classList.toggle('quiet',/^(Saved locally|Cloud synced|Saving|Connected)/.test(s))
 el.textContent=s.startsWith('Connected')?'Connected':s
}
let db,uid,revision=0,dirty=false,busy=false,conflict=false
function client(url,publishable){
 if(url!==project.url||publishable!==project.pub)throw Error('Unexpected Supabase configuration.')
 if(!localDev&&(!/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(url)||!/^sb_publishable_[A-Za-z0-9_-]+$/.test(publishable)))throw Error('Use your Supabase project URL and sb_publishable_ key.')
 return FieldworkSDK.createClient(url,publishable,{auth:{storage:sessionStorage,storageKey:'fieldwork-'+new URL(url).hostname,detectSessionInUrl:true,flowType:'pkce'}})
}
async function setupDB(){
 if(uid){
  if(dirty||busy)return alert('Finish syncing or export a backup before signing out.')
  await db.auth.signOut({scope:'local'})
  sessionStorage.removeItem(configKey)
  location.reload();return
 }
 const config=project
 dialog.innerHTML=`<form class=stack id=account><div class=row><h2>Sign in</h2><button type=button onclick="modal.close()">Cancel</button></div>
 <small>${localDev?'Local Docker project':'Fieldwork · Supabase'}</small>
 <button type=button onclick="githubLogin()">Continue with GitHub</button><small>Requires GitHub OAuth.</small>
 <label>Email<input type=email name=email required autocomplete=username></label>
 <label>Password<input type=password name=password required autocomplete=current-password></label>
 <small>Local progress stays separate. Restoring a backup replaces cloud data.</small>
 <div role=alert id=error></div><button class=primary>Sign in and sync</button>${localDev?'<button value="signup">Create local test account</button>':''}</form>`
 $('#account').onsubmit=async e=>{
  e.preventDefault()
  const form=e.target,f=Object.fromEntries(new FormData(form))
  const {url,pub}=config
  const button=form.querySelector('.primary')
  button.disabled=true
  try{
   const c=client(url,pub)
   const {data:auth,error}=await c.auth[e.submitter?.value==='signup'?'signUp':'signInWithPassword']({email:f.email.trim(),password:f.password})
   if(error)throw error
   if(!auth.session)throw Error('Confirm your email before signing in.')
   const row=await read(c,auth.user.id)
   if(!dialog.open||!form.isConnected)return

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
 $('#evidence').hidden=false
 watchProgress()
 message(row?'Cloud synced ✓':'Connected · ready for first task')
 draw()
}
async function startDB(){
 const config=project
 if(config.url&&sessionStorage.getItem(configKey)===config.url){
  try{
   const c=client(config.url,config.pub)
   await c.auth.getSession()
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
