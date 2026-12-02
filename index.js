import sample from "./sample.js";
import puzzle from "./puzzle.js";

function dustyShed(containers) {
  const RARE_CONTAINERS_CAP = 3;
  const COMMON_CONTAINERS_CAP = 3;
  const containerCounts = new Map();

  for (const item in containers) {
    const container = containers[item];
    const count = (containerCounts.get(container) | 0) + 1;
    containerCounts.set(container, count);
  }

  const sortedContainerCounts = [...containerCounts.entries()].sort((a, b) => b[1] - a[1]);

  return {
    commonContainerWeight: new Map(sortedContainerCounts.slice(0, COMMON_CONTAINERS_CAP))
      .keys()
      .reduce((accum, current) => accum * current),
    rareContainerWeight: new Map(
      sortedContainerCounts.slice(
        sortedContainerCounts.length - RARE_CONTAINERS_CAP,
        sortedContainerCounts.length,
      ),
    )
      .keys()
      .reduce((accum, current) => accum * current),
  };
}

dustyShed(sample);
dustyShed(puzzle);
