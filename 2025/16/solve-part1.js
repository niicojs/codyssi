import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const [one, two] = getRawData().split(/\r?\n\r?\n/);
const instructions = one.split(/\r?\n/).map((l) => {
  const [un, deux] = l.split(' - ');
  return [un, +deux.slice(6)];
});
const turns = two.split('');

const SIZE = 3;

const cube = Array.from({ length: 6 }, () => Array.from({ length: SIZE }, () => Array.from({ length: SIZE }, () => 1)));
let face = 0;
consola.info(`Face ${face + 1} absorbtion:`, getAbsorbtion(face));
for (const [where, value] of instructions) {
  if (where === 'FACE') {
    for (let r = 0; r < SIZE; r++) {
      for (let c = 0; c < SIZE; c++) {
        cube[face][r][c] = (cube[face][r][c] + value) % 100;
      }
    }
  } else if (where.startsWith('ROW')) {
    const y = +where.slice(4) - 1;
    for (let c = 0; c < SIZE; c++) {
      cube[face][y][c] = (cube[face][y][c] + value) % 100;
    }
  } else if (where.startsWith('COL')) {
    const x = +where.slice(4) - 1;
    for (let r = 0; r < SIZE; r++) {
      cube[face][r][x] = (cube[face][r][x] + value) % 100;
    }
  }

  consola.info(`Face ${face + 1} absorbtion:`, getAbsorbtion(face));

  const turn = turns.shift();
  if (turn === 'L') {
    face = (face + 5) % 6;
  } else if (turn === 'R') {
    face = (face + 1) % 6;
  } else if (turn === 'U') {
    face = (face + 4) % 6;
  } else if (turn === 'D') {
    face = (face + 2) % 6;
  }
}

function getAbsorbtion(face) {
  let total = 0;
  for (let r = 0; r < SIZE; r++) {
    for (let c = 0; c < SIZE; c++) {
      total += cube[face][r][c];
    }
  }
  return total - SIZE * SIZE;
}

for (let f = 0; f < 6; f++) {
  consola.info(`Face ${f + 1} absorbtion:`, getAbsorbtion(f));
}

let answer = 0;

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
