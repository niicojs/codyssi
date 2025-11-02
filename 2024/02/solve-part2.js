import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const lines = getDataLines().map((l) => l === 'TRUE');
let op = 'and';

let answer = 0;
for (let i = 0; i < lines.length; i += 2) {
  if (op === 'and' && lines[i] && lines[i + 1]) answer++;
  else if (op === 'or' && (lines[i] || lines[i + 1])) answer++;
  op = op === 'and' ? 'or' : 'and';
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
