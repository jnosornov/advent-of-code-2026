import Grid from "../../grid.js";

const grid = await Grid.fromFile("puzzle");

function findSquare(grid, row, col) {
  let found = 0;
  let nextRow = row + 1;
  let nextCol = col + 1;

  while (true) {
    const k1 = `${row} ${nextCol}`;
    const k2 = `${nextRow} ${col}`;
    const k3 = `${nextRow} ${nextCol}`;

    // > check all three directions to the right and down from the spot
    const east = grid.cells[k1];
    const south = grid.cells[k2];
    const southEast = grid.cells[k3];

    // > stops if we are out of bounds
    if (!east || !south || !southEast) break;

    // > not a square if at least one corner is not a tree
    if (east === "#" && south === "#" && southEast === "#") found++;

    nextRow++;
    nextCol++;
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

console.log(countSquares(grid));
