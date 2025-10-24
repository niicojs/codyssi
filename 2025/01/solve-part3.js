import { consola } from 'consola';
import clipboard from 'clipboardy';
import { chunk, getCurrentDay, getDataLines, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const lines = getDataLines();

const symbols = lines.pop().split('').reverse();
const magnitudes = [];
for (const [a, b] of chunk(lines, 2)) {
  magnitudes.push(a + b);
}
const offset = +magnitudes.shift();

let answer = offset;
for (let i = 0; i < magnitudes.length; i++) {
  let sign = 1;
  if (symbols[i] === '-') sign = -1;
  answer += sign * +magnitudes[i];
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
