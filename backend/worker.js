export default {
 async fetch(request,env){
 const url=new URL(request.url)
 if(url.pathname!='/api/state')return new Response(html,{headers:{'Content-Type':'text/html;charset=utf-8','Cache-Control':'no-store'}})
 const json=(v,status=200)=>Response.json(v,{status,headers:{'Cache-Control':'no-store'}})
 if(request.method==='GET'){
 const row=await env.DB.prepare('SELECT rev,body FROM progress WHERE id=1').first()
 return json(row?{rev:row.rev,data:JSON.parse(row.body)}:{rev:0})
 }
 if(request.method!=='PUT'||request.headers.get('Origin')!==url.origin||request.headers.get('Content-Type')!=='application/json')return json({},403)
 const {rev,data}=await request.json()
 if(!Number.isSafeInteger(rev)||!data?.weeks||!Array.isArray(data.log)||!Array.isArray(data.apps))return json({},400)
 const body=JSON.stringify(data)
 if(new TextEncoder().encode(body).length>1800000)return json({},413)
 const q=rev===0?env.DB.prepare('INSERT INTO progress(id,rev,body) VALUES (1,1,?) ON CONFLICT DO NOTHING').bind(body):env.DB.prepare('UPDATE progress SET body=?, rev=rev+1 WHERE id=1 AND rev=?').bind(body,rev)
 const r=await q.run()
 return r.meta.changes?json({rev:rev+1}):json({},409)
 }
}
