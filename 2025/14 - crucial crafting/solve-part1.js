import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, nums, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const lines = getDataLines().map((line) => {
  const [one, two] = line.split(' | ');
  const [idx, name] = one.split(' ');
  const [quality, cost, materials] = nums(two);
  return { idx: Number(idx), name, quality: Number(quality), cost: Number(cost), materials: Number(materials) };
});

const sorted = lines.toSorted((a, b) => (b.quality === a.quality ? b.cost - a.cost : b.quality - a.quality));
const answer = sorted.slice(0, 5).reduce((acc, cur) => acc + cur.materials, 0);

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
