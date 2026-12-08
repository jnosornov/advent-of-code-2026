import { readLines } from "./file-reader.js";

class Grid {
  constructor() {
    this.width = 0;
    this.height = 0;
    this.cells = {};
  }

  static async fromFile(path) {
    let row = 0;
    const grid = new Grid();
    const lines = readLines(path);

    while (true) {
      const { value: line, done } = await lines.next();
      if (done) break;

      grid.width = line.length;

      for (let col = 0; col < line.length; col++) {
        const key = `${row} ${col}`;
        grid.cells[key] = line[col];
      }

      row++;
      grid.height++;
    }

    return grid;
  }

  display() {
    const rows = [];

    for (let row = 0; row < this.height; row++) {
      let line = "";
      for (let col = 0; col < this.width; col++) {
        line = `${line}${this.cells[`${row} ${col}`]}`;
      }

      rows.push(`${line}\n`);
    }

    console.log(rows.join(""));
  }
}

export default Grid;
