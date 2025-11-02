import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const [one, two] = getRawData().split(/\r?\n\r?\n/);
const artefacts = one.split(/\r?\n/).map((l) => l.split(' | '));
const [[f1], [f2]] = two.split(/\r?\n/).map((l) => l.split(' | '));

const [code, id] = artefacts.shift();
const root = { code, id, left: null, right: null };

const parents = new Map();
function storeNode(node, [code, id]) {
  if (id < node.id) {
    if (node.left === null) {
      node.left = { code, id, left: null, right: null };
      parents.set(code, node);
    } else {
      storeNode(node.left, [code, id]);
    }
  } else {
    if (node.right === null) {
      node.right = { code, id, left: null, right: null };
      parents.set(code, node);
    } else {
      storeNode(node.right, [code, id]);
    }
  }
}

for (const [code, id] of artefacts) {
  storeNode(root, [code, +id]);
}

function findParents(code) {
  const result = new Set();
  let current = parents.get(code);
  while (current) {
    result.add(current.code);
    current = parents.get(current.code);
  }
  return result;
}

const p1 = findParents(f1);
const p2 = findParents(f2);
const possible = p1.intersection(p2);

for (const code of possible) {
  if (possible.has(parents.get(code)?.code)) {
    possible.delete(parents.get(code).code);
  }
}

let answer = Array.from(possible)[0];

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
