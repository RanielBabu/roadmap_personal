import {execFileSync} from 'node:child_process'
import {writeFileSync} from 'node:fs'
const result=execFileSync('npx',['supabase','status','-o','json'],{encoding:'utf8',shell:process.platform==='win32'})
const settings=JSON.parse(result)
const url=settings.API_URL
const key=settings.PUBLISHABLE_KEY
if(!/^http:\/\/127\.0\.0\.1:\d+$/.test(url)||!/^sb_publishable_[\w-]+$/.test(key))throw Error('Expected the local Supabase URL and publishable key. Check CLI status.')
writeFileSync('.env.local','SUPABASE_URL='+url+'\nSUPABASE_PUBLISHABLE_KEY='+key+'\n',{flag:'wx',mode:0o600})
console.log('Created .env.local with local public settings only.')
