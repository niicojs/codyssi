import { consola } from 'consola';
import clipboard from 'clipboardy';
import { getCurrentDay, getRawData, timer } from '../../utils.js';

consola.wrapAll();

const day = getCurrentDay();
const isReal = process.argv[2] === 'real';

consola.start('Starting day ' + day, isReal ? '(real)' : '(test)');
const t = timer();

const [one, two, three] = getRawData().split(/\r?\n\r?\n/);

const grid = one.split(/\r?\n/).map((line) => line.split(' ').map((ch) => +ch));
// function printGrid(g) {
//   for (const row of g) {
//     consola.log(row.map((v) => v.toString().padStart(2, ' ')).join(' '));
//   }
// }

const instructions = two.split(/\r?\n/);
function doInstruction(instruction) {
  const magic = 1073741824;
  const parts = instruction.split(' ');
  if (parts[0] === 'SHIFT') {
    if (parts[1] === 'ROW') {
      const rowIndex = +parts[2] - 1;
      const amount = +parts[4];
      const row = grid[rowIndex];
      const newRow = [];
      for (let i = 0; i < row.length; i++) {
        newRow[(i + amount) % row.length] = row[i];
      }
      grid[rowIndex] = newRow;
    } else if (parts[1] === 'COL') {
      const colIndex = +parts[2] - 1;
      const amount = +parts[4];
      const col = grid.map((row) => row[colIndex]);
      const newCol = [];
      for (let i = 0; i < col.length; i++) {
        newCol[(i + amount) % col.length] = col[i];
      }
      for (let i = 0; i < grid.length; i++) {
        grid[i][colIndex] = newCol[i];
      }
    }
  } else {
    const amount = +parts[1];
    const scope = parts[2];
    if (scope === 'ALL') {
      for (let r = 0; r < grid.length; r++) {
        for (let c = 0; c < grid[r].length; c++) {
          if (parts[0] === 'MULTIPLY') {
            grid[r][c] = (grid[r][c] * amount) % magic;
          } else if (parts[0] === 'ADD') {
            grid[r][c] = (grid[r][c] + amount) % magic;
          } else if (parts[0] === 'SUB') {
            grid[r][c] = (grid[r][c] - amount) % magic;
          }
        }
      }
    } else if (scope === 'ROW') {
      const num = +parts[3] - 1;
      for (let c = 0; c < grid[num].length; c++) {
        if (parts[0] === 'MULTIPLY') {
          grid[num][c] = (grid[num][c] * amount) % magic;
        } else if (parts[0] === 'ADD') {
          grid[num][c] = (grid[num][c] + amount) % magic;
        } else if (parts[0] === 'SUB') {
          grid[num][c] = (grid[num][c] - amount) % magic;
        }
      }
    } else if (scope === 'COL') {
      const num = +parts[3] - 1;
      for (let r = 0; r < grid.length; r++) {
        if (parts[0] === 'MULTIPLY') {
          grid[r][num] = (grid[r][num] * amount) % magic;
        } else if (parts[0] === 'ADD') {
          grid[r][num] = (grid[r][num] + amount) % magic;
        } else if (parts[0] === 'SUB') {
          grid[r][num] = (grid[r][num] - amount) % magic;
        }
      }
    }
  }
  // printGrid(grid);
}

const flow = three.split(/\r?\n/);
let current = null;
while (instructions.length > 0) {
  for (const action of flow) {
    if (action === 'TAKE') current = instructions.shift();
    else if (action === 'CYCLE') instructions.push(current);
    else if (action === 'ACT') doInstruction(current);
    if (!current) break;
  }
}

let answer = 0;

// max row sum
for (const row of grid) {
  const s = row.reduce((a, b) => a + b, 0);
  if (s > answer) answer = s;
}

// max col sum
for (let c = 0; c < grid[0].length; c++) {
  let s = 0;
  for (let r = 0; r < grid.length; r++) {
    s += grid[r][c];
  }
  if (s > answer) answer = s;
}

consola.success('result', answer);
consola.success('Done in', t.format());
clipboard.writeSync(answer?.toString());
