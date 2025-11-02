import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const [one] = getRawData().split(/\r?\n\r?\n/);
const artefacts = one.split(/\r?\n/).map((l) => l.split(' | '));

const [code, id] = artefacts.shift();
const root = { code, id, left: null, right: null };

function storeNode(node, [code, id]) {
  if (id < node.id) {
    if (node.left === null) {
      node.left = { code, id, left: null, right: null };
      return node.code;
    } else {
      return node.code + '-' + storeNode(node.left, [code, id]);
    }
  } else {
    if (node.right === null) {
      node.right = { code, id, left: null, right: null };
      return node.code;
    } else {
      return node.code + '-' + storeNode(node.right, [code, id]);
    }
  }
}

for (const [code, id] of artefacts) {
  storeNode(root, [code, +id]);
}

let answer = storeNode(root, ['', 500_000]);

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
