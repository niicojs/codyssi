import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, manhattan, nums, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const values = getDataLines().map(nums);
const done = new Set();
const key = ([x, y]) => `${x},${y}`;

function findClosest(pos) {
  let min = { dist: Infinity, pos: [0, 0] };
  for (const [x, y] of values) {
    if (done.has(key([x, y]))) continue;
    if (x === pos[0] && y === pos[1]) continue;
    const dist = manhattan(pos, [x, y]);
    if (dist === min.dist) {
      if (x === min.pos[0]) {
        if (y < min.pos[1]) {
          min = { dist, pos: [x, y] };
        }
      } else if (x < min.pos[0]) {
        min = { dist, pos: [x, y] };
      }
    } else if (dist < min.dist) {
      min = { dist, pos: [x, y] };
    }
  }
  done.add(key(min.pos));
  return min;
}

let answer = 0;
let pos = [0, 0];
while (done.size < values.length) {
  const closest = findClosest(pos);
  answer += closest.dist;
  pos = closest.pos;
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
