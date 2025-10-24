import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, sum, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const grid = getDataLines().map((l) => l.split(' ').map(Number));
// consola.log(grid);

let answer = Infinity;
// row
for (let r = 0; r < grid.length; r++) {
  answer = Math.min(answer, sum(grid[r]));
}
// column
for (let c = 0; c < grid[0].length; c++) {
  let colSum = 0;
  for (let r = 0; r < grid.length; r++) {
    colSum += grid[r][c];
  }
  answer = Math.min(answer, colSum);
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
