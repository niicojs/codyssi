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
  let [x, y] = swaps[i];
  if (x > y) [x, y] = [y, x];
  let [x2, y2] = [x, y];
  while (x2 < y && y2 < tracks.length ) {
    const tmp = tracks[x2];
    tracks[x2] = tracks[y2];
    tracks[y2] = tmp;

    x2++;
    y2++;
  }
}

let answer = tracks[testindex];

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
