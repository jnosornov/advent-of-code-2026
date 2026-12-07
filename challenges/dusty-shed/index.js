import puzzle from "./puzzle.js";

function mostOcurring(containers) {
  const counters = {};

  for (const value of containers) {
    counters[value] = (counters[value] | 0) + 1;
  }

  const entries = Object.entries(counters).sort((a, b) => b[1] - a[1]);
  const [a, b, c] = entries.slice(0, 3).map((value, _) => value[0]);

  return a * b * c;
}

function leastOcurring(containers) {
  const counters = {};

  for (const value of containers) {
    counters[value] = (counters[value] | 0) + 1;
  }

  const entries = Object.entries(counters).sort((a, b) => a[1] - b[1]);
  const [a, b, c] = entries.slice(0, 3).map((value, _) => value[0]);

  return a * b * c;
}

console.log(mostOcurring(puzzle));
console.log(leastOcurring(puzzle));
