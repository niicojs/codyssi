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
    } else {
      storeNode(node.left, [code, id]);
    }
  } else {
    if (node.right === null) {
      node.right = { code, id, left: null, right: null };
    } else {
      storeNode(node.right, [code, id]);
    }
  }
}

for (const [code, id] of artefacts) {
  storeNode(root, [code, +id]);
}

let maxlayer = 0;
let maxlayersum = 0;
const map = new Map();
function sumLayers(node, layer = 1) {
  if (!map.has(layer)) map.set(layer, 0);
  if (layer > maxlayer) maxlayer = layer;
  const sum = map.get(layer) + node.id;
  map.set(layer, sum);
  if (sum > maxlayersum) maxlayersum = sum;
  if (node.left) sumLayers(node.left, layer + 1);
  if (node.right) sumLayers(node.right, layer + 1);
}

sumLayers(root);

let answer = maxlayer * maxlayersum;

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
