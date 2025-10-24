import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const parseNum = (str, base) => {
  let val = 0;
  for (let i = 0; i < str.length; i++) {
    val = val * base + '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^'.indexOf(str[i]);
  }
  return val;
};

const sizeofStringInBase = (num, base) => {
  let size = 0;
  while (num > 0) {
    size++;
    num = Math.floor(num / base);
  }
  return size;
};

let sum = 0;

const lines = getDataLines().map((l) => l.split(' '));
for (const [input, base] of lines) {
  const num = parseNum(input, +base);
  sum += num;
}

let answer = 2;
while (true) {
  const candidate = sizeofStringInBase(sum, answer);
  if (candidate <= 4) break;
  answer++;
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
