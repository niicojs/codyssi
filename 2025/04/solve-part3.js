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

function compress(line) {
  let result = '';
  let cnt = 1;
  for (let i = 1; i < line.length; i++) {
    if (line[i] === line[i - 1]) {
      cnt++;
    } else {
      result += cnt.toString() + line[i - 1];
      cnt = 1;
    }
  }
  result += cnt.toString() + line[line.length - 1];
  return result;
}

let answer = 0;
const lines = getDataLines();
for (const line of lines) {
  const newline = compress(line);
  for (const char of newline) {
    let idx = alpha.indexOf(char);
    if (idx === -1) idx = nums.indexOf(char);
    answer += idx;
  }
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
