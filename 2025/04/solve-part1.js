import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const alpha = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ';

let answer = 0;
const lines = getDataLines();
for (const line of lines) {
  for (const char of line) {
    answer += alpha.indexOf(char);
  }
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
