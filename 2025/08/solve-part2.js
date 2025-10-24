import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

function reduce(line) {
  let last = line;
  do {
    last = line;
    line = line.replace(/([-a-zA-Z]\d)|(\d[-a-zA-Z])/, '');
  } while (last !== line);
  return line;
}

const lines = getDataLines();

let answer = 0;
for (const line of lines) {
  const small = reduce(line);
  answer += small.length;
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
