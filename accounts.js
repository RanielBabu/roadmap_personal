// Only the publishable key is suitable for a public, static client.
const project=window.fieldworkLocal || {
 url:'https://vmpxlwwcuiwhvwropric.supabase.co',
 pub:'sb_publishable_9yAIK3X2lnxKi1p2cvCE_A_gge3zyrC'
}
const localDev=!!window.fieldworkLocal
async function githubLogin(){
 const c=client(project.url,project.pub)
 sessionStorage.setItem(configKey,project.url)
 const {error}=await c.auth.signInWithOAuth({provider:'github',options:{redirectTo:location.origin+location.pathname}})
 if(error)$('#error').textContent=error.message
}
function watchProgress(){
 db.channel('fieldwork-'+uid).on('postgres_changes',{
  event:'*',schema:'public',table:'fieldwork_progress',filter:'owner_id=eq.'+uid
 },()=>{if(!busy&&!dirty)sync()}).subscribe()
}
async function files(){
 if(!uid)return setupDB()
 dialog.innerHTML=`<div class=stack><div class=row><h2>Private evidence</h2><button onclick="modal.close()">Close</button></div>
 <p>Upload a screenshot or certificate. PNG, JPEG, WebP or PDF up to 10 MiB. Files stay in this account and are separate from JSON backups.</p>
 <input aria-label="Choose evidence" id=upload type=file accept="image/png,image/jpeg,image/webp,application/pdf">
 <div role=status id=fileStatus></div><div class=stack id=objects></div></div>`
 dialog.showModal()
 const status=$('#fileStatus'),list=$('#objects'),input=$('#upload')
 const bucket=db.storage.from('evidence')
 async function refresh(){
  const {data:items,error}=await bucket.list(uid,{limit:100,sortBy:{column:'created_at',order:'desc'}})
  if(error){status.textContent=error.message;return}
  list.replaceChildren()
  for(const item of items){
   const row=document.createElement('div'),title=document.createElement('div')
   row.className='list';title.textContent=item.name.slice(37);row.append(title)
   const path=uid+'/'+item.name
   for(const action of ['Download','Remove']){
    const button=document.createElement('button')
    button.textContent=action
    button.onclick=async()=>{
     if(action==='Remove'){
      if(!confirm('Delete this file from Supabase?'))return
      const {error}=await bucket.remove([path])
      if(error)status.textContent=error.message
      else await refresh()
     }else{
      const {data:blob,error}=await bucket.download(path)
      if(error){status.textContent=error.message;return}
      const link=document.createElement('a')
      link.href=URL.createObjectURL(blob);link.download=title.textContent;link.click()
      setTimeout(()=>URL.revokeObjectURL(link.href),5000)
     }
    }
    row.append(button)
   }
   list.append(row)
  }
  status.textContent=items.length?'Most recent files (up to 100)':'No uploads yet.'
 }
 input.onchange=async()=>{
  const f=input.files[0];if(!f)return
  if(f.size>10485760||!['image/png','image/jpeg','image/webp','application/pdf'].includes(f.type)){
   status.textContent='Choose a supported file up to 10 MiB.';return
  }
  input.disabled=true;status.textContent='Uploading…'
  const path=uid+'/'+crypto.randomUUID()+'-'+f.name.replace(/[^a-zA-Z0-9._-]/g,'_').slice(-120)
  const {error}=await bucket.upload(path,f)
  input.disabled=false;input.value=''
  if(error)status.textContent=error.message
  else await refresh()
 }
 await refresh()
}
