import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, nums, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const [one, two] = getRawData()
  .trim()
  .split(/\r?\n\r?\n/);

const functions = {};
for (const line of one.split(/\r?\n/)) {
  const [name, rest] = line.split(': ');
  let fn = (v) => v;
  if (rest.startsWith('ADD')) {
    fn = (v) => BigInt(v) + BigInt(nums(rest)[0]);
  } else if (rest.startsWith('MULT')) {
    fn = (v) => BigInt(v) * BigInt(nums(rest)[0]);
  } else if (rest.startsWith('RAISE ')) {
    fn = (v) => BigInt(v) ** BigInt(nums(rest)[0]);
  }
  functions[name.slice(9)] = fn;
}

const max = 15000000000000n;

const rooms = two.split(/\r?\n/).map(Number);
const prices = rooms
  .map((r) => ({
    room: r,
    price: functions['A'](functions['B'](functions['C'](r))),
  }))
  .filter((p) => p.price <= max)
  .toSorted((a, b) => (a.price < b.price ? 1 : -1));

let answer = prices[0].room;

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
