import {execFileSync} from 'node:child_process';
import {readFileSync,writeFileSync,mkdirSync,readdirSync,rmSync} from 'node:fs';
import {build} from 'esbuild';
rmSync('dist',{recursive:true,force:true});
execFileSync(process.execPath,['node_modules/vite/bin/vite.js','build'],{stdio:'inherit'});
const assets={};
function walk(dir,prefix=''){for(const f of readdirSync(dir,{withFileTypes:true})){const path=`${dir}/${f.name}`,url=`${prefix}/${f.name}`;if(f.isDirectory())walk(path,url);else assets[url]={body:readFileSync(path,'utf8'),type:f.name.endsWith('.js')?'text/javascript; charset=utf-8':f.name.endsWith('.css')?'text/css; charset=utf-8':'text/html; charset=utf-8'};}}
walk('dist/client');mkdirSync('work',{recursive:true});writeFileSync('work/assets.json',JSON.stringify(assets));
await build({entryPoints:['server/worker.js'],bundle:true,format:'esm',platform:'browser',target:'es2022',outfile:'dist/server/index.js'});
mkdirSync('dist/.openai',{recursive:true});writeFileSync('dist/.openai/hosting.json',readFileSync('.openai/hosting.json'));
