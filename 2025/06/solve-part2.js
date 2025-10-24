import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const raw = getRawData().trim();
const corrected = raw.replace(/[^a-zA-Z]/g, '');
let answer = 0;
corrected.split('').forEach((char) => {
  if (char >= 'a' && char <= 'z') {
    answer += char.charCodeAt(0) - 'a'.charCodeAt(0) + 1;
  } else if (char >= 'A' && char <= 'Z') {
    answer += char.charCodeAt(0) - 'A'.charCodeAt(0) + 27;
  }
});

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
