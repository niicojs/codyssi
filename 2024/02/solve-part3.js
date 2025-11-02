import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getDataLines, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const lines = getDataLines().map((l) => l === 'TRUE');

function nextlayers(gates) {
  let op = 'and';
  const next = [];
  for (let i = 0; i < gates.length; i += 2) {
    if (op === 'and' && gates[i] && gates[i + 1]) next.push(true);
    else if (op === 'or' && (gates[i] || gates[i + 1])) next.push(true);
    else next.push(false);
    op = op === 'and' ? 'or' : 'and';
  }
  return next;
}
function countTrues(gates) {
  return gates.reduce((a, b) => a + (b ? 1 : 0), 0);
}

let gates = lines;
let answer = countTrues(gates);

while (gates.length > 1) {
  gates = nextlayers(gates);
  answer += countTrues(gates);
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
