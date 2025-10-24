import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const raw = getRawData().trim();
let answer = 0;
let last = 0;
raw.split('').forEach((char) => {
  if (char >= 'a' && char <= 'z') {
    last = char.charCodeAt(0) - 'a'.charCodeAt(0) + 1;
  } else if (char >= 'A' && char <= 'Z') {
    last = char.charCodeAt(0) - 'A'.charCodeAt(0) + 27;
  } else {
    last = last * 2 - 5;
    if (last < 1) {
      while (last < 1) last += 52;
    } else if (last > 52) {
      while (last > 52) last -= 52;
    }
  }
  answer += last;
});

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
