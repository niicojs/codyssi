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

let depts = new Map();
for (const who of balances.keys()) {
  depts.set(who, []);
}

function give(to, amt) {
  while (amt > 0 && depts.get(to).length > 0) {
    const debt = depts.get(to)[0];
    if (debt.amt > amt) {
      debt.amt -= amt;
      give(debt.who, amt);
      amt = 0;
    } else {
      depts.get(to).shift();
      give(debt.who, debt.amt);
      amt -= debt.amt;
    }
  }

  balances.set(to, balances.get(to) + amt);
}

for (let { from, to, amt } of transactions) {
  let from_amt = balances.get(from) - amt;
  if (from_amt < 0) {
    depts.get(from).push({ who: to, amt: -from_amt });
    amt += from_amt;
    from_amt = 0;
  }
  balances.set(from, from_amt);

  give(to, amt);
}

const answer = sum(
  Array.from(balances.values())
    .toSorted((a, b) => a - b)
    .slice(-3)
);

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
