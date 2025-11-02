import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const free = isReal ? 20 : 2;

const lines = getDataLines()
  .map(Number)
  .toSorted((a, b) => b - a)
  .slice(free);

let answer = lines.reduce((a, b) => a + b, 0);

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
