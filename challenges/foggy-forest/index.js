import { displayGrid } from "../../grids.js";
import { readLines } from "../../file-reader.js";

let row = 0;
let width = 0;
let height = 0;
const grid = {};
const lines = readLines("sample.01.one-square");

while (true) {
  const { value: line, done } = await lines.next();
  if (done) break;

  width = line.length;

  for (let col = 0; col < line.length; col++) {
    const key = `${row} ${col}`;
    grid[key] = line[col];
  }

  row++;
  height++;
}

displayGrid(grid);
console.log(grid);
