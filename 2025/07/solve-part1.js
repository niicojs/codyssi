import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const [one, two, three] = getRawData()
  .trim()
  .split(/\r?\n\r?\n/);

const tracks = one.split(/\r?\n/).map((r) => +r);
const swaps = two
  .split(/\r?\n/)
  .map((l) => l.split('-'))
  .map(([a, b]) => [+a - 1, +b - 1]);
const testindex = +three.trim() - 1;

for (const [a, b] of swaps) {
  const tmp = tracks[a];
  tracks[a] = tracks[b];
  tracks[b] = tmp;
}

let answer = tracks[testindex];

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
