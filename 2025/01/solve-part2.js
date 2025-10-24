import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const [offset, ...magnitudes] = getDataLines();
const symbols = magnitudes.pop().split('').reverse();

let answer = +offset;
for (let i = 0; i < symbols.length; i++) {
  let sign = 1;
  if (symbols[i] === '-') sign = -1;
  answer += sign * +magnitudes[i];
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
