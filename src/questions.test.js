import test from 'node:test';
import assert from 'node:assert/strict';
import {questions,makeRound} from './questions.js';
test('questions have unique IDs and one indexed answer',()=>{
 assert.equal(new Set(questions.map(q=>q.id)).size,questions.length);
 for(const q of questions){assert.ok(q.answer>=0&&q.answer<q.options.length);assert.equal(new Set(q.options).size,q.options.length);assert.ok(q.explanation.length>10);}
});
test('each mode yields ten distinct questions without mutating the bank',()=>{
 const original=JSON.stringify(questions);
 for(const category of ['mixed','spelling','grammar']){
 const round=makeRound(category,()=>0.4);assert.equal(round.length,10);assert.equal(new Set(round.map(q=>q.id)).size,10);
 if(category!=='mixed')assert.ok(round.every(q=>q.category===category));
 }
 assert.equal(JSON.stringify(questions),original);
});

import {getGameState} from './hangman.js';
test('hangman distinguishes accents, ignores spaces and ends after six misses',()=>{
 assert.equal(getGameState('á á', ['a']).won,false);
 assert.equal(getGameState('á á', ['á']).won,true);
 assert.equal(getGameState('á', ['b','d','e','f','g']).lost,false);
 assert.equal(getGameState('á', ['b','d','e','f','g','h']).lost,true);
});
