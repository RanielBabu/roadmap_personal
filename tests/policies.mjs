import {PGlite} from '@electric-sql/pglite'
import fs from 'node:fs'
import assert from 'node:assert/strict'
const pg=new PGlite()
const a='11111111-1111-1111-1111-111111111111',b=a.replaceAll('1','2')
await pg.exec(`create schema auth;create role anon;create role authenticated;create table auth.users(id uuid primary key);insert into auth.users values ('${a}'),('${b}');create function auth.uid() returns uuid language sql as $$ select current_setting('app.uid')::uuid $$;`)
await pg.exec(`create schema storage;
create table storage.objects(bucket_id text,name text);
alter table storage.objects enable row level security;
grant usage on schema storage to authenticated;
grant select,insert,delete on storage.objects to authenticated;
create function storage.foldername(text) returns text[] language sql as $$ select string_to_array($1,'/') $$;
create publication supabase_realtime;`)
await pg.exec(fs.readFileSync('supabase/schemas/fieldwork.sql','utf8'))
await pg.exec(`set role authenticated; set app.uid='${a}'; insert into fieldwork_progress values ('${a}',1,'{}');`)
assert.equal((await pg.query('update fieldwork_progress set rev=2 where rev=1 returning rev')).rows.length,1)
assert.equal((await pg.query('update fieldwork_progress set rev=2 where rev=1 returning rev')).rows.length,0)
await pg.exec(`insert into storage.objects values ('evidence','${a}/test.pdf');set app.uid='${b}';`)
assert.equal((await pg.query('select * from fieldwork_progress')).rows.length,0)
assert.equal((await pg.query('update fieldwork_progress set rev=4 returning rev')).rows.length,0)
await assert.rejects(pg.exec(`insert into fieldwork_progress values ('${a}',1,'{}')`),/row-level security/)
await pg.exec('set role anon')
await assert.rejects(pg.exec('select * from fieldwork_progress'),/permission denied/)
console.log('PASS migration, owner writes, stale revision, cross-user isolation, anonymous denial')

await pg.exec(`set role authenticated;set app.uid='${b}';`)
assert.equal((await pg.query('select * from storage.objects')).rows.length,0)
await assert.rejects(pg.exec(`insert into storage.objects values ('evidence','${a}/fake')`),/row-level security/)
await pg.exec(`set app.uid='${a}';`)
assert.equal((await pg.query('select * from storage.objects')).rows.length,1)
console.log('PASS evidence privacy')
await pg.close()
