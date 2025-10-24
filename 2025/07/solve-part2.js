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

for (let i = 0; i < swaps.length; i++) {
  const [x, y] = swaps[i];
  const z = swaps[(i + 1) % swaps.length][0];

  const tmp = tracks[y];
  const tmp2 = tracks[z];
  tracks[y] = tracks[x];
  tracks[z] = tmp;
  tracks[x] = tmp2;
}

let answer = tracks[testindex];

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
