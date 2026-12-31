const cloud=document.documentElement.hasAttribute('data-cloud')
let rev=Number(localStorage.getItem(key+':rev')||0),busy=false,dirty=!!localStorage.getItem(key+':dirty'),conflict=false
const message=s=>$('#status').textContent=s
function save(){
 try{
  localStorage.setItem(key,JSON.stringify(data))
  if(!cloud){message('Saved ✓');return}
  localStorage.setItem(key+':dirty','1');dirty=true
  message('Saving…');sync()
 }catch{message('Storage full. Export now.')}
}
async function sync(){
 if(!cloud||busy||conflict)return
 busy=true
 const sending=dirty
 try{
  const snapshot=JSON.stringify(data)
  const res=await fetch('/api/state',sending?{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({rev,data})}:{cache:'no-store'})
  if(!res.ok&&res.status!==409)throw Error()
  const remote=await res.json()
  if(!res.ok||(!sending&&remote.rev!==rev&&dirty)){
   conflict=true;message('Another device saved changes. Export this copy first, then reload cloud data.')
   $('#resolve').hidden=false;return
  }
  if(sending){
   rev=remote.rev
   if(snapshot===JSON.stringify(data)){dirty=false;localStorage.removeItem(key+':dirty')}
  }else if(remote.rev!==rev){
   if(dialog.open||document.activeElement?.matches('textarea,input'))return
   if(!remote.data)throw Error()
   data=remote.data;rev=remote.rev;localStorage.setItem(key,JSON.stringify(data));draw()
  }
  localStorage.setItem(key+':rev',rev);message(dirty?'Saving…':'Cloud synced ✓')
  if(dirty)setTimeout(sync,100)
 }catch{message('Offline or signed out · retrying')}finally{busy=false}
}
function resolveConflict(){
 if(confirm('Replace this device’s unsynced edits with the latest cloud copy?')){
 localStorage.removeItem(key+':dirty');localStorage.removeItem(key+':rev');location.reload()
 }}
if(cloud){
 $('#mode').textContent='Private database'
 sync();setInterval(sync,12000);window.addEventListener('focus',sync);window.addEventListener('online',sync)
}
