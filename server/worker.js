import {handleApi} from './learning.js';
import assets from '../work/assets.json';
export default {async fetch(request){const url=new URL(request.url);if(url.pathname.startsWith('/api/'))return handleApi(request);const asset=assets[url.pathname==='/'?'/index.html':url.pathname];if(!asset)return new Response('Síða fannst ekki',{status:404});return new Response(request.method==='HEAD'?null:asset.body,{headers:{'Content-Type':asset.type,'X-Content-Type-Options':'nosniff'}});}};
