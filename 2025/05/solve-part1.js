import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, manhattan, nums, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

let [min, max] = [Infinity, -Infinity];

const values = getDataLines().map(nums);
let pos = [0, 0];
for (const [x, y] of values) {
  const dist = manhattan(pos, [x, y]);
  [min, max] = [Math.min(min, dist), Math.max(max, dist)];
}

let answer = max - min;
consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
