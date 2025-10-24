import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, memoize, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const grid = getDataLines().map((l) => l.split(' ').map(Number));

const dest = [grid[0].length - 1, grid.length - 1];

const walk = memoize(([x, y]) => {
  if (x < 0 || y < 0 || x > dest[0] || y > dest[1]) return Infinity;
  if (x === dest[0] && y === dest[1]) return grid[y][x];

  const down = walk([x, y + 1]);
  const right = walk([x + 1, y]);

  if (down < right) {
    return grid[y][x] + down;
  } else {
    return grid[y][x] + right;
  }
});

let answer = walk([0, 0]);

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
