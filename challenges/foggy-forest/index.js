import Grid from "../../grid.js";

const grid = await Grid.fromFile("sample.01.one-square");
grid.display();
console.log(grid.cells);

function countSquares(grid) {
  let squares = 0;

  for (let row = 0; row < grid.height; row++) {
    for (let col = 0; col < grid.width; col++) {
      console.log(`find squares ${row} ${col}`);
      const character = grid.cells[`${row} ${col}`];

      // > only check spots with trees in them
      if (character !== "#") continue;

      while (true) {
        const k1 = `${row} ${col + 1}`;
        const k2 = `${row + 1} ${col}`;
        const k3 = `${row + 1} ${col + 1}`;

        console.log(`k1: ${k1} - k2: ${k2} - k3: ${k3}`);

        // > check all three directions to the right and down from the spot
        const east = grid.cells[k1];
        const south = grid.cells[k2];
        const southEast = grid.cells[k3];

        console.log(`east: ${east} - south: ${south} - southEast: ${southEast}`);

        // > stops if we are out of bounds
        if (!east || !south || !southEast) break;

        // > not a square if at least one corner is not a tree
        if (east === "#" && south === "#" && southEast === "#") squares++;

        row++;
        col++;
      }
    }
  }

  return squares;
}

console.log(countSquares(grid));
