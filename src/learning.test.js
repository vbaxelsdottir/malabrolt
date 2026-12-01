import test from 'node:test';
import assert from 'node:assert/strict';
import {normalizeTokens,sentenceFor,handleApi} from '../server/learning.js';
import {questions} from './questions.js';
test('completed sentence is used, never wrong options or the question prompt',()=>{
 assert.equal(sentenceFor(questions.find(q=>q.id==='g1')),'Ég hlakka til helgarinnar.');
 assert.equal(sentenceFor(questions.find(q=>q.id==='g2')),'Jakkinn hangir á snaganum.');
});
test('actual nested API structure and expanded tag are normalized',()=>{
 const rows=normalizeTokens({results:{paragraphs:[{sentences:[[{word:'Ég',lemma:'ég','expanded tag':{'orðflokkur':'fornafn'}}]]}]}});
 assert.equal(rows[0].features['orðflokkur'],'fornafn');assert.throws(()=>normalizeTokens({bad:true}));
});
test('unknown question is rejected without making an external request',async()=>{
 assert.equal((await handleApi(new Request('http://local/api/learn?id=../../bad'))).status,400);
});
test('upstream outage returns honest partial status instead of fabricated data',async()=>{
 const original=globalThis.fetch;globalThis.fetch=async()=>{throw new Error('offline')};
 try{const r=await handleApi(new Request('http://local/api/learn?id=g10'));const data=await r.json();assert.deepEqual(data.status,{analysis:'unavailable',inflection:'unavailable'});assert.equal(data.entry,null);assert.deepEqual(data.tokens,[]);}finally{globalThis.fetch=original;}
});
