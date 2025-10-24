import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const alpha = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const nums = '0123456789';

let answer = 0;
const lines = getDataLines();
for (const line of lines) {
  const keep = Math.floor(line.length / 10);
  const newline = line.slice(0, keep) + (line.length - 2 * keep).toString() + line.slice(-keep);
  for (const char of newline) {
    let idx = alpha.indexOf(char);
    if (idx === -1) idx = nums.indexOf(char);
    answer += idx;
  }
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
