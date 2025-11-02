import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const path = new Map();
const lines = getDataLines().map((l) => l.split(' <-> '));
for (const [from, to] of lines) {
  if (!path.has(from)) path.set(from, []);
  path.get(from).push(to);

  if (!path.has(to)) path.set(to, []);
  path.get(to).push(from);
}

const time = new Map();
time.set('STT', 0);
const all = new Set(['STT']);
let i = 1;
while (time.size < path.size) {
  for (const loc of Array.from(all)) {
    for (const neigh of path.get(loc)) {
      all.add(neigh);
      if (!time.has(neigh)) time.set(neigh, i);
    }
  }
  i++;
}

let answer = time.values().reduce((a, b) => a + b, 0);

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
