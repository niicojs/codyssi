import { consola } from 'consola';
import clipboard from 'clipboardy';
import TinyQueue from 'tinyqueue';
import { getCurrentDay, getDataLines, nums, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const lines = getDataLines().map((line) => {
  const [one, two] = line.split(' | ');
  const [idx, name] = one.split(' ');
  const [quality, cost, materials] = nums(two);
  return { idx: +idx, name, quality: +quality, cost: +cost, materials: +materials };
});
const recipes = new Map();
for (const line of lines) {
  recipes.set(line.name, line);
}

function search(total) {
  const todo = new TinyQueue([{ index: 0, quality: 0, materials: 0, left: total }], (a, b) => a.left - b.left);
  const key = (index, left) => `${index}|${left}`;
  const cache = new Map();
  const best = {
    items: [],
    quality: 0,
    materials: 0,
  };

  while (todo.length > 0) {
    const { index, quality, materials, left } = todo.pop();
    if (cache.has(key(index, left)) && cache.get(key(index, left)) > quality) continue;
    cache.set(key(index, left), quality);

    if (quality > best.quality || (quality === best.quality && materials < best.materials)) {
      best.quality = quality;
      best.materials = materials;
    }

    if (left > 0 && index < lines.length) {
      todo.push({ index: index + 1, quality, materials, left });
      if (lines[index].cost <= left) {
        todo.push({
          index: index + 1,
          quality: quality + lines[index].quality,
          materials: materials + lines[index].materials,
          left: left - lines[index].cost,
        });
      }
    }
  }

  return best;
}

const { quality, materials } = search(isReal ? 300 : 150);
consola.info({ quality, materials });
const answer = quality * materials;

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
