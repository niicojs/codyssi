import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const lines = getDataLines().map((l) => l.split(' '));

const parseNum = (str, base) => {
  let val = 0;
  for (let i = 0; i < str.length; i++) {
    val = val * base + '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^'.indexOf(str[i]);
  }
  return val;
};

const convertNumToBase = (num, base) => {
  let str = '';
  while (num > 0) {
    str = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^'[num % base] + str;
    num = Math.floor(num / base);
  }
  return str;
};

let sum = 0;
for (const [numStr, base] of lines) {
  const num = parseNum(numStr, +base);
  sum += num;
}

let answer = convertNumToBase(sum, 65);
consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
