import {mkdir, readFile, writeFile} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {questions} from '../src/questions.js';
import {learn} from '../server/learning.js';

await mkdir('public/data', {recursive:true});
for (const question of questions) {
  const path = `public/data/${question.id}.json`;
  const data = await learn(question.id);
  if (data.status.analysis === 'ok' && data.status.inflection === 'ok') {
    await writeFile(path, JSON.stringify({...data, snapshot:true}, null, 2) + '\n');
    console.log(`Fetched ${question.id}`);
  } else {
    // Keep the original timestamp: an outage must never look like fresh data.
    const previous = JSON.parse(await readFile(path, 'utf8'));
    if (previous.sentence !== data.sentence || previous.status.analysis !== 'ok' || previous.status.inflection !== 'ok') {
      throw new Error(`No complete saved data for ${question.id}`);
    }
    console.warn(`Using previously fetched data for ${question.id}: ${previous.fetchedAt}`);
  }
}
execFileSync(process.execPath, ['node_modules/vite/bin/vite.js','build','--mode','pages','--base','/malabrolt/'], {stdio:'inherit'});
