import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const lines = getDataLines().map((l) => {
  const [a, b] = l.split(' ');
  return [a.split('-').map((a) => +a), b.split('-').map((a) => +a)];
});

function size(one, two) {
  let boxes = new Set();
  const [[a1, a2], [b1, b2]] = lines[one];
  const [[c1, c2], [d1, d2]] = lines[two];

  for (let i = a1; i <= a2; i++) boxes.add(i);
  for (let i = b1; i <= b2; i++) boxes.add(i);
  for (let i = c1; i <= c2; i++) boxes.add(i);
  for (let i = d1; i <= d2; i++) boxes.add(i);

  return boxes.size;
}

let answer = 0;
for (let i = 1; i < lines.length; i++) {
  const taille = size(i, i - 1);
  if (taille > answer) answer = taille;
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
