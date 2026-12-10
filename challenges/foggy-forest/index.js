import Grid from "../../grid.js";

const grid = await Grid.fromFile("puzzle.rotation");

function findSquare(grid, x, y) {
  let found = 0;

  for (let y2 = y; y2 < grid.width; y2++) {
    for (let x2 = x + 1; x2 < grid.height; x2++) {
      // >> skip ourselves
      if (x2 === x && y2 === y) continue;

      const k2 = `${x2} ${y2}`;
      const c2 = grid.cells[k2];
      if (c2 !== "#") continue;

      console.log(`found 1st tree at: ${x} ${y}`);
      console.log(`  found 2nd tree at: ${k2}`);

      const dx = x2 - x;
      const dy = y2 - y;

      const y3 = y2 + dx;
      const x3 = x2 - dy;
      const k3 = `${x3} ${y3}`;
      const c3 = grid.cells[k3];
      if (c3 !== "#") continue;

      console.log(`  found 3th tree at: ${k3}`);

      const y4 = y3 - dy;
      const x4 = x3 - dx;
      const k4 = `${x4} ${y4}`;
      const c4 = grid.cells[k4];

      if (c4 !== "#") continue;
      console.log(`  found 4th tree at: ${k4}`);

      found++;
    }
  }

  return found;
}

function countSquares(grid) {
  let squares = 0;

  for (let row = 0; row < grid.height; row++) {
    for (let col = 0; col < grid.width; col++) {
      const character = grid.cells[`${row} ${col}`];

      // > only check spots with trees in them
      if (character !== "#") continue;

      squares += findSquare(grid, row, col);
    }
  }

  return squares;
}

console.log(`found ${countSquares(grid)} trees`);
