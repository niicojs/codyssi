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

let answer = 0;
for (const line of lines) {
  const [[a1, a2], [b1, b2]] = line;
  let boxes = new Set();
  for (let i = a1; i <= a2; i++) boxes.add(i);
  for (let i = b1; i <= b2; i++) boxes.add(i);
  answer += boxes.size;
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
