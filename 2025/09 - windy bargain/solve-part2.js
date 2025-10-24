import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, sum, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const [one, two] = getRawData().split(/\r?\n\r?\n/);
let balances = new Map();
for (const [name, amt] of one.split(/\r?\n/).map((l) => l.split(' HAS '))) {
  balances.set(name, +amt);
}

const transactions = two.split(/\r?\n/).map((l) => {
  const [a, b] = l.split(' TO ');
  const from = a.slice(5);
  const to = b.slice(0, b.indexOf(' '));
  const amt = +b.slice(b.lastIndexOf(' ') + 1);
  return { from, to, amt };
});

for (let { from, to, amt } of transactions) {
  amt = Math.min(amt, balances.get(from) ?? 0);
  balances.set(from, (balances.get(from) ?? 0) - amt);
  balances.set(to, (balances.get(to) ?? 0) + amt);
}

const answer = sum(
  Array.from(balances.values())
    .toSorted((a, b) => a - b)
    .slice(-3)
);

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
