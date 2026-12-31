import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
const types={'desktop.css':'text/css','guides.js':'text/javascript','phone.css':'text/css','views.js':'text/javascript','index.html':'text/html','setup.sql':'text/plain','sync.js':'text/javascript','sdk.js':'text/javascript','inbox.js':'text/javascript','accounts.js':'text/javascript'}
createServer(async(req,res)=>{
 const name=new URL(req.url,'http://localhost').pathname.slice(1)||'index.html'
 res.setHeader('Cache-Control','no-store')
 if(!Object.hasOwn(types,name))return res.writeHead(404).end()
 let text=await readFile(name,'utf8')
 if(name==='index.html'){
  const url=process.env.SUPABASE_URL,pub=process.env.SUPABASE_PUBLISHABLE_KEY
  if(!/^http:\/\/127\.0\.0\.1:\d+$/.test(url)||!/^sb_publishable_[\w-]+$/.test(pub))return res.writeHead(503).end('Configure the local URL and publishable key first.')
  text=text.replace('<script src="sdk.js">','<script>window.fieldworkLocal='+JSON.stringify({url,pub})+'</script><script src="sdk.js">')
 }
 res.writeHead(200,{'Content-Type':types[name]+'; charset=utf-8'}).end(text)
}).listen(3000,'127.0.0.1')
